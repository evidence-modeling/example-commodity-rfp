import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';

const implementation = '.evidence/delivery/implementation';
const paths = {
  impact: 'impact.json', diff: 'diff.json', manifest: `${implementation}/manifest.json`,
  plan: `${implementation}/plan.json`, acceptance: '.evidence/acceptance/evidence-acceptance.json',
  api: '.evidence/delivery/release/openapi.json',
};
const roles = {
  product: { label: '产品', responsibility: null, action: '核对范围与产品验收；计划没有独立产品任务，任务索引用于移交，不是产品实现指派。' },
  backend: { label: '后端', responsibility: 'service', action: '只在受影响项检查实现改动；核对服务端写入、时钟、已存期限以及待办/详情与拒绝提交的边界。' },
  frontend: { label: '前端', responsibility: 'client', action: '只在受影响项检查界面改动；按返回的期限和动作展示、排序及导航，不在客户端计算权限或状态。' },
  acceptance: { label: '验收', responsibility: 'verification', action: '分别复跑新旧凭证、截止瞬间及前后、拒绝路径和不变项；未执行不等于通过。' },
};
const scopes = {
  direct: '直接变化', dependent: '依赖检查', 'verification-only': '仅验证输入变化', 'regression-only': '仅回归前置',
};
const responsibilities = { service: '服务', client: '客户端', verification: '验收' };
const signingCalls = [
  ['按报价签约', 'order-from-quotation', 'order-from-quotation#sign', 'sign-from-proposal.quotationContractCommodityOrder',
    '按已存截止值复验截止前和整点，核对超时后历史保留、动作消失及旧链接提交被拒绝。'],
  ['直签', 'direct-order', 'direct-order#sign', 'signContractCommodityOrder',
    '复验直签原入口、回执与权限；不要套用报价截止或按报价签约的链接断言。'],
];
const evidenceReason = {
  direct: '能力语义变化，旧运行不能覆盖新语义。',
  dependent: '上游能力变化，旧运行不能证明新组合仍兼容。',
  'verification-only': '验证输入变化，旧运行不能满足当前验证依据。',
  'regression-only': '该能力用于本轮复验前置，旧运行不能证明本轮前置已成立。',
};
const reuse = '旧证据可作历史对照，不可直接沿用为本轮通过；应按本轮同版契约和适用数据（含新旧凭证）复验。';
const businessBoundary = '这是切片与任务的复验导航，不是业务裁决、逐调用变更结论或运行通过记录。';
const digest = bytes => `sha256:${createHash('sha256').update(bytes).digest('hex')}`;
const isDigest = value => /^sha256:[0-9a-f]{64}$/.test(value ?? '');
const callKey = (flowId, occurrenceId) => JSON.stringify([flowId, occurrenceId]);
const routeKey = (path, method) => JSON.stringify([path, method.toUpperCase()]);

function requireThat(condition, message) {
  if (!condition) throw new Error(message);
}

function array(value, label) {
  requireThat(Array.isArray(value), `${label}: 缺失或不是数组`);
  return value;
}

function indexBy(rows, key, label) {
  const result = new Map();
  for (const row of array(rows, label)) {
    const id = key(row);
    requireThat(typeof id === 'string' && id && !result.has(id), `${label}: 缺失或重复引用 ${id}`);
    result.set(id, row);
  }
  return result;
}

function lookup(map, key, label) {
  requireThat(map.has(key), `${label}: 未知引用 ${key}`);
  return map.get(key);
}

const sameMembers = (a, b) => a.size === b.size && [...a.keys()].every(key => b.has(key));

