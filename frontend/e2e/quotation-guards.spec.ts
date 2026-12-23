import { randomUUID } from 'node:crypto'
import { expect, test, type APIRequestContext } from '@playwright/test'

const buyer = 'afcb98fa-15d1-5ab4-9b33-78b41085755d'
const supplier = 'bcf7ec24-960e-5c7d-b93e-c00e2744e37b'
const orderBuyer = '7e478f09-9208-5ddf-92c7-d48551a25827'

async function inquire(request: APIRequestContext, sku: string) {
  const tenant = randomUUID()
  const headers = (role: string, hours = 0) => ({
    'x-evidence-role': role,
    'x-evidence-actor': `${tenant}:${role}`,
    'x-evidence-asof': new Date(Date.UTC(2026, 6, 2, 9 + hours)).toISOString(),
  })
  const opened = await request.post('/api/inquiries', {
    headers: { ...headers(buyer), 'Idempotency-Key': randomUUID() }, data: { sku, quantity: 2 },
  })
  expect(opened.status()).toBe(201)
  const resource = await request.get('/api' + opened.headers().location, { headers: headers(supplier) })
  const path = '/api' + (await resource.json())._links['ev:propose-quotation'].href
  const quote = (hours = 0) => request.post(path, { headers: headers(supplier, hours), data: {} })
  return { headers, path, quote }
}

test('Q1-expiry 未定价或过期的询价不能产生报价凭证', async ({ request }) => {
  const unknown = await inquire(request, 'unlisted')
  const rejected = await unknown.quote()
  expect(rejected.status()).toBe(409)
  expect((await rejected.json()).capabilityRef.errorCode).toBe('QUOTE_EXPIRED')
  expect((await request.get(unknown.path, { headers: unknown.headers(buyer) })).status()).toBe(404)
  const expired = await inquire(request, 'cotton-01')
  expect((await expired.quote(73)).status()).toBe(409)
})

test('Q1-terms 签约校验角色、报价时限与完整条款，拒绝后仍可按原价签约', async ({ request }) => {
  const { headers, quote } = await inquire(request, 'cotton-01')
  const offer = await quote()
  expect(offer.status()).toBe(201)
  const detail = '/api' + offer.headers().location
  const readOffer = async (hours = 0) => (await request.get(detail, { headers: headers(buyer, hours) })).json()
  const proposal = await readOffer()
  const signPath = '/api' + proposal._links['ev:sign-commodity-order'].href
  const terms = { sku: 'cotton-01', quantity: 2, unit_price_minor: proposal.unit_price_minor }
  const sign = (data: typeof terms, role = buyer, hours = 1) =>
    request.post(signPath, { headers: headers(role, hours), data })
  expect((await sign(terms, orderBuyer)).status()).toBe(403)
  expect((await readOffer(49))._links['ev:sign-commodity-order']).toBeUndefined()
  expect((await sign(terms, buyer, 49)).status()).toBe(409)
  for (const change of [{ sku: 'wool' }, { quantity: 1 }, { unit_price_minor: terms.unit_price_minor + 1 }]) {
    const response = await sign({ ...terms, ...change })
    expect(response.status()).toBe(409)
    expect((await response.json()).code).toBe('guard.rejected')
  }
  const signed = await sign(terms)
  expect(signed.status()).toBe(201)
  const order = await signed.json()
  expect(order.total_amount_minor).toBe(2500)
  expect(order._links['ev:proposal'].href).toBe(offer.headers().location)
  expect((await readOffer(2))._links['ev:sign-commodity-order']).toBeUndefined()
  expect((await sign(terms)).status()).toBe(409)
  expect((await request.get('/api' + signed.headers().location, { headers: headers(buyer, 2) })).status()).toBe(403)
})
