import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const [root, ...ledgers] = process.argv.slice(2)
assert.ok(root && ledgers.length, 'usage: node scripts/demand-replay.mjs FRESH_ACCESS_DIR READS_JSON...')
const roles = ['product', 'backend', 'frontend', 'acceptance']
let count = 0, bytes = 0
for (const file of ledgers) {
  const records = JSON.parse(readFileSync(file))
  for (const row of records) {
    assert.ok(roles.includes(row.role) && typeof row.key === 'string' && (Number.isSafeInteger(row.page) || typeof row.page === 'string'))
    const result = spawnSync(join(root, row.role), [row.key, String(row.page)], { timeout: 20000 })
    assert.ifError(result.error)
    assert.ok(result.status === 0 || result.status === 2, `reader failed: ${result.stderr}`)
    assert.equal(result.status === 0, row.ok, row.key)
    assert.equal(result.stdout.length, row.bytes, row.key)
    assert.equal(createHash('sha256').update(result.stdout).digest('hex'), row.sha256, row.key)
    count++
    bytes += row.bytes
  }
}
console.log(JSON.stringify({ count, bytes }))
