import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { errors, group, inspectHttp, planPath, work } from './http-report.mjs'

const text = file => readFileSync(file, 'utf8')
const json = file => JSON.parse(text(file))
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()
const [action, name, exit] = process.argv.slice(2)
const init = action === 'init'
const root = resolve('.evidence/reports')
if (init) mkdirSync(root, { recursive: true })
const run = init ? mkdtempSync(`${root}/run.`) : process.argv.at(-1)
const path = `${run}/summary.json`
const javaSuites = { InquiryTest: 4, OrderTest: 5, RepresentationTest: 3 }
const requiredUi = [
  'D1-O1', 'D1-mobile', 'I1-Q1-O1', 'Q1-mobile', 'Q1-expiry', 'Q1-terms',
  'O1-api-scope', 'O1-api-pages', 'O1-api-cursor', 'O1-api-filter', 'O1-api-guards',
  'O1-buyer', 'O1-supplier', 'O1-narrow',
  'R2-api-isolation', 'R2-api-ranking', 'R2-api-quotations', 'R2-api-fulfillment', 'R2-api-source',
  'R2-rfq', 'R2-fulfillment', 'R2-direct-mobile',
]
const check = (name, expected = 1, selected = true) => ({ name, expected, passed: 0,
  status: selected ? 'blocked' : 'not_selected', log: `${name}.log` })

function inventory(scope) {
  const ui = scope === 'with-ui'
  const report = {
    started: new Date().toISOString(), scope, status: 'running', command: `scripts/accept${ui ? ' --with-ui' : ''}`,
    handoff: 'docs/signing-handoff.md', features: 'docs/product.md',
    baseline: { commit: git('rev-parse', 'HEAD'), dirty: !!git('status', '--porcelain'), node: process.version },
    layers: {
      model: { checks: [check('model'), check('stories-model', 3), check('export')] },
      engineering: { checks: [check('setup'), check('java', Object.values(javaSuites).reduce((a, b) => a + b)),
        check('frontend', 1, ui), check('database'), check('isolation', 2)] },
      business: { checks: ['stories', 'protocol', ...errors].map(id => check(id, 0)) },
      product: { checks: [{ ...check('browser', requiredUi.length, ui), required: requiredUi }, check('review', 1, ui)] },
    },
  }
  try {
    const source = text(planPath)
    const { source: model, data } = JSON.parse(source)
    Object.assign(report.baseline, { cli: text('.evidence-cli-version').trim(), model,
      suiteDigest: createHash('sha256').update(source).digest('hex') })
    const groups = report.layers.business.checks
    for (const flow of data.flows) {
      const item = groups.find(c => c.name === group(flow))
      if (!item || !flow.steps.length) throw Error(`No checks for ${flow.id}`)
      item.expected++
    }
    report.layers.business.obligations = data.obligations.length
    if (!data.obligations.length || groups.some(c => !c.expected)) throw Error('Empty acceptance selection')
  } catch (error) {
    report.inventoryError = error.message
  }
  return report
}

const report = init ? inventory(name) : json(path)
const checks = Object.values(report.layers).flatMap(layer => layer.checks)
const get = id => checks.find(c => c.name === id)
const terminal = c => !['blocked', 'running', 'not_selected', 'pending_review', 'passed'].includes(c.status)
function save() {
  for (const layer of Object.values(report.layers)) {
    const selected = layer.checks.filter(c => c.status !== 'not_selected')
    layer.expected = selected.reduce((n, c) => n + c.expected, 0)
    layer.passed = selected.reduce((n, c) => n + c.passed, 0)
    layer.status = selected.find(terminal)?.status ?? selected.find(c => c.status !== 'passed')?.status ??
      (selected.length ? 'passed' : 'not_selected')
  }
  writeFileSync(path + '.tmp', JSON.stringify(report, null, 2) + '\n')
  renameSync(path + '.tmp', path)
}

function javaResults(item, code) {
  const files = readdirSync(`${run}/java`).filter(f => f.endsWith('.txt'))
  item.tests = {}
  for (const file of files) {
    const raw = text(`${run}/java/${file}`)
    const match = raw.match(/Tests run: (\d+), Failures: (\d+), Errors: (\d+), Skipped: (\d+)/)
    if (!match) return 'environment_error'
    const [count, failures, errors, skipped] = match.slice(1).map(Number)
    const suite = file.split('.').at(-2)
    item.tests[suite] = { count, failures, errors, skipped, file: `java/${file}` }
    item.passed += count - failures - errors - skipped
    if (failures || errors || skipped) item.failure = raw.slice(0, 1200)
  }
  if (!files.length) return 'environment_error'
  if (code || item.failure || Object.entries(javaSuites).some(([suite, n]) => item.tests[suite]?.count !== n)) return 'assertion_failed'
  return item.passed === item.expected ? 'passed' : 'assertion_failed'
}

