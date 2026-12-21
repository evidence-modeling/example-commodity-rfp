import assert from 'node:assert/strict';
import { execFile, spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import {
  createReferenceServer,
  fixtureProfiles,
} from '../reference-server/server.mjs';
import { createClientServer } from './server.mjs';

const execute = promisify(execFile);
const root = fileURLToPath(new URL('../../../', import.meta.url));
const cli = join(root, 'apps/cli/dist/cli.js');
const prepare = fileURLToPath(new URL('./prepare.mjs', import.meta.url));
const python = fileURLToPath(
  new URL('../reference-server-py/server.py', import.meta.url),
);
const bindingFile = new URL('./client-binding.json', import.meta.url);
const acceptanceDirectory = '.evidence/acceptance';
const flow = 'direct-order';
const occurrence = { flowId: flow, occurrenceId: `${flow}#sign` };
const orderPath = '/commodity-orders';
const orderDetail = /^\/commodity-orders\/[^/]+$/;
const amountField = 'total_amount_minor';
const amountPointer = `/${amountField}`;
const expectedTotal = 4500;
const incorrectTotal = 4499;
const expectedFields = ['quantity', 'sku', 'unit_price_minor'];
const forbiddenFields = [...expectedFields, amountField].sort();
const orderFields = new Set([...forbiddenFields, 'signed_at', 'id']);
const problemType = 'https://evidence.local/problems/input.forbiddenField';
const readJson = async (file) => JSON.parse(await readFile(file, 'utf8'));

function loopback(url) {
  assert.match(url, /^http:\/\/127\.0\.0\.1:[1-9]\d*$/);
  return new URL(url);
}

async function listen(server) {
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  return {
    url: `http://127.0.0.1:${server.address().port}`,
    async close() {
      const closed = once(server, 'close');
      server.close();
      server.closeAllConnections();
      await closed;
    },
  };
}

async function startBackend(name) {
  if (name === 'node') return listen(createReferenceServer());
  const child = spawn(process.env.PYTHON ?? 'python3', [python], {
    cwd: root,
    env: { ...process.env, PORT: '0', CAPABILITY_FIXTURE_FILE: '' },
    stdio: ['ignore', 'pipe', 'ignore'],
  });
  const stopped = once(child, 'close');
  const close = async () => {
    child.kill();
    await stopped;
  };
  const lines = createInterface({ input: child.stdout });
  try {
    const [url] = await Promise.race([
      once(lines, 'line', { signal: AbortSignal.timeout(5000) }),
      stopped.then(() => {
        throw new Error('Python backend exited during startup');
      }),
    ]);
    loopback(url);
    return { url, close };
  } catch {
    await close().catch(() => {});
    throw new Error('Unable to start the local Python backend');
  } finally {
    lines.close();
  }
}

const hopHeaders = new Set([
  'connection',
  'keep-alive',
  'transfer-encoding',
  'content-length',
  'upgrade',
  'te',
  'trailer',
  'proxy-connection',
]);

function proxyHeaders(source) {
  const headers = new Headers(source);
  for (const field of hopHeaders) headers.delete(field);
  return headers;
}

// Observe the backend exchange from both entry points. The amount fault changes
// the wire representation of the real order, preserving the backend's writes.
async function observeBackend(url, buyerRole, amountFault) {
  const origin = loopback(url);
  const evidence = {
    requests: 0,
    writeRequests: 0,
    successfulWrites: 0,
    errors: 0,
    sign: [],
    detail: [],
  };
  let createdPath;
  const server = createServer(async (req, res) => {
    const index = ++evidence.requests;
    try {
      const target = new URL(req.url, origin);
      assert.equal(target.origin, origin.origin);
      assert.ok(
        req.url.startsWith('/') && !target.username && !target.password,
      );
      const { method } = req;
      const { pathname } = target;
      const isWrite = !['GET', 'HEAD'].includes(method);
      if (isWrite) evidence.writeRequests++;
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const body = chunks.length ? Buffer.concat(chunks) : undefined;
      const requestHeaders = proxyHeaders(req.headers);
      requestHeaders.delete('host');
      requestHeaders.set('accept-encoding', 'identity');
      const response = await fetch(target, {
        method,
        headers: requestHeaders,
        body,
        redirect: 'manual',
        signal: AbortSignal.timeout(5000),
      });
      if (isWrite && response.ok) evidence.successfulWrites++;
      const headers = proxyHeaders(response.headers);
      headers.delete('content-encoding');
      let bytes = Buffer.from(await response.arrayBuffer());
      const sign = method === 'POST' && pathname === orderPath;
      const detail = method === 'GET' && orderDetail.test(pathname);
      if (sign || (detail && response.ok)) {
        const representation = JSON.parse(bytes);
        if (sign && response.status === 201) {
          const href = representation._links.self.href;
          const self = new URL(href, origin);
          assert.equal(self.origin, origin.origin);
          assert.match(self.pathname, orderDetail);
          createdPath = self.pathname;
        }
        const observation = { index, status: response.status };
        if (amountFault && response.ok) {
          assert.equal(representation[amountField], expectedTotal);
          observation.upstreamAmountMinor = representation[amountField];
          representation[amountField] = incorrectTotal;
          bytes = Buffer.from(JSON.stringify(representation));
          headers.delete('etag');
        }
        const amount = representation[amountField];
        if (Number.isSafeInteger(amount)) observation.amountMinor = amount;
        if (sign) {
          const inputFields = Object.keys(JSON.parse(body));
          observation.fields = inputFields
            .filter((field) => orderFields.has(field))
            .sort();
          observation.otherFields =
            inputFields.length - observation.fields.length;
          observation.buyer = req.headers['x-evidence-role'] === buyerRole;
          if (
            response.status === 422 &&
            representation.type === problemType &&
            representation.errors?.some(
              ({ pointer }) => pointer === amountPointer,
            )
          ) {
            observation.problem = { type: problemType, pointer: amountPointer };
          }
          evidence.sign.push(observation);
        } else if (pathname === createdPath) {
          evidence.detail.push(observation);
        }
      }
      res.writeHead(response.status, Object.fromEntries(headers)).end(bytes);
    } catch {
      evidence.errors++;
      res.writeHead(502).end();
    }
  });
  return { ...(await listen(server)), evidence };
}

async function withBackend(name, buyerRole, amountFault, run) {
  const backend = await startBackend(name);
  try {
    const proxy = await observeBackend(backend.url, buyerRole, amountFault);
    try {
      const result = await run(proxy);
      assert.equal(proxy.evidence.errors, 0, 'Local backend proxy errors');
      return result;
    } finally {
      await proxy.close();
    }
  } finally {
    await backend.close();
  }
}

async function verify(stage, workspace, authFile, args, expected) {
  let output;
  let exit = 0;
  try {
    ({ stdout: output } = await execute(
      process.execPath,
      [
        cli,
        'verify',
        stage,
        '--workspace',
        workspace,
        '--auth-profiles',
        authFile,
        '--json',
        ...args,
      ],
      { cwd: root, timeout: 60000, maxBuffer: 8 * 1024 * 1024 },
    ));
  } catch (error) {
    if (error.code !== 1 || !error.stdout)
      throw new Error(`verify ${stage} did not produce a report`);
    output = error.stdout;
    exit = 1;
  }
  let report;
  try {
    report = JSON.parse(output);
  } catch {
    throw new Error(`verify ${stage} did not produce JSON`);
  }
  const validation = report.validation.data;
  assert.equal(report.plan.data.stage, stage);
  assert.equal(
    validation.conclusion,
    expected,
    JSON.stringify({
      stage,
      expected,
      actual: validation.conclusion,
      codes: [...new Set(validation.items.map(({ code }) => code))],
      findings: validation.findings.map(({ code }) => code),
    }),
  );
  assert.equal(validation.disposition.allowContinue, expected === 'passed');
  assert.equal(exit, expected === 'passed' ? 0 : 1);
  assert.ok(
    validation.coverage.required > 0,
    'Verification must retain its denominator',
  );
  return report;
}

function summarize(report) {
  const {
    validatorId,
    implementationVersion,
    conclusion,
    coverage,
    runId,
    planDigest,
    findings,
  } = report.validation.data;
  return {
    validatorId,
    implementationVersion,
    conclusion,
    coverage,
    runId,
    planDigest,
    findings: findings.map(({ code }) => code),
  };
}

function requireSign(exchange, fields, status, amount) {
  assert.equal(exchange.sign.length, 1, 'Expected one direct-order POST');
  const [sign] = exchange.sign;
  assert.equal(sign.buyer, true, 'The buyer issued the direct-order POST');
  assert.equal(sign.otherFields, 0, 'Unexpected submitted fields');
  assert.deepEqual(sign.fields, fields);
  assert.equal(sign.status, status);
  assert.equal(sign.amountMinor, amount);
  return sign;
}

async function verifyService(
  name,
  workspace,
  authFile,
  buyerRole,
  negative,
  probe,
) {
  return withBackend(
    name,
    buyerRole,
    probe === 'service-amount',
    async ({ url, evidence }) => {
      const badAmount = probe === 'service-amount';
      const forbidden = probe === 'forbidden-field';
      const report = await verify(
        'acceptance',
        workspace,
        authFile,
        [
          '--target',
          url,
          '--filter',
          forbidden ? negative : flow,
          '--tier',
          forbidden ? 'derived_negative' : 'smoke',
          '--concurrency',
          '1',
        ],
        badAmount ? 'failed' : 'passed',
      );
      const steps = report.acceptance.suites.flatMap((suite) => suite.steps);
      assert.deepEqual(
        [...new Set(steps.map((step) => step.flow))],
        [forbidden ? negative : flow],
      );
      if (forbidden) {
        const sign = requireSign(evidence, forbiddenFields, 422, undefined);
        assert.deepEqual(sign.problem, {
          type: problemType,
          pointer: amountPointer,
        });
        assert.equal(
          evidence.writeRequests,
          1,
          'Only the rejected request may be issued',
        );
        assert.equal(evidence.successfulWrites, 0);
      } else {
        requireSign(
          evidence,
          expectedFields,
          201,
          badAmount ? incorrectTotal : expectedTotal,
        );
        const amount = steps
          .find((step) => step.occurrenceId === occurrence.occurrenceId)
          ?.assertions.find(
            ({ path }) => path === `jsonpath.$["${amountField}"]`,
          );
        assert.equal(amount?.expected, expectedTotal);
        assert.equal(amount?.passed, !badAmount);
        if (badAmount) assert.equal(amount.actual, incorrectTotal);
      }
      return { ...summarize(report), exchange: evidence };
    },
  );
}

const cases = [
  {
    id: 'correct-purchase',
    fault: 'none',
    conclusion: 'passed',
    amount: expectedTotal,
  },
  {
    id: 'changed-layout',
    fault: 'layout',
    conclusion: 'passed',
    amount: expectedTotal,
    mutate(binding) {
      binding.data.bindings[0].observations[0].interpretation = 'decimal-minor';
    },
  },
  {
    id: 'service-amount',
    fault: 'none',
    conclusion: 'failed',
    amount: incorrectTotal,
  },
  {
    id: 'display-amount',
    fault: 'display',
    conclusion: 'failed',
    amount: incorrectTotal,
  },
  { id: 'forbidden-field', fault: 'forbidden', conclusion: 'failed' },
  { id: 'unauthorized-action', fault: 'unauthorized', conclusion: 'failed' },
  {
    id: 'missing-action',
    fault: 'missing',
    conclusion: 'failed',
    noWrite: true,
  },
  {
    id: 'build-mismatch',
    fault: 'build',
    conclusion: 'error',
    noWrite: true,
    code: 'CLIENT_BUILD_MISMATCH',
  },
  {
    id: 'ambiguous-locator',
    fault: 'ambiguous',
    conclusion: 'error',
    noWrite: true,
    code: 'CLIENT_LOCATOR_AMBIGUOUS',
  },
  {
    id: 'missing-binding',
    conclusion: 'incomplete',
    code: 'MISSING_BINDING',
    mutate(binding) {
      binding.data.bindings = [];
    },
  },
  {
    id: 'template-as-binding',
    conclusion: 'error',
    code: 'TEMPLATE_NOT_EXECUTABLE',
  },
  {
    id: 'missing-target',
    conclusion: 'incomplete',
    code: 'CLIENT_TARGET_MISSING',
  },
  {
    id: 'invalid-locator',
    conclusion: 'error',
    code: 'CLIENT_BINDING_INVALID',
    mutate(binding) {
      binding.data.bindings[0].action = { css: '#sign' };
    },
  },
  {
    id: 'wrong-occurrence',
    conclusion: 'error',
    code: 'UNKNOWN_INTERACTION',
    mutate(binding) {
      binding.data.bindings[0].flowId = 'order-from-quotation';
      binding.data.bindings[0].occurrenceId = 'order-from-quotation#sign';
    },
  },
  {
    id: 'wrong-specification',
    conclusion: 'error',
    code: 'SPECIFICATION_MISMATCH',
    mutate(binding) {
      binding.data.specificationDigest = `sha256:${'0'.repeat(64)}`;
    },
  },
];

async function caseBinding(directory, scenario, binding, template) {
  if (
    (scenario.fault && !scenario.mutate) ||
    scenario.id === 'missing-target'
  ) {
    return fileURLToPath(bindingFile);
  }
  const input = structuredClone(
    scenario.id === 'template-as-binding' ? template : binding,
  );
  scenario.mutate?.(input);
  const file = join(directory, `${scenario.id}.json`);
  await writeFile(file, JSON.stringify(input));
  return file;
}

function clientEvidence(report, obligations, build) {
  const { items, evidence, coverage } = report.validation.data;
  assert.equal(coverage.required, obligations.length);
  assert.deepEqual(
    items.map(({ obligationId }) => obligationId).sort(),
    obligations.map(({ clientObligationId }) => clientObligationId).sort(),
  );
  const receipts = new Map(
    evidence.map((receipt) => [receipt.evidenceId, receipt]),
  );
  const byId = new Map(
    obligations.map((item) => [item.clientObligationId, item]),
  );
  assert.equal(coverage.executed, evidence.length);
  return items.map(({ obligationId, observation, code, evidenceId }) => {
    const { observationRef, timing, observationKind, expected, observer } =
      byId.get(obligationId);
    const result = {
      obligationId,
      observationRef,
      timing,
      observationKind,
      observer,
      observation,
      code,
      ...(typeof expected === 'number' || typeof expected === 'boolean'
        ? { expected }
        : {}),
    };
    if (observation === 'missing' || observation === 'skipped') {
      assert.equal(evidenceId, undefined);
    } else {
      const receipt = receipts.get(evidenceId);
      assert.deepEqual(receipt.occurrence, occurrence);
      assert.equal(receipt.client.observationRef, observationRef);
      assert.equal(receipt.client.buildDigest, build.digest);
      const { sceneId, actual, fields, status } = receipt.client;
      assert.ok(
        actual === undefined ||
          Number.isSafeInteger(actual) ||
          typeof actual === 'boolean',
      );
      assert.ok(
        fields === undefined || fields.every((field) => orderFields.has(field)),
      );
      assert.ok(
        status === undefined ||
          (Number.isInteger(status) && status >= 100 && status < 600),
      );
      Object.assign(result, { sceneId, actual, fields, status });
    }
    return result;
  });
}

async function verifyClient(
  name,
  workspace,
  authFile,
  buyerRole,
  scenario,
  file,
  obligations,
  build,
) {
  const badService = scenario.id === 'service-amount';
  return withBackend(name, buyerRole, badService, async ({ url, evidence }) => {
    const server = createClientServer({
      backend: url,
      fault: scenario.fault ?? 'none',
    });
    let gatewayRequests = 0;
    server.prependListener('request', () => {
      gatewayRequests++;
    });
    const gateway = await listen(server);
    try {
      const target =
        scenario.id === 'missing-target' ? [] : ['--target', gateway.url];
      const report = await verify(
        'client',
        workspace,
        authFile,
        [
          ...target,
          '--binding',
          file,
          '--flow',
          flow,
          '--occurrence',
          occurrence.occurrenceId,
        ],
        scenario.conclusion,
      );
      const summary = summarize(report);
      const { bindingDigest } = report.plan.data.client;
      const observations = clientEvidence(report, obligations, build);
      if (!scenario.fault) {
        assert.equal(
          gatewayRequests,
          0,
          'Preflight issued requests to the client',
        );
        assert.equal(
          evidence.requests,
          0,
          'Preflight issued requests to the backend',
        );
        assert.equal(summary.coverage.executed, 0);
        assert.equal(summary.coverage.passed, 0);
        assert.equal(report.validation.data.evidence.length, 0);
        assert.deepEqual(summary.findings, [scenario.code]);
      } else {
        assert.ok(gatewayRequests > 0, 'The browser must visit the client');
        assert.ok(
          evidence.sign.length <= 1,
          'The client must never replay the sign request',
        );
        assert.equal(
          evidence.writeRequests,
          evidence.sign.length,
          'The client must not issue other writes',
        );
        assert.ok(
          evidence.sign.every(({ buyer }) => buyer),
          'The other role must never submit',
        );
        if (scenario.code) {
          assert.ok(
            observations.some(({ code }) => code === scenario.code),
            scenario.code,
          );
        }
      }
      if (scenario.noWrite) assert.equal(evidence.writeRequests, 0);
      if (scenario.id === 'build-mismatch') {
        assert.equal(summary.coverage.executed, 0);
        assert.equal(summary.coverage.passed, 0);
        assert.equal(report.validation.data.evidence.length, 0);
      }
      const find = (kind, timing, observer = buyerRole) =>
        observations.find(
          (item) =>
            item.observationKind === kind &&
            item.timing === timing &&
            item.observer === observer,
        );
      if (scenario.amount !== undefined) {
        const serviceAmount = badService ? incorrectTotal : expectedTotal;
        const sign = requireSign(evidence, expectedFields, 201, serviceAmount);
        assert.equal(
          evidence.detail.length,
          1,
          'The client itself must fetch order detail',
        );
        const [detail] = evidence.detail;
        assert.ok(detail.index > sign.index);
        assert.equal(detail.amountMinor, serviceAmount);
        const displayed = find('value', 'after-action');
        assert.equal(displayed.expected, expectedTotal);
        assert.equal(displayed.actual, scenario.amount);
        assert.equal(displayed.observation, scenario.conclusion);
        assert.equal(find('availability', 'entry').actual, true);
        assert.equal(find('availability', 'after-action').actual, false);
        assert.equal(
          observations.find(
            ({ observationKind, observer, expected }) =>
              observationKind === 'availability' &&
              observer !== buyerRole &&
              expected === false,
          )?.actual,
          false,
        );
        assert.ok(
          observations.some(
            ({ observationKind, fields, observation }) =>
              observationKind === 'request' &&
              observation === 'passed' &&
              fields?.length === expectedFields.length &&
              expectedFields.every((field) => fields.includes(field)),
          ),
        );
      } else if (scenario.id === 'forbidden-field') {
        const sign = requireSign(evidence, forbiddenFields, 422, undefined);
        assert.deepEqual(sign.problem, {
          type: problemType,
          pointer: amountPointer,
        });
        assert.equal(evidence.successfulWrites, 0);
        assert.equal(evidence.detail.length, 0);
        assert.ok(
          observations.some(
            ({ observationKind, observation, fields, status }) =>
              observationKind === 'request' &&
              observation === 'failed' &&
              fields?.includes(amountField) &&
              status === 422,
          ),
        );
      } else if (scenario.id === 'unauthorized-action') {
        assert.ok(
          observations.some(
            ({
              observationKind,
              observer,
              timing,
              expected,
              actual,
              observation,
            }) =>
              observationKind === 'availability' &&
              observer !== buyerRole &&
              timing === 'entry' &&
              expected === false &&
              actual === true &&
              observation === 'failed',
          ),
        );
      } else if (scenario.id === 'missing-action') {
        const missing = find('availability', 'entry');
        assert.equal(missing.actual, false);
        assert.equal(missing.observation, 'failed');
      }
      return {
        ...summary,
        bindingDigest,
        gatewayRequests,
        exchange: evidence,
        observations,
      };
    } finally {
      await gateway.close();
    }
  });
}

async function run(directory) {
  const workspace = join(directory, 'workspace');
  try {
    await execute(process.execPath, [prepare, workspace], {
      cwd: root,
      timeout: 120000,
    });
  } catch {
    throw new Error('Unable to prepare the temporary client workspace');
  }
  const authFile = join(directory, 'auth.json');
  await writeFile(authFile, JSON.stringify(fixtureProfiles()), { mode: 0o600 });
  const assets = join(workspace, acceptanceDirectory);
  const [binding, template, acceptance, client] = await Promise.all([
    readJson(bindingFile),
    readJson(join(assets, 'client-binding.example.json')),
    readJson(join(assets, 'evidence-acceptance.json')),
    readJson(join(assets, 'interaction-acceptance.json')),
  ]);
  const direct = acceptance.data.flows.find(({ id }) => id === flow);
  const buyerRole = direct.steps.find(
    ({ occurrenceId }) => occurrenceId === occurrence.occurrenceId,
  ).actingRoleRef;
  const forbidden = acceptance.data.flows.find(({ derivation, steps }) => {
    const step = steps.at(-1);
    return (
      derivation?.rule === 'input.forbidden_field' &&
      step.route.path === orderPath &&
      step.assertions['$.errors[0].pointer'] === amountPointer
    );
  });
  assert.ok(
    forbidden,
    'Expected a dedicated direct-order forbidden-field acceptance flow',
  );
  const obligations = client.data.clientObligations.filter(
    ({ occurrence: ref }) =>
      ref.flowId === flow && ref.occurrenceId === occurrence.occurrenceId,
  );
  assert.ok(obligations.length > 0);
  const { build } = binding.data;
  const inputs = await Promise.all(
    cases.map(async (scenario) => ({
      ...scenario,
      binding: await caseBinding(directory, scenario, binding, template),
    })),
  );
  const results = {};
  for (const backend of ['node', 'python']) {
    const service = {};
    for (const probe of [
      'correct-purchase',
      'service-amount',
      'forbidden-field',
    ]) {
      service[probe] = await verifyService(
        backend,
        workspace,
        authFile,
        buyerRole,
        forbidden.id,
        probe,
      );
    }
    const browser = {};
    for (const scenario of inputs) {
      try {
        const result = await verifyClient(
          backend,
          workspace,
          authFile,
          buyerRole,
          scenario,
          scenario.binding,
          obligations,
          build,
        );
        browser[scenario.id] = {
          serviceRun:
            scenario.id === 'service-amount'
              ? 'service-amount'
              : 'correct-purchase',
          ...(scenario.id === 'forbidden-field' && {
            rejectionRun: 'forbidden-field',
          }),
          ...result,
        };
      } catch (error) {
        throw new Error(`${backend} ${scenario.id}: ${error.message}`);
      }
    }
    const original = browser['correct-purchase'];
    const changed = browser['changed-layout'];
    assert.notEqual(changed.bindingDigest, original.bindingDigest);
    assert.deepEqual(changed.observations, original.observations);
    results[backend] = { service, browser };
  }
  console.log(
    JSON.stringify(
      { occurrence, source: binding.source, build, results },
      null,
      2,
    ),
  );
}

const directory = await mkdtemp(join(tmpdir(), 'evidence-commodity-matrix-'));
try {
  await run(directory);
} catch (error) {
  console.error(error.stack);
  process.exitCode = 1;
} finally {
  await rm(directory, { recursive: true, force: true });
}
