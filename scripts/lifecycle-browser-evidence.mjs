import { spawnSync } from 'node:child_process'
import { readFileSync, realpathSync, statSync } from 'node:fs'
import { isAbsolute, relative, resolve, sep } from 'node:path'
import { stripVTControlCharacters } from 'node:util'

export const unknown = 'not_observed'
const redacted = 'redacted'
const labels = new Set(('上一页 下一页 交付凭证 交付数量 付款凭证 付款凭证编号 供货工作台 供货方 发货单号 发起询价 可签约 商品订单 填入示例 履约时间线 工作台 工作台清单 已获报价 开票凭证 按报价签约 按报价签署订单 提交报价 提交询价书 查看已签订单 查询 每件单价 没有匹配的订单 清空 申请交付 申请付款 申请开票 直接签约 确认交付 确认付款 确认开票 签署订单合同 订单列表 订单合同签署成功 订单待办 订单详情 订购数量 订购货号 询价与报价 询价列表 询价详情 请输入金额，最多两位小数 货号 返回列表 采购工作台 采购方 重新读取履约').split(' '))
const states = new Set(['直接签约', '按报价签约', '未产生', '暂不可确认', '不适用', '已签署', '已产生', '已完成', '不可见', '订单合同签署成功'])
const text = value => typeof value === 'string' ? stripVTControlCharacters(value) : ''
const list = value => Array.isArray(value) ? value : []
const safeLabel = value => labels.has(value) || states.has(value) ? value : null
const isRole = value => value === '采购方' || value === '供货方'
const visible = new Set(['visible', 'hidden', 'attached', 'detached', 'enabled', 'disabled', 'checked', 'unchecked', 'truthy', 'falsy', 'undefined', 'null', 'NaN', 'element(s) not found'])

// Never forward call logs, stack frames, candidate text dumps, arbitrary locator code or attachment paths.
// Reconstruct known locator operations from the failure, replacing any non-public operands.
function locator(value) {
  if (typeof value !== 'string' || value.length > 400) return unknown
  const parts = []
  let rest = value
  while (rest) {
    const match = rest.match(/^\.?((getByRole)\('([a-z]+)'(?:, \{ ([^}]+) \})?\)|(getByText|getByLabel|filter)\(([^)]{1,140})\)|(first|last)\(\)|nth\((\d{1,2})\))/)
    if (!match) return unknown
    const [, , byRole, role, options, byText, operand, end, index] = match
    const literal = /^(?:name: |hasText: )?('([^']*)'|"([^"]*)"|\/([^/]+)\/)(?:, (.+))?$/
    const arg = (typeof options === 'string' ? options : operand)?.match(literal)
    let formatted = ''
    if (arg) {
      const label = arg[2] ?? arg[3] ?? arg[4]
      const allowedRegex = arg[4] && label.split('|').every(word => safeLabel(word) || word === '询价' || word === '报价')
      const safe = allowedRegex ? `/${label}/` : `'${!arg[4] && safeLabel(label) ? label : redacted}'`
      const flags = arg[5]?.replace(/^\{ (.*) \}$/, '$1').split(', ').filter(flag => /^(?:exact|pressed): (?:true|false)$|^level: [1-6]$/.test(flag)) ?? []
      formatted = [safe, ...flags].join(', ')
    }
    if (byRole) {
      if (!/^(alert|button|cell|checkbox|combobox|dialog|form|group|heading|link|list|listitem|main|navigation|region|row|status|table|textbox)$/.test(role)) return unknown
      parts.push(`getByRole('${role}'${formatted ? `, { name: ${formatted} }` : ''})`)
    } else if (byText) {
      if (!formatted) return unknown
      parts.push(byText === 'filter' ? `filter({ hasText: ${formatted} })` : `${byText}(${formatted.replace(/, (exact: \w+)$/, ', { $1 }')})`)
    } else parts.push(end ? `${end}()` : `nth(${index})`)
    rest = rest.slice(match[0].length)
  }
  return parts.join('.') || unknown
}

