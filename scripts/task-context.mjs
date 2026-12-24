import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';

const implementation = '.evidence/delivery/implementation';
const planPath = `${implementation}/plan.json`;
const manifestPath = `${implementation}/manifest.json`;
const acceptancePath = '.evidence/acceptance/evidence-acceptance.json';
const openApiPath = '.evidence/delivery/release/openapi.json';
const roles = new Map([
  ['product', ['产品', null]], ['backend', ['后端', 'service']],
  ['frontend', ['前端', 'client']], ['acceptance', ['验收', 'verification']],
]);
const sameCall = (a, b) => a.flowId === b.flowId && a.occurrenceId === b.occurrenceId;
const callKey = ({ flowId, occurrenceId }) => JSON.stringify([flowId, occurrenceId]);
const obligationPrefix = ({ flowId, occurrenceId }) => `${encodeURIComponent(flowId)}/${encodeURIComponent(occurrenceId)}/`;

function requireThat(condition, message) {
  if (!condition) throw new Error(message);
}

function readPublicationJson(root, path, digest) {
  let bytes;
  try {
    bytes = readFileSync(resolve(root, path));
  } catch (error) {
    throw new Error(`${path}: 无法读取 (${error.code})`);
  }
  if (digest !== undefined) {
    requireThat(`sha256:${createHash('sha256').update(bytes).digest('hex')}` === digest,
      `${path}: 发布摘要不匹配`);
  }
  try {
    return JSON.parse(bytes);
  } catch {
    throw new Error(`${path}: 无效 JSON`);
  }
}

function readArtifact(root, path, kind, digest) {
  const artifact = readPublicationJson(root, path, digest);
  requireThat(artifact?.kind === kind && artifact.source && artifact.data, `${path}: 不是 ${kind} 发布物`);
  return artifact;
}

