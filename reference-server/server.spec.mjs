import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { once } from 'node:events';
import { tmpdir } from 'node:os';
import { createInterface } from 'node:readline';
import {
  createReferenceServer,
  fixtureActor,
  fixtureProfiles,
} from './server.mjs';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../..', import.meta.url));
const cliPath = path.join(root, 'apps/cli/dist/cli.js');
const workspace = 'examples/commodity-rfp';
if (!existsSync(cliPath)) {
  throw new Error(
    `CLI build output missing at ${cliPath}. Run: pnpm nx build cli`,
  );
}

const plan = JSON.parse(
  readFileSync(
    new URL(
      '../.evidence/acceptance/evidence-acceptance.json',
      import.meta.url,
    ),
    'utf8',
  ),
);
assert.deepEqual(Object.keys(plan).sort(), ['data', 'kind', 'source']);
assert.equal(plan.kind, 'AcceptancePlan');
const {
  flows,
  execution: { auth },
} = plan.data;
const profiles = fixtureProfiles();
const authFor = (path) => {
  const role = flows
    .flatMap(({ steps }) => steps)
    .find(
      ({ route, actorSlot, omitAuth }) =>
        route.path === path && !actorSlot && !omitAuth,
    )?.actingRoleRef;
  assert.ok(role, `No fixture role for ${path}`);
  return { [auth.roleHeader]: role, [auth.actorHeader]: fixtureActor(role) };
};

function runAcceptance(targetUrl, options) {
  return new Promise((resolve, reject) => {
    const child = spawn(
      process.execPath,
      [
        cliPath,
        'test',
        '--workspace',
        workspace,
        '--target',
        targetUrl,
        '--json',
        '--concurrency',
        '1',
        ...options,
      ],
      {
        cwd: root,
        stdio: ['ignore', 'pipe', 'pipe'],
        env: {
          ...process.env,
          EVIDENCE_ACCEPTANCE_AUTH_PROFILES: JSON.stringify(profiles),
        },
      },
    );
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (chunk) => {
      stdout += chunk.toString('utf8');
    });
    child.stderr.on('data', (chunk) => {
      stderr += chunk.toString('utf8');
    });
    child.once('error', reject);
    child.once('exit', (code) => {
      resolve({ code, stdout, stderr });
    });
  });
}

