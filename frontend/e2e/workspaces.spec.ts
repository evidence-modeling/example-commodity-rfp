import { randomUUID } from 'node:crypto'
import type { APIRequestContext, Locator, Page, Request } from '@playwright/test'
import { expect, expectReadFailure, test, type ReadFailure } from './page-test'

const role = {
  buyer: '7e478f09-9208-5ddf-92c7-d48551a25827',
  supplier: '156330a3-78e1-56eb-a7d0-f5a95e2247e2',
  inquirer: 'afcb98fa-15d1-5ab4-9b33-78b41085755d',
  quoter: 'bcf7ec24-960e-5c7d-b93e-c00e2744e37b',
} as const
const uiSubject = 'fixture-a'
const catalogSku = 'cotton-01'
const terms = { quantity: 3, unit_price_minor: 1234 }
const hour = 3_600_000
const start = Date.UTC(2026, 6, 6, 12)
const time = (hours = 0) => new Date(start + hours * hour).toISOString()
const headers = (subject: string, roleRef: string, asOf: string) => ({
  'x-evidence-role': roleRef,
  'x-evidence-actor': `${subject}:${roleRef}`,
  'x-evidence-asof': asOf,
})
const unique = () => `r2-${randomUUID()}`
const api = (href: string) => `/api${href}`

type Link = { href: string }
type Resource = {
  id: string
  _links: { self: Link; [rel: string]: Link | Link[] | undefined }
}
type Timed = Resource & { started_at: string; expired_at: string }
type Order = Resource & { signed_at: string }
type Quote = Timed & { unit_price_minor: number; quoted_total_minor: number }
type Row = { id: string; sku: string; rel: string; href: string; at: string; deadline: string | null }
type Workspace = { total: number; items: Row[] }

function link(resource: Resource, rel: string) {
  const value = resource._links[rel]
  const href = (Array.isArray(value) ? value[0] : value)?.href
  if (!href) throw new Error(`Missing ${rel} on ${resource._links.self.href}`)
  return href
}

function fixture(request: APIRequestContext, subject: string = randomUUID(), defaultTime = time()) {
  async function get<T>(href: string, roleRef: string, at = defaultTime) {
    const response = await request.get(api(href), { headers: headers(subject, roleRef, at) })
    expect(response.status(), `GET ${href}`).toBe(200)
    expect(response.headers()['x-evidence-mock']).toBeUndefined()
    return await response.json() as T
  }
  async function projection<T>(href: string, roleRef: string, at = defaultTime) {
    const { _links, ...facts } = await get<T & Pick<Resource, '_links'>>(href, roleRef, at)
    expect(_links.self.href).toBe(href)
    return facts
  }
  async function post<T extends Resource>(href: string, roleRef: string, data = {}, at = defaultTime) {
    const response = await request.post(api(href), {
      headers: { ...headers(subject, roleRef, at), 'Idempotency-Key': randomUUID() }, data,
    })
    expect(response.status(), `POST ${href}`).toBe(201)
    expect(response.headers()['x-evidence-mock']).toBeUndefined()
    const resource = await response.json() as T
    expect(response.headers().location).toBe(resource._links.self.href)
    return resource
  }
  return {
    get, post, projection, subject,
    open: (sku: string, at?: string) => post<Timed>('/inquiries', role.inquirer, { sku, quantity: terms.quantity }, at),
    quote: async (inquiry: Timed, at = defaultTime) => {
      const detail = await get<Timed>(inquiry._links.self.href, role.quoter, at)
      return post<Quote>(link(detail, 'ev:propose-quotation'), role.quoter, {}, at)
    },
    sign: (sku: string, at?: string) => post<Order>('/commodity-orders', role.buyer, { sku, ...terms }, at),
    signOffer: async (quote: Quote, at = defaultTime) => {
      const current = await get<Quote>(quote._links.self.href, role.inquirer, at)
      return post<Order>(link(current, 'ev:sign-commodity-order'), role.inquirer,
        { sku: catalogSku, quantity: terms.quantity, unit_price_minor: quote.unit_price_minor }, at)
    },
    workspace: (roleRef: string, at?: string, quoted = false) =>
      projection<Workspace>(`/app/workspace${quoted ? '?filter=quoted' : ''}`, roleRef, at),
  }
}

function timedRow(record: Timed, parent: Resource, sku: string, rel: string): Row {
  return {
    id: record.id, href: parent._links.self.href, sku, rel,
    at: record.started_at, deadline: record.expired_at,
  }
}

function expectRows(workspace: Workspace, ...items: Row[]) {
  expect(workspace).toEqual({ total: items.length, items })
}