function extract(root, target, responsibility) {
  const { source, data: manifest } = readArtifact(root, manifestPath, 'ImplementationManifest');
  const planDigest = manifest.products?.['implementation.plan']?.files?.['plan.json'];
  requireThat(planDigest && manifest.planDigest, `${manifestPath}: 缺少计划或验收摘要`);
  const plan = readArtifact(root, planPath, 'ImplementationPlan', planDigest);
  const acceptance = readArtifact(root, acceptancePath, 'AcceptancePlan', manifest.planDigest);
  requireThat(source.kind === 'workspace' && source.modelId && source.modelDigest && source.policyDigest &&
    isDeepStrictEqual(source, plan.source) && isDeepStrictEqual(source, acceptance.source) &&
    plan.data.sources.some(ref => ref.kind === 'acceptance' && ref.digest === manifest.planDigest),
  '清单、实现计划和验收依据的模型或策略版本不一致');

  const tasks = new Map(plan.data.tasks.map((task, index) => [task.taskId, { task, index }]));
  const { occurrenceIds, flows: indexedFlows, obligationSets } = manifest.occurrenceIndex;
  const flowIndexes = new Map(acceptance.data.flows.map((flow, index) => [flow.id, index]));
  const obligationsByCall = new Map();
  for (const [index, obligation] of acceptance.data.obligations.entries()) {
    const key = callKey(obligation);
    if (!obligationsByCall.has(key)) obligationsByCall.set(key, []);
    obligationsByCall.get(key).push({ obligation, index });
  }
  const loadedCards = new Map();
  function readCard(sliceIndex) {
    if (loadedCards.has(sliceIndex)) return loadedCards.get(sliceIndex);
    const slice = manifest.slices[sliceIndex];
    requireThat(slice && /^[\w.-]+$/.test(slice.sliceKey) && slice.file === `slices/${slice.sliceKey}.json` &&
      slice.byteDigest && slice.semanticDigest, `${manifestPath}: 能力卡路径或摘要缺失`);
    const path = `${implementation}/${slice.file}`;
    const { source: cardSource, data } = readArtifact(root, path, 'ImplementationSlice', slice.byteDigest);
    // Cards are scoped model artifacts, not workspace envelopes. Their version binding is the manifest row.
    requireThat(data.sliceKey === slice.sliceKey && cardSource.modelId === source.modelId &&
      cardSource.contentDigest === slice.semanticDigest, `${path}: 能力卡与发布清单不一致`);
    const card = { slice, path, data };
    loadedCards.set(sliceIndex, card);
    return card;
  }

  function lookup(call) {
    const { flowId, occurrenceId } = call;
    const label = `${flowId} / ${occurrenceId}`;
    const indexed = indexedFlows.find(flow => flow.id === flowId)?.steps
      .find(([id]) => occurrenceIds[id] === occurrenceId);
    requireThat(indexed, `未知 flow / occurrence，或没有已发布的调用：${label}`);
    const [, sliceIndex, checkIndex, operationIndex] = indexed;
    requireThat(operationIndex !== null, `调用不属于可实现的能力卡：${label}`);
    const flowIndex = flowIndexes.get(flowId);
    const flow = acceptance.data.flows[flowIndex];
    const stepIndex = flow?.steps.findIndex(step => step.occurrenceId === occurrenceId);
    const step = flow?.steps[stepIndex];
    const card = readCard(sliceIndex);
    const operation = card.data.operations[operationIndex];
    const indexedOperation = card.slice.operations[operationIndex];
    requireThat(step && operation && indexedOperation && step.route.id === operation.routeId &&
      step.route.operationId === operation.operationId && indexedOperation.routeId === operation.routeId &&
      indexedOperation.operationId === operation.operationId && operation.operation.operationId === operation.operationId &&
      step.route.path === operation.path && step.route.method === operation.method,
    `验收步骤与能力卡操作不一致：${label}`);

    const caseIndex = card.data.cases.findIndex(candidate => sameCall(candidate, call));
    const instance = card.data.cases[caseIndex];
    const prefixIndex = instance ? -1 : card.data.derivedPrefixes.findIndex(candidate => sameCall(candidate, call));
    const replay = card.data.derivedPrefixes[prefixIndex];
    requireThat(instance ? isDeepStrictEqual(instance.step, step) : replay?.routeId === step.route.id,
      `验收步骤与能力卡调用不一致：${label}`);
    const obligations = obligationsByCall.get(callKey(call)) ?? [];
    const prefix = obligationPrefix(call);
    const suffixes = obligations.map(({ obligation }) => obligation.obligationId.slice(prefix.length)).sort();
    const cardChecks = instance?.obligations ?? replay.checkRefs.map(index => card.data.prefixChecks[index]);
    requireThat(isDeepStrictEqual(suffixes, obligationSets[checkIndex]) && cardChecks.length === obligations.length &&
      obligations.every(({ obligation }) => obligation.operationId === operation.operationId &&
        obligation.obligationId.startsWith(prefix) && cardChecks.some(check =>
          check && (!instance || check.obligationId === obligation.obligationId) &&
          isDeepStrictEqual(check.assertion, obligation.assertion) && isDeepStrictEqual(check.origin, obligation.origin) &&
          isDeepStrictEqual(check.requires, obligation.requires))), `验收义务与能力卡不一致：${label}`);
    return { ...call, step, stepIndex, operation, operationIndex, card, obligations, instance, replay,
      detail: `${card.path}#/data/${instance ? `cases/${caseIndex}` : `derivedPrefixes/${prefixIndex}`}`,
      acceptanceRef: `${acceptancePath}#/data/flows/${flowIndex}/steps/${stepIndex}` };
  }

  const selected = lookup(target);
  const taskIds = new Set(selected.card.slice.taskIds);
  for (const taskId of taskIds) {
    requireThat(tasks.get(taskId)?.task.sliceKey === selected.card.slice.sliceKey, `实现计划缺少能力卡任务：${taskId}`);
  }
  const assignments = [...tasks.values()].filter(({ task }) => task.occurrences.some(call => sameCall(call, target)));
  requireThat(assignments.every(({ task }) => taskIds.has(task.taskId)), '清单没有列出实现计划的调用任务');
  requireThat(assignments.length, '实现计划没有分派此调用');
  const wanted = assignments.filter(({ task }) => !responsibility || task.responsibility === responsibility);
  const requiredCalls = ({ flowId, step }) => step.dependencies.map(occurrenceId => ({ flowId, occurrenceId }));
  const prerequisites = new Map();
  function includePrerequisites(call) {
    for (const ref of requiredCalls(call)) {
      const key = callKey(ref);
      if (prerequisites.has(key)) continue;
      const dependency = lookup(ref);
      // Acceptance steps are ordered and prerequisites must point backwards in the same flow.
      requireThat(dependency.stepIndex < call.stepIndex,
        `场景前置未指向先行调用：${ref.occurrenceId}`);
      includePrerequisites(dependency);
      prerequisites.set(key, dependency);
    }
  }
  includePrerequisites(selected);
  const required = requiredCalls(selected);
  for (const { task } of assignments) {
    requireThat(task.operationRefs.includes(selected.operation.operationId) &&
      isDeepStrictEqual(task.scenarioPrerequisites.find(entry => sameCall(entry.occurrence, target))?.requires ?? [], required),
    `实现计划的操作或场景前置不一致：${task.taskId}`);
    if (task.responsibility !== 'client') {
      const prefix = obligationPrefix(target);
      const refs = task.obligationRefs.filter(ref => ref.obligationId.startsWith(prefix)).map(ref => ref.obligationId).sort();
      requireThat(isDeepStrictEqual(refs, selected.obligations.map(({ obligation }) => obligation.obligationId).sort()),
        `实现计划的验收义务不一致：${task.taskId}`);
    }
  }
  const batches = new Map();
  for (const [index, batch] of plan.data.batches.entries()) {
    for (const id of batch.taskIds) batches.set(id, index);
  }
  const dependencies = new Map();
  for (const { task } of wanted) {
    for (const id of task.requires) {
      const dependency = tasks.get(id);
      requireThat(dependency && batches.has(id), `实现计划缺少依赖任务：${id}`);
      const scenario = dependency.task.occurrences.some(call => sameCall(call, target) || prerequisites.has(callKey(call)));
      dependencies.set(id, { ...dependency, scenario });
    }
  }
  const assigned = wanted.map(row => {
    const batchIndex = batches.get(row.task.taskId);
    requireThat(batchIndex !== undefined, `实现计划缺少任务批次：${row.task.taskId}`);
    return { ...row, batchIndex, batchId: plan.data.batches[batchIndex].batchId };
  });

  const { operation, step, card } = selected;
  if (responsibility === 'service' || responsibility === 'client') {
    requireThat(manifest.openApi?.file === 'openapi.json' && manifest.openApi.byteDigest,
      `${manifestPath}: 缺少 OpenAPI 路径或摘要`);
    const api = readPublicationJson(root, openApiPath, manifest.openApi.byteDigest);
    requireThat(api.paths?.[operation.path]?.[operation.method.toLowerCase()]?.operationId === operation.operationId,
      `${openApiPath}: 找不到能力卡绑定的操作 ${operation.operationId}`);
  }
  const boundEntities = op => new Set([op.entityRef, ...(op.contract?.lineageRefs ?? []),
    ...(op.contract?.causalPredecessors ?? []), ...Object.values(op.contract?.parameterEntityRefs ?? {})]);
  const operationEntities = boundEntities(operation);
  const alternativeEntities = card.data.operations.filter(op => op.routeId !== operation.routeId).map(boundEntities);
  const rules = [...new Set(Object.values(operation.contract?.ruleRefs ?? {}).flat())].map(id => {
    const index = card.data.rules.findIndex(rule => rule.id === id);
    requireThat(index !== -1, `能力卡缺少操作规则：${id}`);
    const rule = card.data.rules[index];
    const shared = rule.reads.some(({ entityRef }) => !operationEntities.has(entityRef) &&
      alternativeEntities.some(entities => entities.has(entityRef)));
    return { ...rule, index, shared };
  });
  const interactions = card.data.interactions.filter(interaction =>
    interaction.operationRefs.includes(operation.operationId) && interaction.occurrences.some(call => sameCall(call, target)));
  const scopeRefs = new Set([target.flowId, target.occurrenceId, operation.operationId, operation.routeId,
    card.slice.sliceKey, ...rules.map(rule => rule.id)]);
  const readinessIndex = acceptance.data.storyReadiness.findIndex(story => story.storyId === step.provenance.storyId);
  const readinessSteps = acceptance.data.storyReadiness[readinessIndex]?.steps;
  const readinessStepIndex = readinessSteps?.findIndex(candidate => candidate.stepKey === step.occurrenceId);
  const gaps = new Map();
  function addGap(gap, ref) {
    const message = typeof gap === 'string' ? gap : gap.message ?? JSON.stringify(gap);
    if (!gaps.has(message)) gaps.set(message, []);
    gaps.get(message).push(ref);
  }
  for (const [index, gap] of plan.data.gaps.entries()) {
    if (gap.refs.some(ref => scopeRefs.has(ref))) addGap(gap, `${planPath}#/data/gaps/${index}`);
  }
  for (const { task, index } of wanted) {
    for (const [gapIndex, gap] of task.gaps.entries()) addGap(gap, `${planPath}#/data/tasks/${index}/gaps/${gapIndex}`);
  }
  for (const [index, gap] of (readinessSteps?.[readinessStepIndex]?.ownGaps ?? []).entries()) {
    addGap(gap, `${acceptancePath}#/data/storyReadiness/${readinessIndex}/steps/${readinessStepIndex}/ownGaps/${index}`);
  }
  const related = [];
  if (responsibility === 'verification') {
    const { negativeSources } = manifest.occurrenceIndex;
    for (const [flowIndex, binding] of negativeSources.entries()) {
      if (!binding) continue;
      const [checkStep, sourceFlow, sourceStep] = binding;
      const origin = indexedFlows[sourceFlow];
      if (origin.id !== target.flowId || occurrenceIds[origin.steps[sourceStep][0]] !== target.occurrenceId) continue;
      const flow = indexedFlows[flowIndex];
      const check = lookup({ flowId: flow.id, occurrenceId: occurrenceIds[flow.steps[checkStep][0]] });
      requireThat(check.instance?.negativeOf && sameCall(check.instance.negativeOf, target),
        `派生检查来源与能力卡不一致：${check.occurrenceId}`);
      related.push(check);
    }
  }
  return { source, selected, assigned, dependencies, prerequisites, rules, interactions, gaps, related };
}

