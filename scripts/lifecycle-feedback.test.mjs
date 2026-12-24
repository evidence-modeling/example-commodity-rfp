import assert from 'node:assert/strict'
import { execFile, execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'

const path = relative => fileURLToPath(new URL(relative, import.meta.url))
const script = path('./lifecycle-feedback.mjs')
const plan = path('../.evidence/acceptance/evidence-acceptance.json')
const invoke = (dir, option, source = plan) => JSON.parse(execFileSync(process.execPath,
  [script, ...(option ? [option] : []), dir, source], { encoding: 'utf8' }))
const archive = name => path('../docs/experiment/lifecycle/repeat/' + name)
const tmp = t => {
  const dir = mkdtempSync(join(tmpdir(), 'lifecycle-feedback-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  return dir
}
const save = (dir, name, value) => writeFileSync(join(dir, name), typeof value === 'string' ? value : JSON.stringify(value))
const inventory = (business, browser) => ({ layers: { business: { checks: business }, product: { checks: browser ? [browser] : [] } } })
const locator = "getByRole('region', { name: '履约时间线', exact: true }).getByText(/未产生/).first()"
const message = `Error: expect(locator).toBeVisible() failed\n\nLocator: ${locator}\nExpected: visible\nTimeout: 5000ms\nError: element(s) not found\n`

test('sealed HTTP failure returns only the observed direct signature, not planned follow-up calls', () => {
  const { feedback, diagnostics } = invoke(archive('1/change-A'), '--audit')
  assert.deepEqual(Object.keys(feedback), ['Service'])
  const [observed] = feedback.Service
  assert.deepEqual(feedback.Service.map(x => x.occurrenceId), ['direct-order#sign'])
  assert.equal(observed.route, '/commodity-orders')
  assert.equal(observed.role, '采购方')
  assert.deepEqual(observed.assertions, [
    { field: '_links.ev:request-delivery.href', expected: true, actual: false },
    { field: '_links.ev:request-invoice.href', expected: true, actual: false },
  ])
  assert.equal(observed.expected, 201)
  assert.equal(observed.actual, 201)
  assert.ok(diagnostics.some(item => item.stage === 'acceptance-browser' && item.status === 'not_executed'))
  assert.doesNotMatch(JSON.stringify(feedback), /order-from-quotation|direct-order#bill/)
})

test('sealed mobile failures replay the cropped witness, and a sealed pass sends nothing', () => {
  for (const run of ['1/change-A-R2', '1/change-B-R2']) {
    const feedback = invoke(archive(run))
    assert.deepEqual(Object.keys(feedback), ['Client'])
    const [observed] = feedback.Client
    assert.equal(observed.caseId, 'R2-direct-mobile')
    assert.equal(observed.assertion.locator, locator)
    assert.equal(observed.assertion.expected, 'visible')
    assert.equal(observed.assertion.actual, 'element(s) not found')
    assert.equal(observed.visibleState.facts.find(f => f.label === '付款凭证')?.text, '暂不可确认')
    assert.equal(observed.steps, 'not_observed')
    assert.equal(observed.role, 'not_observed')
    assert.match('chromium workspaces.spec.ts R2-direct-mobile 窄屏', new RegExp(observed.replay.grep))
  }
  assert.deepEqual(invoke(archive('2/change-B')), {})
})

test('missing artifacts and incomplete cases are diagnostics, not participant defects', t => {
  const dir = tmp(t)
  save(dir, 'stages.txt', 'java 0\nfrontend 0\nindependent 1\nbrowser 1\nregression 1\n')
  save(dir, 'checks.json', '{ malformed')
  save(dir, 'regression.json', inventory([{ name: 'stories', status: 'environment_error' }, { name: 'protocol', status: 'blocked' }],
    { name: 'browser', status: 'assertion_failed', cases: [{ id: 'R2-direct-mobile', passed: false, reason: 'missing result' }] }))
  const { feedback, diagnostics } = invoke(dir, '--audit')
  assert.deepEqual(feedback, {})
  assert.ok(diagnostics.some(item => item.stage === 'independent' && item.status === 'missing_evidence'))
  assert.ok(diagnostics.some(item => item.stage === 'stories' && item.status === 'blocked'))
  assert.ok(diagnostics.some(item => item.stage === 'protocol' && item.status === 'not_executed'))
  assert.ok(diagnostics.some(item => item.stage === 'acceptance-browser' && item.status === 'missing_evidence'))
})

test('live capture binds each browser case and its last attempt to its own trace and safe snapshot', t => {
  const dir = tmp(t)
  const score = join(dir, 'score')
  mkdirSync(score)
  const cases = ['R2-direct-mobile', 'Q1-mobile', 'O1-narrow', 'R2-fulfillment'].map(id => ({ id, title: `${id} test`, file: `internal/${id}.spec.ts`,
    passed: false, type: 'page', reason: message }))
  const specs = cases.map((item, index) => {
    const attempt = join(dir, 'traces', item.id)
    mkdirSync(attempt, { recursive: true })
    const markdown = join(attempt, 'error-context.md')
    const scope = index === 1 ? '不存在' : '履约时间线'
    const page = `\n\`\`\`yaml\n- main:\n  - group "切换角色":\n    - button "采购方" [pressed]\n  - region "${scope}":\n    - paragraph: 付款凭证：暂不可确认\n    - paragraph: 交付凭证：LEAK_SNAPSHOT_SECRET\n\`\`\`\n\n# Test source\nLEAK_PRIVATE_CODE`
    if (index === 1) {
      const outside = join(dir, 'error-context.md')
      save(dir, 'error-context.md', page.replace('不存在', '履约时间线'))
      symlinkSync(outside, markdown)
    } else save(attempt, 'error-context.md', page)
    const trace = join(attempt, 'trace.zip')
    const event = (callId, method, title, params, error) => [
      { type: 'before', callId, method, title, params },
      { type: 'after', callId, ...(error ? { error: { message: error } } : {}) },
    ]
    const events = [
      ...event('1', 'pw:api', 'Set viewport size', { width: index ? '390' : '375', height: '812' }),
      ...event('2', 'pw:api', 'Fill "LEAK_FORM_VALUE"', { locator: "getByLabel('订购货号')" }),
      ...event('3', 'expect', 'Expect "toBeVisible"', { locator }, message),
      ...event('4', 'pw:api', 'Click', { locator: "getByRole('button', { name: '供货方' })" }),
    ]
    save(attempt, 'test.trace', events.map(e => JSON.stringify(e)).join('\n') + '\n')
    execFileSync('zip', ['-q', trace, 'test.trace'], { cwd: attempt })
    const latest = { status: index === 2 ? 'skipped' : 'failed', error: { message, stack: 'LEAK_STACK' },
      attachments: [{ name: 'error-context', path: markdown }, { name: 'trace', path: trace }] }
    const earlier = { status: 'failed', error: { message: 'Omitted retry' }, attachments: [] }
    return { title: item.title, file: item.file, tests: [{ results: [earlier, latest] }] }
  })
  const summary = inventory([], { name: 'browser', status: 'assertion_failed', cases })
  save(dir, 'summary.json', summary)
  save(score, 'regression.json', summary)
  save(dir, 'browser.json', { suites: [{ suites: [{ specs: [...specs, specs.at(-1)] }] }] })
  save(score, 'regression-observations.json', invoke(dir, '--capture-regression'))
  const { feedback, diagnostics } = invoke(score, '--audit')
  assert.deepEqual(feedback.Client.map(item => [item.caseId, item.viewport.width]), [['R2-direct-mobile', 375], ['Q1-mobile', 390]])
  assert.deepEqual(feedback.Client[0].steps, [{ action: 'fill', target: "getByLabel('订购货号')" }])
  assert.equal(feedback.Client[0].role, '采购方')
  assert.equal(feedback.Client[0].visibleState.facts[0].text, '暂不可确认')
  assert.equal(feedback.Client[1].visibleState, 'not_observed')
  assert.ok(diagnostics.some(item => item.status === 'not_executed' && item.stage === 'acceptance-browser'))
  assert.ok(diagnostics.some(item => item.reason === 'case_result_not_uniquely_attributable'))
  assert.doesNotMatch(JSON.stringify(feedback), /LEAK_|internal\/|trace\.zip|供货方|O1-narrow|R2-fulfillment/)
  // A summary from another run must never consume the first run's detailed evidence.
  save(score, 'regression.json', { ...summary, finished: 'later' })
  assert.equal(invoke(score).Client[0].visibleState, 'not_observed')
})

test('live HTTP capture joins dependencies within a flow and strips credentials and arbitrary payloads', t => {
  const dir = tmp(t)
  const suiteDigest = createHash('sha256').update(readFileSync(plan)).digest('hex')
  const baseline = { suiteDigest }
  const caseA = { flow: 'direct-order', occurrenceId: 'direct-order#sign' }
  const failed = { flow: 'direct-order', occurrenceId: 'direct-order#bill#discover' }
  const badAssertion = { path: '_links.ev:request-delivery.href', passed: false, expected: true, actual: 'https://user:LEAK_HTTP_CREDENTIAL@host/secret' }
  const summary = { baseline, ...inventory([{ name: 'stories', status: 'assertion_failed', defects: [
    { ...failed, expected: 200, actual: 200, failed: [badAssertion] },
    { flow: 'direct-order', occurrenceId: 'direct-order#bill', reason: 'missing, out of order or skipped' },
  ] }]) }
  const target = 'http://127.0.0.1:17300'
  save(dir, 'target', target)
  save(dir, 'summary.json', summary)
  save(dir, 'regression.json', summary)
  const suite = { targetUrl: target, planDigest: 'sha256:' + suiteDigest, steps: [
    { ...caseA, flow: 'order-from-quotation', method: 'POST', status: 404, expectedStatus: 201, passed: false },
    { ...caseA, method: 'POST', status: 201, expectedStatus: 201, passed: true },
    { ...failed, method: 'GET', status: 200, expectedStatus: 200, passed: false, assertions: [badAssertion] },
  ] }
  save(dir, 'stories.json', { targetUrl: target, input: { current: { suiteDigest } }, suites: [suite] })
  save(dir, 'regression-observations.json', invoke(dir, '--capture-regression'))
  const { Service: [entry] } = invoke(dir)
  assert.deepEqual(entry.fixture.completedDependencies.map(req => [req.occurrenceId, req.status]), [['direct-order#sign', 201]])
  assert.equal(entry.assertions[0].actual, 'redacted')
  assert.doesNotMatch(JSON.stringify(entry), /credential|127\.0\.0\.1|order-from-quotation/)
})

test('build replay uses executed raw HTTP steps, not the inventory of failed flows', t => {
  const dir = tmp(t)
  const suiteDigest = createHash('sha256').update(readFileSync(plan)).digest('hex')
  const target = 'http://127.0.0.1:17300'
  save(dir, 'target', target)
  save(dir, 'regression.json', [{ name: 'stories', status: 'assertion_failed', failed: ['direct-order', 'order-from-quotation'] }])
  save(dir, 'stories.json', { targetUrl: target, input: { current: { suiteDigest } }, suites: [{ targetUrl: target,
    planDigest: 'sha256:' + suiteDigest, steps: [
      { flow: 'direct-order', occurrenceId: 'direct-order#sign', method: 'POST', expectedStatus: 201, status: 500, passed: false },
      { flow: 'direct-order', occurrenceId: 'direct-order#bill#discover', method: 'GET', expectedStatus: 200, skipped: true },
      { flow: 'order-from-quotation', occurrenceId: 'order-from-quotation#sign', method: 'POST', expectedStatus: 201, errored: true },
    ] }] })
  const { feedback, diagnostics } = invoke(dir, '--audit')
  assert.deepEqual(feedback.Service.map(item => [item.occurrenceId, item.expected, item.actual]), [['direct-order#sign', 201, 500]])
  assert.equal(feedback.Service[0].replay.tier, 'smoke')
  assert.ok(diagnostics.some(item => item.stage === 'stories' && item.status === 'not_executed'))
  assert.ok(diagnostics.some(item => item.stage === 'stories' && item.status === 'blocked'))
})

test('independent HTTP captures an actual response without forwarding its private body', async t => {
  const dir = tmp(t)
  let fixtureAsOf
  const server = createServer((req, res) => {
    fixtureAsOf ??= req.headers['x-evidence-asof']
    res.writeHead(503, { 'content-type': 'text/plain' })
    res.end('PRIVATE_ERROR_RESPONSE')
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(() => new Promise(resolve => server.close(resolve)))
  const target = 'http://127.0.0.1:' + server.address().port
  const code = await new Promise(resolve => execFile(process.execPath,
    [path('./lifecycle-http.mjs'), target, 'build', dir], { timeout: 3000 }, error => resolve(error?.code)))
  assert.equal(code, 1)
  const report = invoke(dir)
  const quotation = report.Service.find(entry => entry.caseId === 'quotation')
  const [{ fixtureOffsetMs, ...request }] = quotation.requests
  assert.ok(Number.isInteger(fixtureOffsetMs))
  assert.deepEqual(request, { method: 'POST', route: '/inquiries', role: '采购方', fixtureAsOf, expected: 201, actual: 503 })
  assert.deepEqual(quotation.assertion, { expected: 201, actual: 503 })
  assert.doesNotMatch(JSON.stringify(report), /PRIVATE_ERROR_RESPONSE|127\.0\.0\.1|cotton-01/)
})
