import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../..', import.meta.url));
const cliPath = path.join(root, 'apps/cli/dist/cli.js');
const serverPath = path.join(
  root,
  'examples/commodity-rfp/reference-server/server.mjs',
);

if (!existsSync(cliPath)) {
  throw new Error(
    `CLI build output missing at ${cliPath}. Run: pnpm nx build cli`,
  );
}

function startReferenceServer() {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [serverPath], {
      cwd: root,
      env: { ...process.env, PORT: '0', HOST: '127.0.0.1' },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let stdout = '';
    let stderr = '';
    let settled = false;

    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      child.kill('SIGKILL');
      reject(
        new Error(
          `Timed out waiting for reference server.\nstdout:\n${stdout}\nstderr:\n${stderr}`,
        ),
      );
    }, 10_000);

    child.stdout.on('data', (chunk) => {
      stdout += chunk.toString('utf8');
      const match = stdout.match(/listening on (http:\/\/127\.0\.0\.1:\d+)/);
      if (match && !settled) {
        settled = true;
        clearTimeout(timer);
        resolve({ child, url: match[1] });
      }
    });

    child.stderr.on('data', (chunk) => {
      stderr += chunk.toString('utf8');
    });

    child.once('exit', (code, signal) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      reject(
        new Error(
          `Reference server exited early (code=${code}, signal=${signal}).\nstdout:\n${stdout}\nstderr:\n${stderr}`,
        ),
      );
    });
  });
}

function stopChild(child) {
  if (child.exitCode !== null || child.signalCode !== null) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      child.kill('SIGKILL');
    }, 3_000);
    child.once('exit', () => {
      clearTimeout(timer);
      resolve();
    });
    child.kill('SIGTERM');
  });
}

function runAcceptance(targetUrl) {
  return new Promise((resolve, reject) => {
    const child = spawn(
      process.execPath,
      [
        cliPath,
        'test',
        '--workspace',
        'examples/commodity-rfp',
        '--target',
        targetUrl,
        '--json',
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

const { child, url } = await startReferenceServer();
try {
  const result = await runAcceptance(url);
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
  assert.deepEqual(suite.origins, {
    authored: { passed: 2, total: 2 },
    derived: { passed: 5, total: 5 },
  });
  assert.equal(suite.selectedFlowCount, 7);

  const authoredFlows = ['direct-order', 'order-from-quotation'];
  const flows = new Set(suite.steps.map((step) => step.flow));
  for (const flow of authoredFlows) assert.ok(flows.has(flow));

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

  const negativeSteps = suite.steps.filter(
    (step) => authoredFlows.includes(step.flow) && step.expectedStatus === 422,
  );
  assert.equal(
    negativeSteps.length,
    2,
    'Expected two HTTP 422 override-rejection assertions',
  );
  for (const step of negativeSteps) {
    assert.equal(step.status, 422, `Expected 422 for ${step.name}`);
  }

  const quotedSignStep = suite.steps.find(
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
    `PASS: commodity-rfp reference server verified (${suite.selectedFlowCount} flows, ${suite.steps.length} steps, 0 drift issues)`,
  );
} finally {
  await stopChild(child);
}
