import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';

const root = resolve(import.meta.dirname, '..');
const script = join(import.meta.dirname, 'task-context.mjs');
const implementation = '.evidence/delivery/implementation';
const planPath = `${implementation}/plan.json`;
const manifestPath = `${implementation}/manifest.json`;
const acceptancePath = '.evidence/acceptance/evidence-acceptance.json';
const openApiPath = '.evidence/delivery/release/openapi.json';
const direct = 'direct-order';
const quote = 'order-from-quotation';
const readStory = 'read.context-procurement-negotiation-459f1e9bae1c';
const derived = 'direct-order__http__sign__route.read.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__cache-conditional-get';
const readJson = (dir, path) => JSON.parse(readFileSync(join(dir, path), 'utf8'));

function run(flow, occurrence, role, ref) {
  const result = spawnSync(process.execPath, [script, flow, occurrence, role, ...(ref ? ['--root', ref] : [])],
    { cwd: tmpdir(), encoding: 'utf8' });
  assert.ifError(result.error);
  return result;
}

function success(flow, occurrence, role, ref) {
  const result = run(flow, occurrence, role, ref);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stderr, '');
  return result.stdout;
}

function failure(result, pattern, status = 1) {
  assert.equal(result.status, status, result.stderr);
  assert.equal(result.stdout, '');
  assert.match(result.stderr, pattern);
}

function resolveReference(markdown, prefix, dir = root) {
  const match = [...markdown.matchAll(/`([^`]+\.json)#(\/[^`]+)`/g)].find(([, path, pointer]) =>
    `${path}#${pointer}`.startsWith(prefix));
  assert.ok(match, `missing reference: ${prefix}`);
  const [, path, pointer] = match;
  return pointer.slice(1).split('/').reduce((value, key) => value[key], readJson(dir, path));
}

function makeReference(t, flow, occurrence) {
  const ref = mkdtempSync(join(tmpdir(), 'task-context-reference-'));
  t.after(() => rmSync(ref, { recursive: true, force: true }));
  const { data: { slices, occurrenceIndex } } = readJson(root, manifestPath);
  const [[, sliceIndex]] = occurrenceIndex.flows.find(row => row.id === flow).steps
    .filter(([index]) => occurrenceIndex.occurrenceIds[index] === occurrence);
  const card = `${implementation}/${slices[sliceIndex].file}`;
  const cards = slices.map(({ file }) => `${implementation}/${file}`);
  for (const path of [planPath, manifestPath, acceptancePath, openApiPath, ...cards]) {
    const target = join(ref, path);
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(join(root, path), target);
  }
  return { ref, card };
}

function rebindPlan(ref, mutate) {
  const plan = readJson(ref, planPath);
  mutate(plan);
  const bytes = JSON.stringify(plan);
  writeFileSync(join(ref, planPath), bytes);
  const manifest = readJson(ref, manifestPath);
  manifest.data.products['implementation.plan'].files['plan.json'] = `sha256:${createHash('sha256').update(bytes).digest('hex')}`;
  writeFileSync(join(ref, manifestPath), JSON.stringify(manifest));
}

