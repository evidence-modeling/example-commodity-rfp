import { randomUUID } from 'node:crypto'
import type { APIRequestContext, Locator } from '@playwright/test'
import { expect, test } from './page-test'

const buyer = '7e478f09-9208-5ddf-92c7-d48551a25827'
const supplier = '156330a3-78e1-56eb-a7d0-f5a95e2247e2'
const inquirer = 'afcb98fa-15d1-5ab4-9b33-78b41085755d'
const signedAt = '2026-07-05T12:00:00Z'
const uiSubject = 'fixture-a'
const quantity = 3
const unitPrice = 1234
const totalAmount = 3702

const uniqueSku = () => `o1-${randomUUID()}`
const headers = (subject: string, role: string, asOf = signedAt) => ({
  'x-evidence-role': role,
  'x-evidence-actor': `${subject}:${role}`,
  'x-evidence-asof': asOf,
})

async function sign(request: APIRequestContext, subject: string, sku: string, asOf = signedAt) {
  const response = await request.post('/api/commodity-orders', {
    headers: { ...headers(subject, buyer, asOf), 'Idempotency-Key': randomUUID() },
    data: { sku, quantity, unit_price_minor: unitPrice },
  })
  expect(response.status(), `fixture signing for ${sku}`).toBe(201)
  expect(response.headers()['x-evidence-mock']).toBeUndefined()
  const { id } = await response.json() as { id: string }
  const href = response.headers().location
  expect(href).toBe(`/commodity-orders/${id}`)
  return { id, href }
}

type Link = { href: string }
type Orders = {
  total: number
  _embedded: {
    'ev:commodity-orders': Array<{
      id: string
      sku: string
      quantity: number
      signed_at: string
      total_amount_minor: number
      _links: { self: Link }
    }>
  }
  _links: { next?: Link }
}

function searchHref(params: Record<string, string> = {}) {
  const query = new URLSearchParams(params).toString()
  return query ? `/app/orders?${query}` : '/app/orders'
}

const rowsOf = (orders: Orders) => orders._embedded['ev:commodity-orders']

function nextHref(orders: Orders) {
  const href = orders._links.next?.href
  if (!href) throw new Error('Expected a next-page HAL link')
  return href
}

async function readOrders(request: APIRequestContext, subject: string, role: string, href: string): Promise<Orders> {
  const response = await request.get(`/api${href}`, { headers: headers(subject, role) })
  expect(response.status(), `GET ${href}`).toBe(200)
  expect(response.headers()['x-evidence-mock']).toBeUndefined()
  return response.json()
}

test('O1-api-scope 采购和供货身份只读取所属主体的合同及计数', async ({ request }) => {
  const sku = uniqueSku()
  const subjectA = randomUUID()
  const subjectB = randomUUID()
  const orderA = await sign(request, subjectA, sku)
  const orderB = await sign(request, subjectB, sku)

  for (const role of [buyer, supplier]) {
    for (const [subject, own, foreign] of [[subjectA, orderA, orderB], [subjectB, orderB, orderA]] as const) {
      const results = await readOrders(request, subject, role, searchHref({ sku }))
      expect(results.total).toBe(1)
      const facts = { id: own.id, sku, quantity, total_amount_minor: totalAmount }
      const rows = rowsOf(results)
      expect(rows).toHaveLength(1)
      expect(rows[0]).toMatchObject({ ...facts, _links: { self: { href: own.href } } })
      expect(Date.parse(rows[0].signed_at)).toBe(Date.parse(signedAt))
      expect(results._links.next).toBeUndefined()

      const detail = await request.get(`/api${rows[0]._links.self.href}`, { headers: headers(subject, role) })
      expect(detail.status()).toBe(200)
      expect(await detail.json()).toMatchObject({ ...facts, signed_at: rows[0].signed_at })
      const denied = await request.get(`/api${foreign.href}`, { headers: headers(subject, role) })
      expect(denied.status()).toBe(404)
    }
  }
})

