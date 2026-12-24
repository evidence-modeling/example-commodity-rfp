#!/usr/bin/env node
/**
 * Deterministic preflight for E12's frozen inputs and coverage contract.
 * It intentionally does not start the application, read candidate code, or run a grader.
 */
import { createHash } from 'node:crypto';
import { readFileSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../../..');
const dir = resolve(root, 'docs/experiment/lifecycle/complex');
const manifestPath = resolve(dir, 'input-manifest.json');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const errors = [];

function sha256(path) {
  return createHash('sha256').update(readFileSync(path)).digest('hex');
}
function assert(condition, message) {
  if (!condition) errors.push(message);
}
function readPackage(name) {
  const path = resolve(dir, name);
  try {
    statSync(path);
    return readFileSync(path, 'utf8');
  } catch {
    errors.push(`missing package file: ${name}`);
    return '';
  }
}

assert(manifest.experiment === 'E12-complex', 'manifest experiment must be E12-complex');
assert(manifest.schema === 1, 'manifest schema must be 1');
for (const [name, revision] of Object.entries(manifest.frozenCommits ?? {})) {
  const result = spawnSync('git', ['cat-file', '-e', `${revision}^{commit}`], { cwd: root });
  assert(result.status === 0, `missing frozen commit ${name}: ${revision}`);
}
for (const entry of manifest.sourceFiles ?? []) {
  const path = resolve(root, entry.path);
  try {
    const actual = sha256(path);
    assert(actual === entry.sha256, `hash mismatch ${entry.path}: expected ${entry.sha256}, got ${actual}`);
  } catch {
    errors.push(`missing manifest source: ${entry.path}`);
  }
}
assert(Array.isArray(manifest.forbiddenGlobs) && manifest.forbiddenGlobs.length > 0, 'manifest must declare forbidden globs');

const brief = readPackage('brief.md');
const matrix = readPackage('acceptance-matrix.md');
const aggregates = ['inquiry', 'quotation', 'order', 'payment', 'delivery', 'invoice'];
const facts = [
  'fact:historical', 'fact:current', 'fact:pending', 'fact:approved', 'fact:rejected',
  'fact:withdrawn', 'fact:expired', 'fact:paid', 'fact:partial', 'fact:issued'
];
const actions = ['action:visible', 'action:hidden', 'action:disabled', 'action:executable', 'action:guard-rejected'];
for (const token of [...aggregates, ...facts, ...actions]) {
  assert(brief.includes(token), `brief missing required coverage token: ${token}`);
  assert(matrix.includes(token), `acceptance matrix missing required coverage token: ${token}`);
}
for (const id of Array.from({ length: 12 }, (_, index) => `I12-F${String(index + 1).padStart(2, '0')}`)) {
  assert(matrix.includes(id), `acceptance matrix missing scenario: ${id}`);
}
for (const phrase of ['A（规格组）', 'B（契约影响组）', 'Round 1', 'Round 2', 'product', 'backend', 'frontend', 'acceptance', 'Cost-to-Green', 'Green', '反馈']) {
  assert(brief.includes(phrase) || readPackage('isolation-replay.md').includes(phrase) || readPackage('metrics.md').includes(phrase), `package missing protocol phrase: ${phrase}`);
}

if (errors.length) {
  for (const error of errors) console.error(`E12 verify: ${error}`);
  process.exitCode = 1;
} else {
  const output = {
    experiment: manifest.experiment,
    manifestSha256: sha256(manifestPath),
    frozenCommits: manifest.frozenCommits,
    sourceFiles: manifest.sourceFiles.map(({ path, sha256: hash }) => ({ path, sha256: hash })),
    coverage: { aggregates, facts, actions, scenarios: 12 },
    status: 'ok'
  };
  console.log(JSON.stringify(output, null, 2));
}
