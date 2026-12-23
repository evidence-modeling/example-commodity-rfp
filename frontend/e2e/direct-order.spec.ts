import { randomUUID } from 'node:crypto'
import { expect, test } from './page-test'

test('D1-O1 采购方直接签署后，供货方可从列表读取同一份合同', async ({ page }) => {
  const sku = 'cotton-' + randomUUID().slice(0, 8)
  await page.goto('/')
  await expect(page.getByRole('button', { name: '采购方', pressed: true })).toBeVisible()
  const form = page.getByRole('form', { name: '直接签约' })
  await form.getByLabel('订购货号').fill(sku)
  await form.getByLabel('订购数量').fill('3')
  await form.getByLabel('每件单价').fill('12.34')
  await expect(form.getByText('¥37.02')).toBeVisible()
  const signed = page.waitForResponse(response =>
    response.request().method() === 'POST' && response.url().endsWith('/api/commodity-orders'))
  await form.getByRole('button', { name: '签署订单合同' }).click()
  const response = await signed
  expect(response.status()).toBe(201)
  expect(response.request().postDataJSON()).toEqual({ sku, quantity: 3, unit_price_minor: 1234 })
  const { id } = await response.json()
  expect(response.headers().location).toBe(`/commodity-orders/${id}`)

  const detail = page.getByRole('region', { name: '订单详情' })
  await expect(detail.getByRole('status')).toHaveText('订单合同签署成功')
  await expect(detail.getByRole('heading', { name: sku })).toBeVisible()
  await expect(detail.getByText('¥37.02')).toBeVisible()
  await expect(detail.getByText(id, { exact: true })).toBeVisible()
  await detail.getByRole('button', { name: '返回列表' }).click()
  const entry = page.getByRole('region', { name: '订单列表' }).getByRole('button', { name: new RegExp(sku) })
  await expect(entry).toContainText(id)

  await page.getByRole('button', { name: '供货方' }).click()
  await expect(page.getByRole('button', { name: '供货方', pressed: true })).toBeVisible()
  await entry.click()
  await expect(detail.getByText(id, { exact: true })).toBeVisible()
  await expect(detail.getByRole('heading', { name: sku })).toBeVisible()
  await expect(detail.getByText('3 件')).toBeVisible()
  await expect(detail.getByText('¥12.34')).toBeVisible()
  await expect(detail.getByText('¥37.02')).toBeVisible()
})

test('D1-mobile 移动端更正单价后可重新核对预计总价', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  await page.getByRole('button', { name: '填入示例' }).click()
  const form = page.getByRole('form', { name: '直接签约' })
  const price = form.getByLabel('每件单价')
  await price.fill('0.009')
  await form.getByRole('button', { name: '签署订单合同' }).click()
  await expect(price).toHaveAccessibleDescription('请输入金额，最多两位小数')
  await price.fill('0.29')
  await expect(form.getByText('¥0.87')).toBeVisible()
  await expect(price).toHaveAttribute('aria-invalid', 'false')
})
