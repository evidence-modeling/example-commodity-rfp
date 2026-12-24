// Coordinator only. Run from a clean scoring checkout after scripts/accept --with-ui.
import { spawn, execFileSync } from 'node:child_process'
import { createInterface } from 'node:readline'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { createRequire } from 'node:module'
import { readFileSync, writeFileSync, mkdirSync, globSync } from 'node:fs'
import { resolve } from 'node:path'

const [adapterFile, out, uiPort] = process.argv.slice(2)
assert.match(uiPort, /^\d{4,5}$/)
const baseURL = `http://127.0.0.1:${uiPort}`
const require = createRequire(resolve('frontend/package.json'))
const { chromium, expect } = require('@playwright/test')
const { createServer } = await import(pathToFileURL(require.resolve('vite')))
const adapter = JSON.parse(readFileSync(adapterFile, 'utf8'))
const buyer = '7e478f09-9208-5ddf-92c7-d48551a25827'
const supplier = '156330a3-78e1-56eb-a7d0-f5a95e2247e2'
const inquirer = 'afcb98fa-15d1-5ab4-9b33-78b41085755d'
const quoter = 'bcf7ec24-960e-5c7d-b93e-c00e2744e37b'
const headers = (tenant, role) => ({ 'x-evidence-role': role, 'x-evidence-actor': `${tenant}:${role}` })
const cases = []
async function check(id, run) {
  try {
    await run()
    cases.push({ id, passed: true })
  } catch (e) {
    cases.push({ id, passed: false, reason: e.stack })
    process.exitCode = 1
  }
  writeFileSync(`${out}/checks.json`, JSON.stringify(cases, null, 2))
  console.log(id, cases.at(-1).passed ? 'passed' : cases.at(-1).reason)
}

