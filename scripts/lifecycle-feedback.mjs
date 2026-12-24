// Usage: node scripts/lifecycle-feedback.mjs [--audit] SCORE_DIRECTORY FROZEN_PLAN
//        node scripts/lifecycle-feedback.mjs --capture-regression ACCEPT_RUN FROZEN_PLAN
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { browserAssertion, browserCaseId, browserObservations, observedValue, unknown, visibleFacts } from './lifecycle-browser-evidence.mjs'

const list = value => Array.isArray(value) ? value : []
const digest = source => createHash('sha256').update(source).digest('hex')
function read(path) {
  try { return readFileSync(path, 'utf8') }
  catch (error) { if (error.code !== 'ENOENT' && error.code !== 'ENOTDIR') throw error; return null }
}
function json(source) {
  try { return source === null ? null : JSON.parse(source) }
  catch (error) { if (!(error instanceof SyntaxError)) throw error; return null }
}
const httpStages = new Set(['stories', 'protocol', 'ISSUANCE_REJECTED', 'UPSTREAM_BAD_GATEWAY', 'TAX_SERVICE_UNAVAILABLE', 'QUOTE_EXPIRED'])
const reportedStages = new Set(['model', 'stories-model', 'export', 'setup', 'java', 'frontend', 'database', 'isolation', 'browser', 'review', ...httpStages])
const failureStates = new Set(['assertion_failed', 'contract_drift', 'environment_error'])
const roleRefs = new Map([
  ['afcb98fa-15d1-5ab4-9b33-78b41085755d', '采购方'], ['bcf7ec24-960e-5c7d-b93e-c00e2744e37b', '供货方'],
  ['7e478f09-9208-5ddf-92c7-d48551a25827', '采购方'], ['156330a3-78e1-56eb-a7d0-f5a95e2247e2', '供货方'],
])
const methods = new Set(['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'HEAD', 'OPTIONS'])
const tiers = new Set(['smoke', 'happy', 'rule_counterexample', 'derived_negative'])
const publicEndpoint = /^\/(?:app\/workspace|(?:commodity-orders|inquiries|quotations|(?:payment|delivery|invoice)-(?:requests|confirmations))(?:\/(?:\{[a-zA-Z]+Id\}|quotation|commodity-orders|payment|delivery|invoice|confirmation))*)$/
const statusCode = value => Number.isInteger(value) && value >= 100 && value < 600 ? value : unknown
const safeMethod = value => methods.has(value) ? value : unknown
const route = value => typeof value === 'string' && publicEndpoint.test(value) ? value : unknown
const time = value => typeof value === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{3})?Z$/.test(value) ? value : unknown
const ident = value => typeof value === 'string' && /^[\w.%-]{1,220}$/.test(value) ? value : null
const occurrence = value => typeof value === 'string' && /^[\w.%#-]{1,250}$/.test(value) ? value : null
const sensitive = /password|secret|bearer|token|cookie|authorization|credential|api.?key/i
const independentCases = new Set('quotation signature idempotency originalTerms expired isolation amount unpaid payment full partial invoice start before boundary after workspace shipping inclusive late windows directPartial legacy'.split(' '))
function assertion(entry) {
  const field = entry?.path
  if (typeof field === 'string' && sensitive.test(field)) return { field: 'redacted', expected: 'redacted', actual: 'redacted' }
  return { field: typeof field === 'string' && /^[\w.:[\]-]{1,120}$/.test(field) ? field : unknown,
    expected: observedValue(entry?.expected), actual: observedValue(entry?.actual) }
}
function indexPlan(raw) {
  const flows = new Map()
  for (const flow of list(json(raw)?.data?.flows)) {
    if (!ident(flow.id)) continue
    flows.set(flow.id, { tier: tiers.has(flow.tier) ? flow.tier : null,
      rule: ident(flow.derivation?.rule), steps: new Map(list(flow.steps).filter(step => occurrence(step.occurrenceId)).map(step => [step.occurrenceId, step])) })
  }
  return flows
}
function httpRows(readRun, stage, planHash, relevantFlows) {
  const raw = json(readRun(stage + '.json'))
  const target = readRun('target')?.trim()
  const suites = list(raw?.suites)
  if (!planHash || !target || suites.length !== 1 || raw.targetUrl !== target || suites[0].targetUrl !== target ||
      raw.input?.current?.suiteDigest !== planHash || suites[0].planDigest !== 'sha256:' + planHash || !Array.isArray(suites[0].steps)) return null
  // The CLI rows also contain resolved request URLs; keep neither those nor response bodies.
  return suites[0].steps.filter(row => ident(row.flow) && occurrence(row.occurrenceId) && (!relevantFlows || relevantFlows.has(row.flow))).map(row => ({ flow: row.flow,
    occurrenceId: row.occurrenceId, method: safeMethod(row.method), status: statusCode(row.status), expected: statusCode(row.expectedStatus),
    outcome: row.skipped === true ? 'not_executed' : row.errored === true ? 'blocked' : row.passed === true ? 'passed' : 'failed',
    assertions: list(row.assertions).filter(a => a.passed === false).slice(0, 12).map(assertion) }))
}
function capture(run, planHash) {
  const readRun = name => read(join(run, name))
  const source = readRun('summary.json')
  const summary = json(source)
  if (!summary?.layers) throw Error('Acceptance summary is missing or invalid')
  const http = {}
  for (const check of list(summary.layers.business?.checks)) {
    if (httpStages.has(check.name) && failureStates.has(check.status)) {
      const relevantFlows = new Set(list(check.defects).map(defect => defect.flow))
      if (relevantFlows.size) http[check.name] = httpRows(readRun, check.name, planHash, relevantFlows)
    }
  }
  const browser = list(summary.layers.product?.checks).find(check => check.name === 'browser')
  const cases = failureStates.has(browser?.status) ? browser.cases : []
  return { summaryDigest: digest(source), http,
    browser: cases?.some(item => item.passed === false) ? browserObservations(run, json(readRun('browser.json')), cases) : [] }
}
function archivedWitness(readScore, cases, item, found) {
  const failed = cases.filter(candidate => candidate.passed === false)
  const excerpt = readScore('playwright-failure.txt')
  const timeline = readScore('timeline.txt')
  if (failed.length !== 1 || failed[0] !== item || !excerpt || !timeline) return unknown
  // The old archive has one witness for one case: verify that the paired excerpt names
  // that precise case and reports the same assertion before using the cropped snapshot.
  const header = excerpt.split('\n')[0]
  if (!header.includes(` › ${item.title} `)) return unknown
  if (JSON.stringify(browserAssertion(excerpt.slice(header.length))) !== JSON.stringify(found)) return unknown
  return visibleFacts(timeline, found)
}
function context(step) {
  return { method: safeMethod(step?.route?.method), route: route(step?.route?.path),
    roleRef: /^\w{8}(?:-\w{4}){3}-\w{12}$/.test(step?.actingRoleRef ?? '') ? step.actingRoleRef : unknown,
    role: roleRefs.get(step?.actingRoleRef) ?? unknown }
}
function httpEntry(stage, defect, flow, observed, captured) {
  const { steps, tier, rule } = flow
  const step = steps.get(defect.occurrenceId)
  const index = observed?.findIndex(r => r.occurrenceId === defect.occurrenceId)
  const prior = observed?.slice(0, index)
  const stepContext = context(step)
  const observedMethod = observed?.[index]?.method
  return { stage, status: 'failed', source: observed ? 'http_report' : 'acceptance_summary',
    flow: defect.flow, occurrenceId: defect.occurrenceId, ...stepContext, method: methods.has(observedMethod) ? observedMethod : stepContext.method,
    fixture: { planAsOf: time(step.asOf), ...(step.omitAuth === true ? { auth: 'omitted' } : step.actorSlot === 'foreign' ? { auth: 'foreign' } : {}),
      ...(step.conditionalGet === true ? { conditionalGet: true } : {}),
      ...(['conflict', 'replay'].includes(step.idempotencyMode) ? { idempotencyMode: step.idempotencyMode } : {}),
      ...(Number.isSafeInteger(step.raceCount) ? { raceCount: step.raceCount } : {}),
      completedDependencies: prior ? prior.filter(r => r.outcome === 'passed' && list(step.dependencies).includes(r.occurrenceId))
        .map(r => ({ occurrenceId: r.occurrenceId, ...context(steps.get(r.occurrenceId)), status: r.status })) : unknown },
    expected: statusCode(defect.expected), actual: statusCode(defect.actual),
    assertions: captured ? defect.assertions : list(defect.failed).filter(a => a.passed === false).slice(0, 12).map(assertion),
    replay: { filter: defect.flow, tier: tier ?? unknown, ...(rule ? { rule } : {}), occurrenceId: defect.occurrenceId } }
}
function independentPath(value) {
  if (typeof value !== 'string') return unknown
  const template = value.split('?')[0].replace(/\/[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}(?=\/|$)/gi, '/{resourceId}')
  return route(template)
}
function feedbackFor(directory, planHash, flows) {
  const readScore = name => read(join(directory, name))
  const feedback = {}, diagnostics = []
  const add = (role, item) => (feedback[role] ??= []).push(item)
  const note = (stage, status, reason) => diagnostics.push({ stage, status, reason })
  const casesIn = (result, stage) => {
    if (!Array.isArray(result)) {
      note(stage, stages.has(stage) ? 'missing_evidence' : 'not_executed', 'case_reports_unavailable')
      return []
    }
    return result
  }
  const stages = new Map((readScore('stages.txt') ?? '').split('\n').flatMap(line => {
    const record = line.match(/^(java|frontend|db|seed|independent|browser|self|regression) (\d+)$/)
    return record ? [[record[1], Number(record[2])]] : []
  }))
  if (!stages.size) note('judge', 'missing_evidence', 'stages_unavailable')
  for (const [stage, role] of [['java', 'Service'], ['frontend', 'Client'], ['self', 'Checks']]) {
    const code = stages.get(stage)
    if (code === undefined) { note(stage, 'not_executed', 'stage_not_recorded'); continue }
    if (!code) continue
    if (code === 126 || code === 127 || code >= 128) { note(stage, 'blocked', 'runner_could_not_complete'); continue }
    const log = readScore(stage + '.log') ?? readScore(stage + '.log.txt')
    const compilerCodes = [...new Set(log?.match(/\bTS\d{4}\b/g) ?? [])].slice(0, 10)
    add(role, { stage, status: 'failed', exitCode: code, observation: compilerCodes.length ? { compilerCodes } : unknown, replay: { stage } })
  }
  for (const stage of ['db', 'seed']) if (stages.get(stage)) note(stage, 'blocked', 'fixture_setup_failed')
  const rawChecks = readScore('checks.json')
  const httpEvidence = json(readScore('checks-observations.json'))
  const httpFailures = Map.groupBy(rawChecks !== null && httpEvidence?.checksDigest === digest(rawChecks) ? list(httpEvidence.cases) : [], row => row.caseId)
  for (const item of casesIn(json(rawChecks), 'independent')) {
    if (item.pass !== false || !independentCases.has(item.name)) continue
    const matches = httpFailures.get(item.name) ?? []
    const evidence = matches.length === 1 ? matches[0] : null
    if (evidence?.kind === 'request_error') { note('independent', 'blocked', 'request_did_not_complete'); continue }
    const requests = list(item.trace).slice(-12).map(req => ({ method: safeMethod(req.method ?? (req.body ? 'POST' : 'GET')),
      route: independentPath(req.path), role: roleRefs.get(req.role) ?? unknown, fixtureAsOf: time(req.asOf),
      fixtureOffsetMs: Number.isSafeInteger(req.offset) ? req.offset : unknown, expected: statusCode(req.expected), actual: statusCode(req.status) }))
    add('Service', { stage: 'independent', status: 'failed', caseId: item.name, requests: requests.length ? requests : unknown,
      assertion: evidence?.kind === 'assertion' ? { expected: observedValue(evidence.expected), actual: observedValue(evidence.actual) } : unknown,
      replay: { stage: 'independent', caseId: item.name } })
  }
  const ui = json(readScore('ui.json')) ?? json(readScore('verdict.json'))?.ui
  for (const item of casesIn(ui, 'browser')) {
    if (item.pass !== false || !Number.isInteger(item.width) || item.width < 1 || item.width > 4096) continue
    const steps = list(item.events).slice(-16).flatMap(event => {
      if (typeof event === 'string') {
        const action = observedValue(event)
        return action === 'redacted' ? [] : [{ action: 'click_attempt', target: action }]
      }
      const endpoint = independentPath(event?.path)
      return endpoint === unknown ? [] : [{ action: 'response_observed', route: endpoint }]
    })
    add('Client', { stage: 'browser', status: 'failed', viewport: { width: item.width, height: 900 }, role: unknown,
      steps: steps.length ? steps : unknown, assertion: browserAssertion(item.error), visibleState: unknown,
      replay: { stage: 'browser', width: item.width } })
  }
  const source = readScore('regression.json')
  const summary = json(source)
  if (!summary) {
    note('regression', source !== null || stages.has('regression') ? 'missing_evidence' : 'not_executed', 'summary_unavailable')
    return { feedback, diagnostics }
  }
  const sidecar = json(readScore('regression-observations.json'))
  const captured = sidecar?.summaryDigest === digest(source) ? sidecar : null
  const planMatches = Array.isArray(summary) || !summary.baseline?.suiteDigest || summary.baseline.suiteDigest === planHash
  const groups = Array.isArray(summary) ? summary : list(summary.layers?.business?.checks)
  for (const group of groups) {
    const stage = group.name
    if (!httpStages.has(stage) || group.status === 'passed') continue
    if (group.status === 'blocked' || group.status === 'not_selected') { note(stage, 'not_executed', 'regression_did_not_reach_stage'); continue }
    if (!failureStates.has(group.status)) continue
    const rows = Array.isArray(summary) ? httpRows(readScore, stage, planHash) : (captured?.http?.[stage] ?? null)
    const actual = Map.groupBy(list(rows), row => row.flow)
    const defects = Array.isArray(summary) ? list(rows).filter(row => row.outcome === 'failed' && row.status !== unknown) : list(group.defects)
    let emitted = 0
    let blocked = list(rows).some(row => row.outcome === 'blocked')
    let unexecuted = list(rows).some(row => row.outcome === 'not_executed')
    const seen = new Set()
    for (const defect of defects) {
      if (defect.reason === 'request error') { blocked = true; continue }
      if (defect.reason === 'missing, out of order or skipped') { unexecuted = true; continue }
      if (!ident(defect.flow) || !occurrence(defect.occurrenceId)) continue
      const flow = planMatches ? flows.get(defect.flow) : null
      if (!flow?.steps.has(defect.occurrenceId)) continue
      const observed = actual.get(defect.flow)
      const same = observed?.filter(row => row.occurrenceId === defect.occurrenceId)
      const key = `${defect.flow}/${defect.occurrenceId}`
      if (seen.has(key) || (rows && (same?.length !== 1 || ['not_executed', 'blocked'].includes(same[0].outcome) ||
          same[0].status !== (Array.isArray(summary) ? defect.status : statusCode(defect.actual))))) continue
      if (!Array.isArray(summary) && statusCode(defect.actual) === unknown && !list(defect.failed).some(a => a.passed === false)) continue
      seen.add(key)
      emitted++
      const build = Array.isArray(summary)
      const details = build ? { ...defect, actual: defect.status } : defect
      add('Service', httpEntry(stage, details, flow, observed, build))
    }
    if (blocked || group.status === 'environment_error') note(stage, 'blocked', 'request_or_runner_blocked')
    if (unexecuted) note(stage, 'not_executed', 'one_or_more_steps_unobserved')
    if (!emitted && !blocked && group.status !== 'environment_error') note(stage, 'missing_evidence', 'no_attributable_http_failure')
  }
  for (const check of list(summary.layers?.engineering?.checks)) {
    if (!reportedStages.has(check.name)) continue
    if (check.status === 'environment_error') note(check.name, 'blocked', 'regression_stage_could_not_complete')
    if (check.status === 'assertion_failed' && !stages.get(check.name)) {
      const role = check.name === 'frontend' ? 'Client' : 'Service'
      add(role, { stage: check.name, status: 'failed', observation: unknown, replay: { stage: check.name } })
    }
  }
  const browser = list(summary.layers?.product?.checks).find(check => check.name === 'browser')
  if (browser?.status === 'blocked' || browser?.status === 'not_selected') note('acceptance-browser', 'not_executed', 'regression_did_not_reach_stage')
  else if (browser?.status === 'environment_error') note('acceptance-browser', 'blocked', 'browser_runner_could_not_complete')
  if (browser?.status === 'assertion_failed' && (!browser.cases?.length || browser.missing?.length)) note('acceptance-browser', 'not_executed', 'one_or_more_cases_unobserved')
  const browserCases = failureStates.has(browser?.status) ? list(browser.cases) : []
  const caseGroups = Map.groupBy(browserCases, item => item.id)
  const capturedCases = Map.groupBy(list(captured?.browser), item => item.id)
  for (const item of browserCases) {
    if (item.passed !== false || !browserCaseId(item.id)) continue
    const candidates = capturedCases.get(item.id) ?? []
    const found = candidates.length === 1 ? candidates[0] : null
    if (caseGroups.get(item.id).length !== 1 || candidates.length > 1 || found?.status === 'unattributed') {
      note('acceptance-browser', 'missing_evidence', 'case_result_not_uniquely_attributable'); continue
    }
    if (found && ['skipped', 'interrupted', 'blocked'].includes(found.status)) {
      note('acceptance-browser', found.status === 'skipped' ? 'not_executed' : 'blocked', 'case_did_not_complete'); continue
    }
    const parsed = found?.assertion ?? browserAssertion(item.reason)
    if (!found && (typeof item.reason !== 'string' || parsed.matcher === unknown)) {
      const status = item.reason === 'skipped' ? 'not_executed' : /interrupted|browserType\.launch|Executable doesn't exist/.test(item.reason ?? '')
        ? 'blocked' : 'missing_evidence'
      note('acceptance-browser', status, 'no_attributable_case_failure'); continue
    }
    const state = found?.visibleState ?? archivedWitness(readScore, browserCases, item, parsed)
    add(item.type === 'api' ? 'Service' : 'Client', { stage: 'acceptance-browser', status: 'failed',
      source: found ? 'playwright_result' : state !== unknown ? 'sealed_excerpt' : 'acceptance_summary', caseId: item.id,
      steps: found?.steps ?? unknown, role: found?.role ?? unknown, viewport: found?.viewport ?? unknown, assertion: parsed,
      visibleState: state, replay: { caseId: item.id, grep: `(?:^| )${item.id} ` } })
  }
  return { feedback, diagnostics }
}

const args = process.argv.slice(2)
const option = args[0]?.startsWith('--') ? args.shift() : ''
if (args.length !== 2 || !['', '--audit', '--capture-regression'].includes(option)) {
  console.error('usage: lifecycle-feedback.mjs [--audit | --capture-regression] DIRECTORY FROZEN_PLAN')
  process.exit(2)
}
const [directory, plan] = args
const rawPlan = read(plan)
const planHash = rawPlan === null ? null : digest(rawPlan)
const result = option === '--capture-regression' ? capture(directory, planHash) : feedbackFor(directory, planHash, indexPlan(rawPlan))
console.log(JSON.stringify(option === '' ? result.feedback : result, null, 2))