const code = value => {
  const text = String(value).replace(/[\r\n]+/g, ' ');
  const delimiter = '`'.repeat(1 + Math.max(0, ...[...text.matchAll(/`+/g)].map(match => match[0].length)));
  return text.startsWith('`') || text.endsWith('`') ? `${delimiter} ${text} ${delimiter}` : `${delimiter}${text}${delimiter}`;
};
const listed = values => values.map(code).join('、');
const json = value => code(JSON.stringify(value));
const taskRef = ({ task, index }) => `${code(task.taskId)} → ${code(`${planPath}#/data/tasks/${index}`)}`;

function navigation(step) {
  const nav = step.navigation;
  if (nav.kind === 'follow-hal') return `跟随 ${code(nav.fromStepRef)} 返回的 ${code(nav.rel)}`;
  if (nav.kind === 'follow-location') return `跟随 ${code(nav.fromStepRef)} 返回的 Location`;
  return `入口 ${code(nav.path)}`;
}

function render(context, role) {
  const { source, selected, assigned, dependencies, prerequisites, rules, interactions, gaps, related } = context;
  const { flowId, occurrenceId, operation, operationIndex, step, card, instance } = selected;
  const contract = operation.contract ?? {};
  const title = operation.operation.summary ?? card.data.summary;
  const lines = [
    `# ${roles.get(role)[0]}工作上下文：${title}`, '',
    `- 调用：${code(flowId)} / ${code(occurrenceId)}；${code(`${operation.method} ${operation.path}`)} · ${code(operation.operationId)}`,
    `- 发布：${code(source.modelId)}；模型 ${code(source.modelDigest)}；策略 ${code(source.policyDigest)}`,
    `- 场景角色：${step.actingRoleRef ? code(step.actingRoleRef) : '无'}；起点：${navigation(step)}`,
    `- 回查（相对发布目录）：能力卡 ${code(selected.detail)}；操作 ${code(`${card.path}#/data/operations/${operationIndex}`)}；验收步骤 ${code(selected.acceptanceRef)}`,
    '', '## 场景前置',
  ];
  if (!prerequisites.size) lines.push('- 此调用未声明场景前置。');
  for (const dependency of prerequisites.values()) {
    lines.push(`- ${code(dependency.occurrenceId)} · ${code(dependency.operation.operationId)}；${navigation(dependency.step)} → ${code(dependency.detail)}`);
  }
  lines.push('', '## 实现计划');
  if (!assigned.length) lines.push('- 本调用没有此岗位的独立任务。');
  for (const row of assigned) {
    const { task, batchIndex, batchId } = row;
    lines.push(`- ${code(task.responsibility)}：${task.objective}；${taskRef(row)}；批次 ${code(batchId)} → ${code(`${planPath}#/data/batches/${batchIndex}`)}`);
  }
  for (const row of dependencies.values()) {
    lines.push(`- ${row.scenario ? '依赖任务' : '共享能力的计划依赖（不是本调用的场景前置）'}：${taskRef(row)}`);
  }
  if (gaps.size) {
    lines.push('', '## 此调用的未决项');
    for (const [message, refs] of gaps) lines.push(`- ${message} → ${listed(refs)}`);
  }

  if (role === 'product') {
    lines.push('', '## 目标与边界');
    const intents = [...new Set(interactions.map(interaction => interaction.intent).filter(Boolean))];
    for (const intent of intents.length ? intents : [title]) lines.push(`- ${intent}`);
    lines.push(`- 渠道依据：${contract.channelBasisRef ? code(contract.channelBasisRef) : '此操作无渠道依据'}。`);
    if (contract.causalPredecessors?.length) lines.push(`- 契约前置事实：${listed(contract.causalPredecessors)}。`);
    if (instance?.calculations.length) lines.push(...instance.calculations.map(calculation => `- 场景计算：${calculation.display}`));
    const scopedRules = rules.filter(rule => !rule.shared);
    if (scopedRules.length) lines.push(`- 契约挂载的规则：${scopedRules.map(rule => rule.definition.label ?? rule.id).join('；')}。`);
    if (rules.some(rule => rule.shared)) lines.push('- 能力卡另挂载了读取其他入口事实的共享规则；不能据此增加本调用的场景前置。');
    lines.push(`- 场景期望：HTTP ${step.status}；${selected.obligations.length} 条已发布义务，按上面的验收步骤或用 acceptance 岗位回查。`);
  }

  if (role === 'backend' || role === 'frontend') {
    lines.push('', '## 请求与响应契约', `- OpenAPI：${code(openApiPath + operation.pointer)}`);
    const parameters = operation.operation.parameters ?? [];
    if (parameters.length) lines.push(...parameters.map(parameter =>
      `- ${parameter.in} 参数 ${code(parameter.name)}：${parameter.required ? '必填' : '可选'}${parameter.schema?.type ? ` · ${code(parameter.schema.type)}` : ''}`));
    const request = contract.fields ?? [];
    if (request.length) lines.push(...request.map(field =>
      `- 请求字段 ${code(field.name)}：${code(field.valueType)} · ${field.required ? '必填' : '可选'} · ${field.meaning ?? field.label}`));
    if (contract.forbiddenFields?.length) lines.push(`- 不可提交：${contract.forbiddenFields.map(field => `${code(field.name)}（${field.reason}）`).join('、')}`);
    if (contract.outputFields?.length) lines.push(`- 返回字段：${contract.outputFields.map(field => `${code(field.name)}（${field.valueType} · ${field.reason}）`).join('、')}`);
    if (step.route.idempotencyHeader) {
      const { name, required, payloadMismatchStatus } = step.route.idempotencyHeader;
      lines.push(`- 幂等头 ${code(name)}：${required ? '必填' : '可选'}；同键请求体冲突 HTTP ${payloadMismatchStatus}。`);
    }
    lines.push(`- 当前场景 HTTP ${step.status}${step.requiresLocation ? '；返回 Location' : ''}。`);
  }

  if (role === 'backend') {
    lines.push('', '## 授权、规则与持久化边界',
      `- 认证：${step.route.requiresAuth ? '必需' : '非必需'}；契约允许角色：${listed(operation.allowedRoles) || '无明示角色'}。`,
      `- 渠道依据：${contract.channelBasisRef ? code(contract.channelBasisRef) : '此操作无渠道依据'}；契约前置事实：${listed(contract.causalPredecessors ?? []) || '无'}。`);
    if (contract.uniquenessScope) lines.push(`- 唯一性作用域：${json(contract.uniquenessScope)}`);
    if (rules.length) lines.push('- 下列是契约声明的规则；关联绑定和场景前置以本操作为准。');
    for (const rule of rules) {
      const detail = rule.shared ? '读取此操作未绑定的其他入口事实，不是场景前置' :
        `${rule.definition.label ?? rule.definition.kind}${rule.definition.expression ? `：${code(rule.definition.expression)}` : ''}`;
      lines.push(`  - ${code(rule.id)} · ${detail} → ${code(`${card.path}#/data/rules/${rule.index}`)}`);
    }
    lines.push(`- 响应分支：${Object.entries(operation.operation.responses).map(([status, response]) => `${status} ${response.description}`).join('；')}。`);
  }

  if (role === 'frontend') {
    lines.push('', '## 导航与交互边界', `- ${navigation(step)}；路径模板来自契约，不替代本调用的导航依据。`);
    if (step.requiredLinkRels?.length) lines.push(`- 场景应返回链接：${listed(step.requiredLinkRels)}。`);
    if (step.forbiddenLinkRels?.length) lines.push(`- 场景不应返回链接：${listed(step.forbiddenLinkRels)}。`);
    for (const interaction of interactions) for (const failure of interaction.failures) {
      lines.push(`- 交互失败：${code(failure.reason ?? failure.kind)}${failure.pointer ? ` · ${code(failure.pointer)}` : ''}${failure.stop ? '；停止当前动作' : ''}。`);
    }
  }

  if (role === 'acceptance') {
    lines.push('', '## 测试输入和可复核义务（未执行）');
    if (step.asOf) lines.push(`- 场景时间：${code(step.asOf)}`);
    const execution = Object.fromEntries(Object.entries({
      actorSlot: step.actorSlot, omitAuth: step.omitAuth, idempotencyMode: step.idempotencyMode,
      idempotencyConflictInputs: step.idempotencyConflictInputs, idempotencyInitialStatus: step.idempotencyInitialStatus,
      conditionalGet: step.conditionalGet, raceCount: step.raceCount, capabilityResults: step.capabilityResults,
    }).filter(([, value]) => value !== undefined));
    if (Object.keys(execution).length) lines.push(`- 特殊执行条件：${json(execution)}`);
    if (Object.keys(step.parameters ?? {}).length) lines.push(`- 路径参数 / 捕获引用：${json(step.parameters)}`);
    if (step.inputs != null) lines.push(`- 请求样例：${json(step.inputs)}`);
    if (step.captures && Object.keys(step.captures).length) lines.push(`- 响应捕获：${json(step.captures)}`);
    if (instance?.seeds.length) lines.push(`- 前置数据：${json(instance.seeds)}`);
    if (selected.replay) lines.push(`- 此调用是派生流程的前缀回放，不是其目标检查。`);
    const prefix = obligationPrefix(selected);
    for (const { obligation, index } of selected.obligations) {
      const { assertion, origin, requires } = obligation;
      const originRef = [origin.storyId, origin.stepRef].filter(Boolean).join('#');
      lines.push(`- ${code(obligation.obligationId.slice(prefix.length))}：${json(assertion)}；依据 ${listed([originRef, origin.ruleRef].filter(Boolean)) || code(origin.kind)}；执行能力 ${listed(requires)} → ${code(`${acceptancePath}#/data/obligations/${index}`)}`);
    }
    if (related.length) {
      lines.push('', '## 针对此调用的派生检查');
      for (const check of related) {
        lines.push(`- ${code(check.occurrenceId)}：HTTP ${check.step.status}，${check.obligations.length} 条义务 → ${code(check.detail)}`);
      }
    }
  }
  return `${lines.join('\n')}\n`;
}

const args = process.argv.slice(2);
const [flowId, occurrenceId, role, rootFlag, inputRoot] = args;
if (!flowId || !occurrenceId || !roles.has(role) ||
    !(args.length === 3 || (args.length === 5 && rootFlag === '--root' && inputRoot))) {
  console.error('用法：node scripts/task-context.mjs FLOW OCCURRENCE product|backend|frontend|acceptance [--root DIR]');
  process.exitCode = 2;
} else {
  try {
    const root = inputRoot ? resolve(inputRoot) : resolve(import.meta.dirname, '..');
    const context = extract(root, { flowId, occurrenceId }, roles.get(role)[1]);
    process.stdout.write(render(context, role));
  } catch (error) {
    console.error(`task-context: ${error.message}`);
    process.exitCode = 1;
  }
}
