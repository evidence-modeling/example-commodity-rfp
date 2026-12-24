import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { after, before, test } from 'node:test';

const root = resolve(import.meta.dirname, '..');
const script = join(import.meta.dirname, 'task-impact.mjs');
const implementation = '.evidence/delivery/implementation';
const manifestPath = `${implementation}/manifest.json`;
const planPath = `${implementation}/plan.json`;
const read = (dir, path) => JSON.parse(readFileSync(join(dir, path), 'utf8'));
const update = (dir, path, change) => {
  const value = read(dir, path);
  change(value);
  writeFileSync(join(dir, path), JSON.stringify(value));
};
const identities = calls => calls.map(({ flowId, occurrenceId }) => ({ flowId, occurrenceId }));
let temporary, inputs, reference;

before(() => {
  temporary = mkdtempSync(join(tmpdir(), 'task-impact-'));
  const generated = spawnSync(join(root, 'scripts/lifecycle-inputs'), [], {
    cwd: root, encoding: 'utf8', env: { ...process.env, TMPDIR: temporary },
  });
  assert.ifError(generated.error);
  assert.equal(generated.status, 0, generated.stderr);
  inputs = generated.stdout.split('\n')[0];
  reference = join(inputs, 'change-B/reference');
});
after(() => { if (temporary) rmSync(temporary, { recursive: true, force: true }); });

function run(role, dir = reference, ...flags) {
  const result = spawnSync(process.execPath, [script, role, '--root', dir, ...flags], {
    cwd: tmpdir(), encoding: 'utf8', maxBuffer: 4 * 1024 * 1024,
  });
  assert.ifError(result.error);
  return result;
}

function success(result) {
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stderr, '');
  return result.stdout;
}

function failure(result, pattern, status = 1) {
  assert.equal(result.status, status, result.stderr);
  assert.equal(result.stdout, '');
  assert.match(result.stderr, pattern);
}

function json(role, dir) {
  return JSON.parse(success(run(role, dir, '--json')));
}

function copy(t) {
  const copy = mkdtempSync(join(temporary, 'changed-'));
  cpSync(reference, copy, { recursive: true });
  t.after(() => rmSync(copy, { recursive: true, force: true }));
  return copy;
}

function atRef(dir, ref) {
  const [path, pointer] = ref.split('#/');
  return pointer.split('/').reduce((value, key) => value[key], read(dir, path));
}