test('R2-api-isolation 主体与角色隔离明细、动作和计数', async ({ request }) => {
  const sku = unique()
  const subjects = []
  for (const actor of [fixture(request), fixture(request)]) {
    const pending = await actor.open(catalogSku)
    const quotedInquiry = await actor.open(catalogSku)
    const quote = await actor.quote(quotedInquiry)
    const contract = await actor.sign(sku)
    const payment = await actor.post<Timed>(link(contract, 'self') + '/payment', role.supplier)
    const unpaid = await actor.sign(sku)
    subjects.push({ actor, pending, quotedInquiry, quote, contract, payment, unpaid })
  }
  // Both subjects have matching SKUs before either queries. Only their own facts count.
  for (const { actor, pending, quotedInquiry, quote, contract, payment, unpaid } of subjects) {
    expectRows(await actor.workspace(role.quoter), timedRow(pending, pending, catalogSku, 'ev:propose-quotation'))
    expectRows(await actor.workspace(role.inquirer), timedRow(quote, quotedInquiry, catalogSku, 'ev:sign-commodity-order'))
    expectRows(await actor.workspace(role.buyer), timedRow(payment, contract, sku, 'ev:confirm-payment'))
    expectRows(await actor.workspace(role.supplier), {
      id: unpaid.id, sku, rel: 'ev:request-payment', href: link(unpaid, 'self'), at: unpaid.signed_at, deadline: null,
    })
    expectRows(await actor.workspace(role.inquirer, undefined, true), timedRow(quote, quotedInquiry, catalogSku, 'ev:proposals'))
  }
  const empty = fixture(request)
  for (const roleRef of Object.values(role)) expectRows(await empty.workspace(roleRef))
  expect((await request.get(api('/app/workspace'))).status()).toBe(401)
  for (const roleRef of [role.buyer, role.supplier, role.quoter]) {
    const denied = await request.get(api('/app/workspace?filter=quoted'), {
      headers: headers(subjects[0].actor.subject, roleRef, time()),
    })
    expect(denied.status()).toBe(403)
  }
  const invalid = await request.get(api('/app/workspace?filter=unknown'), {
    headers: headers(subjects[0].actor.subject, role.inquirer, time()),
  })
  expect(invalid.status()).toBe(400)
})

test('R2-api-ranking 先按截止排序并精确计数，最多返回前 20 条', async ({ request }) => {
  const actor = fixture(request)
  const sku = unique()
  const ordersWithPayment = async (at: string) => {
    const order = await actor.sign(sku, time(-1))
    const payment = await actor.post<Timed>(link(order, 'self') + '/payment', role.supplier, {}, at)
    return { order, payment }
  }
  const paid = await ordersWithPayment(time())
  const confirmation = await actor.post<Resource & { confirmed_at: string }>(link(paid.order, 'self') + '/payment/confirmation',
    role.buyer, { payment_proof_id: unique() })

  const later = await ordersWithPayment(time(2))
  const tied = [await ordersWithPayment(time(1)), await ordersWithPayment(time(1))]
  const row = ({ order, payment }: typeof later) => timedRow(payment, order, sku, 'ev:confirm-payment')
  const early = tied.map(row).sort((a, b) => a.id < b.id ? -1 : 1)
  const first = await actor.workspace(role.buyer, time(3))
  expect(first.total).toBe(5)
  expect(first.items.slice(0, 3)).toEqual([...early, row(later)])
  expect(first.items.slice(3)).toEqual(['ev:request-delivery', 'ev:request-invoice'].map(rel => ({
    id: paid.order.id, sku, rel, href: paid.order._links.self.href, at: confirmation.confirmed_at, deadline: null,
  })))

  const extra: Row[] = []
  for (let index = 0; index < 18; index++) extra.push(row(await ordersWithPayment(time())))
  // The final slot breaks a deadline tie by ID; a later row and both null deadlines are omitted.
  const sorted = extra.sort((a, b) => a.id < b.id ? -1 : 1).concat(early, row(later))
  expect(await actor.workspace(role.buyer, time(3))).toEqual({ total: 23, items: sorted.slice(0, 20) })
})

test('R2-api-quotations 已获报价保留已签和到期事实，待办不保留', async ({ request }) => {
  const actor = fixture(request)
  const unquoted = await actor.open(catalogSku)
  const signedInquiry = await actor.open(catalogSku)
  const liveInquiry = await actor.open(catalogSku, time(1))
  const signedQuote = await actor.quote(signedInquiry)
  const liveQuote = await actor.quote(liveInquiry, time(1))

  expectRows(await actor.workspace(role.quoter, time(2)), timedRow(unquoted, unquoted, catalogSku, 'ev:propose-quotation'))
  expectRows(await actor.workspace(role.inquirer, time(2)),
    timedRow(signedQuote, signedInquiry, catalogSku, 'ev:sign-commodity-order'),
    timedRow(liveQuote, liveInquiry, catalogSku, 'ev:sign-commodity-order'))
  await actor.signOffer(signedQuote, time(2))
  expectRows(await actor.workspace(role.inquirer, time(2)), timedRow(liveQuote, liveInquiry, catalogSku, 'ev:sign-commodity-order'))
  expectRows(await actor.workspace(role.inquirer, liveQuote.expired_at),
    timedRow(liveQuote, liveInquiry, catalogSku, 'ev:sign-commodity-order'))
  expectRows(await actor.workspace(role.inquirer, time(50)))
  expectRows(await actor.workspace(role.quoter, time(73)))
  expectRows(await actor.workspace(role.inquirer, time(73), true),
    timedRow(signedQuote, signedInquiry, catalogSku, 'ev:proposals'),
    timedRow(liveQuote, liveInquiry, catalogSku, 'ev:proposals'))
})

