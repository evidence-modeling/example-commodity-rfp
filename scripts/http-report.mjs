import { readFileSync } from 'node:fs'

const read = file => JSON.parse(readFileSync(file, 'utf8'))
export const planPath = '.evidence/acceptance/evidence-acceptance.json'
const implementation = '.evidence/delivery/implementation'
export const errors = ['ISSUANCE_REJECTED', 'UPSTREAM_BAD_GATEWAY', 'TAX_SERVICE_UNAVAILABLE', 'QUOTE_EXPIRED']

export function group(flow) {
  if (flow.derivation?.rule === 'capability.error') return errors.find(code => flow.id.endsWith('.' + code))
  return flow.tier === 'derived_negative' ? 'protocol' : 'stories'
}

export function work(flow, occurrenceId) {
  const story = read(planPath).data.flows.find(f => f.id === flow)
  const operationId = story?.steps.find(s => s.occurrenceId === occurrenceId)?.route.operationId
  const card = read(`${implementation}/manifest.json`).data.slices.find(s =>
    s.operations.some(op => op.operationId === operationId))
  const origin = story?.derivation?.sourceFlowId ?? flow
  const feature = operationId?.startsWith('sign') ? (origin === 'direct-order' ? 'D1' : 'Q1')
    : operationId?.includes('Inquiry') ? 'I1' : operationId?.includes('Quotation') ? 'Q1'
    : operationId?.includes('CommodityOrder') ? 'O1' : 'T1'
  return { flow, occurrenceId, operationId, feature, sliceKey: card?.sliceKey, taskIds: card?.taskIds,
    card: card && `${implementation}/${card.file}`, lookup: `scripts/tasks '${flow}' '${occurrenceId}'` }
}

// Match by flow AND occurrence: the negative cases replay many of the same calls.
export function inspectHttp(run, check, baseline, code) {
  const raw = read(`${run}/${check.name}.json`)
  const plan = read(planPath).data
  const target = readFileSync(`${run}/target`, 'utf8').trim()
  const suites = raw.suites ?? []
  if (raw.targetUrl !== target || !raw.input?.current?.suiteDigest || suites.length !== 1 ||
      suites[0].targetUrl !== target || !suites[0].steps?.length) {
    check.reason = 'Missing report, no calls or different service target'
    return 'environment_error'
  }
  if (raw.input.current.suiteDigest !== baseline.suiteDigest || suites[0].planDigest !== 'sha256:' + baseline.suiteDigest) {
    check.reason = 'HTTP report does not belong to the recorded plan'
    return 'contract_drift'
  }
  const steps = suites.flatMap(s => s.steps)
  const actual = Map.groupBy(steps, step => step.flow)
  const required = Map.groupBy(plan.obligations, o => `${o.flowId}/${o.occurrenceId}`)
  const defects = []
  let drift = false, environment = false, passed = 0, verified = 0
  for (const flow of plan.flows.filter(f => group(f) === check.name)) {
    const observed = actual.get(flow.id) ?? []
    actual.delete(flow.id)
    const before = defects.length
    for (const [index, step] of flow.steps.entries()) {
      const result = observed[index]
      const ref = { flow: flow.id, occurrenceId: step.occurrenceId }
      if (result?.occurrenceId !== step.occurrenceId || result.skipped || result.errored) {
        environment ||= !!result?.errored
        defects.push({ ...ref, reason: result?.errored ? 'request error' : 'missing, out of order or skipped' })
        continue
      }
      const assertions = result.assertions ?? []
      const ids = new Set(assertions.filter(a => a.passed === true).map(a => a.obligationId))
      const obligations = required.get(`${flow.id}/${step.occurrenceId}`) ?? []
      const unmet = obligations.filter(o => !ids.has(o.obligationId)).map(o => o.obligationId)
      verified += obligations.length - unmet.length
      const failed = assertions.filter(a => a.passed !== true)
      if (result.driftIssues?.length) drift = true
      if (unmet.length || failed.length || result.passed !== true || result.driftIssues?.length || result.status !== step.status) {
        defects.push({ ...ref, expected: step.status, actual: result.status, unmet, failed, drift: result.driftIssues })
      }
    }
    if (observed.length > flow.steps.length) defects.push({ flow: flow.id, reason: 'extra steps' })
    if (defects.length === before && flow.steps.length) passed++
  }
  check.passed = passed
  check.verifiedObligations = verified
  if (defects.length) {
    check.first = { ...work(defects[0].flow, defects[0].occurrenceId), ...defects[0] }
    check.defects = defects
  }
  if (actual.size) check.unexpected = [...actual.keys()]
  if (drift) return 'contract_drift'
  if (environment) return 'environment_error'
  const [suite] = suites
  if (code || defects.length || actual.size || !raw.passed || raw.pending || passed !== check.expected ||
      !suite.passed || suite.skippedDerivations?.length || suite.selectedFlowCount !== check.expected) return 'assertion_failed'
  return 'passed'
}
