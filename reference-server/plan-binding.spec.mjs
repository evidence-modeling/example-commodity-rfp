import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';

const planPath =
  'examples/commodity-rfp/.evidence/acceptance/evidence-acceptance.json';
const nodeServer = 'examples/commodity-rfp/reference-server/server.mjs';
const pythonServer = 'examples/commodity-rfp/reference-server-py/server.py';
const files = [
  nodeServer,
  pythonServer,
  'tools/examples/hal-http.mjs',
  planPath,
  'examples/commodity-rfp/.evidence/delivery/implementation/manifest.json',
  'examples/commodity-rfp/.evidence/delivery/implementation/domain-resources.json',
  'examples/commodity-rfp/.evidence/delivery/release/openapi.json',
];
const root = new URL('../../../', import.meta.url);

function assertStartup(t, changePlan, rejection) {
  const fixture = mkdtempSync(join(tmpdir(), 'commodity-rfp-plan-'));
  t.after(() => rmSync(fixture, { recursive: true, force: true }));
  for (const file of files) {
    const target = join(fixture, file);
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(new URL(file, root), target);
  }
  if (changePlan) {
    const file = join(fixture, planPath);
    writeFileSync(file, changePlan(JSON.parse(readFileSync(file, 'utf8'))));
  }

  // Loading each entry point runs startup validation before the server can bind.
  const commands = [
    [
      process.execPath,
      '--input-type=module',
      '--eval',
      'await import(process.argv[1])',
      pathToFileURL(join(fixture, nodeServer)).href,
    ],
    [
      process.env.PYTHON ?? 'python3',
      '-B',
      '-c',
      'import runpy, sys; runpy.run_path(sys.argv[1])',
      join(fixture, pythonServer),
    ],
  ];
  for (const [command, ...args] of commands) {
    const { status, signal, error, stderr } = spawnSync(command, args, {
      cwd: fixture,
      encoding: 'utf8',
      timeout: 5000,
    });
    assert.ifError(error);
    assert.equal(signal, null, stderr);
    assert.equal(status, rejection ? 1 : 0, stderr);
    if (rejection) assert.match(stderr, rejection);
  }
}

test('both reference servers load the published plan', (t) => {
  assertStartup(t);
});

test('both reference servers accept the same plan with reordered keys and whitespace', (t) => {
  assertStartup(t, (plan) =>
    JSON.stringify(
      plan,
      (_, value) =>
        value && typeof value === 'object' && !Array.isArray(value)
          ? Object.fromEntries(Object.entries(value).reverse())
          : value,
      4,
    ),
  );
});

test('both reference servers require a full export of legacy plans', (t) => {
  assertStartup(t, (plan) => {
    delete plan.data.examples;
    plan.data.exampleValues = {};
    return JSON.stringify(plan);
  }, /run a full evidence export/);
});

test('both reference servers reject a plan with another source identity', (t) => {
  assertStartup(
    t,
    (plan) => {
      plan.source.modelId = plan.data.modelId = 'unrelated-rfp';
      plan.source.modelDigest = `sha256:${'a'.repeat(64)}`;
      return JSON.stringify(plan);
    },
    /source identity differs from ImplementationManifest/,
  );
});

test('both reference servers reject tampered settings with the original source identity', (t) => {
  assertStartup(
    t,
    (plan) => {
      plan.data.execution.auth.roleHeader = 'X-Tampered-Role';
      return JSON.stringify(plan);
    },
    /plan digest differs from ImplementationManifest/,
  );
});