test('R2-api-fulfillment 履约待办对应当前可办理的合同或申请', async ({ request }) => {
  for (const source of ['direct', 'quotation'] as const) await test.step(source, async () => {
    const actor = fixture(request)
    const sku = source === 'direct' ? unique() : catalogSku
    const contract = source === 'direct' ? await actor.sign(sku) : await actor.signOffer(await actor.quote(await actor.open(sku)))
    const href = link(contract, 'self')
    const factsHref = `/app/orders/${contract.id}/fulfillment`
    const requestPayment = { id: contract.id, sku, rel: 'ev:request-payment', href, at: contract.signed_at, deadline: null }
    const unpaidDetail = await actor.get<Order>(href, role.buyer)
    expect(contract._links['ev:request-payment']).toBeUndefined()
    for (const kind of ['delivery', 'invoice'] as const) {
      const rel = `ev:request-${kind}`
      const endpoint = `${href}/${kind}`
      if (source === 'direct') expect(link(contract, rel)).toBe(endpoint)
      else expect(contract._links[rel]).toBeUndefined()
      expect(unpaidDetail._links[rel]).toBeUndefined()
      const rejected = await request.post(api(endpoint), { headers: headers(actor.subject, role.buyer, time()), data: {} })
      expect(rejected.status()).toBe(409)
      expect(await rejected.json()).toMatchObject({ code: 'state.conflict', detail: '请先完成本订单的货款支付。' })
    }
    expect(await actor.projection(factsHref, role.buyer)).toEqual({
      stages: { payment: 'not-requested', delivery: 'not-requested', invoice: 'not-requested' },
    })
    expectRows(await actor.workspace(role.supplier), requestPayment)
    expectRows(await actor.workspace(role.buyer))
    const payment = await actor.post<Timed>(href + '/payment', role.supplier)
    expectRows(await actor.workspace(role.supplier))
    expectRows(await actor.workspace(role.buyer, time(2)), timedRow(payment, contract, sku, 'ev:confirm-payment'))
    expectRows(await actor.workspace(role.buyer, time(25)))
    for (const side of [role.buyer, role.supplier]) expect(await actor.projection(factsHref, side, time(25))).toEqual({
      stages: { payment: 'awaiting-receipt', delivery: 'not-requested', invoice: 'not-requested' },
    })

    const proof = unique()
    const paid = await actor.post<Resource & { payment_proof_id: string; paid_minor: number }>(href + '/payment/confirmation',
      role.buyer, { payment_proof_id: proof }, time(2))
    expect(paid).toMatchObject({ payment_proof_id: proof, paid_minor: source === 'direct' ? 3702 : 3750 })
    const afterPayment = await actor.workspace(role.buyer, time(3))
    expect(afterPayment.total).toBe(2)
    expect(afterPayment.items.map(({ id, rel, deadline }) => ({ id, rel, deadline }))).toEqual([
      { id: contract.id, rel: 'ev:request-delivery', deadline: null },
      { id: contract.id, rel: 'ev:request-invoice', deadline: null },
    ])
    const paidDetail = await actor.get<Order>(href, role.buyer, time(3))
    for (const rel of ['ev:request-delivery', 'ev:request-invoice']) expect(link(paidDetail, rel)).toBe(link(paid, rel))
    const delivery = await actor.post<Timed>(link(paidDetail, 'ev:request-delivery'), role.buyer, {}, time(3))
    const invoice = await actor.post<Timed>(link(paid, 'ev:request-invoice'), role.buyer, {}, time(3))
    expectRows(await actor.workspace(role.buyer, time(3)))
    expectRows(await actor.workspace(role.supplier, time(3)),
      timedRow(invoice, contract, sku, 'ev:confirm-invoice'), timedRow(delivery, contract, sku, 'ev:confirm-delivery'))
    const invoiceDetail = await actor.get<Resource>(link(invoice, 'self'), role.supplier, time(4))
    await actor.post<Resource>(link(invoiceDetail, 'ev:confirm-invoice'), role.supplier, {}, time(4))
    expectRows(await actor.workspace(role.supplier, time(4)), timedRow(delivery, contract, sku, 'ev:confirm-delivery'))
    const deliveryDetail = await actor.get<Resource>(link(delivery, 'self'), role.supplier, time(4))
    await actor.post<Resource>(link(deliveryDetail, 'ev:confirm-delivery'), role.supplier,
      { dispatch_note_id: unique(), delivered_quantity: 2 }, time(4))
    expectRows(await actor.workspace(role.supplier, time(4)))
    for (const side of [role.buyer, role.supplier]) expect(await actor.projection(factsHref, side, time(4))).toEqual({
      stages: { payment: 'recorded', delivery: 'recorded', invoice: 'recorded' },
    })
  })
})

