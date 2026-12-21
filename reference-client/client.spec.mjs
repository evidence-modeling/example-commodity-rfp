import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { chromium } from 'playwright';
import { expect as playwrightExpect } from 'playwright/test';
import { createReferenceServer } from '../reference-server/server.mjs';
import { createClientServer, fixtureProfiles } from './server.mjs';

const expect = playwrightExpect.configure({ timeout: 3000 });
const binding = JSON.parse(
  readFileSync(new URL('./client-binding.json', import.meta.url), 'utf8'),
).data;
const inquirer = 'afcb98fa-15d1-5ab4-9b33-78b41085755d';
const quoter = 'bcf7ec24-960e-5c7d-b93e-c00e2744e37b';
const supplier = '156330a3-78e1-56eb-a7d0-f5a95e2247e2';
const profiles = fixtureProfiles();
const signRelation = 'ev:sign-commodity-order';

async function start(t, server) {
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(
    () =>
      new Promise((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
        server.closeAllConnections();
      }),
  );
  return `http://127.0.0.1:${server.address().port}`;
}

function headersFor(role) {
  return {
    'x-evidence-role': role,
    'x-evidence-actor': profiles.primary[role].actor,
  };
}

async function seed(backend, role, path, body) {
  const response = await fetch(new URL(path, backend), {
    method: 'POST',
    redirect: 'error',
    headers: {
      ...headersFor(role),
      Accept: 'application/hal+json',
      'Content-Type': 'application/json',
      'Idempotency-Key': randomUUID(),
    },
    body: JSON.stringify(body),
  });
  assert.equal(
    response.status,
    201,
    'expected actual reference-backend fixture creation',
  );
  return response.json();
}

function locate(page, locator) {
  return locator.testId
    ? page.getByTestId(locator.testId)
    : page.getByLabel(locator.label, { exact: true });
}

async function openQuotation(page, origin, path, role) {
  const response = page.waitForResponse(
    (res) =>
      res.url() === `${origin}${path}` && res.request().method() === 'GET',
  );
  await page.goto(
    `${origin}/?quotation=${encodeURIComponent(path.split('/').at(-1))}`,
  );
  const resource = await response;
  assert.equal(resource.status(), 200);
  const ready = locate(page, binding.ready);
  await expect(ready).toBeVisible();
  await expect(ready).toHaveAttribute('data-build-id', binding.build.id);
  await expect(ready).toHaveAttribute(
    'data-build-version',
    binding.build.version,
  );
  await expect(ready).toHaveAttribute(
    'data-build-digest',
    binding.build.digest,
  );
  const identity = locate(page, binding.identity);
  await expect(identity).toBeVisible();
  await expect(identity).toHaveAttribute('data-role', role);
  return resource.json();
}

test(
  'V4 follows the current quotation relation with the same action binding in separate browser identities',
  { timeout: 15_000 },
  async (t) => {
    const backend = await start(t, createReferenceServer());
    const gateway = await start(t, createClientServer({ backend }));
    const terms = { sku: 'cotton-01', quantity: 12, unit_price_minor: 1250 };
    const inquiry = await seed(backend, inquirer, '/inquiries', {
      sku: terms.sku,
      quantity: terms.quantity,
    });
    const quote = await seed(
      backend,
      quoter,
      `${inquiry._links.self.href}/quotation`,
      {},
    );
    const quotePath = quote._links.self.href;
    const executablePath = process.env.EVIDENCE_CHROMIUM_EXECUTABLE;
    const browser = await chromium.launch({ headless: true, executablePath });
    t.after(() => browser.close());
    const buyerContext = await browser.newContext({
      extraHTTPHeaders: headersFor(inquirer),
    });
    const buyerPage = await buyerContext.newPage();
    const supplierContext = await browser.newContext({
      extraHTTPHeaders: headersFor(quoter),
    });
    const supplierPage = await supplierContext.newPage();
    const writes = [];
    for (const page of [buyerPage, supplierPage]) {
      page.setDefaultTimeout(3000);
      page.on('request', (req) => {
        if (req.method() === 'POST') writes.push(req);
      });
    }
    const [directBinding] = binding.bindings;
    const buyerAction = locate(buyerPage, directBinding.action);
    const supplierAction = locate(supplierPage, directBinding.action);

    const before = await openQuotation(buyerPage, gateway, quotePath, inquirer);
    const actionPath = before._links[signRelation].href;
    assert.equal(
      actionPath,
      `${inquiry._links.self.href}/quotation/commodity-orders`,
    );
    await expect(buyerAction).toBeEnabled();
    await expect(buyerAction).toBeVisible();

    // The second identity sees the same quotation before the buyer consumes it.
    const restricted = await openQuotation(
      supplierPage,
      gateway,
      quotePath,
      quoter,
    );
    assert.equal(restricted._links[signRelation], undefined);
    await expect(supplierAction).toBeHidden();
    assert.equal(writes.length, 0);

    for (const { pointer, locator } of directBinding.inputs) {
      await locate(buyerPage, locator).fill(String(terms[pointer.slice(1)]));
    }
    const refreshed = buyerPage.waitForResponse(
      (res) =>
        res.url() === `${gateway}${quotePath}` &&
        res.request().method() === 'GET',
    );
    const signed = buyerPage.waitForResponse(
      (res) =>
        res.url() === `${gateway}${actionPath}` &&
        res.request().method() === 'POST',
    );
    await buyerAction.click();
    assert.equal((await signed).status(), 201);
    const current = await refreshed;
    assert.equal(current.status(), 200);
    assert.equal((await current.json())._links[signRelation], undefined);
    await expect(
      buyerPage.getByText('订单已提交。当前无法签署订单。'),
    ).toBeVisible();
    await expect(buyerAction).toBeHidden();

    const restrictedAfter = await openQuotation(
      supplierPage,
      gateway,
      quotePath,
      quoter,
    );
    assert.equal(restrictedAfter._links[signRelation], undefined);
    await expect(supplierAction).toBeHidden();
    assert.deepEqual(
      writes.map((req) => [req.url(), req.postDataJSON()]),
      [[`${gateway}${actionPath}`, terms]],
    );
  },
);

test('the gateway denies unapproved destinations, origins and direct signing identities', async (t) => {
  assert.throws(
    () => createClientServer({ backend: 'http://192.0.2.1' }),
    /loopback/,
  );
  assert.throws(
    () => createClientServer({ backend: 'http://127.0.0.1/other' }),
    /origin/,
  );
  const backend = await start(t, createReferenceServer());
  const gateway = await start(t, createClientServer({ backend }));
  const headers = headersFor(supplier);
  assert.equal((await fetch(gateway)).status, 401);
  assert.equal(
    (await fetch(`${gateway}/__reset`, { method: 'POST', headers })).status,
    404,
  );
  assert.equal(
    (
      await fetch(`${gateway}/api/entry`, {
        headers: { ...headers, Origin: 'http://127.0.0.1:1' },
      })
    ).status,
    403,
  );
  assert.equal(
    (await fetch(`${gateway}/commodity-orders`, { method: 'POST', headers }))
      .status,
    403,
  );
});
