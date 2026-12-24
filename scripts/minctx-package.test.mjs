import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'

const script = join(import.meta.dirname, 'minctx-package.mjs')
const roles = ['product', 'backend', 'frontend', 'acceptance']
const digest = bytes => createHash('sha256').update(bytes).digest('hex')
const temp = t => {
  const root = mkdtempSync(join(tmpdir(), 'minctx-package-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  return root
}
const fixture = t => {
  const root = temp(t)
  const evidence = join(root, 'evidence')
  mkdirSync(evidence)
  writeFileSync(join(evidence, 'facts.json'), JSON.stringify({
    product: { outcome: 'quote' }, backend: { route: '/orders' },
    frontend: { view: 'timeline' }, acceptance: { expected: 201 },
  }, null, 2) + '\n')
  const refs = Object.fromEntries([['facts.json', {}]])
  const config = { schemaVersion: 1, evidenceRoot: 'evidence', references: refs, roles: {} }
  const facts = JSON.parse(readFileSync(join(evidence, 'facts.json')))
  for (const role of roles) config.roles[role] = { facts: [{ id: `${role}.fact`, ref: `facts.json#/${role}/${Object.keys(facts[role]).at(0)}` }] }
  const configFile = join(root, 'config.json')
  writeFileSync(configFile, JSON.stringify(config, null, 2) + '\n')
  return { root, evidence, configFile, out: join(root, 'out') }
}
const run = (args, cwd) => spawnSync(process.execPath, [script, ...args], { cwd, encoding: 'utf8' })
const generate = f => {
  const result = run(['generate', f.configFile, f.out], f.root)
  assert.equal(result.status, 0, result.stderr)
}
const checkFails = (f, pattern) => {
  const result = run(['check', f.configFile, f.out], f.root)
  assert.notEqual(result.status, 0)
  assert.match(result.stderr, pattern)
  assert.equal(result.stdout, '')
}

test('generation is deterministic, traceable, and checker accepts all four role packages', t => {
  const f = fixture(t)
  generate(f)
  const first = roles.map(role => [role, readFileSync(join(f.out, `${role}.json`))]).concat([['manifest.json', readFileSync(join(f.out, 'manifest.json'))]])
  assert.equal(run(['check', f.configFile, f.out], f.root).stdout, 'ok\n')
  rmSync(f.out, { recursive: true })
  generate(f)
  for (const [name, bytes] of first) assert.deepEqual(readFileSync(join(f.out, name === 'manifest.json' ? name : `${name}.json`)), bytes)
  const manifest = JSON.parse(readFileSync(join(f.out, 'manifest.json')))
  assert.deepEqual(Object.keys(manifest.packages).sort(), [...roles].sort())
  assert.equal(manifest.packages.backend.factIds[0], 'backend.fact')
})

test('checker rejects a missing or extra fact, even if the package hash is refreshed', t => {
  const f = fixture(t)
  generate(f)
  const file = join(f.out, 'product.json')
  const pkg = JSON.parse(readFileSync(file))
  pkg.facts.pop()
  pkg.facts.push({ id: 'not-registered', ref: 'facts.json#/product/outcome', value: 'quote' })
  const bytes = Buffer.from(JSON.stringify(pkg, null, 2) + '\n')
  writeFileSync(file, bytes)
  const manifest = JSON.parse(readFileSync(join(f.out, 'manifest.json')))
  manifest.packages.product.bytes = bytes.length
  manifest.packages.product.sha256 = digest(bytes)
  writeFileSync(join(f.out, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n')
  checkFails(f, /extra fact|missing or extra facts/)
})

test('checker rejects changed frozen source and untraceable reference', t => {
  const f = fixture(t)
  generate(f)
  writeFileSync(join(f.evidence, 'facts.json'), JSON.stringify({ product: { outcome: 'changed' }, backend: { route: '/orders' }, frontend: { view: 'timeline' }, acceptance: { expected: 201 } }) + '\n')
  checkFails(f, /frozen reference hash mismatch|manifest\.evidence/)

  const g = fixture(t)
  generate(g)
  const file = join(g.out, 'backend.json')
  const pkg = JSON.parse(readFileSync(file))
  pkg.facts[0].ref = 'facts.json#/backend/missing'
  const bytes = Buffer.from(JSON.stringify(pkg, null, 2) + '\n')
  writeFileSync(file, bytes)
  const manifest = JSON.parse(readFileSync(join(g.out, 'manifest.json')))
  manifest.packages.backend.bytes = bytes.length
  manifest.packages.backend.sha256 = digest(bytes)
  writeFileSync(join(g.out, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n')
  checkFails(g, /untraceable reference|JSON pointer does not exist/)
})

test('unsafe paths, missing roles, and duplicate fact ids fail closed', t => {
  const f = fixture(t)
  const config = JSON.parse(readFileSync(f.configFile))
  config.evidenceRoot = '../outside'
  writeFileSync(f.configFile, JSON.stringify(config))
  let result = run(['generate', f.configFile, f.out], f.root)
  assert.notEqual(result.status, 0)
  assert.match(result.stderr, /cannot read|not a regular directory/)

  const g = fixture(t)
  const bad = JSON.parse(readFileSync(g.configFile))
  delete bad.roles.acceptance
  writeFileSync(g.configFile, JSON.stringify(bad))
  result = run(['generate', g.configFile, g.out], g.root)
  assert.notEqual(result.status, 0)
  assert.match(result.stderr, /exactly these roles|required/)

  const h = fixture(t)
  const duplicate = JSON.parse(readFileSync(h.configFile))
  duplicate.roles.product.facts.push(duplicate.roles.product.facts[0])
  writeFileSync(h.configFile, JSON.stringify(duplicate))
  result = run(['generate', h.configFile, h.out], h.root)
  assert.notEqual(result.status, 0)
  assert.match(result.stderr, /duplicate id/)
})

test('hash command reports byte-accurate SHA-256 without token assumptions', t => {
  const f = temp(t)
  const file = join(f, 'bytes')
  writeFileSync(file, Buffer.from('hello\n'))
  const result = execFileSync(process.execPath, [script, 'hash', file], { encoding: 'utf8' })
  assert.equal(result, `${digest(Buffer.from('hello\n'))}  ${file}\n`)
})