test('R2-api-source 订单双方读持久来源，磋商身份和其他主体不可代读', async ({ request }) => {
  const actor = fixture(request)
  const inquiry = await actor.open(catalogSku)
  const quote = await actor.quote(inquiry)
  const quoted = await actor.signOffer(quote)
  const direct = await actor.sign(unique())
  const stranger = randomUUID()
  for (const [order, origin] of [
    [direct, { source: 'direct' }], [quoted, { source: 'quotation', quotationId: quote.id }],
  ] as const) {
    for (const projection of ['source', 'fulfillment']) {
      const href = `/app/orders/${order.id}/${projection}`
      for (const roleRef of [role.buyer, role.supplier]) {
        const expected = projection === 'source' ? origin : {
          stages: { payment: 'not-requested', delivery: 'not-requested', invoice: 'not-requested' },
        }
        expect(await actor.projection(href, roleRef, time(80))).toEqual(expected)
        expect((await request.get(api(href), { headers: headers(stranger, roleRef, time()) })).status()).toBe(404)
        expect((await request.get(api(`/app/orders/${randomUUID()}/${projection}`), {
          headers: headers(stranger, roleRef, time()),
        })).status()).toBe(404)
      }
      for (const roleRef of [role.inquirer, role.quoter]) {
        expect((await request.get(api(href), { headers: headers(actor.subject, roleRef, time()) })).status()).toBe(403)
      }
      expect((await request.get(api(href))).status()).toBe(401)
    }
  }
  expect((await request.get(api(link(quote, 'self')), {
    headers: headers(actor.subject, role.buyer, time()),
  })).status()).toBe(403)
})

const button = (scope: Page | Locator, name: string) => scope.getByRole('button', { name, exact: true })
const region = (page: Page, name: string) => page.getByRole('region', { name, exact: true })
const nav = (page: Page, name: string) => page.getByRole('link', { name, exact: true })
const rowLink = (page: Page, sku: string, id: string) => region(page, '工作台清单').getByRole('link')
  .filter({ hasText: sku }).filter({ hasText: id })

async function expectNoRow(page: Page, sku: string, id: string) {
  await expect(region(page, '工作台清单').getByRole('status')).toHaveText(/^共 \d+ 项/)
  await expect(rowLink(page, sku, id)).toHaveCount(0)
}

// The isolated run shares fixture-a with live-clock page tests. Separate the three
// historical action windows without mocking any response or changing identities.
async function useFixtureDay(page: Page, month: number) {
  const at = new Date(Date.UTC(2000, month, 1)).toISOString()
  await page.setExtraHTTPHeaders({ 'x-evidence-asof': at })
  return at
}

const stageNames = ['付款', '交付', '开票'] as const
const actionNames = stageNames.flatMap(kind => [`申请${kind}`, `确认${kind}`])
const serviceFailure = '履约读取服务暂不可用。'
const readFailureText: Record<ReadFailure, string> = {
  403: '当前身份无权访问，请核对身份。',
  404: '当前无法访问。',
  503: serviceFailure,
  'net::ERR_CONNECTION_RESET': '暂时无法连接采购服务，请检查网络或稍后重试。',
}

async function expectStageState(timeline: Locator, kinds: readonly string[], state: string) {
  for (const kind of kinds) {
    for (const document of ['申请', '凭证']) {
      await expect(timeline.getByText(`${kind}${document}：${state}`, { exact: true })).toBeVisible()
    }
  }
}

async function expectActions(timeline: Locator, ...available: string[]) {
  for (const name of actionNames) {
    const action = button(timeline, name)
    if (available.includes(name)) {
      await expect(action).toBeVisible()
      await expect(action).toBeEnabled()
    } else {
      await expect(action).toHaveCount(0)
    }
  }
}

async function failRead(page: Page, href: string, failure: ReadFailure) {
  const path = api(href)
  expectReadFailure(page, path, failure)
  const match = (url: URL) => url.pathname === path
  const stranger = failure === 404 ? randomUUID() : undefined
  await page.route(match, route => {
    if (route.request().method() !== 'GET') return route.fallback()
    if (failure === 'net::ERR_CONNECTION_RESET') return route.abort('connectionreset')
    if (failure === 503) return route.fulfill({
      status: 503,
      contentType: 'application/problem+json',
      json: { title: 'Service Unavailable', status: 503, detail: serviceFailure },
    })
    const sent = route.request().headers()
    const roleRef = failure === 403 ? role.inquirer : sent['x-evidence-role']
    const subject = stranger ?? uiSubject
    return route.continue({ headers: { ...sent, 'x-evidence-role': roleRef, 'x-evidence-actor': `${subject}:${roleRef}` } })
  })
  return () => page.unroute(match)
}