test('O1-api-pages 按签订时间降序及同值 ID 升序跟随链接续页', async ({ request }) => {
  const subject = randomUUID()
  const sku = uniqueSku()
  const tied = []
  for (let index = 0; index < 3; index++) tied.push((await sign(request, subject, sku)).id)
  const newest = await sign(request, subject, sku, '2026-07-06T12:00:00Z')
  await sign(request, subject, `${sku}-other`, '2026-07-07T12:00:00Z')
  await sign(request, randomUUID(), sku, '2026-07-07T12:00:00Z')

  const expected = [newest.id, ...tied.sort()]
  let href = searchHref({ sku, limit: '1' })
  for (const [index, id] of expected.entries()) {
    const results = await readOrders(request, subject, supplier, href)
    expect(results.total).toBe(expected.length)
    expect(rowsOf(results).map(row => row.id)).toEqual([id])
    if (index === expected.length - 1) expect(results._links.next).toBeUndefined()
    else href = nextHref(results)
  }
})

test('O1-api-cursor 游标绑定主体、订单角色、货号和页长', async ({ request }) => {
  const subject = randomUUID()
  const otherSubject = randomUUID()
  const sku = uniqueSku()
  const otherSku = `${sku}-other`
  const older = await sign(request, subject, sku, '2026-07-04T12:00:00Z')
  await sign(request, subject, sku)
  await sign(request, subject, otherSku)
  await sign(request, otherSubject, sku, '2026-07-04T12:00:00Z')
  const next = nextHref(await readOrders(request, subject, buyer, searchHref({ sku, limit: '1' })))
  const change = (key: string, value: string) => {
    const url = new URL(next, 'http://rfp.test')
    url.searchParams.set(key, value)
    return `${url.pathname}${url.search}`
  }

  const continued = await readOrders(request, subject, buyer, next)
  expect(rowsOf(continued).map(row => row.id)).toEqual([older.id])
  for (const [label, href, actor, role] of [
    ['subject', next, otherSubject, buyer],
    ['role', next, subject, supplier],
    ['sku', change('sku', otherSku), subject, buyer],
    ['limit', change('limit', '2'), subject, buyer],
    ['invalid cursor', searchHref({ sku, limit: '1', cursor: 'not-an-order-cursor' }), subject, buyer],
  ]) {
    const rejected = await request.get(`/api${href}`, { headers: headers(actor, role) })
    expect(rejected.status(), label).toBe(400)
  }
})

test('O1-api-filter 货号按去空白后的原值精确匹配且正确处理空集', async ({ request }) => {
  const subject = randomUUID()
  const prefix = uniqueSku()
  const sku = `${prefix}%_+&?/#`
  const exact = await sign(request, subject, sku)
  await sign(request, subject, `${prefix}xy+&?/#`)

  const get = (sku: string) => readOrders(request, subject, buyer, searchHref({ sku }))
  const match = await get(` \t${sku}  `)
  expect(match.total).toBe(1)
  expect(rowsOf(match).map(row => row.id)).toEqual([exact.id])
  for (const absent of [sku.toUpperCase(), prefix, `${sku}-missing`]) {
    const empty = await get(absent)
    expect(empty.total).toBe(0)
    expect(rowsOf(empty)).toEqual([])
    expect(empty._links.next).toBeUndefined()
  }
  const unfiltered = await get(' \t ')
  expect(unfiltered.total).toBe(2)
  expect(rowsOf(unfiltered)).toHaveLength(2)
})

test('O1-api-guards 拒绝非订单身份及非法页长', async ({ request }) => {
  const subject = randomUUID()
  const denied = await request.get('/api/app/orders', { headers: headers(subject, inquirer) })
  expect(denied.status()).toBe(403)
  for (const limit of ['0', '101', '1.5', 'lots']) {
    const invalid = await request.get(`/api${searchHref({ limit })}`, { headers: headers(subject, buyer) })
    expect(invalid.status(), `limit=${limit}`).toBe(400)
  }
  const empty = await readOrders(request, subject, buyer, searchHref({ limit: '100' }))
  expect(empty.total).toBe(0)
  expect(rowsOf(empty)).toEqual([])
})

