import { randomUUID } from 'node:crypto'
import type { Page } from '@playwright/test'
import { expect, test } from './page-test'

async function createInquiry(page: Page, sku: string) {
  await page.goto('/')
  await page.getByRole('link', { name: '询价与报价' }).click()
  const form = page.getByRole('form', { name: '发起询价' })
  await form.getByLabel('订购货号').fill(sku)
  await form.getByLabel('订购数量').fill('12')
  const created = page.waitForResponse(response =>
    response.request().method() === 'POST' && response.url().endsWith('/api/inquiries'))
  await form.getByRole('button', { name: '提交询价书' }).click()
  const response = await created
  expect(response.status()).toBe(201)
  expect(response.request().headers()['idempotency-key']).toBeTruthy()
  expect(response.request().postDataJSON()).toEqual({ sku, quantity: 12 })
  const { id } = await response.json()
  await expect(page.getByRole('region', { name: '询价详情' }).getByText(id, { exact: true })).toBeVisible()
  return id as string
}

test('I1-Q1-O1 供货方按目录报价，采购方核价签署后可从历史询价重新打开同一订单', async ({ page }) => {
  const id = await createInquiry(page, 'cotton-01')
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  const entry = page.getByRole('region', { name: '询价列表' }).getByRole('button').filter({ hasText: id })
  await expect(button('提交报价')).toHaveCount(0)
  await button('供货方').click()
  await expect(button('提交报价')).toBeVisible()
  await expect(page.getByRole('form', { name: '发起询价' })).toHaveCount(0)
  await button('返回列表').click()
  await entry.click()
  const quoted = page.waitForResponse(response =>
    response.request().method() === 'POST' && response.url().endsWith('/quotation'))
  await button('提交报价').click()
  const response = await quoted
  expect(response.status()).toBe(201)
  expect(response.request().postDataJSON()).toEqual({})
  await expect(page.getByText('¥150.00')).toBeVisible()
  await expect(button('按报价签署订单')).toHaveCount(0)
  await page.reload()
  await expect(page.getByRole('button', { name: '供货方', pressed: true })).toBeVisible()
  await expect(page.getByText('¥12.50')).toBeVisible()
  await expect(button('提交报价')).toHaveCount(0)

  await button('采购方').click()
  await expect(button('按报价签署订单')).toBeVisible()
  await expect(page.getByText('¥150.00')).toBeVisible()
  const signed = page.waitForResponse(result =>
    result.request().method() === 'POST' && result.url().endsWith('/quotation/commodity-orders'))
  await button('按报价签署订单').click()
  const contract = await signed
  expect(contract.status()).toBe(201)
  expect(contract.request().postDataJSON()).toEqual({ sku: 'cotton-01', quantity: 12, unit_price_minor: 1250 })
  const { id: orderId } = await contract.json()
  await expect(page.getByText('订单合同签署成功')).toBeVisible()
  await button('查看已签订单').click()
  const detail = page.getByRole('region', { name: '订单详情' })
  await expect(detail.getByText(orderId, { exact: true })).toBeVisible()
  await expect(detail.getByText('12 件')).toBeVisible()
  await expect(detail.getByText('¥12.50')).toBeVisible()
  await expect(detail.getByText('¥150.00')).toBeVisible()

  await button('返回列表').click()
  await page.reload()
  await entry.click()
  await expect(button('查看已签订单')).toBeVisible()
  await expect(button('按报价签署订单')).toHaveCount(0)
  await button('查看已签订单').click()
  await expect(detail.getByText(orderId, { exact: true })).toBeVisible()
})

test('Q1-mobile 目录中没有商品时，供货方可返回询价列表', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  const sku = 'missing-' + randomUUID().slice(0, 8)
  await createInquiry(page, sku)
  await page.getByRole('button', { name: '供货方' }).click()
  const rejected = page.waitForResponse(response =>
    response.request().method() === 'POST' && response.url().endsWith('/quotation'))
  await page.getByRole('button', { name: '提交报价' }).click()
  const response = await rejected
  expect(response.status()).toBe(409)
  await expect(page.getByRole('alert')).toContainText((await response.json()).detail)
  await page.getByRole('button', { name: '返回列表' }).click()
  await expect(page.getByRole('region', { name: '询价列表' }).getByText(sku)).toBeVisible()
})