async function withFailedRead(page: Page, href: string, failure: ReadFailure, reload: Locator, check: () => Promise<void>) {
  const restore = await failRead(page, href, failure)
  try {
    const matches = (request: Request) =>
      request.method() === 'GET' && new URL(request.url()).pathname === api(href)
    if (typeof failure === 'number') {
      const [response] = await Promise.all([page.waitForResponse(response => matches(response.request())), reload.click()])
      expect(response.status(), `GET ${href}`).toBe(failure)
    } else {
      const [request] = await Promise.all([page.waitForEvent('requestfailed', matches), reload.click()])
      expect(request.failure()?.errorText, `GET ${href}`).toBe(failure)
    }
    await check()
  } finally {
    await restore()
  }
}

async function roleView(page: Page, side: '采购方' | '供货方') {
  await button(page, side).click()
  await expect(page.getByRole('button', { name: side, exact: true, pressed: true })).toBeVisible()
}

async function workspace(page: Page, side: '采购方' | '供货方', orders = false) {
  await nav(page, '工作台').click()
  await roleView(page, side)
  await expect(page.getByRole('heading', { level: 1, name: side === '采购方' ? '采购工作台' : '供货工作台' })).toBeVisible()
  if (orders) await button(page, '订单待办').click()
}

async function created<T extends Resource>(page: Page, path: string, control: Locator) {
  const [response] = await Promise.all([
    page.waitForResponse(response => response.request().method() === 'POST' && new URL(response.url()).pathname === api(path)),
    control.click(),
  ])
  expect(response.status(), `POST ${path}`).toBe(201)
  expect(response.headers()['x-evidence-mock']).toBeUndefined()
  return await response.json() as T
}

async function openRow(page: Page, sku: string, id: string, href: string, action?: string) {
  const rows = rowLink(page, sku, id)
  const target = action ? rows.filter({ has: page.getByText(action, { exact: true }) }) : rows
  await expect(target).toBeVisible()
  const [response] = await Promise.all([
    page.waitForResponse(response => response.request().method() === 'GET' && new URL(response.url()).pathname === api(href)),
    target.click(),
  ])
  expect(response.status(), `Re-read ${href}`).toBe(200)
}

async function orderFromList(page: Page, sku: string, id: string) {
  await nav(page, '商品订单').click()
  const list = region(page, '订单列表')
  await list.getByLabel('货号', { exact: true }).fill(sku)
  await button(list, '查询').click()
  // Historical fixture orders can sort behind several pages of the same catalogue SKU.
  const target = list.getByRole('button').filter({ hasText: sku }).filter({ hasText: id })
  const rows = list.getByRole('listitem')
  await expect(rows.first()).toBeVisible()
  while (!await target.isVisible()) {
    const previous = await rows.first().innerText()
    const next = button(list, '下一页')
    await expect(next, `Order ${id} missing from results for ${sku}`).toBeEnabled()
    await next.click()
    await expect(rows.first()).not.toHaveText(previous, { useInnerText: true })
    await expect(rows.first()).toBeVisible()
  }
  await target.click()
  await expect(region(page, '订单详情').getByText(id, { exact: true })).toBeVisible()
}