async function filter(list: Locator, sku: string) {
  await list.getByLabel('货号', { exact: true }).fill(sku)
  await list.getByRole('button', { name: '查询', exact: true }).click()
}

async function clear(list: Locator, filteredTotal: number) {
  await list.getByRole('button', { name: '清空', exact: true }).click()
  await expect(list.getByLabel('货号', { exact: true })).toHaveValue('')
  const count = list.getByText(/^共 \d+ 笔$/)
  await expect.poll(async () => Number((await count.innerText()).match(/\d+/)?.[0])).toBeGreaterThan(filteredTotal)
}

for (const [id, role] of [['O1-buyer', '采购方'], ['O1-supplier', '供货方']] as const) {
  test(`${id} ${role}按货号查询、核对详情、返回并清空`, async ({ page, request }) => {
    const sku = uniqueSku()
    const order = await sign(request, uiSubject, sku)
    await sign(request, uiSubject, `${sku}-other`)

    await page.goto('/')
    if (role === '供货方') await page.getByRole('button', { name: role, exact: true }).click()
    await expect(page.getByRole('button', { name: role, exact: true, pressed: true })).toBeVisible()
    const list = page.getByRole('region', { name: '订单列表' })
    await filter(list, sku)
    await expect(list.getByText('共 1 笔', { exact: true })).toBeVisible()
    const hit = list.getByRole('button', { name: new RegExp(sku) })
    await expect(hit).toContainText(order.id)
    await list.getByLabel('货号', { exact: true }).fill('unsubmitted')
    await hit.press('Enter')

    const detail = page.getByRole('region', { name: '订单详情' })
    await expect(detail.getByRole('heading', { name: sku, exact: true })).toBeVisible()
    await expect(detail.getByText(order.id, { exact: true })).toBeVisible()
    await expect(detail.getByText('3 件', { exact: true })).toBeVisible()
    await expect(detail.getByText('¥37.02', { exact: true })).toBeVisible()
    await detail.getByRole('button', { name: '返回列表', exact: true }).click()
    await expect(list.getByLabel('货号', { exact: true })).toHaveValue(sku)
    await expect(list.getByText('共 1 笔', { exact: true })).toBeVisible()
    await expect(hit).toContainText(order.id)
    await expect(hit).toBeFocused()
    await clear(list, 1)
  })
}

test('O1-narrow 窄屏查询、翻页、详情返回保留页址且可清空', async ({ page, request }) => {
  const sku = uniqueSku()
  await sign(request, uiSubject, `${sku}-other`)
  const size = 21 // One more than the default page size.
  let newestId = ''
  for (let index = 0; index < size; index++) {
    const asOf = new Date(Date.parse(signedAt) + index * 1000).toISOString()
    newestId = (await sign(request, uiSubject, sku, asOf)).id
  }

  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  const list = page.getByRole('region', { name: '订单列表' })
  await filter(list, `${sku}-missing`)
  await expect(list.getByText('没有匹配的订单', { exact: true })).toBeVisible()
  await filter(list, sku)
  await expect(list.getByText('共 21 笔', { exact: true })).toBeVisible()
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0)

  const firstHit = list.getByRole('button', { name: new RegExp(sku) }).first()
  await expect(firstHit).toContainText(newestId)
  await list.getByRole('button', { name: '下一页', exact: true }).click()
  await expect(firstHit).not.toContainText(newestId)
  const firstOnSecondPage = await firstHit.innerText()
  await firstHit.click()
  const detail = page.getByRole('region', { name: '订单详情' })
  await expect(detail.getByRole('heading', { name: sku, exact: true })).toBeVisible()
  await detail.getByRole('button', { name: '返回列表', exact: true }).click()
  await expect(list.getByLabel('货号', { exact: true })).toHaveValue(sku)
  await expect(firstHit).toHaveText(firstOnSecondPage, { useInnerText: true })
  await expect(firstHit).toBeFocused()
  await list.getByRole('button', { name: '上一页', exact: true }).click()
  await expect(firstHit).toContainText(newestId)
  await clear(list, size)
})