test('role views reproduce actual scope without promoting verification-only tasks', () => {
  const impact = read(reference, 'impact.json');
  const plan = read(reference, planPath).data;
  const product = json('product');
  assert.deepEqual(product.summary.counts, { direct: 10, dependent: 15, 'verification-only': 3, 'regression-only': 0 });
  assert.deepEqual(product.apiDiff.changes, []);
  assert.equal(product.apiDiff.hasBreakingChanges, false);
  assert.match(product.apiDiff.interpretation, /不代表业务/);
  assert.equal(product.provenance.impact.sourceBinding, 'not-provided');
  assert.match(product.provenance.limitation, /不能证明比较所属版本/);
  for (const [role, responsibility] of [['product', null], ['backend', 'service'], ['frontend', 'client'], ['acceptance', 'verification']]) {
    const report = role === 'product' ? product : json(role);
    const selected = report.slices.flatMap(slice => slice.tasks);
    const expected = plan.tasks.filter(task => (!responsibility || task.responsibility === responsibility) &&
      impact.affectedTaskIds.includes(task.taskId));
    assert.deepEqual(new Set(selected.filter(task => task.affected).map(task => task.taskId)), new Set(expected.map(task => task.taskId)));
    const sign = report.slices.find(slice => slice.sliceKey === report.signing[0].sliceKey);
    assert.equal(sign.scope, 'direct');
    assert.equal(atRef(reference, sign.ref).sliceKey, sign.sliceKey);
    for (const task of sign.tasks) {
      const original = atRef(reference, task.ref);
      assert.ok(!responsibility || original.responsibility === responsibility);
      assert.deepEqual(task.requires.map(dep => atRef(reference, dep.ref).taskId), original.requires);
      assert.deepEqual(atRef(reference, task.occurrencesRef), original.occurrences);
      assert.ok(identities(task.primaryCalls).some(call => call.flowId === 'direct-order' && call.occurrenceId === 'direct-order#sign'));
    }
    for (const slice of report.slices.filter(slice => slice.scope === 'verification-only')) {
      assert.equal(slice.tasksAffected, false);
      assert.equal(slice.regressionCandidate, true);
      assert.ok(slice.tasks.every(task => !task.affected));
      assert.match(slice.evidenceReuseReason, /验证输入变化/);
    }
  }
  const productText = success(run('product'));
  assert.match(productText, /没有独立产品任务/);
  assert.match(productText, /不是业务裁决/);
  assert.match(productText, /旧证据可作历史对照，不可直接沿用/);
  const frontendText = success(run('frontend'));
  assert.match(frontendText, /不在客户端计算权限或状态/);
  assert.match(frontendText, /### 仅验证输入变化[\s\S]*复验索引/);
  assert.doesNotMatch(frontendText, /影响任务.*（服务|影响任务.*服务 `T/);
});

test('same card has separate signing entries, prerequisites and links without negative-case dump', () => {
  const acceptance = json('acceptance');
  const [quotation, direct] = acceptance.signing;
  assert.equal(quotation.sliceKey, direct.sliceKey);
  assert.equal(quotation.operationId, 'sign-from-proposal.quotationContractCommodityOrder');
  assert.equal(direct.operationId, 'signContractCommodityOrder');
  assert.deepEqual(quotation.prerequisites.map(call => call.occurrenceId), [
    'order-from-quotation-procurement-negotiation#quote', 'order-from-quotation#sign#discover',
  ]);
  assert.deepEqual(direct.prerequisites, []);
  assert.ok(quotation.forbiddenLinkRels.includes('ev:request-delivery'));
  assert.ok(direct.requiredLinkRels.includes('ev:request-delivery'));
  assert.match(quotation.retestFocus, /截止前和整点/);
  assert.match(direct.retestFocus, /不要套用报价截止/);
  for (const call of acceptance.signing) {
    assert.equal(atRef(reference, call.ref).route.operationId, call.operationId);
    assert.equal(atRef(reference, call.operationRef).path, call.path);
  }
  const markdown = success(run('acceptance'));
  assert.match(markdown, /ev:sign-commodity-order/);
  assert.match(markdown, /task-context\.mjs direct-order 'direct-order#sign' acceptance/);
  assert.doesNotMatch(markdown, /__neg__|__http__|input-forbidden-field/);
  assert.doesNotMatch(JSON.stringify(acceptance), /__neg__|__http__|input-forbidden-field/);
});

test('a prerequisite stays regression-only without a verification-input change', t => {
  const dir = copy(t);
  const slice = read(dir, manifestPath).data.slices.find(slice => slice.operations.some(op => op.operationId === 'openRfpInquiry'));
  update(dir, 'impact.json', impact => {
    impact.verificationChanged = impact.verificationChanged.filter(key => key !== slice.sliceKey);
  });
  const report = json('backend', dir);
  const entry = report.slices.find(row => row.sliceKey === slice.sliceKey);
  assert.equal(entry.scope, 'regression-only');
  assert.equal(entry.verificationInputChanged, false);
  assert.equal(entry.tasksAffected, false);
  assert.ok(entry.requiredBy.some(row => row.scope === 'direct'));
  assert.ok(entry.tasks.every(task => !task.affected));
});

test('operation-level API changes bind by both method and path, independently of business impact', t => {
  const dir = copy(t);
  update(dir, 'diff.json', diff => {
    diff.changes = [{ id: 'test-operation-finding', text: 'Operation-level example', level: 1, operation: 'POST', path: '/commodity-orders' }];
    diff.changelog = 'Operation-level example';
  });
  const report = json('product', dir);
  const change = report.apiDiff.changes[0];
  assert.deepEqual(change.operationIds, ['signContractCommodityOrder']);
  assert.deepEqual(change.sliceKeys, [report.signing[1].sliceKey]);
  assert.deepEqual(report.slices.filter(row => row.apiDiffRefs.includes(change.ref)).map(row => row.sliceKey), change.sliceKeys);
  assert.equal(report.summary.affectedTaskCount, 75);
});

test('incomparable, foreign or inconsistent comparison references fail without stdout', async t => {
  const probes = [
    ['unknown comparison', 'impact.json', impact => { impact.status = 'unknown'; }, /不可比/],
    ['foreign slice', 'impact.json', impact => { impact.direct[0].sliceKey = 'unknown-slice'; }, /impact\.direct: 未知引用/],
    ['foreign task', 'impact.json', impact => { impact.affectedTaskIds[0] = 'unknown-task'; }, /impact\.affectedTaskIds: 未知引用/],
    ['foreign asset', 'impact.json', impact => { impact.assetBytesChanged.push('release/unknown'); }, /impact\.assetBytesChanged: 未知引用/],
    ['omitted affected task', 'impact.json', impact => { impact.affectedTaskIds.pop(); }, /受影响切片任务不一致/],
    ['incomplete regression', 'impact.json', impact => { impact.regressionCandidates.pop(); }, /复验依赖闭包不一致/],
    ['missing OpenAPI result', 'diff.json', diff => { delete diff.changes; }, /缺失可比较的 OpenAPI 结果/],
    ['foreign OpenAPI operation', 'diff.json', diff => {
      diff.changes = [{ id: 'test-foreign', text: 'Foreign example', level: 1, operationId: 'unknownOperation' }];
    }, /diff\.json#\/changes\/0: 未知引用 unknownOperation/],
  ];
  for (const [name, path, mutate, error] of probes) await t.test(name, t => {
    const dir = copy(t);
    update(dir, path, mutate);
    failure(run('backend', dir, '--json'), error);
  });
});

test('missing cards and an actual earlier plan cannot be passed off as current', t => {
  const dir = copy(t);
  const card = read(dir, manifestPath).data.slices[0].file;
  unlinkSync(join(dir, implementation, card));
  failure(run('frontend', dir), /slices\/.*无法读取 \(ENOENT\)/);
  cpSync(join(reference, implementation, card), join(dir, implementation, card));
  cpSync(join(inputs, 'build-B/reference', planPath), join(dir, planPath));
  failure(run('product', dir), /plan\.json: 发布摘要不匹配/);
  failure(run('unknown', dir), /Usage:/, 2);
});