test('R2-rfq 供货工作台报价、采购工作台签约，旧待办进详情须重读', async ({ page, context }) => {
  const at = await useFixtureDay(page, 0)
  await page.goto('/?view=workspace')
  await expect(page.getByRole('heading', { level: 1, name: '采购工作台' })).toBeVisible()
  await nav(page, '发起询价').click()
  const form = page.getByRole('form', { name: '发起询价' })
  await form.getByLabel('订购货号').fill(catalogSku)
  await form.getByLabel('订购数量').fill('7')
  const inquiry = await created<Timed>(page, '/inquiries', button(form, '提交询价书'))
  const href = link(inquiry, 'self')
  await workspace(page, '供货方')

  const stale = await context.newPage()
  let quoteId: string
  try {
    await stale.setExtraHTTPHeaders({ 'x-evidence-asof': at })
    await stale.goto('/?view=workspace')
    await roleView(stale, '供货方')
    await expect(rowLink(stale, catalogSku, inquiry.id)).toBeVisible()

    await openRow(page, catalogSku, inquiry.id, href)
    const detail = region(page, '询价详情')
    await expect(detail.getByText(inquiry.id, { exact: true })).toBeVisible()
    const quote = await created<Quote>(page, href + '/quotation', button(detail, '提交报价'))
    quoteId = quote.id
    await expect(detail.getByText(quoteId, { exact: true })).toBeVisible()
    await expect(button(detail, '按报价签署订单')).toHaveCount(0)

    await openRow(stale, catalogSku, inquiry.id, href)
    await expect(region(stale, '询价详情').getByText(quote.id, { exact: true })).toBeVisible()
    await expect(button(stale, '提交报价')).toHaveCount(0)
  } finally {
    await stale.close()
  }

  const offer = region(page, '询价详情')
  await workspace(page, '供货方')
  await expectNoRow(page, catalogSku, inquiry.id)
  await roleView(page, '采购方')
  await button(page, '已获报价').click()
  await expect(rowLink(page, catalogSku, quoteId)).toBeVisible()
  await button(page, '可签约').click()
  await openRow(page, catalogSku, quoteId, href)
  await expect(offer.getByText(quoteId, { exact: true })).toBeVisible()
  const order = await created<Order>(page, href + '/quotation/commodity-orders', button(offer, '按报价签署订单'))
  const success = page.getByText('订单合同签署成功', { exact: true })
  await expect(success).toBeVisible()
  const openContract = button(page, '查看已签订单')
  await withFailedRead(page, link(order, 'self'), 404, openContract, async () => {
    await expect(offer.getByRole('alert')).toHaveText('订单读取失败：当前无法访问。')
    await expect(success).toBeVisible()
    await expect(region(page, '履约时间线')).toHaveCount(0)
    await expect(button(offer, '按报价签署订单')).toHaveCount(0)
  })
  await openContract.click()
  const contract = region(page, '订单详情')
  await expect(contract.getByText(order.id, { exact: true }).first()).toBeVisible()
  await expect(contract.getByText('¥87.50', { exact: true }).first()).toBeVisible()
  const timeline = region(page, '履约时间线')
  await expect(timeline.getByText('按报价签约', { exact: true })).toBeVisible()
  await expect(timeline.getByText('收到报价', { exact: true })).toBeVisible()
  await expectStageState(timeline, stageNames, '尚未产生')
  await expectActions(timeline)
  await roleView(page, '供货方')
  await expect(success).toHaveCount(0)
  await expect(contract).toHaveCount(0)
  await orderFromList(page, catalogSku, order.id)
  await expect(timeline.getByText('按报价签约', { exact: true })).toBeVisible()
  await expect(timeline.getByText('当前未见可读的报价依据。', { exact: true })).toBeVisible()
  await expect(timeline.getByText('收到报价', { exact: true })).toHaveCount(0)
  await expectStageState(timeline, stageNames, '尚未产生')
  await expectActions(timeline, '申请付款')

  await workspace(page, '采购方')
  await button(page, '已获报价').click()
  await expect(rowLink(page, catalogSku, quoteId)).toBeVisible()
  await button(page, '可签约').click()
  await expectNoRow(page, catalogSku, quoteId)
})