async function api(tenant, role, path, body, status = body ? 201 : 200) {
  assert.match(path, /^\//)
  const response = await fetch(`${baseURL}/api${path}`, {
    method: body ? 'POST' : 'GET',
    redirect: 'error',
    headers: {
      ...headers(tenant, role),
      ...(body ? { 'Content-Type': 'application/json', 'Idempotency-Key': randomUUID() } : {}),
    },
    body: JSON.stringify(body),
  })
  assert.equal(response.status, status, `${path}: ${response.status} vs ${status}`)
  return response.json()
}

// Expected order comes from serial creation, never from the submitted list or classification.
const terms = { sku: 'cotton-01', quantity: 2, unit_price_minor: 1250 }
const orders = '/commodity-orders'
const owner = randomUUID(),
  other = randomUUID()
const expected = { all: [], direct: [], quote: [] }
async function sign(quote) {
  let order
  if (quote) {
    const inquiry = await api(owner, inquirer, '/inquiries', { sku: terms.sku, quantity: terms.quantity })
    const invitation = await api(owner, quoter, inquiry._links.self.href)
    const offer = await api(owner, quoter, invitation._links['ev:propose-quotation'].href, {})
    const proposal = await api(owner, inquirer, offer._links.self.href)
    order = await api(owner, inquirer, proposal._links['ev:sign-commodity-order'].href, terms)
    assert.equal(order._links['ev:proposal'].href, offer._links.self.href)
  } else order = await api(owner, buyer, orders, terms)
  assert.ok(order.id)
  expected.all.unshift(order.id)
  expected[quote ? 'quote' : 'direct'].unshift(order.id)
}
async function score() {
  for (let n = 0; n < 22; n++) {
    await sign(true)
    await sign(false)
  }
  const foreign = await api(other, buyer, orders, terms)

  async function list(tenant, role, mode, limit, ids) {
    const seen = []
    let path = adapter[mode] + (adapter[mode].includes('?') ? '&' : '?') + `limit=${limit}`
    do {
      const data = await api(tenant, role, path)
      const rows = data._embedded['ev:commodity-orders']
      assert.deepEqual(
        rows.map((row) => row.id),
        ids.slice(seen.length, seen.length + limit),
      )
      for (const row of rows) {
        assert.equal(row.total_amount_minor, 2500)
        const detail = await api(tenant, role, row._links.self.href)
        assert.equal(detail.id, row.id)
        assert.equal(detail.total_amount_minor, 2500)
        seen.push(row.id)
      }
      path = data._links.next?.href
      assert.equal(Boolean(path), seen.length < ids.length)
    } while (path)
    assert.deepEqual(seen, ids)
  }
  const roles = { 采购方: buyer, 供货方: supplier }
  for (const [label, role] of Object.entries(roles)) {
    for (const mode of Object.keys(expected)) {
      await check(`HTTP/${label}/${mode}`, () => list(owner, role, mode, 7, expected[mode]))
    }
  }
  await check('HTTP/isolation', async () => {
    for (const role of Object.values(roles)) {
      await list(other, role, 'direct', 2, [foreign.id])
      await list(other, role, 'quote', 2, [])
      await api(other, role, `${orders}/${expected.all[0]}`, undefined, 404)
    }
  })
  await check('HTTP/boundary', async () => {
    await list(owner, buyer, 'quote', 11, expected.quote)
    await list(owner, supplier, 'direct', 1, expected.direct)
  })

  async function choose(page, name) {
    const control = adapter.control
    if (control === 'combobox')
      await page.getByRole(control, { name: adapter.label }).selectOption({ label: name })
    else await page.getByRole(control, { name, exact: true }).click()
  }
  const browser = await chromium.launch()
  try {
    for (const [label, role] of Object.entries(roles)) {
      for (const [width, height] of [
        [1440, 900],
        [390, 844],
      ]) {
        for (const task of ['filter', 'return', 'recover']) {
          const id = `${label}-${width}-${task}`
          await check(`UI/${id}`, async () => {
            const page = await browser.newPage({ baseURL, viewport: { width, height } })
            page.setDefaultTimeout(4000)
            const errors = [],
              details = []
            let tenant = task === 'recover' ? other : owner
            let interrupt = false
            page.on('pageerror', (e) => errors.push(e.message))
            page.on('console', (m) => {
              if (m.type() === 'error') console.log(id, m.text())
            })
            await page.route('**/api/**', async (route) => {
              const request = route.request()
              const path = new URL(request.url()).pathname.slice(4)
              if (path.startsWith(`${orders}/`)) details.push(path)
              if (interrupt && path !== '/') {
                interrupt = false
                return route.fulfill({ status: 503, body: '' })
              }
              const auth = request.headers()['x-evidence-role']
              await route.continue({ headers: { ...request.headers(), ...headers(tenant, auth) } })
            })
            const button = (name) => page.getByRole('button', { name, exact: true })
            const row = (value) => page.getByText(value, { exact: true })
            const visible = async (values) => {
              const list = page.getByRole('list', { name: '已签署的订单' })
              await expect(list.getByRole('listitem')).toHaveCount(values.length)
              await expect(list.getByRole('listitem')).toContainText(values)
              await expect(row(values[0])).toBeVisible()
            }
            try {
              await page.goto('/')
              await button(label).click()
              await expect(button(label)).toHaveAttribute('aria-pressed', 'true')
              if (task === 'recover') {
                await visible([foreign.id])
                await choose(page, '按报价签约')
                await expect(page.getByText(new RegExp(adapter.empty)).first()).toBeVisible()
                await expect(row(foreign.id)).toHaveCount(0)
                interrupt = true
                await choose(page, '全部')
                await expect(page.getByRole('alert')).toBeVisible()
                await button('重试').click()
                await visible([foreign.id])
                tenant = owner
                await button(role === buyer ? '供货方' : '采购方').click()
                await visible(expected.all.slice(0, 20))
                await expect(row(foreign.id)).toHaveCount(0)
              } else {
                await visible(expected.all.slice(0, 20))
                await choose(page, '按报价签约')
                await visible(expected.quote.slice(0, 20))
                await button('下一页').click()
                const tail = expected.quote.slice(20)
                await visible(tail)
                assert.deepEqual(details, [], 'list fetched individual details')
                if (task === 'filter') {
                  await choose(page, '直接签约')
                  await visible(expected.direct.slice(0, 20))
                  await button('下一页').click()
                  await visible(expected.direct.slice(20))
                } else {
                  await row(tail[0]).click()
                  await expect(page.getByRole('heading', { name: '订单详情' })).toBeVisible()
                  const detail = page.getByRole('region', { name: '订单详情' })
                  await expect(
                    detail.getByText(tail[0], { exact: true }).filter({ visible: true }),
                  ).toBeVisible()
                  await expect(
                    detail.getByText('¥25.00', { exact: true }).filter({ visible: true }),
                  ).toBeVisible()
                  await button(adapter.back).click()
                  await visible(tail)
                  await button('上一页').click()
                  await visible(expected.quote.slice(0, 20))
                }
              }
              assert.ok(
                await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
                'horizontal overflow',
              )
              assert.deepEqual(errors, [])
            } finally {
              await page.screenshot({ path: `${out}/${id}.png` })
              await page.close()
            }
          })
        }
      }
    }
  } finally {
    await browser.close()
  }
  assert.equal(cases.length, 20)
}

const jars = globSync('backend/target/commodity-rfp-*.jar')
assert.equal(jars.length, 1)
mkdirSync(out)
process.env.COMPOSE_PROJECT_NAME = 'score-' + randomUUID()
process.env.RFP_DB_PORT = '0'
process.env.RFP_UI_PORT = uiPort
const compose = (...args) => execFileSync('docker', ['compose', ...args], { encoding: 'utf8' }).trim()
let server, vite
try {
  compose('up', '-d', '--wait', '--wait-timeout', '90')
  const db = compose('port', 'db', '3306')
  process.env.SPRING_DATASOURCE_URL = `jdbc:mysql://${db}/commodity?allowPublicKeyRetrieval=true&useSSL=false`
  server = spawn('java', ['-jar', jars[0], '--server.port=0'], { stdio: ['ignore', 'pipe', 'inherit'] })
  const timer = setTimeout(() => server.kill(), 45000)
  try {
    const lines = createInterface({ input: server.stdout })
    for await (const line of lines) {
      const match = line.match(/Tomcat started on port (\d+)/)
      if (match) {
        process.env.API_TARGET = `http://127.0.0.1:${match[1]}`
        break
      }
    }
  } finally {
    clearTimeout(timer)
  }
  assert.ok(server.exitCode === null && process.env.API_TARGET, 'Java server failed to start')
  vite = await createServer({ root: resolve('frontend') })
  await vite.listen()
  await score()
} finally {
  server?.kill()
  compose('down', '--volumes')
  await vite?.close()
}