test('signing projects distinct public content for the four roles', () => {
  const product = success(quote, `${quote}#sign`, 'product');
  const backend = success(quote, `${quote}#sign`, 'backend');
  const frontend = success(quote, `${quote}#sign`, 'frontend');
  const acceptance = success(quote, `${quote}#sign`, 'acceptance');
  for (const output of [product, backend, frontend, acceptance]) {
    assert.match(output, /sign-from-proposal\.quotationContractCommodityOrder/);
    assert.match(output, /proposeProposalQuotation.*ev:propose-quotation/);
    assert.match(output, /order-from-quotation#sign#discover.*readProposalQuotation/);
    assert.doesNotMatch(output, /signContractCommodityOrder|direct-order#sign/);
  }
  assert.match(product, /场景计算：.*15000/);
  assert.doesNotMatch(product, /## 请求与响应契约|## 测试输入/);
  assert.match(backend, /order\.quantity \* order\.unit_price_minor/);
  assert.match(backend, /quotes\.all.*order\.unit_price_minor/);
  assert.match(backend, /唯一性作用域.*parentEntityRefs/);
  assert.equal(resolveReference(backend, `${planPath}#/data/tasks/`).responsibility, 'service');
  assert.doesNotMatch(backend, /## 测试输入/);
  assert.match(frontend, /ev:sign-commodity-order/);
  assert.match(frontend, /不可提交：`total_amount_minor`/);
  assert.match(frontend, /场景不应返回链接：.*ev:request-payment/);
  assert.equal(resolveReference(frontend, `${planPath}#/data/tasks/`).responsibility, 'client');
  assert.doesNotMatch(frontend, /quotes\.all|"expected"/);
  const total = acceptance.split('\n').find(line => line.includes('"expected":15000'));
  const evidence = resolveReference(total, `${acceptancePath}#/data/obligations/`);
  assert.equal(evidence.assertion.target, '$["total_amount_minor"]');
  assert.equal(evidence.flowId, quote);
  assert.equal(evidence.occurrenceId, `${quote}#sign`);
  assert.match(acceptance, /派生检查[\s\S]+input-forbidden-field-total_amount_minor#reject/);
});

test('direct signing uses its own action, dependencies and expected amount', () => {
  const output = success(direct, `${direct}#sign`, 'acceptance');
  assert.match(output, /POST \/commodity-orders.*signContractCommodityOrder/);
  assert.match(output, /此调用未声明场景前置/);
  assert.match(output, /"expected":4500/);
  assert.match(output, /idempotency-replay#check/);
  assert.doesNotMatch(output, /order-from-quotation|proposeProposalQuotation|"expected":15000/);
  const backend = success(direct, `${direct}#sign`, 'backend');
  assert.match(backend, /幂等头 `Idempotency-Key`/);
  assert.match(backend, /共享能力的计划依赖（不是本调用的场景前置）/);
  assert.doesNotMatch(backend, /proposeProposalQuotation|ev:sign-commodity-order|quotes\.all/);
});

test('the same occurrence in another flow resolves to different acceptance evidence', () => {
  const occurrence = `${quote}#sign`;
  const output = success(readStory, occurrence, 'acceptance');
  const refs = readJson(root, acceptancePath).data.flows;
  const flowIndex = refs.findIndex(flow => flow.id === readStory);
  const step = resolveReference(output, `${acceptancePath}#/data/flows/${flowIndex}/steps/`);
  assert.equal(step.occurrenceId, occurrence);
  const evidence = resolveReference(output, `${acceptancePath}#/data/obligations/`);
  assert.equal(evidence.flowId, readStory);
});

test('a derived replay prefix is not confused with the target check', () => {
  const output = success(derived, `${direct}#sign`, 'acceptance');
  assert.match(output, /此调用是派生流程的前缀回放/);
  assert.doesNotMatch(output, /## 针对此调用的派生检查/);
  const evidence = resolveReference(output, `${acceptancePath}#/data/obligations/`);
  assert.equal(evidence.flowId, derived);
  assert.equal(evidence.occurrenceId, `${direct}#sign`);
});

test('invalid role, missing occurrence and mismatched flow do not fall back', () => {
  failure(run(direct, `${direct}#sign`, 'testing'), /用法/, 2);
  failure(run(direct, '', 'backend'), /用法/, 2);
  failure(run(direct, `${quote}#sign`, 'product'), /未知 flow \/ occurrence/);
  failure(run('unknown-story', `${direct}#sign`, 'frontend'), /未知 flow \/ occurrence/);
});

test('a packaged reference works without a checkout or private material, and missing cards fail', t => {
  const { ref, card } = makeReference(t, direct, `${direct}#sign`);
  const output = success(direct, `${direct}#sign`, 'acceptance', ref);
  assert.match(output, /"expected":4500/);
  assert.equal(resolveReference(output, `${card}#/data/cases/`, ref).flowId, direct);
  unlinkSync(join(ref, card));
  failure(run(direct, `${direct}#sign`, 'backend', ref), /slices\/.*无法读取 \(ENOENT\)/);
});

test('a different workspace policy fails even when its plan bytes are listed in the manifest', t => {
  const { ref } = makeReference(t, direct, `${direct}#sign`);
  rebindPlan(ref, plan => { plan.source.policyDigest = 'sha256:' + 'a'.repeat(64); });
  failure(run(direct, `${direct}#sign`, 'product', ref), /模型或策略版本不一致/);
});

test('same-version changes to a card or to the acceptance plan fail their release digest', t => {
  const { ref, card } = makeReference(t, direct, `${direct}#sign`);
  writeFileSync(join(ref, card), '\n', { flag: 'a' });
  failure(run(direct, `${direct}#sign`, 'frontend', ref), /slices\/.*发布摘要不匹配/);
  copyFileSync(join(root, card), join(ref, card));
  writeFileSync(join(ref, acceptancePath), '\n', { flag: 'a' });
  failure(run(direct, `${direct}#sign`, 'frontend', ref), /evidence-acceptance\.json: 发布摘要不匹配/);
});

test('an implementation role rejects a different OpenAPI export before emitting references', t => {
  const { ref } = makeReference(t, direct, `${direct}#sign`);
  writeFileSync(join(ref, openApiPath), '\n', { flag: 'a' });
  failure(run(direct, `${direct}#sign`, 'backend', ref), /openapi\.json: 发布摘要不匹配/);
});

test('an unresolved item is shown only for the operation it cites', t => {
  const { ref } = makeReference(t, direct, `${direct}#sign`);
  rebindPlan(ref, plan => {
    plan.data.gaps.push(
      { kind: 'unsupported', message: 'Direct action gap', refs: ['signContractCommodityOrder'] },
      { kind: 'unsupported', message: 'Other action gap', refs: ['sign-from-proposal.quotationContractCommodityOrder'] },
    );
  });
  const output = success(direct, `${direct}#sign`, 'product', ref);
  assert.match(output, /Direct action gap/);
  assert.doesNotMatch(output, /Other action gap/);
  assert.deepEqual(resolveReference(output, `${planPath}#/data/gaps/`, ref).refs, ['signContractCommodityOrder']);
});

test('same-version plan that names the wrong operation does not return a different call', t => {
  const { ref } = makeReference(t, direct, `${direct}#sign`);
  rebindPlan(ref, plan => {
    const task = plan.data.tasks.find(task => task.responsibility === 'service' &&
      task.occurrences.some(call => call.flowId === direct && call.occurrenceId === `${direct}#sign`));
    task.operationRefs = ['sign-from-proposal.quotationContractCommodityOrder'];
  });
  failure(run(direct, `${direct}#sign`, 'backend', ref), /操作或场景前置不一致/);
});
