import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'

// Exercise both collections against the same disposable MySQL service as the CLI.
const target = process.argv[2]
for (const [path, role, data] of [
  ['/inquiries', 'afcb98fa-15d1-5ab4-9b33-78b41085755d', { sku: 'cotton-01', quantity: 2 }],
  ['/commodity-orders', '7e478f09-9208-5ddf-92c7-d48551a25827', { sku: 'wool', quantity: 3, unit_price_minor: 1500 }],
]) {
  const owner = randomUUID()
  const headers = tenant => ({ 'x-evidence-role': role, 'x-evidence-actor': `${tenant}:${role}` })
  const created = await fetch(target + path, {
    method: 'POST', body: JSON.stringify(data),
    headers: { ...headers(owner), 'Content-Type': 'application/json', 'Idempotency-Key': randomUUID() },
  })
  assert.equal(created.status, 201, path)
  const { id } = await created.json()
  assert.ok(id)
  for (const tenant of [owner, randomUUID()]) {
    const list = await fetch(target + path, { headers: headers(tenant) })
    assert.equal(list.status, 200, path)
    const rows = (await list.json())._embedded[`ev:${path.slice(1)}`]
    assert.deepEqual(rows.map(row => row.id), tenant === owner ? [id] : [], path)
    const detail = await fetch(`${target}${path}/${id}`, { headers: headers(tenant) })
    assert.equal(detail.status, tenant === owner ? 200 : 404, path)
    await detail.body.cancel()
  }
  console.log(path)
}
