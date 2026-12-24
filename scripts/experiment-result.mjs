// Recompute the first-round denominators. Never combine retries or discard missing cases.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = (file) => JSON.parse(readFileSync(file, 'utf8'))
const plan = read(new URL('../.evidence/acceptance/evidence-acceptance.json', import.meta.url))
const required = new Map(plan.data.flows.map((flow) => [flow.id, flow.steps.length]))
assert.equal(required.size, 117)
const roles = ['采购方', '供货方']
const http = [
  ...roles.flatMap((role) => ['all', 'direct', 'quote'].map((mode) => `HTTP/${role}/${mode}`)),
  'HTTP/isolation',
  'HTTP/boundary',
]
const ui = roles.flatMap((role) =>
  [1440, 390].flatMap((width) =>
    ['filter', 'return', 'recover'].map((task) => `UI/${role}-${width}-${task}`),
  ),
)

// These are agent lifetimes, not continuous work. Do not count them as labor or savings.
function handoffs(folder) {
  const lines = readFileSync(`${folder}/events.txt`, 'utf8').trim().split('\n')
  const events = lines.map((line) => line.split(' '))
  const spans = ['product', 'service', 'client', 'acceptance'].map((role) => {
    const at = (kind) => {
      const matches = events.filter(([, who, event]) => who === role && event === kind)
      assert.ok(matches.length, `missing ${role} ${kind}`)
      if (kind === 'start') assert.equal(matches.length, 1, `multiple starts for ${role}`)
      // A later clarification must not move the first submission point.
      return Math.min(...matches.map(([stamp]) => Date.parse(stamp))) / 1000
    }
    const start = at('start'),
      end = at('end')
    assert.ok(end >= start)
    return { start, end }
  })
  const starts = spans.map((s) => s.start),
    ends = spans.map((s) => s.end)
  return {
    windowSeconds: Math.max(...ends) - Math.min(...starts),
    fourOpenSeconds: Math.max(0, Math.min(...ends) - Math.max(...starts)),
  }
}

function calculate(folder) {
  const { baseline, layers, status } = read(`${folder}/summary.json`)
  assert.equal(baseline.dirty, false, 'uncommitted candidate')
  assert.equal(baseline.suiteDigest, '7eb1e54e53e07b808a63aac31775f71fa590f81494089535ab9c56371912bc7b')
  const checks = new Map()
  for (const { id, passed } of read(`${folder}/checks.json`)) {
    assert.ok(http.includes(id) || ui.includes(id), `unknown case ${id}`)
    assert.ok(!checks.has(id), `duplicate or repeated case ${id}`)
    assert.equal(typeof passed, 'boolean')
    checks.set(id, passed)
  }
  const count = (ids) => ids.filter((id) => checks.get(id)).length
  const business = layers.business
  assert.equal(business.expected, 117)
  assert.equal(
    business.passed,
    business.checks.reduce((sum, c) => sum + c.passed, 0),
  )
  assert.ok(
    business.checks.every((c) => Number.isInteger(c.passed) && c.passed >= 0 && c.passed <= c.expected),
  )
  const flows = readFileSync(`${folder}/flows.jsonl`, 'utf8')
    .trim()
    .split('\n')
    .filter(Boolean)
    .map((line) => JSON.parse(line))
  const ids = new Set(flows.map((f) => f.flow))
  assert.equal(ids.size, flows.length, 'duplicate baseline flow')
  for (const flow of flows) {
    assert.ok(required.has(flow.flow), `unknown baseline flow ${flow.flow}`)
    assert.equal(typeof flow.passed, 'boolean')
    if (flow.passed) assert.equal(flow.steps, required.get(flow.flow), `incomplete flow ${flow.flow}`)
  }
  // Raw step status alone cannot replace the independent obligation checks in #51.
  assert.ok(flows.filter((f) => f.passed).length >= business.passed, 'missing baseline evidence')
  const browser = layers.product.checks.find((c) => c.name === 'browser')
  const review = layers.product.checks.find((c) => c.name === 'review')
  return {
    commit: baseline.commit,
    baselineStatus: status,
    ...handoffs(folder),
    model: `${layers.model.passed}/5`,
    engineering: `${layers.engineering.passed}/15`,
    regression: `${business.passed}/117`,
    added: `${count(http)}/8`,
    http: `${business.passed + count(http)}/125`,
    playwright: `${browser.passed}/6`,
    addedUI: `${count(ui)}/12`,
    review: review.status,
    browserFailures: browser.cases?.filter((c) => !c.passed).map((c) => c.id),
    failedAdded: [...checks].filter(([, passed]) => !passed).map(([id]) => id),
    missingAdded: [...http, ...ui].filter((id) => !checks.has(id)),
  }
}

const folders = process.argv.slice(2)
assert.equal(folders.length, 2, 'supply one directory per arm from the same grading round')
const [A, B] = folders.map(calculate)
console.log(JSON.stringify({ A, B }, null, 2))