function project(root, role) {
  const inputDigests = {};
  function read(path, expected) {
    let bytes;
    try {
      bytes = readFileSync(resolve(root, path));
    } catch (error) {
      throw new Error(`${path}: 无法读取 (${error.code})`);
    }
    const actual = digest(bytes);
    requireThat(expected === undefined || actual === expected, `${path}: 发布摘要不匹配`);
    if (expected === undefined) inputDigests[path] = actual;
    try {
      return JSON.parse(bytes);
    } catch {
      throw new Error(`${path}: 无效 JSON`);
    }
  }

  function artifact(path, kind, expected) {
    const value = read(path, expected);
    requireThat(value?.kind === kind && value.source && value.data, `${path}: 不是 ${kind} 发布物`);
    return value;
  }

  const impact = read(paths.impact);
  requireThat(impact?.status === 'comparable', 'impact.json: 比较结果不可比');
  const diff = read(paths.diff);
  requireThat(diff && Array.isArray(diff.changes) && typeof diff.hasBreakingChanges === 'boolean' &&
    typeof diff.changelog === 'string', 'diff.json: 缺失可比较的 OpenAPI 结果');
  const { source, data: manifest } = artifact(paths.manifest, 'ImplementationManifest');
  const planDigest = manifest.products?.['implementation.plan']?.files?.['plan.json'];
  requireThat(isDigest(planDigest) && isDigest(manifest.planDigest) && isDigest(manifest.openApi?.byteDigest) &&
    manifest.openApi.file === 'openapi.json' && manifest.openApiBase === 'release-root',
  `${paths.manifest}: 缺少计划、验收或 OpenAPI 摘要`);
  const plan = artifact(paths.plan, 'ImplementationPlan', planDigest);
  const acceptance = artifact(paths.acceptance, 'AcceptancePlan', manifest.planDigest);
  const api = read(paths.api, manifest.openApi.byteDigest);
  requireThat(source.kind === 'workspace' && source.modelId && isDigest(source.modelDigest) && isDigest(source.policyDigest) &&
    isDeepStrictEqual(source, plan.source) && isDeepStrictEqual(source, acceptance.source) &&
    array(plan.data.sources, 'plan.sources').some(ref => ref.kind === 'model' && ref.ref === source.modelId && ref.digest === source.modelDigest) &&
    plan.data.sources.some(ref => ref.kind === 'acceptance' && ref.ref === source.modelId && ref.digest === manifest.planDigest),
  '清单、实现计划和验收依据的模型或策略版本不一致');

  const slices = indexBy(manifest.slices, row => row?.sliceKey, 'manifest.slices');
  const plannedSlices = indexBy(plan.data.sliceKeys, key => key, 'plan.sliceKeys');
  requireThat(sameMembers(slices, plannedSlices), '实现计划与清单的切片引用不一致');
  const manifestOrder = [...slices.values()];
  const tasks = indexBy(array(plan.data.tasks, 'plan.tasks').map((task, index) => ({
    ...task, ref: `${paths.plan}#/data/tasks/${index}`,
  })), task => task.taskId, 'plan.tasks');
  const assetPaths = new Set([
    ...Object.values(manifest.products).flatMap(({ base, files }) => Object.keys(files).map(file => `${base}/${file}`)),
    ...Object.values(manifest.shared).map(({ file }) => `implementation/${file}`),
    ...manifestOrder.map(({ file }) => `implementation/${file}`),
    `release/${manifest.openApi.file}`,
  ]);
  const direct = indexBy(impact.direct, row => row?.sliceKey, 'impact.direct');
  for (const { sliceKey, reason } of direct.values()) {
    requireThat(reason !== 'removed', `impact.direct: ${sliceKey} 已删除，仅有目标发布，无法复核旧版引用`);
    requireThat(reason === 'added' || reason === 'semantic-change', `impact.direct: 未知原因 ${reason}`);
    lookup(slices, sliceKey, 'impact.direct');
  }
  function knownRefs(field, known) {
    const keys = indexBy(impact[field], id => id, `impact.${field}`);
    for (const id of keys.keys()) requireThat(known.has(id), `impact.${field}: 未知引用 ${id}`);
    return keys;
  }
  const dependents = knownRefs('dependents', slices);
  const verificationChanged = knownRefs('verificationChanged', slices);
  const regressionCandidates = knownRefs('regressionCandidates', slices);
  const byteChanged = knownRefs('byteChanged', slices);
  const assetBytesChanged = knownRefs('assetBytesChanged', assetPaths);
  const affectedTaskIds = knownRefs('affectedTaskIds', tasks);
  requireThat([...dependents.keys()].every(key => !direct.has(key)), 'impact: 直接变化与依赖方重叠');
  const affected = new Set([...direct.keys(), ...dependents.keys()]);
  const expectedAffectedTasks = new Set();
  const expectedRegression = new Set([...affected, ...verificationChanged.keys()]);
  const requiredBy = new Map();
  for (const key of expectedRegression) {
    for (const prerequisite of array(slices.get(key).dependsOn, `${key}.dependsOn`)) {
      lookup(slices, prerequisite, `${key}.dependsOn`);
      expectedRegression.add(prerequisite);
      if (!requiredBy.has(prerequisite)) requiredBy.set(prerequisite, []);
      requiredBy.get(prerequisite).push(key);
    }
  }
  requireThat(sameMembers(expectedRegression, regressionCandidates), 'impact.regressionCandidates: 与目标发布的复验依赖闭包不一致');

  const operationById = new Map();
  const operationByRoute = new Map();
  const operationsByPath = new Map();
  const assignedTasks = new Set();
  for (const [sliceIndex, slice] of manifestOrder.entries()) {
    const { sliceKey, file, byteDigest, semanticDigest, dependsOn, taskIds, operations } = slice;
    const path = `${implementation}/${file}`;
    requireThat(/^[\w.-]+$/.test(sliceKey) && file === `slices/${sliceKey}.json` &&
      isDigest(byteDigest) && isDigest(semanticDigest) && isDigest(slice.verificationDigest),
    `${paths.manifest}: 能力卡路径或摘要无效 ${sliceKey}`);
    const card = artifact(path, 'ImplementationSlice', byteDigest);
    requireThat(card.source.kind === 'model' && card.source.modelId === source.modelId &&
      card.source.contentDigest === semanticDigest && card.data.sliceKey === sliceKey &&
      isDeepStrictEqual(card.data.dependsOn, dependsOn), `${path}: 能力卡与清单版本不一致`);
    for (const dependency of array(dependsOn, `${sliceKey}.dependsOn`)) {
      lookup(slices, dependency, `${sliceKey}.dependsOn`);
      // The baseline graph is unavailable. Only dependencies provable in the target can be checked.
      requireThat(!affected.has(dependency) || affected.has(sliceKey), `impact.dependents: 缺少目标依赖方 ${sliceKey}`);
    }
    const scope = direct.has(sliceKey) ? 'direct' : dependents.has(sliceKey) ? 'dependent' :
      verificationChanged.has(sliceKey) ? 'verification-only' : regressionCandidates.has(sliceKey) ? 'regression-only' : null;
    Object.assign(slice, { scope, index: sliceIndex, ref: `${paths.manifest}#/data/slices/${sliceIndex}`, cardRef: path, calls: [] });
    for (const [operationIndex, operation] of array(operations, `${sliceKey}.operations`).entries()) {
      const { operationId, routeId, method, path: routePath, pointer } = operation;
      const binding = card.data.operations?.[operationIndex];
      const route = api.paths?.[routePath]?.[method?.toLowerCase()];
      requireThat(binding?.operationId === operationId && binding?.routeId === routeId &&
        binding?.method === method && binding?.path === routePath && binding?.pointer === pointer &&
        route?.operationId === operationId && !operationById.has(operationId),
      `${path}: 能力卡操作未唯一绑定到 OpenAPI ${operationId}`);
      Object.assign(operation, { sliceKey, ref: `${path}#/data/operations/${operationIndex}`, apiRef: `${paths.api}${pointer}` });
      operationById.set(operationId, operation);
      operationByRoute.set(routeKey(routePath, method), operation);
      if (!operationsByPath.has(routePath)) operationsByPath.set(routePath, []);
      operationsByPath.get(routePath).push(operation);
    }
    for (const taskId of array(taskIds, `${sliceKey}.taskIds`)) {
      const task = lookup(tasks, taskId, `${sliceKey}.taskIds`);
      requireThat(task.sliceKey === sliceKey && Object.hasOwn(responsibilities, task.responsibility) && !assignedTasks.has(taskId),
        `计划与清单的任务归属不一致：${taskId}`);
      assignedTasks.add(taskId);
      if (affected.has(sliceKey)) expectedAffectedTasks.add(taskId);
    }
  }
  requireThat(sameMembers(assignedTasks, tasks), '清单未分派实现计划中的全部任务');
  requireThat(sameMembers(expectedAffectedTasks, affectedTaskIds), 'impact.affectedTaskIds: 与目标发布的受影响切片任务不一致');

  const calls = new Map();
  const occurrenceIndex = manifest.occurrenceIndex;
  const indexedFlows = indexBy(occurrenceIndex?.flows, flow => flow?.id, 'manifest.occurrenceIndex.flows');
  const seenFlows = indexBy(acceptance.data.flows, flow => flow?.id, 'acceptance.flows');
  requireThat(sameMembers(indexedFlows, seenFlows), '清单与验收依据的场景引用不一致');
  for (const [flowIndex, flow] of acceptance.data.flows.entries()) {
    const indexed = indexedFlows.get(flow.id);
    const steps = indexBy(indexed.steps, row => occurrenceIndex.occurrenceIds[row?.[0]], `${flow.id}.manifest.steps`);
    const accepted = indexBy(flow.steps, step => step?.occurrenceId, `${flow.id}.acceptance.steps`);
    requireThat(sameMembers(steps, accepted), `清单与验收依据的调用引用不一致：${flow.id}`);
    for (const [stepIndex, step] of flow.steps.entries()) {
      const [, sliceIndex, , operationIndex] = steps.get(step.occurrenceId);
      const slice = manifestOrder[sliceIndex];
      const operation = slice?.operations[operationIndex];
      const { route } = step;
      requireThat(operation && route?.id === operation.routeId && route.operationId === operation.operationId &&
        route.path === operation.path && route.method === operation.method, `能力卡操作与验收调用不一致：${flow.id} / ${step.occurrenceId}`);
      const key = callKey(flow.id, step.occurrenceId);
      const call = {
        flowId: flow.id, occurrenceId: step.occurrenceId, operationId: operation.operationId, sliceKey: slice.sliceKey,
        ref: `${paths.acceptance}#/data/flows/${flowIndex}/steps/${stepIndex}`,
        authored: flow.origin === 'authored', stepIndex, step,
      };
      calls.set(key, call);
      slice.calls.push(call);
    }
  }
  for (const call of calls.values()) {
    call.prerequisites = array(call.step.dependencies, `${call.flowId}/${call.occurrenceId}.dependencies`).map(id => {
      const prerequisite = lookup(calls, callKey(call.flowId, id), '场景前置');
      requireThat(prerequisite.stepIndex < call.stepIndex, `场景前置未指向先行调用：${call.flowId} / ${id}`);
      return callRef(prerequisite);
    });
  }
  for (const task of tasks.values()) {
    for (const dependencyId of array(task.requires, `${task.taskId}.requires`)) lookup(tasks, dependencyId, `${task.taskId}.requires`);
    const operations = indexBy(task.operationRefs, id => id, `${task.taskId}.operationRefs`);
    for (const operationId of operations.keys()) {
      requireThat(lookup(operationById, operationId, '任务操作').sliceKey === task.sliceKey,
        `任务操作与切片不一致：${task.taskId} / ${operationId}`);
    }
    const occurrences = indexBy(task.occurrences, ref => callKey(ref?.flowId, ref?.occurrenceId), `${task.taskId}.occurrences`);
    task.calls = [...occurrences.keys()].map(key => {
      const call = lookup(calls, key, `${task.taskId}.occurrences`);
      requireThat(call.sliceKey === task.sliceKey && operations.has(call.operationId), `任务操作与调用不一致：${task.taskId} / ${key}`);
      return call;
    });
    for (const { occurrence, requires } of array(task.scenarioPrerequisites, `${task.taskId}.scenarioPrerequisites`)) {
      const key = callKey(occurrence?.flowId, occurrence?.occurrenceId);
      requireThat(occurrences.has(key) && isDeepStrictEqual(requires,
        calls.get(key).prerequisites.map(({ flowId, occurrenceId }) => ({ flowId, occurrenceId }))),
      `任务场景前置引用不一致：${task.taskId} / ${key}`);
    }
  }

  const apiChangesBySlice = new Map();
  const apiChanges = diff.changes.map((change, index) => {
    const ref = `${paths.diff}#/changes/${index}`;
    requireThat(change && typeof change.id === 'string' && typeof change.text === 'string' && [1, 2, 3].includes(change.level),
      `${ref}: 无效的 OpenAPI 变化`);
    const { operationId, path, operation: method } = change;
    const byId = operationId ? lookup(operationById, operationId, ref) : undefined;
    const byRoute = path && method ? lookup(operationByRoute, routeKey(path, method), ref) : undefined;
    const mapping = byId ?? byRoute;
    requireThat((!byId || !byRoute || byId === byRoute) &&
      (!mapping || ((!path || path === mapping.path) && (!method || method.toUpperCase() === mapping.method.toUpperCase()))) &&
      (mapping || (!method && (!path || Object.hasOwn(api.paths, path)))), `${ref}: OpenAPI 操作引用不一致`);
    const operations = mapping ? [mapping] : (operationsByPath.get(path) ?? []);
    const sliceKeys = [...new Set(operations.map(operation => operation.sliceKey))];
    for (const sliceKey of sliceKeys) {
      if (!apiChangesBySlice.has(sliceKey)) apiChangesBySlice.set(sliceKey, []);
      apiChangesBySlice.get(sliceKey).push(ref);
    }
    return { ref, id: change.id, level: change.level, operationIds: operations.map(op => op.operationId), sliceKeys };
  });
  requireThat(diff.hasBreakingChanges === apiChanges.some(change => change.level >= 2),
    'diff.json: hasBreakingChanges 与变化条目不一致');

  const responsibility = roles[role].responsibility;
  const scopeOf = key => slices.get(key).scope;
  const taskRef = task => ({ taskId: task.taskId, responsibility: task.responsibility, sliceKey: task.sliceKey, ref: task.ref,
    affected: affectedTaskIds.has(task.taskId), scope: scopeOf(task.sliceKey) });
  const rows = manifestOrder.filter(slice => slice.scope || apiChangesBySlice.has(slice.sliceKey)).map(slice => {
    const { sliceKey, scope } = slice;
    const selected = slice.taskIds.map(id => tasks.get(id)).filter(task => !responsibility || task.responsibility === responsibility);
    const tasksAffected = affected.has(sliceKey);
    const reason = scope === 'direct' ? direct.get(sliceKey).reason : scope === 'dependent' ? 'downstream-of-change' :
      scope === 'verification-only' ? 'verification-input-changed' : scope === 'regression-only' ? 'prerequisite-for-retest' : 'api-diff-only';
    return {
      sliceKey, scope, reason, index: slice.index, ref: slice.ref, cardRef: slice.cardRef, tasksAffected,
      verificationInputChanged: verificationChanged.has(sliceKey), cardBytesChanged: byteChanged.has(sliceKey),
      regressionCandidate: regressionCandidates.has(sliceKey), evidenceReuse: 'rerun-required',
      evidenceReuseReason: evidenceReason[scope] ?? 'API 发现需按当前接口核对，不能据旧运行裁定。',
      apiDiffRefs: apiChangesBySlice.get(sliceKey) ?? [],
      dependsOn: slice.dependsOn.map(key => ({ sliceKey: key, scope: scopeOf(key), ref: slices.get(key).ref })),
      requiredBy: (requiredBy.get(sliceKey) ?? []).map(key => ({ sliceKey: key, scope: scopeOf(key), ref: slices.get(key).ref })),
      operations: slice.operations.map(({ operationId, method, path, ref, apiRef }) => ({ operationId, method, path, ref, apiRef })),
      primaryCalls: slice.calls.filter(call => call.authored).map(completedCallRef),
      derivedCallCount: slice.calls.filter(call => !call.authored).length,
      tasks: selected.map(task => ({
        ...taskRef(task), objective: task.objective, operationRefs: task.operationRefs,
        requires: task.requires.map(id => taskRef(tasks.get(id))),
        primaryCalls: task.calls.filter(call => call.authored).map(callRef),
        callCount: task.calls.length, occurrencesRef: `${task.ref}/occurrences`,
      })),
    };
  });
  const signing = signingCalls.map(([label, flowId, occurrenceId, operationId, retestFocus]) => {
    const call = lookup(calls, callKey(flowId, occurrenceId), '签约调用');
    requireThat(call.authored && call.operationId === operationId, `签约调用与发布操作不一致：${flowId} / ${occurrenceId}`);
    const operation = operationById.get(operationId);
    return { label, ...completedCallRef(call), sliceKey: call.sliceKey, scope: scopeOf(call.sliceKey),
      method: operation.method, path: operation.path, operationRef: operation.ref, status: call.step.status, retestFocus,
      requiredLinkRels: call.step.requiredLinkRels, forbiddenLinkRels: call.step.forbiddenLinkRels,
      taskContextCommand: `node scripts/task-context.mjs ${flowId} '${occurrenceId}' ${role} --root "$ref"`,
    };
  });
  requireThat(signing[0].sliceKey === signing[1].sliceKey, '两种签约未绑定到同一张能力卡');
  const counts = Object.fromEntries(Object.keys(scopes).map(scope => [scope, rows.filter(row => row.scope === scope).length]));
  return {
    role,
    publication: { ...source, manifestRef: paths.manifest,
      digests: { manifest: inputDigests[paths.manifest], plan: planDigest, acceptance: manifest.planDigest, openApi: manifest.openApi.byteDigest } },
    provenance: {
      impact: { ref: paths.impact, digest: inputDigests[paths.impact], status: impact.status, sourceBinding: 'not-provided' },
      diff: { ref: paths.diff, digest: inputDigests[paths.diff], sourceBinding: 'not-provided' },
      limitation: '只校验目标发布与引用；impact/diff 未记录来源摘要，也无基准发布，不能证明比较所属版本。输入摘要仅供重放时核对，不是来源证明。',
    },
    apiDiff: { hasBreakingChanges: diff.hasBreakingChanges, changeCount: apiChanges.length, changes: apiChanges,
      interpretation: '空 API diff 不代表业务行为、链接、期限或验收输入不变。' },
    summary: { counts, totalSlices: slices.size, affectedTaskCount: affectedTaskIds.size,
      roleAffectedTaskCount: rows.reduce((n, row) => n + row.tasks.filter(task => task.affected).length, 0),
      verificationChangedCount: verificationChanged.size, cardByteChangedSliceKeys: [...byteChanged.keys()],
      assetBytesChangedCount: assetBytesChanged.size, businessBoundary, evidenceReuse: reuse },
    slices: rows,
    signing,
  };
}

