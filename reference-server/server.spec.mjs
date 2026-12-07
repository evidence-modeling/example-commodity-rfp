import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { once } from 'node:events';
import { createReferenceServer } from './server.mjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../..', import.meta.url));
const cliPath = path.join(root, 'apps/cli/dist/cli.js');
const workspace = 'examples/commodity-rfp';
const { projection } = JSON.parse(
  readFileSync(
    path.join(root, workspace, '.evidence/acceptance/evidence-acceptance.json'),
    'utf8',
  ),
);

if (!existsSync(cliPath)) {
  throw new Error(
    `CLI build output missing at ${cliPath}. Run: pnpm nx build cli`,
  );
}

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
        ...options,
      ],
      { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] },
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
const server = createReferenceServer({
  capabilityFailure: (operation) =>
    capabilityFixture?.operation === operation ? capabilityFixture : undefined,
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const url = 'http://127.0.0.1:' + server.address().port;
const protocolRules = [
  ...new Set(
    projection.flows.flatMap(({ derivation }) =>
      derivation && derivation.rule !== 'capability.error'
        ? [derivation.rule]
        : [],
    ),
  ),
];
const run = async (options) => {
  const result = await runAcceptance(url, options);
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
  const protocol = await run(protocolRules.flatMap((rule) => ['--rule', rule]));
  const capabilitySuites = [];
  for (const [operation, errorCode, status, retryable] of [
    ['calculate_quote_price', 'QUOTE_EXPIRED', 409, false],
    ['issue_electronic_invoice', 'ISSUANCE_REJECTED', 422, false],
    ['issue_electronic_invoice', 'TAX_SERVICE_UNAVAILABLE', 503, true],
  ]) {
    capabilityFixture = {
      operation,
      errorCode,
      status,
      retryable,
      message: 'Dependency rejected the command',
    };
    capabilitySuites.push(
      await run([
        '--rule',
        'capability.error',
        '--filter',
        '*capability-error*' + errorCode,
      ]),
    );
  }
  capabilityFixture = undefined;
  const steps = [authored, protocol, ...capabilitySuites].flatMap(
    ({ steps }) => steps,
  );
  assert.deepEqual(
    new Set(steps.map(({ flow }) => flow)),
    new Set(projection.flows.map(({ id }) => id)),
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
    headers: { accept: 'application/hal+json' },
  });
  assert.equal(getOrder.status, 200, 'Expected GET /commodity-orders/{id} 200');
  const orderBody = await getOrder.json();
  assert.equal(orderBody.total_amount_minor, 15000);

  const missingOrder = await fetch(`${url}/commodity-orders/nonexistent-id`);
  assert.equal(missingOrder.status, 404, 'Expected GET unknown order 404');

  const openInquiry = (body) =>
    fetch(`${url}/inquiries`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });
  const attemptedOverride = await openInquiry({
    id: 'hack',
    sku: 'unknown-sku',
    quantity: 1,
  });
  assert.equal(attemptedOverride.status, 422);
  assert.equal((await attemptedOverride.json()).code, 'input.forbiddenField');
  for (const [type, body] of [
    ['application/json', '{'],
    ['text/plain', '{}'],
  ]) {
    const malformed = await fetch(`${url}/inquiries`, {
      method: 'POST',
      headers: { 'content-type': type },
      body,
    });
    assert.equal(malformed.status, 400);
    assert.equal((await malformed.json()).code, 'request.malformed');
  }
  const inquiry = await openInquiry({ sku: 'unknown-sku', quantity: 1 });
  assert.equal(inquiry.status, 201);
  const opened = await inquiry.json();
  assert.equal(inquiry.headers.get('location'), `/inquiries/${opened.id}`);
  const quotationUrl = new URL(opened._links['ev:propose-quotation'].href, url);
  const noPrice = await fetch(quotationUrl, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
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
  assert.equal((await fetch(quotationUrl)).status, 404);

  const resetRes = await fetch(`${url}/__reset`, { method: 'POST' });
  assert.equal(resetRes.status, 200, 'Expected POST /__reset 200');

  const afterReset = await fetch(orderUrl);
  assert.equal(afterReset.status, 404, 'Expected 404 after /__reset');

  console.log(
    `PASS: commodity-rfp reference server verified (${projection.flows.length} flows, ${steps.length} steps, 0 drift issues)`,
  );
} finally {
  const closed = once(server, 'close');
  server.close();
  await closed;
}