let capabilityFixture;
async function startTarget() {
  if (!process.argv.includes('--python')) {
    const server = createReferenceServer({
      capabilityFailure: (operation) =>
        capabilityFixture?.operation === operation
          ? capabilityFixture
          : undefined,
    });
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    return {
      url: 'http://127.0.0.1:' + server.address().port,
      setFailure: (failure) => {
        capabilityFixture = failure;
      },
      async close() {
        const closed = once(server, 'close');
        server.close();
        await closed;
      },
    };
  }
  const directory = mkdtempSync(path.join(tmpdir(), 'commodity-rfp-python-'));
  const file = path.join(directory, 'failure.json');
  const setFailure = (failure) =>
    writeFileSync(file, JSON.stringify(failure ?? null));
  setFailure();
  const child = spawn(
    process.env.PYTHON ?? 'python3',
    ['examples/commodity-rfp/reference-server-py/server.py'],
    {
      cwd: root,
      env: { ...process.env, PORT: '0', CAPABILITY_FIXTURE_FILE: file },
      stdio: ['ignore', 'pipe', 'inherit'],
    },
  );
  const closed = new Promise((done) => child.once('close', done));
  const close = async () => {
    child.kill();
    await closed;
    rmSync(directory, { recursive: true, force: true });
  };
  const lines = createInterface({ input: child.stdout });
  try {
    const url = await new Promise((resolve, reject) => {
      const timer = setTimeout(
        () => reject(new Error('Python reference server did not start')),
        5000,
      );
      lines.once('line', resolve);
      child.once('error', reject);
      closed.then(() =>
        reject(new Error('Python reference server exited before binding')),
      );
      lines.once('close', () => clearTimeout(timer));
    });
    assert.match(url, /^http:\/\/127\.0\.0\.1:\d+$/);
    return { url, close, setFailure };
  } catch (error) {
    await close();
    throw error;
  } finally {
    lines.close();
  }
}
const target = await startTarget();
const { url } = target;
const protocolRules = [
  ...new Set(
    flows.flatMap(({ derivation }) =>
      derivation && derivation.rule !== 'capability.error'
        ? [derivation.rule]
        : [],
    ),
  ),
];
const run = async (options) => {
  const result = await runAcceptance(url, options);
  if (result.code && result.stdout)
    console.error(
      JSON.parse(result.stdout)
        .suites.flatMap((s) => s.steps.filter((t) => !t.passed && !t.skipped))
        .slice(0, 3),
    );
  assert.equal(
    result.code,
    0,
    `evidence test failed (exit=${result.code}):\nstdout:\n${result.stdout}\nstderr:\n${result.stderr}`,
  );

  const report = JSON.parse(result.stdout);
  assert.equal(report.passed, true, 'Expected acceptance report to pass');
  assert.equal(report.suites?.length, 1, 'Expected one acceptance suite');

  const [suite] = report.suites;
  assert.equal(suite.passed, true, 'Expected suite to pass');
  assert.equal(
    suite.skippedDerivations?.length ?? 0,
    0,
    'Expected no skipped derivations',
  );
  for (const step of suite.steps) {
    assert.equal(step.skipped, false, `Step ${step.name} was skipped`);
    assert.notEqual(
      step.errored,
      true,
      `Step ${step.name} errored: ${step.failureDetails}`,
    );
    assert.equal(step.passed, true, `Step ${step.name} failed`);
    assert.equal(
      step.driftIssues?.length ?? 0,
      0,
      `Step ${step.name} reported schema drift`,
    );
  }

  return suite;
};
try {
  const authored = await run(['--tier', 'smoke', '--tier', 'happy']);
  // A collection can change between GET and If-None-Match when a sibling flow writes to it.
  const protocol = await run(protocolRules.flatMap((rule) => ['--rule', rule]));
  const capabilitySuites = [];
  for (const [operation, errorCode, status, retryable] of [
    ['calculate_quote_price', 'QUOTE_EXPIRED', 409, false],
    ['issue_electronic_invoice', 'ISSUANCE_REJECTED', 422, false],
    ['issue_electronic_invoice', 'UPSTREAM_BAD_GATEWAY', 502, true],
    ['issue_electronic_invoice', 'TAX_SERVICE_UNAVAILABLE', 503, true],
  ]) {
    target.setFailure({
      operation,
      errorCode,
      status,
      retryable,
      message: 'Dependency rejected the command',
    });
    capabilitySuites.push(
      await run([
        '--rule',
        'capability.error',
        '--filter',
        '*capability-error*' + errorCode,
      ]),
    );
  }
  target.setFailure();
  const steps = [authored, protocol, ...capabilitySuites].flatMap(
    ({ steps }) => steps,
  );
  assert.deepEqual(
    new Set(steps.map(({ flow }) => flow)),
    new Set(flows.map(({ id }) => id)),
  );
  const negativeSteps = protocol.steps.filter(
    (step) =>
      step.flow.endsWith('__input-forbidden-field-total_amount_minor') &&
      step.expectedStatus === 422,
  );
  assert.equal(
    negativeSteps.length,
    2,
    'Expected two HTTP 422 override-rejection assertions',
  );
  for (const step of negativeSteps) {
    assert.equal(step.status, 422, `Expected 422 for ${step.name}`);
  }

  const directSign = authored.steps.find(
    (step) => step.name === 'direct-order#sign',
  );
  assert.equal(directSign?.status, 201);
  const total = directSign.assertions.find(
    ({ path }) => path === 'jsonpath.$["total_amount_minor"]',
  );
  assert.equal(total?.expected, 4500);
  assert.equal(total.actual, 4500);
  const directId = directSign.assertions.find(
    ({ path }) => path === 'jsonpath.$["id"]',
  )?.actual;
  assert.ok(directId);
  const directRead = await fetch(
    `${url}/commodity-orders/${encodeURIComponent(directId)}`,
    {
      headers: authFor('/commodity-orders/{contractId}'),
    },
  );
  assert.equal(directRead.status, 200);
  const direct = await directRead.json();
  assert.equal(direct.quantity, 3);
  assert.equal(direct.unit_price_minor, 1500);
  assert.equal(direct.total_amount_minor, 4500);

  const quotedSignStep = authored.steps.find(
    (step) => step.name === 'order-from-quotation#sign',
  );
  assert.ok(quotedSignStep, 'Expected order-from-quotation#sign step');
  const signedId = quotedSignStep.assertions.find(
    (item) => item.path === 'jsonpath.$["id"]',
  )?.actual;
  assert.ok(
    typeof signedId === 'string' && signedId.length > 0,
    'Expected signed contract id in step assertions',
  );
  const orderUrl = `${url}/commodity-orders/${encodeURIComponent(signedId)}`;

  const getOrder = await fetch(orderUrl, {
    headers: {
      accept: 'application/hal+json',
      ...authFor('/commodity-orders/{contractId}'),
    },
  });
  assert.equal(getOrder.status, 200, 'Expected GET /commodity-orders/{id} 200');
  const orderBody = await getOrder.json();
  assert.equal(orderBody.total_amount_minor, 15000);
  assert.equal(orderBody.sku, 'cotton-01');
  assert.equal(orderBody.quantity, 12);
  assert.equal(orderBody.unit_price_minor, 1250);
  assert.ok(
    steps.some(
      (step) =>
        step.flow ===
          'order-from-quotation__neg__sign__input-missing-required-quantity' &&
        step.status === 422,
    ),
    'quoted signing requires the quantity in the submitted terms',
  );

  const proposalHref = orderBody._links['ev:proposal']?.href;
  assert.match(proposalHref, /^\/quotations\/[^/]+$/);
  const signer = authFor('/inquiries/{inquiryId}/quotation/commodity-orders');
  const quoter = authFor('/inquiries/{inquiryId}/quotation');
  const buyer = authFor('/commodity-orders');
  const readProposal = (headers) => fetch(url + proposalHref, { headers });
  const asSigner = await readProposal(signer);
  assert.equal(asSigner.status, 200);
  const signedProposal = await asSigner.json();
  assert.equal(signedProposal._links['ev:sign-commodity-order'], undefined);
  const [contractLink] = signedProposal._links['ev:contracts'];
  assert.equal(new URL(contractLink.href, url).href, quotedSignStep.url);
  const contractIndex = await fetch(new URL(contractLink.href, url), {
    headers: signer,
  });
  assert.equal(contractIndex.status, 200);
  const entry = await contractIndex.json();
  assert.deepEqual(Object.keys(entry).sort(), ['_links', 'id']);
  assert.equal(entry.id, signedId);
  assert.equal(new URL(entry._links.self.href, url).href, orderUrl);
  const asQuoter = await readProposal(quoter);
  assert.equal(asQuoter.status, 200);
  assert.equal(
    (await asQuoter.json())._links['ev:sign-commodity-order'],
    undefined,
  );
  assert.equal((await readProposal(buyer)).status, 403);
  const signAsBuyer = await fetch(quotedSignStep.url, {
    method: 'POST',
    headers: buyer,
  });
  assert.equal(signAsBuyer.status, 403);
  assert.equal((await signAsBuyer.json()).code, 'role.forbidden');
  assert.equal((await fetch(orderUrl, { headers: signer })).status, 403);

  const orderHeaders = authFor('/commodity-orders/{contractId}');
  const discovery = await fetch(url, { headers: buyer });
  assert.equal(discovery.status, 200);
  assert.match(discovery.headers.get('content-type'), /application\/hal\+json/);
  assert.equal(discovery.headers.get('link'), null);
  const { _links } = await discovery.json();
  assert.equal(_links['ev:commodity-orders'].href, '/commodity-orders');
  assert.ok(_links['ev:sign-commodity-order'].title);
  assert.equal(_links['ev:open-inquiry'], undefined);
  const specUrl = new URL(_links['service-desc'].href, url);
  assert.equal(_links['service-desc'].type, 'application/json');
  const spec = await (await fetch(specUrl)).json();
  assert.match(spec.openapi, /^3\.1\.\d+$/);
  const schemaRef =
    spec.paths['/commodity-orders'].get.responses[200].content[
      'application/hal+json'
    ].schema.$ref;
  assert.match(schemaRef, /^#\/components\/schemas\//);
  assert.ok(spec.components.schemas[schemaRef.split('/').at(-1)]);
  const split = await fetch(
    new URL(
      './components/schemas/' + schemaRef.split('/').at(-1) + '.json',
      specUrl,
    ),
  );
  assert.equal(split.status, 404);
  assert.equal(orderBody._links.collection.href, '/commodity-orders');
  assert.equal(orderBody._links.start.href, '/');
  const collection = url + _links['ev:commodity-orders'].href;
  const firstPage = await (
    await fetch(`${collection}?limit=1`, { headers: orderHeaders })
  ).json();
  assert.equal(firstPage._links.search.templated, true);
  assert.equal(firstPage._embedded['ev:commodity-orders'].length, 1);
  assert.ok(firstPage.nextCursor);
  const secondPage = await (
    await fetch(url + firstPage._links.next.href, { headers: orderHeaders })
  ).json();
  assert.notEqual(
    firstPage._embedded['ev:commodity-orders'][0].id,
    secondPage._embedded['ev:commodity-orders'][0].id,
  );
  const invalidPage = await fetch(`${collection}?limit=0`, {
    headers: orderHeaders,
  });
  assert.equal(invalidPage.status, 400);
  assert.equal((await invalidPage.json()).code, 'request.malformed');
  const options = await fetch(collection, { method: 'OPTIONS' });
  assert.equal(options.status, 204);
  assert.match(options.headers.get('allow'), /GET.*POST/);
  assert.match(options.headers.get('link'), /service-desc/);
  const patch = await fetch(orderUrl, {
    method: 'PATCH',
    headers: orderHeaders,
  });
  assert.equal(patch.status, 405);
  assert.equal(patch.headers.get('allow'), 'GET, HEAD, OPTIONS');
  assert.equal((await patch.json()).code, 'route.methodNotAllowed');
  const head = await fetch(orderUrl, { method: 'HEAD', headers: orderHeaders });
  assert.equal(head.status, 200);
  assert.equal(await head.text(), '');
  assert.match(head.headers.get('link'), /service-desc/);
  const unchanged = await fetch(orderUrl, {
    headers: { ...orderHeaders, 'if-none-match': head.headers.get('etag') },
  });
  assert.equal(unchanged.status, 304);
  assert.match(unchanged.headers.get('link'), /service-desc/);
  const stale = await fetch(orderUrl, {
    headers: { ...orderHeaders, 'if-match': '"stale"' },
  });
  assert.equal(stale.status, 412);
  assert.equal((await stale.json()).code, 'request.preconditionFailed');
  const unacceptable = await fetch(orderUrl, {
    headers: { ...orderHeaders, accept: 'application/hal+json;q=0, */*' },
  });
  assert.equal(unacceptable.status, 406);
  const missingOrder = await fetch(`${url}/commodity-orders/nonexistent-id`, {
    headers: orderHeaders,
  });
  assert.equal(missingOrder.status, 404, 'Expected GET unknown order 404');

  const openInquiry = (body) =>
    fetch(`${url}/inquiries`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'Idempotency-Key': randomUUID(),
        ...authFor('/inquiries'),
      },
      body: JSON.stringify(body),
    });
  const terms = { sku: 'cotton-01', quantity: 2 };
  const inquiryForPrice = await openInquiry(terms);
  assert.equal(inquiryForPrice.status, 201);
  const quotePath = `${inquiryForPrice.headers.get('location')}/quotation`;
  const quoted = await fetch(url + quotePath, {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...quoter },
    body: '{}',
  });
  assert.equal(quoted.status, 201);
  const quotation = await quoted.json();
  const price = quotation.unit_price_minor;
  assert.equal(quotation._links['ev:sign-commodity-order'], undefined);
  const available = await fetch(new URL(quotation._links.self.href, url), {
    headers: signer,
  });
  assert.equal(available.status, 200);
  const signHref = (await available.json())._links['ev:sign-commodity-order']
    .href;
  assert.equal(signHref, `${quotePath}/commodity-orders`);
  const acceptQuote = (unitPrice) =>
    fetch(new URL(signHref, url), {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'Idempotency-Key': randomUUID(),
        ...signer,
      },
      body: JSON.stringify({ ...terms, unit_price_minor: unitPrice }),
    });
  const changedPrice = await acceptQuote(price + 1);
  assert.equal(changedPrice.status, 409);
  assert.equal((await changedPrice.json()).code, 'guard.rejected');
  const accepted = await acceptQuote(price);
  assert.equal(accepted.status, 201);
  assert.equal(
    (await accepted.json()).total_amount_minor,
    terms.quantity * price,
  );

  const override = await fetch(collection, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'Idempotency-Key': randomUUID(),
      ...buyer,
    },
    body: JSON.stringify({
      sku: 'cotton-01',
      quantity: 3,
      unit_price_minor: 1500,
      total_amount_minor: 4499,
    }),
  });
  assert.equal(override.status, 422);
  const rejectedOrder = await override.json();
  assert.equal(rejectedOrder.code, 'input.forbiddenField');
  assert.equal(rejectedOrder.errors[0].pointer, '/total_amount_minor');

  const attemptedOverride = await openInquiry({
    id: 'hack',
    sku: 'unknown-sku',
    quantity: 1,
  });
  assert.equal(attemptedOverride.status, 422);
  assert.match(
    attemptedOverride.headers.get('content-type'),
    /application\/problem\+json/,
  );
  const problem = await attemptedOverride.json();
  assert.equal(problem.code, 'input.forbiddenField');
  assert.equal(problem.status, 422);
  assert.equal(problem.instance, '/inquiries');
  assert.equal(problem.errors[0].pointer, '/id');
  assert.equal(
    (await openInquiry({ sku: 'cotton-01', quantity: '1' })).status,
    422,
  );
  for (const [type, body] of [
    ['application/json', '{'],
    ['text/plain', '{}'],
  ]) {
    const malformed = await fetch(`${url}/inquiries`, {
      method: 'POST',
      headers: { 'content-type': type, ...authFor('/inquiries') },
      body,
    });
    assert.equal(malformed.status, 400);
    assert.equal((await malformed.json()).code, 'request.malformed');
  }
  const allowedRole = authFor('/inquiries')[auth.roleHeader];
  const forbiddenRole = flows
    .filter(({ derivation }) => derivation?.rule === 'auth.forbidden_role')
    .map(({ steps }) => steps.at(-1))
    .find(
      ({ route }) => route.method === 'POST' && route.path === '/inquiries',
    )?.actingRoleRef;
  assert.ok(forbiddenRole && forbiddenRole !== allowedRole);
  for (const tenant of ['a', 'b']) {
    for (const [role, actor, status, code] of [
      [
        forbiddenRole,
        fixtureActor(allowedRole, tenant),
        401,
        'auth.unauthenticated',
      ],
      [
        forbiddenRole,
        fixtureActor(forbiddenRole, tenant),
        403,
        'role.forbidden',
      ],
    ]) {
      const rejected = await fetch(`${url}/inquiries`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          [auth.roleHeader]: role,
          [auth.actorHeader]: actor,
        },
        body: JSON.stringify({ sku: 'cotton-01', quantity: 1 }),
      });
      assert.equal(rejected.status, status);
      assert.equal((await rejected.json()).code, code);
    }
  }
  const inquiry = await openInquiry({ sku: 'unknown-sku', quantity: 1 });
  assert.equal(inquiry.status, 201);
  const opened = await inquiry.json();
  assert.equal(inquiry.headers.get('location'), `/inquiries/${opened.id}`);
  assert.equal(opened._links['ev:propose-quotation'], undefined);
  const discovered = await fetch(new URL(opened._links.self.href, url), {
    headers: quoter,
  });
  assert.equal(discovered.status, 200);
  const quotationUrl = new URL(
    (await discovered.json())._links['ev:propose-quotation'].href,
    url,
  );
  const uncreated = await fetch(quotationUrl, { headers: quoter });
  assert.equal(uncreated.status, 404);
  assert.equal((await uncreated.json()).code, 'resource.missing');
  const noPrice = await fetch(quotationUrl, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      ...authFor('/inquiries/{inquiryId}/quotation'),
    },
    body: JSON.stringify({}),
  });
  assert.equal(noPrice.status, 409);
  const rejection = await noPrice.json();
  assert.equal(rejection.code, 'capability.rejected');
  assert.deepEqual(rejection.capabilityRef, {
    roleRef: '01627e19-0787-5fac-bfa8-13a251d8c045',
    operation: 'calculate_quote_price',
    errorCode: 'QUOTE_EXPIRED',
    retryable: false,
  });
  assert.equal((await fetch(quotationUrl, { headers: quoter })).status, 404);

  const resetRes = await fetch(`${url}/__reset`, { method: 'POST' });
  assert.equal(resetRes.status, 200, 'Expected POST /__reset 200');

  const afterReset = await fetch(orderUrl, { headers: orderHeaders });
  assert.equal(afterReset.status, 404, 'Expected 404 after /__reset');
  const empty = await (
    await fetch(collection, { headers: orderHeaders })
  ).json();
  assert.deepEqual(empty._embedded['ev:commodity-orders'], []);
  assert.equal(empty.nextCursor, null);
  assert.equal(empty._links.next, undefined);

  console.log(
    `PASS: commodity-rfp reference server verified (${flows.length} flows, ${steps.length} steps, 0 drift issues)`,
  );
} finally {
  await target.close();
}