function callRef({ flowId, occurrenceId, operationId, ref }) {
  return { flowId, occurrenceId, operationId, ref };
}

function completedCallRef(call) {
  return { ...callRef(call), navigation: call.step.navigation, prerequisites: call.prerequisites };
}

function code(value) {
  const text = String(value).replace(/[\r\n]+/g, ' ');
  const delimiter = '`'.repeat(1 + Math.max(0, ...[...text.matchAll(/`+/g)].map(match => match[0].length)));
  return text.startsWith('`') || text.endsWith('`') ? `${delimiter} ${text} ${delimiter}` : `${delimiter}${text}${delimiter}`;
}

const listed = values => values.map(code).join('、') || '无';
const taskIndex = ref => `T${ref.split('/').at(-1)}`;
const discovery = navigation => navigation.kind === 'follow-hal' ? `跟随 ${code(navigation.fromStepRef)} 的 ${code(navigation.rel)}` :
  navigation.kind === 'follow-location' ? `跟随 ${code(navigation.fromStepRef)} 的 Location` : `入口 ${code(navigation.path)}`;

function render(report) {
  const { role, publication, provenance, apiDiff, summary, slices, signing } = report;
  const lines = [
    `# ${roles[role].label} · 变化与复验交接`, '',
    `- ${roles[role].action}`, `- ${summary.businessBoundary} ${summary.evidenceReuse}`,
    `- 目标：${code(publication.modelId)} · 模型 ${code(publication.modelDigest)} · 策略 ${code(publication.policyDigest)}。`,
    `- ${provenance.limitation}`, `- OpenAPI：${apiDiff.changeCount} 条发现，${apiDiff.hasBreakingChanges ? '含' : '未报告'}破坏性变更。${apiDiff.interpretation}`,
    `- 范围：${Object.entries(summary.counts).map(([scope, count]) => `${scopes[scope]} ${count}`).join(' · ')}；受影响任务 ${summary.affectedTaskCount}（${role === 'product' ? '移交索引' : '本岗'} ${summary.roleAffectedTaskCount}）。`,
    '', '## 同一张能力卡，两种签约',
    '- 能力卡直接变化不等于两项操作都变更；发现链接不代表付款前可执行交付/开票。',
  ];
  for (const call of signing) {
    lines.push(`- **${call.label}**：${code(call.flowId)} / ${code(call.occurrenceId)} · ${code(`${call.method} ${call.path}`)} · ${code(call.operationId)}。`,
      `  - ${discovery(call.navigation)}；场景前置 ${listed(call.prerequisites.map(({ occurrenceId }) => occurrenceId))}；HTTP ${call.status}。`,
      `  - 应有链接 ${listed(call.requiredLinkRels)}；不应有 ${listed(call.forbiddenLinkRels)}。`,
      `  - ${call.retestFocus}`, `  - 回查 ${code(call.ref)}；${code(call.taskContextCommand)}。`);
  }
  lines.push('', '## 切片与岗位任务',
    `- ${code('S编号')}、${code('T编号')} 分别指 ${code(`${paths.manifest}#/data/slices/编号`)}、${code(`${paths.plan}#/data/tasks/编号`)} 的零基下标；角色/任务依赖按计划，场景前置按验收调用。`,
    '- 每个操作仅列一个主流程入口；`--json` 可查主流程、精确引用及派生调用计数，不复制全量反例。');
  const aliases = new Map(slices.map(slice => [slice.sliceKey, `S${slice.index}`]));
  const sliceLabel = entry => code(aliases.get(entry.sliceKey) ?? entry.ref);
  for (const [scope, title] of [...Object.entries(scopes), [null, '仅 API diff 提示（不列为 impact 受影响任务）']]) {
    const group = slices.filter(slice => slice.scope === scope);
    if (!group.length) continue;
    lines.push('', `### ${title}`);
    if (scope !== null) lines.push(`- 复验依据：${evidenceReason[scope]}`);
    for (const slice of group) {
      const operations = slice.operations.map(op => op.operationId);
      const reason = slice.reason === 'added' ? '新增能力' : slice.reason === 'semantic-change' ? '能力语义变更' :
        scope === 'dependent' ? '核对上下游契约，不等于依赖方必改代码' : scope === 'verification-only' ? '验证输入改变，不列为受影响实现任务' :
          scope === 'regression-only' ? '复跑所需前置，不列为受影响实现任务' : '按 diff 引用排查，不推定业务影响';
      lines.push(`- ${sliceLabel(slice)} ${listed(operations)} · ${reason}${slice.verificationInputChanged && scope !== 'verification-only' ? '；验证输入也变化' : ''}。`);
      if (slice.dependsOn.length || (scope === 'regression-only' && slice.requiredBy.length)) {
        lines.push(`  - 切片前置：${slice.dependsOn.map(sliceLabel).join('、') || '无'}${scope === 'regression-only' ? `；供 ${slice.requiredBy.map(sliceLabel).join('、')} 复验` : ''}。`);
      }
      const examples = operations.map(id => slice.primaryCalls.find(call => call.operationId === id)).filter(Boolean);
      if (examples.length) lines.push(`  - 调用：${listed(examples.map(({ flowId, occurrenceId }) => `${flowId} / ${occurrenceId}`))}。`);
      if (slice.apiDiffRefs.length) lines.push(`  - OpenAPI 发现：${listed(slice.apiDiffRefs)}。`);
      const renderTask = task => `${responsibilities[task.responsibility]} ${code(taskIndex(task.ref))} ${code(task.taskId)}` +
        (task.requires.length ? ` ← ${listed(task.requires.map(dep => taskIndex(dep.ref)))}` : '');
      if (slice.tasks.length) lines.push(`  - ${slice.tasksAffected ? '影响任务' : '复验索引'}：${slice.tasks.map(renderTask).join('；')}。`);
    }
  }
  return `${lines.join('\n')}\n`;
}

const [role, rootFlag, inputRoot, format, ...rest] = process.argv.slice(2);
if (!Object.hasOwn(roles, role) || rootFlag !== '--root' || !inputRoot || inputRoot.startsWith('--') ||
    (format !== undefined && format !== '--json') || rest.length) {
  console.error('Usage: node scripts/task-impact.mjs <product|backend|frontend|acceptance> --root DIR [--json]');
  process.exitCode = 2;
} else {
  try {
    const report = project(inputRoot, role);
    process.stdout.write(format === '--json' ? `${JSON.stringify(report, null, 2)}\n` : render(report));
  } catch (error) {
    console.error(`task-impact: ${error.message}`);
    process.exitCode = 1;
  }
}