function browserResults(item, code) {
  const raw = json(`${run}/browser.json`)
  const specs = raw.suites.flatMap(s => s.specs)
  item.cases = specs.map(s => {
    const id = s.title.split(' ')[0]
    const result = s.tests[0]?.results.at(-1)
    const passed = s.tests.length === 1 && s.tests[0].status === 'expected' && result?.status === 'passed'
    const api = s.file.includes('guards') || id.includes('-api-')
    const entry = { id, title: s.title, file: s.file, type: api ? 'api' : 'page', passed }
    if (!passed) {
      const quote = id === 'Q1-expiry' || id === 'Q1-mobile'
      const flow = quote ? 'order-from-quotation-procurement-negotiation' :
        id.startsWith('D1') ? 'direct-order' : 'order-from-quotation'
      if (id.startsWith('R2-')) {
        const timeline = /fulfillment|source|direct-mobile/.test(id)
        entry.work = { feature: timeline ? 'T1' : 'B1/S1', lookup: 'docs/product.md#读取需求',
          issues: (timeline ? [94] : [93, 95]).map(n => `https://github.com/evidence-modeling/Evidence/issues/${n}`) }
      } else if (id.startsWith('O1-')) {
        entry.work = { feature: 'O1', lookup: 'docs/order-search.md', issue: 'https://github.com/evidence-modeling/Evidence/issues/88' }
      } else {
        entry.work = work(flow, flow + (quote ? '#quote' : '#sign'))
      }
      entry.reason = result?.error?.message ?? result?.status ?? 'missing result'
    }
    return entry
  })
  item.missing = requiredUi.filter(id => !item.cases.some(c => c.id === id))
  item.passed = item.cases.filter(c => c.passed).length
  if (!specs.length || raw.errors.length || item.cases.some(c => /browserType.launch|Executable doesn't exist/.test(c.reason))) return 'environment_error'
  return !code && !item.missing.length && specs.length === item.expected && item.passed === item.expected ? 'passed' : 'assertion_failed'
}

function evaluate(item, code) {
  const log = text(`${run}/${item.log}`)
  if (code === 127 || code === 126) return 'environment_error'
  switch (item.name) {
    case 'setup':
      report.tools = log.trim().split('\n')
      if (code) return 'environment_error'
      break
    case 'model':
      if (report.inventoryError) return 'contract_drift'
      if (json(`${run}/model.json`).valid !== true) return 'assertion_failed'
      break
    case 'stories-model': {
      const stories = json(`${run}/stories-model.json`)
      const ids = ['direct-order', 'order-from-quotation-procurement-negotiation', 'order-from-quotation']
      item.passed = ids.filter(id => stories.some(s => s.flowId === id && s.scenes.length)).length
      if (item.passed !== ids.length) return 'assertion_failed'
      break
    }
    case 'export':
      if (code) return 'contract_drift'
      break
    case 'java': return javaResults(item, code)
    case 'database': if (code) return 'environment_error'; break
    case 'isolation':
      item.passed = ['/inquiries', '/commodity-orders'].filter(path => log.split('\n').includes(path)).length
      if (item.passed !== 2) return log.includes('fetch failed') ? 'environment_error' : 'assertion_failed'
      break
    case 'browser': return browserResults(item, code)
    case 'frontend': break
    default: return inspectHttp(run, item, report.baseline, code)
  }
  if (code) return 'assertion_failed'
  item.passed = item.expected
  return 'passed'
}

function finish(current, status) {
  const running = checks.find(c => c.status === 'running')
  if (running) running.status = 'environment_error'
  let failed = checks.find(terminal)
  if (!failed && (status || checks.some(c => c.status === 'blocked' && c.name !== 'review'))) {
    const item = get(current) ?? check(current)
    if (!get(current)) report.layers.engineering.checks.push(item)
    item.status = 'environment_error'
    item.passed = 0
    failed = item
  }
  if (failed) {
    report.status = failed.status
    report.failed = failed.name
    for (const item of checks) if (item.status === 'blocked') item.blockedBy = failed.name
    process.exitCode = 1
  } else {
    report.status = 'automated_passed'
    if (report.scope === 'with-ui') get('review').status = 'pending_review'
  }
  report.finished = new Date().toISOString()
  save()
  for (const [layer, result] of Object.entries(report.layers)) {
    console.log(`${layer}: ${result.status} (${result.passed}/${result.expected})`)
  }
}

if (init) {
  save()
  console.log(run)
} else if (action === 'interrupted') {
  if (!report.finished) finish('setup', 1)
} else if (action === 'finish') {
  finish(name, Number(exit))
} else {
  const item = get(name)
  if (report.finished || !item) throw Error(`Invalid run or check: ${name}`)
  if (action === 'start' && item.status === 'blocked') {
    if (name === 'setup' && report.baseline.commit !== git('rev-parse', 'HEAD')) throw Error('Case revision changed after setup')
    item.status = 'running'
  } else if (action === 'result' && item.status === 'running') {
    item.exit = Number(exit)
    try {
      item.status = evaluate(item, item.exit)
    } catch (error) {
      item.status = 'environment_error'
      item.reason = error.message
    }
    console.log(`${name}: ${item.status} (${item.passed}/${item.expected})`)
    if (terminal(item)) {
      item.reason ??= report.inventoryError ?? item.failure ?? ('See ' + item.log + ' and raw output for ' + name)
      if (['java', 'frontend', 'isolation'].includes(name)) {
        item.related = ['direct-order', 'order-from-quotation'].map(flow => work(flow, flow + '#sign'))
      }
      console.error(item.first ?? item.reason)
      process.exitCode = 1
    }
  } else throw Error(`Unexpected ${action} for ${name}: ${item.status}`)
  save()
}