test('R2-fulfillment 双工作台办理并回读真实付款、交付和开票凭证', async ({ page, request }) => {
  const at = await useFixtureDay(page, 1)
  const actor = fixture(request, uiSubject, at)
  const sku = unique()
  const order = await actor.sign(sku)
  const href = link(order, 'self')
  const proof = unique()
  const dispatch = unique()
  const timeline = region(page, '履约时间线')
  const document = (name: string) => timeline.locator('details').filter({ has: page.getByText(name, { exact: true }) })
  const paymentApplication = document('付款申请')
  const paymentReceipt = document('付款凭证')
  const deliveryReceipt = document('交付凭证')
  const invoiceReceipt = document('开票凭证')
  const reload = button(timeline, '重新读取履约')
  const paymentReceiptState = (state: string) => timeline.getByText(`付款凭证：${state}`, { exact: true })
  const untouched = ['交付', '开票']

  await page.goto('/?view=workspace')
  await roleView(page, '供货方')
  await orderFromList(page, sku, order.id)
  await expectStageState(timeline, stageNames, '尚未产生')
  await expectActions(timeline, '申请付款')
  const payment = await created<Timed>(page, href + '/payment', button(timeline, '申请付款'))
  await expect(paymentApplication.getByText(payment.id, { exact: true })).toBeVisible()
  await expect(paymentReceiptState('尚未产生')).toBeVisible()
  await expectStageState(timeline, untouched, '尚未产生')
  await expectActions(timeline)

  await workspace(page, '采购方', true)
  await openRow(page, sku, payment.id, href)
  await expect(paymentApplication.getByText(payment.id, { exact: true })).toBeVisible()
  await expect(paymentReceiptState('尚未产生')).toBeVisible()
  await expectStageState(timeline, untouched, '尚未产生')
  await expectActions(timeline, '确认付款')
  await timeline.getByLabel('付款凭证编号', { exact: true }).fill(proof)
  const paid = await created<Resource & { payment_proof_id: string; paid_minor: number }>(page,
    href + '/payment/confirmation', button(timeline, '确认付款'))
  expect(paid).toMatchObject({ payment_proof_id: proof, paid_minor: 3702 })
  for (const kind of ['delivery', 'invoice']) expect(link(paid, `ev:request-${kind}`)).toBe(`${href}/${kind}`)
  await expect(paymentReceipt.getByText(proof, { exact: true })).toBeVisible()
  await expectStageState(timeline, untouched, '尚未产生')
  await expectActions(timeline, '申请交付', '申请开票')

  // A paid contract is readable on both sides, but only the buyer may start the next stages.
  await roleView(page, '供货方')
  await orderFromList(page, sku, order.id)
  await expect(paymentReceipt.getByText(proof, { exact: true })).toBeVisible()
  await expectStageState(timeline, untouched, '尚未产生')
  await expectActions(timeline)
  await workspace(page, '采购方', true)
  await openRow(page, sku, order.id, href, '申请交付')
  await expect(paymentReceipt.getByText(proof, { exact: true })).toBeVisible()
  await expectActions(timeline, '申请交付', '申请开票')
  const delivery = await created<Timed>(page, href + '/delivery', button(timeline, '申请交付'))
  await expect(timeline.getByText(delivery.id, { exact: true })).toBeVisible()
  await expectActions(timeline, '申请开票')
  const invoice = await created<Timed>(page, href + '/invoice', button(timeline, '申请开票'))

  await workspace(page, '采购方', true)
  await expectNoRow(page, sku, payment.id)
  await roleView(page, '供货方')
  await openRow(page, sku, delivery.id, href)
  await expect(timeline.getByText(delivery.id, { exact: true })).toBeVisible()
  await expectActions(timeline, '确认交付', '确认开票')
  await timeline.getByLabel('发货单号', { exact: true }).fill(dispatch)
  await timeline.getByLabel('交付数量', { exact: true }).fill('2')
  const delivered = await created<Resource & { dispatch_note_id: string; delivered_quantity: number }>(page,
    href + '/delivery/confirmation', button(timeline, '确认交付'))
  expect(delivered).toMatchObject({ dispatch_note_id: dispatch, delivered_quantity: 2 })
  await expect(deliveryReceipt.getByText(dispatch, { exact: true })).toBeVisible()

  await workspace(page, '供货方', true)
  await expectNoRow(page, sku, delivery.id)
  await openRow(page, sku, invoice.id, href)
  await expect(timeline.getByText(invoice.id, { exact: true })).toBeVisible()
  const billed = await created<Resource & { invoice_number: string; invoiced_minor: number }>(page,
    href + '/invoice/confirmation', button(timeline, '确认开票'))
  expect(billed.invoiced_minor).toBe(3702)

  await workspace(page, '供货方', true)
  await expectNoRow(page, sku, invoice.id)
  await roleView(page, '采购方')
  await orderFromList(page, sku, order.id)
  await expect(paymentReceipt.getByText(proof, { exact: true })).toBeVisible()
  await expect(paymentReceipt.getByText('¥37.02', { exact: true })).toBeVisible()
  await expect(deliveryReceipt.getByText(dispatch, { exact: true })).toBeVisible()
  await expect(deliveryReceipt.getByText('2 件', { exact: true })).toBeVisible()
  await expect(invoiceReceipt.getByText(billed.id, { exact: true })).toBeVisible()
  await expect(invoiceReceipt.getByText(billed.invoice_number, { exact: true })).toBeVisible()
  await expect(invoiceReceipt.getByText('¥37.02', { exact: true })).toBeVisible()
  await expect(timeline.getByText(/尚未产生/)).toHaveCount(0)
  await expectActions(timeline)

  const receiptHref = link(paid, 'self')
  for (const failure of [404, 403, 503, 'net::ERR_CONNECTION_RESET'] as const) await test.step(`读取已存付款凭证：${failure}`, async () => {
    await withFailedRead(page, receiptHref, failure, reload, async () => {
      await expect(paymentReceiptState(`读取失败：${readFailureText[failure]}`)).toBeVisible()
      await expect(paymentReceipt).toHaveCount(0)
      await expect(paymentApplication.getByText(payment.id, { exact: true })).toBeVisible()
      await expect(deliveryReceipt.getByText(dispatch, { exact: true })).toBeVisible()
      await expect(invoiceReceipt.getByText(billed.id, { exact: true })).toBeVisible()
      await expect(timeline.getByText(/付款凭证：.*(?:尚未产生|暂不可确认)/)).toHaveCount(0)
      await expectActions(timeline)
    })
    await reload.click()
    await expect(paymentReceipt.getByText(proof, { exact: true })).toBeVisible()
    await expect(paymentReceiptState(`读取失败：${readFailureText[failure]}`)).toHaveCount(0)
  })

  await test.step('事实已记录但无凭证链接：显示暂不可确认，不补造凭证', async () => {
    const match = (url: URL) => url.pathname === api(href + '/payment')
    await page.route(match, async route => {
      if (route.request().method() !== 'GET') return route.fallback()
      const response = await route.fetch()
      expect(response.status()).toBe(200)
      const application: Timed = await response.json()
      expect(link(application, 'ev:result')).toBe(receiptHref)
      delete application._links['ev:result']
      await route.fulfill({ response, json: application })
    })
    try {
      await reload.click()
      await expect(paymentReceiptState('暂不可确认')).toBeVisible()
      await expect(paymentApplication.getByText(payment.id, { exact: true })).toBeVisible()
      await expect(paymentReceipt).toHaveCount(0)
      await expect(paymentReceiptState('尚未产生')).toHaveCount(0)
      await expectActions(timeline)
    } finally {
      await page.unroute(match)
    }
    await reload.click()
    await expect(paymentReceipt.getByText(proof, { exact: true })).toBeVisible()
    await expect(paymentReceiptState('暂不可确认')).toHaveCount(0)
  })
  await test.step('申请无权读取时，不能断言凭证是否存在；恢复后回读两份单据', async () => {
    await withFailedRead(page, href + '/payment', 403, reload, async () => {
      await expect(timeline.getByText(`付款申请：读取失败：${readFailureText[403]}`, { exact: true })).toBeVisible()
      await expect(paymentReceiptState('暂不可确认（申请读取失败）')).toBeVisible()
      await expect(paymentApplication).toHaveCount(0)
      await expect(paymentReceipt).toHaveCount(0)
      await expect(timeline.getByText(/付款(?:申请|凭证)：尚未产生/)).toHaveCount(0)
      await expectActions(timeline)
    })
    await reload.click()
    await expect(paymentApplication.getByText(payment.id, { exact: true })).toBeVisible()
    await expect(paymentReceipt.getByText(proof, { exact: true })).toBeVisible()
    await expect(paymentReceiptState('暂不可确认（申请读取失败）')).toHaveCount(0)
  })
})