export function observedValue(value) {
  if (typeof value === 'boolean' || value === null || (typeof value === 'number' && Number.isFinite(value))) return value
  if (typeof value !== 'string') return value === undefined ? unknown : redacted
  if (safeLabel(value) || visible.has(value)) return value
  if (/^-?(?:0|[1-9]\d{0,7})(?:\.\d{1,4})?$/.test(value)) return Number(value)
  const quoted = value.match(/^(['"])([^'"]+)\1$/)?.[2]
  if (quoted && (safeLabel(quoted) || visible.has(quoted))) return quoted
  return redacted
}

export function browserAssertion(message) {
  const lines = text(message).split(/\n\s*(?:Call log:|at |# Test source)/, 1)[0].split('\n').map(line => line.trim())
  const matcher = lines.map(line => line.match(/^(?:Error: )?expect\([^\n]*?\)\.((?:not\.)?to[A-Z]\w{1,40})\(/)?.[1]).find(Boolean)
  const actual = lines.find(line => /^Received(?: string| value| number)?: /.test(line))?.split(/: (.*)/s)[1]
  const expected = lines.find(line => /^Expected(?: string| substring| pattern| value| number)?: /.test(line))?.split(/: (.*)/s)[1]
  const missing = lines.includes('Error: element(s) not found') || lines.includes('element(s) not found')
  const strict = lines.some(line => /^(?:Error: )?(?:locator\.\w+: )?strict mode violation/.test(line))
  const timeoutMs = lines.find(line => /^Timeout: \d{1,6}ms$/.test(line))?.match(/\d+/)?.[0]
  return { matcher: matcher ?? unknown, locator: locator(lines.find(line => line.startsWith('Locator: '))?.slice(9)),
    expected: observedValue(expected), actual: missing ? 'element(s) not found' : strict ? 'multiple_matches' : observedValue(actual),
    ...(timeoutMs ? { timeoutMs: Number(timeoutMs) } : {}) }
}

// Only the named assertion region, its known fact labels and actual rendered state are eligible.
// The rest of the snapshot (and test source embedded in error-context.md) is never serialized.
export function visibleFacts(snapshot, assertion) {
  const scope = assertion.locator.match(/getByRole\('(?:region|form|group)', \{ name: '([^']+)'/)?.[1]
  if (!scope) return unknown
  const lines = snapshot.split('\n')
  const heading = new RegExp(`^( +)- (?:region|group|form) "${scope}":\\s*$`)
  const matches = lines.flatMap((line, index) => heading.test(line) ? [index] : [])
  if (matches.length !== 1) return unknown
  const start = matches[0]
  const indent = lines[start].match(heading)[1].length
  const facts = []
  for (let i = start + 1; i < lines.length; i++) {
    const line = lines[i]
    if (line.trim() && line.search(/\S/) <= indent) break
    const pair = line.match(/^\s+- (?:paragraph|status|text|alert): (订单来源|询价与报价依据|付款申请|付款凭证|交付申请|交付凭证|开票申请|开票凭证)：([^\r\n]+)$/)
    if (pair && states.has(pair[2])) facts.push({ label: pair[1], text: pair[2] })
  }
  return facts.length ? { region: scope, facts: facts.slice(0, 8) } : unknown
}

const safeView = value => typeof value === 'string' && /^(?:\/|\/\?view=(?:workspace|inquiries|orders))$/.test(value) ? value : unknown
function traceContext(archive, error) {
  const blank = { steps: unknown, role: unknown, viewport: unknown }
  if (!archive) return blank
  const trace = spawnSync('unzip', ['-p', archive, 'test.trace'], { encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 })
  if (trace.status !== 0) return blank
  const actions = new Map()
  const steps = []
  let viewport = unknown
  let role = unknown
  let failed = false
  for (const line of trace.stdout.split('\n')) {
    if (!line) continue
    let entry
    try { entry = JSON.parse(line) } catch (error) { if (error instanceof SyntaxError) return blank; throw error }
    if (entry.type === 'before') {
      if (entry.method === 'hook' && entry.title === 'After Hooks') break
      actions.set(entry.callId, entry)
      continue
    }
    if (entry.type !== 'after' || !actions.has(entry.callId)) continue
    const call = actions.get(entry.callId)
    actions.delete(entry.callId)
    if (entry.error && (call.method === 'expect' || call.method === 'pw:api')) {
      failed = text(entry.error.message).trim() === text(error).trim()
      break
    }
    if (call.method === 'pw:api') {
      if (call.title === 'Set viewport size') {
        const width = Number(call.params?.width), height = Number(call.params?.height)
        if ([width, height].every(n => Number.isInteger(n) && n > 0 && n <= 4096)) viewport = { width, height }
      } else if (call.title === 'Navigate') {
        const view = safeView(call.subtitle)
        if (view !== unknown) steps.push({ action: 'navigate', view })
      } else if (call.title === 'Click' || call.title?.startsWith('Fill ')) {
        const target = locator(call.params?.locator)
        if (target !== unknown) steps.push({ action: call.title === 'Click' ? 'click' : 'fill', target })
      }
    } else if (call.method === 'expect') {
      const target = locator(call.params?.locator)
      const observedRole = target.match(/getByRole\('button', \{ name: '(采购方|供货方)',.*pressed: true/)?.[1]
      if (observedRole) role = observedRole
      if (call.title === 'Expect "toBeVisible"' && target !== unknown) steps.push({ action: 'visible', target })
    }
  }
  // A trace with no matching failing operation cannot establish the pre-failure sequence.
  return failed ? { steps: steps.length ? steps.slice(-20) : unknown, role, viewport } : blank
}

function snapshotRole(snapshot) {
  const matches = [...snapshot.matchAll(/^([ ]*)- group "切换角色":\s*\n((?:\1 {2,}[^\r\n]*\n)*)/gm)]
  const pressed = [...(matches.length === 1 ? matches[0][2] : '').matchAll(/^\s*- button "(采购方|供货方)" \[pressed\]\s*$/gm)]
  return pressed.length === 1 && isRole(pressed[0][1]) ? pressed[0][1] : unknown
}

function attachment(run, result, name, basename) {
  const paths = list(result.attachments).filter(item => item.name === name && typeof item.path === 'string')
  if (paths.length !== 1) return null
  try {
    const root = resolve(realpathSync(run), 'traces')
    if (realpathSync(root) !== root) return null
    const file = realpathSync(resolve(run, paths[0].path))
    const child = relative(root, file)
    return child && !isAbsolute(child) && child !== '..' && !child.startsWith(`..${sep}`) && file.endsWith(sep + basename) && statSync(file).isFile() ? file : null
  } catch (error) { if (error.code === 'ENOENT' || error.code === 'ENOTDIR') return null; throw error }
}

function* browserSpecs(suites) {
  for (const suite of list(suites)) {
    yield* list(suite.specs)
    yield* browserSpecs(suite.suites)
  }
}

export function browserCaseId(value) {
  return typeof value === 'string' && /^(?:D1|I1|Q1|O1|R2)-[\w-]{1,40}$/.test(value) ? value : null
}

export function browserObservations(run, report, cases) {
  if (!Array.isArray(report?.suites)) return []
  const specs = [...browserSpecs(report.suites)]
  return list(cases).flatMap(item => {
    if (item.passed !== false || !browserCaseId(item.id)) return []
    const same = specs.filter(s => s.title === item.title && s.file === item.file)
    const unattributed = { id: item.id, status: 'unattributed' }
    if (same.length !== 1 || same[0].tests?.length !== 1) return [unattributed]
    const result = list(same[0].tests[0].results).at(-1)
    if (!result) return [unattributed]
    if (['skipped', 'interrupted'].includes(result.status)) return [{ id: item.id, status: result.status }]
    if (!['failed', 'timedOut'].includes(result.status)) return [unattributed]
    const error = result.error?.message ?? result.errors?.[0]?.message ?? ''
    if (/browserType\.launch|Executable doesn't exist/.test(error)) return [{ id: item.id, status: 'blocked' }]
    const assertion = browserAssertion(error)
    const contextPath = attachment(run, result, 'error-context', 'error-context.md')
    const context = contextPath && statSync(contextPath).size <= 2 * 1024 * 1024 ? readFileSync(contextPath, 'utf8') : ''
    const snapshot = context.split(/^# Test source\s*$/m)[0].match(/^```yaml\r?\n([\s\S]*?)^```\s*$/m)?.[1] ?? ''
    const prior = traceContext(attachment(run, result, 'trace', 'trace.zip'), error)
    const role = snapshotRole(snapshot)
    return [{ id: item.id, status: result.status, assertion, ...prior, role: role === unknown ? prior.role : role,
      visibleState: visibleFacts(snapshot, assertion) }]
  })
}
