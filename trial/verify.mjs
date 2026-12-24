#!/usr/bin/env node
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { existsSync, realpathSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const roles = {
  buyer: '7e478f09-9208-5ddf-92c7-d48551a25827',
  supplier: '156330a3-78e1-56eb-a7d0-f5a95e2247e2',
  inquirer: 'afcb98fa-15d1-5ab4-9b33-78b41085755d',
  quoter: 'bcf7ec24-960e-5c7d-b93e-c00e2744e37b',
}
const HAL = 'application/hal+json'
const PROBLEM = 'application/problem+json'
const ordersRel = 'ev:commodity-orders'
const signRel = 'ev:sign-commodity-order'
const terms = { sku: 'cotton-01', quantity: 2, unit_price_minor: 1250 }
const early = '2025-01-01T00:00:00Z'
const newer = '2025-01-01T01:00:00Z'
const expired = '2025-01-04T00:00:00Z'

function localRoot(argument) {
  const url = new URL(argument)
  assert.ok(['http:', 'https:'].includes(url.protocol)
    && ['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname)
    && !url.username && !url.password && url.href === `${url.origin}/`,
  '只接受本机 HTTP(S) 服务根地址（例如 http://127.0.0.1:8080）')
  return url
}

function client(root, tenant, role) {
  return async (href, { input, key, at = early, status = input === undefined ? 200 : 201,
    code, actorRole = role } = {}) => {
    const url = new URL(href, root)
    assert.ok(url.origin === root.origin && !url.username && !url.password && !url.hash,
      `拒绝跟随非本机服务链接：${url.href}`)
    const method = input === undefined ? 'GET' : 'POST'
    const label = `${method} ${url.pathname}${url.search} [${tenant}/${role ?? '未认证'}]`
    const response = await fetch(url, {
      method,
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(10_000),
      headers: {
        Accept: `${HAL}, ${PROBLEM}`,
        'x-evidence-asof': at,
        ...(role ? { 'x-evidence-role': role, 'x-evidence-actor': `${tenant}:${actorRole}` } : {}),
        ...(input === undefined ? {} : { 'Content-Type': 'application/json' }),
        ...(key ? { 'Idempotency-Key': key } : {}),
      },
      body: input === undefined ? undefined : JSON.stringify(input),
    }).catch(cause => { throw new Error(`${label}：请求失败`, { cause }) })
    const text = await response.text()
    assert.equal(response.status, status, `${label}：预期 ${status}，实际 ${response.status}：${text.slice(0, 500)}`)
    assert.equal(response.headers.get('content-type')?.split(';')[0], status >= 400 ? PROBLEM : HAL, label)
    const body = JSON.parse(text)
    if (code) {
      assert.equal(body.code, code, label)
      assert.equal(body.status, status, label)
    }
    const location = response.headers.get('location')
    if (status === 201) assert.ok(location, `${label}：缺少 Location`)
    return { body, url, location }
  }
}

function link({ body, url }, rel) {
  const value = body._links?.[rel]
  const href = Array.isArray(value) ? value[0]?.href : value?.href
  assert.equal(typeof href, 'string', `${url}：没有 ${rel} 链接`)
  return new URL(href, url)
}

function orderMoney(body, context) {
  for (const [field, value] of Object.entries(terms)) assert.equal(body[field], value, `${context}：${field}`)
  assert.equal(body.total_amount_minor, terms.quantity * terms.unit_price_minor, `${context}：总价（分）`)
  assert.ok(typeof body.id === 'string' && body.id.length > 0, `${context}：合同编号为空`)
}

function createdOrder(result) {
  orderMoney(result.body, result.url)
  const href = new URL(result.location, result.url)
  assert.equal(href.href, link(result, 'self').href, '签约 Location 与合同 self 应一致')
  return { id: result.body.id, href }
}

function pageUrl(href, source, limit) {
  const url = new URL(href)
  if (source !== undefined) url.searchParams.set('source', source)
  if (limit !== undefined) url.searchParams.set('limit', String(limit))
  return url
}

async function seed(root, tenant, checkSigning = false) {
  const buyer = client(root, tenant, roles.buyer)
  const inquirer = client(root, tenant, roles.inquirer)
  const quoter = client(root, tenant, roles.quoter)
  const directAction = link(await buyer('/'), signRel)
  const inquiryAction = link(await inquirer('/'), 'ev:open-inquiry')
  const directKey = randomUUID()

  if (checkSigning) {
    await buyer(directAction, { input: { ...terms, total_amount_minor: 1 }, key: randomUUID(),
      status: 422, code: 'input.forbiddenField' })
  }
  const direct = createdOrder(await buyer(directAction, { input: terms, key: directKey }))
  if (checkSigning) {
    const retry = createdOrder(await buyer(directAction, { input: terms, key: directKey, at: newer }))
    assert.equal(retry.id, direct.id, '直签幂等重试不得产生另一份合同')
  }

  async function makeQuote() {
    const inquiry = await inquirer(inquiryAction, {
      input: { sku: terms.sku, quantity: terms.quantity }, key: randomUUID(),
    })
    const quoteAction = link(await quoter(link(inquiry, 'self')), 'ev:propose-quotation')
    const quotation = await quoter(quoteAction, { input: {} })
    assert.equal(quotation.body._links[signRel], undefined, '报价角色不能获得按报价签约动作')
    assert.equal(quotation.body.unit_price_minor, terms.unit_price_minor, '测试货号报价单价')
    assert.equal(quotation.body.quoted_total_minor, 2500, '服务推导的整单报价（分）')
    const href = new URL(quotation.location, quotation.url)
    const view = await inquirer(href)
    return { href, action: link(view, signRel), expiration: view.body.expired_at }
  }

  const quoted = []
  for (let i = 0; i < 21; i++) {
    const quote = await makeQuote()
    if (checkSigning && i === 0) {
      await quoter(quote.action, { input: terms, status: 403, code: 'role.forbidden' })
      await buyer(quote.action, { input: terms, status: 403, code: 'role.forbidden' })
      for (const mismatch of [{ ...terms, unit_price_minor: 1251 }, { ...terms, quantity: 3 }]) {
        await inquirer(quote.action, { input: mismatch, status: 409, code: 'guard.rejected' })
      }
      await inquirer(quote.action, { input: { ...terms, total_amount_minor: 1 },
        status: 422, code: 'input.forbiddenField' })
    }
    const order = createdOrder(await inquirer(quote.action, { input: terms }))
    if (checkSigning && i === 0) {
      assert.ok(Date.parse(quote.expiration) < Date.parse(expired), '复验时点须晚于已签报价截止时间')
      const signedQuote = await inquirer(quote.href, { at: expired })
      assert.equal(signedQuote.body._links[signRel], undefined, '已签且已过期的报价不能再次签约')
      const entry = await inquirer(link(signedQuote, 'ev:contracts'), { at: expired })
      assert.equal(entry.body.id, order.id, '报价上下文应指向已成立的原合同')
      assert.equal(link(entry, 'self').href, order.href.href, '报价上下文与订单上下文编号应一致')
    }
    quoted.push({ ...order, quotation: quote.href })
  }

  if (checkSigning) {
    const unsigned = await makeQuote()
    const late = await inquirer(unsigned.href, { at: expired })
    assert.equal(late.body._links[signRel], undefined, '只有有效报价才提供签约动作')
    await inquirer(unsigned.action, { input: terms, at: expired, status: 409, code: 'guard.rejected' })
  }

  // Make the first unfiltered page contain only direct orders. Equal timestamps
  // within a group also check that filtering retains the legacy insertion order.
  const recentDirect = []
  for (let i = 0; i < 20; i++) {
    recentDirect.push(createdOrder(await buyer(directAction, { input: terms, key: randomUUID(), at: newer })))
  }
  const all = [direct, ...quoted, ...recentDirect].toReversed()
  assert.equal(new Set(all.map(row => row.id)).size, all.length, '独立签约应生成不同的合同编号')
  return { direct, quoted, recentDirect, all }
}

async function walk(call, collection, source, expected, limit) {
  const pageSize = limit ?? 20
  let href = pageUrl(collection, source, limit)
  let firstNext
  const details = new Map()
  for (let offset = 0; ; offset += pageSize) {
    const page = await call(href, { at: expired })
    const context = `${source ?? '旧列表'}第 ${offset / pageSize + 1} 页（每页 ${pageSize} 笔）`
    const rows = page.body._embedded?.[ordersRel]
    assert.ok(Array.isArray(rows), `${context}：没有订单数组`)
    const slice = expected.slice(offset, offset + pageSize)
    assert.deepEqual(rows.map(row => row.id), slice.map(row => row.id), `${context}：合同集合或顺序错误`)
    for (const [i, row] of rows.entries()) {
      orderMoney(row, context)
      const detail = link({ body: row, url: page.url }, 'self')
      assert.equal(detail.href, slice[i].href.href, `${context}：摘要没有指向原合同`)
      details.set(row.id, detail)
    }
    const first = link(page, 'first')
    assert.equal(first.searchParams.get('source'), source ?? null, `${context}：首屏链接来源不符`)
    assert.equal(first.searchParams.has('cursor'), false, `${context}：首屏链接不应有游标`)
    assert.equal(first.searchParams.get('limit'), String(pageSize), `${context}：首屏链接页长不符`)
    if (offset + pageSize >= expected.length) {
      assert.equal(page.body._links.next, undefined, `${context}：末页仍有下一页链接`)
      assert.equal(page.body.nextCursor, null, `${context}：末页仍有游标`)
      return { firstNext, details }
    }
    href = link(page, 'next')
    assert.equal(href.searchParams.get('source'), source ?? null, `${context}：下一页链接来源不符`)
    assert.equal(href.searchParams.get('limit'), String(pageSize), `${context}：下一页链接页长不符`)
    assert.ok(href.searchParams.get('cursor'), `${context}：下一页链接没有游标`)
    if (offset === 0) firstNext = href
  }
}

async function checkReads(root, ownTenant, otherTenant, fixture) {
  const { direct, quoted, recentDirect, all } = fixture
  const directOrders = [direct, ...recentDirect].toReversed()
  const quoteOrders = quoted.toReversed()
  const orderFromQuote = quoted[0]
  let collection, quoteNext, paymentDetail
  for (const role of [roles.buyer, roles.supplier]) {
    const read = client(root, ownTenant, role)
    collection = link(await read('/'), ordersRel)
    const legacy = await walk(read, collection, undefined, all)
    await walk(read, collection, 'all', all)
    const directPages = await walk(read, collection, 'direct', directOrders)
    const quotePages = await walk(read, collection, 'quotation', quoteOrders)
    await walk(read, collection, 'quotation', quoteOrders, 7)
    quoteNext = quotePages.firstNext
    const changedSource = pageUrl(quoteNext, 'direct')
    await read(changedSource, { status: 400, code: 'request.malformed' })
    await read(pageUrl(legacy.firstNext, 'quotation'), { status: 400, code: 'request.malformed' })
    await read(pageUrl(collection, 'unknown'), { status: 400, code: 'request.malformed' })
    await read(pageUrl(collection, 'all', 0), { status: 400, code: 'request.malformed' })

    const directDetail = await read(directPages.details.get(direct.id), { at: expired })
    const quoteDetail = await read(quotePages.details.get(orderFromQuote.id), { at: expired })
    orderMoney(directDetail.body, '直签详情')
    orderMoney(quoteDetail.body, '报价签约详情')
    assert.equal(directDetail.body.id, direct.id, '直签详情的凭证编号')
    assert.equal(quoteDetail.body.id, orderFromQuote.id, '报价签约详情的凭证编号')
    assert.equal(directDetail.body._links['ev:proposal'], undefined, '直签详情不应附有报价关联')
    assert.equal(link(quoteDetail, 'ev:proposal').href, orderFromQuote.quotation.href, '报价签约详情关联原报价')
    if (role === roles.supplier) paymentDetail = quoteDetail
  }
  console.log('通过：两种订单角色、同货号同金额的独立合同、过期报价、旧/新列表及全量分页')

  const otherBuyer = client(root, otherTenant, roles.buyer)
  const otherRoot = await otherBuyer('/')
  const otherOrder = createdOrder(await otherBuyer(link(otherRoot, signRel), { input: terms, key: randomUUID() }))
  for (const role of [roles.buyer, roles.supplier]) {
    const other = client(root, otherTenant, role)
    const otherCollection = link(await other('/'), ordersRel)
    await walk(other, otherCollection, 'all', [otherOrder])
    await walk(other, otherCollection, 'direct', [otherOrder])
    await walk(other, otherCollection, 'quotation', [])
    await other(quoteNext, { status: 400, code: 'request.malformed' })
    for (const order of [direct, orderFromQuote]) {
      await other(order.href, { status: 404, code: 'resource.missing' })
    }
    await client(root, ownTenant, role)(otherOrder.href, { status: 404, code: 'resource.missing' })
  }
  for (const role of [roles.inquirer, roles.quoter]) {
    const negotiation = client(root, ownTenant, role)
    assert.equal((await negotiation('/')).body._links[ordersRel], undefined, '非订单角色不应发现订单列表入口')
    await negotiation(pageUrl(collection, 'quotation'), { status: 403, code: 'role.forbidden' })
    await negotiation(orderFromQuote.href, { status: 403, code: 'role.forbidden' })
  }
  const filtered = pageUrl(collection, 'all')
  await client(root, ownTenant)(filtered, { status: 401, code: 'auth.unauthenticated' })
  await client(root, ownTenant, roles.buyer)(filtered, { actorRole: roles.inquirer, status: 401, code: 'auth.unauthenticated' })
  console.log('通过：跨主体及跨业务角色隔离、无匹配与非法读取区分')

  const supplier = client(root, ownTenant, roles.supplier)
  const buyer = client(root, ownTenant, roles.buyer)
  const payment = await supplier(link(paymentDetail, 'ev:request-payment'), { input: {}, at: expired })
  const buyerPayment = await buyer(link(payment, 'self'), { at: expired })
  const proof = randomUUID()
  const confirmed = await buyer(link(buyerPayment, 'ev:confirm-payment'), { input: { payment_proof_id: proof }, at: expired })
  assert.equal(confirmed.body.payment_proof_id, proof, '付款凭证回读')
  assert.equal(confirmed.body.paid_minor, 2500, '付款金额仍由原合同确定')
  assert.equal(link(confirmed, 'ev:contract').href, orderFromQuote.href.href, '履约结果指向原报价订单')
  console.log('通过：既有付款请求、确认动作和合同金额')
}

// The app uses fixture-a; this opt-in helper is only for a disposable browser-test database.
export async function seedBrowserOrders(argument) {
  const { direct, quoted, recentDirect } = await seed(localRoot(argument), 'fixture-a')
  return {
    firstDirect: direct.id,
    quotationFirstPage: quoted.slice(1).toReversed().map(row => row.id),
    quotationLastPage: quoted[0].id,
    allFirstPage: recentDirect.toReversed().map(row => row.id),
  }
}

async function main() {
  assert.equal(process.argv.length, 3, '用法：./verify.mjs http://127.0.0.1:8080（Node.js 22）')
  const root = localRoot(process.argv[2])
  const ownTenant = `acceptance-a-${randomUUID()}`
  const otherTenant = `acceptance-b-${randomUUID()}`
  console.log(`使用独立验收主体：${ownTenant} / ${otherTenant}`)
  const fixture = await seed(root, ownTenant, true)
  console.log('通过：直签、有效报价签约、原条款/金额保护及过期报价拒签')
  await checkReads(root, ownTenant, otherTenant, fixture)
  console.log('服务验收全部通过；页面按 acceptance.md 独立复验。')
}

const invoked = process.argv[1]
if (import.meta.main ?? (invoked && existsSync(invoked) && import.meta.url === pathToFileURL(realpathSync(invoked)).href)) {
  try {
    await main()
  } catch (error) {
    console.error(error)
    process.exitCode = 1
  }
}