test('R2-direct-mobile 窄屏从工作台直签，双方重读同一合同且不补造凭证', async ({ page }) => {
  const sku = unique()
  await useFixtureDay(page, 2)
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/?view=workspace')
  const purchase = page.getByRole('heading', { level: 1, name: '采购工作台' })
  await expect(purchase).toBeVisible()
  await roleView(page, '供货方')
  await expect(page.getByRole('heading', { level: 1, name: '供货工作台' })).toBeVisible()
  await button(page, '订单待办').click()
  await expect(nav(page, '直接签约')).toHaveCount(0)
  await roleView(page, '采购方')
  await expect(purchase).toBeVisible()
  await nav(page, '直接签约').click()
  const form = page.getByRole('form', { name: '直接签约' })
  await form.getByLabel('订购货号').fill(sku)
  await form.getByLabel('订购数量').fill('3')
  await form.getByLabel('每件单价').fill('12.34')
  const order = await created<Order>(page, '/commodity-orders', button(form, '签署订单合同'))
  const details = region(page, '订单详情')
  const timeline = region(page, '履约时间线')
  await expect(details.getByText(order.id, { exact: true }).first()).toBeVisible()
  const href = link(order, 'self')
  for (const kind of ['delivery', 'invoice']) expect(link(order, `ev:request-${kind}`)).toBe(`${href}/${kind}`)
  await expect(timeline.getByText('直接签约', { exact: true })).toBeVisible()
  await expect(timeline.getByText('询价与报价依据：不适用', { exact: true })).toBeVisible()
  await expect(timeline.getByRole('link', { name: /询价|报价/ })).toHaveCount(0)

  const factsHref = `/app/orders/${order.id}/fulfillment`
  const reload = button(timeline, '重新读取履约')
  const alert = timeline.getByRole('alert')
  for (const side of ['采购方', '供货方'] as const) await test.step(`${side}：分别读取六项状态与当前动作`, async () => {
    const actions = side === '采购方' ? [] : ['申请付款']
    if (side === '供货方') {
      await workspace(page, side)
      await orderFromList(page, sku, order.id)
      await expect(timeline.getByText('直接签约', { exact: true })).toBeVisible()
    }
    await expectStageState(timeline, stageNames, '尚未产生')
    // Signing-response links advertise discovery; fresh detail alone determines actions.
    await expectActions(timeline, ...actions)
    if (side === '采购方') {
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
    }
    const failures = side === '采购方' ? [404, 403, 503] as const : [403, 'net::ERR_CONNECTION_RESET'] as const
    for (const failure of failures) await test.step(`履约事实读取失败：${failure}`, async () => {
      await withFailedRead(page, factsHref, failure, reload, async () => {
        await expect(alert).toHaveText(`履约事实读取失败：${readFailureText[failure]}`)
        await expectStageState(timeline, stageNames, '暂不可确认')
        await expect(timeline.getByText(/尚未产生/)).toHaveCount(0)
        // Failure of the facts projection does not invalidate a successfully read action link.
        await expectActions(timeline, ...actions)
      })
      await reload.click()
      await expectStageState(timeline, stageNames, '尚未产生')
      await expect(alert).toBeEmpty()
      await expectActions(timeline, ...actions)
    })
  })
})
