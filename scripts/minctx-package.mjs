#!/usr/bin/env node

import { createHash } from 'node:crypto'
import { lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path'

const ROLES = ['product', 'backend', 'frontend', 'acceptance']
const SCHEMA = 1
const HEX = /^[0-9a-f]{64}$/

const usage = () => `Usage:
  node scripts/minctx-package.mjs generate CONFIG OUT
  node scripts/minctx-package.mjs check CONFIG OUT
  node scripts/minctx-package.mjs hash FILE [FILE ...]
`

function fail(message) {
  throw new Error(message)
}

function sha256(bytes) {
  return createHash('sha256').update(bytes).digest('hex')
}

function canonical(value) {
  return JSON.stringify(value)
}

function readJson(file, label) {
  let text
  try {
    text = readFileSync(file, 'utf8')
  } catch (error) {
    fail(`${label}: cannot read (${error.code ?? 'error'})`)
  }
  try {
    return JSON.parse(text)
  } catch {
    fail(`${label}: invalid JSON`)
  }
}

function object(value, label) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) fail(`${label}: expected object`)
  return value
}

function exactKeys(value, keys, label) {
  const actual = Object.keys(value).sort()
  const expected = [...keys].sort()
  if (canonical(actual) !== canonical(expected)) fail(`${label}: fields must be exactly ${expected.join(', ')}`)
}

function configShape(config) {
  object(config, 'config')
  if (config.schemaVersion !== SCHEMA) fail(`config.schemaVersion: expected ${SCHEMA}`)
  if (typeof config.evidenceRoot !== 'string' || !config.evidenceRoot) fail('config.evidenceRoot: required')
  object(config.references, 'config.references')
  const references = Object.entries(config.references).map(([path, value]) => {
    if (!/^[-A-Za-z0-9_./]+$/.test(path) || path.startsWith('/') || path.includes('..')) fail(`config.references: unsafe path ${path}`)
    object(value, `config.references.${path}`)
    if (value.sha256 !== undefined && (!HEX.test(value.sha256) || value.sha256 !== value.sha256.toLowerCase())) fail(`config.references.${path}.sha256: invalid SHA-256`)
    return { path, expected: value.sha256 }
  }).sort((a, b) => a.path.localeCompare(b.path))
  object(config.roles, 'config.roles')
  const roles = Object.keys(config.roles).sort()
  if (canonical(roles) !== canonical([...ROLES].sort())) fail(`config.roles: exactly these roles are required: ${ROLES.join(', ')}`)
  const roleFacts = {}
  for (const role of ROLES) {
    const entry = object(config.roles[role], `config.roles.${role}`)
    if (!Array.isArray(entry.facts) || entry.facts.length === 0) fail(`config.roles.${role}.facts: required non-empty array`)
    const ids = new Set()
    roleFacts[role] = entry.facts.map((fact, index) => {
      object(fact, `config.roles.${role}.facts[${index}]`)
      if (typeof fact.id !== 'string' || !/^[A-Za-z0-9][A-Za-z0-9._:-]*$/.test(fact.id)) fail(`config.roles.${role}.facts[${index}].id: invalid`)
      if (ids.has(fact.id)) fail(`config.roles.${role}.facts: duplicate id ${fact.id}`)
      ids.add(fact.id)
      if (typeof fact.ref !== 'string' || !fact.ref) fail(`config.roles.${role}.facts[${index}].ref: required`)
      const hash = fact.ref.indexOf('#')
      const path = hash < 0 ? fact.ref : fact.ref.slice(0, hash)
      if (!Object.hasOwn(config.references, path)) fail(`config.roles.${role}.facts[${index}].ref: unlisted reference ${path}`)
      return { id: fact.id, ref: fact.ref }
    }).sort((a, b) => a.id.localeCompare(b.id))
  }
  return { references, roleFacts }
}

function inside(root, file) {
  const rel = relative(root, file)
  return rel && rel !== '..' && !rel.startsWith(`..${sep}`) && !isAbsolute(rel)
}

function referenceValue(root, ref) {
  const hash = ref.indexOf('#')
  const path = hash < 0 ? ref : ref.slice(0, hash)
  const pointerText = hash < 0 ? null : ref.slice(hash + 1)
  if (!path || !/^[-A-Za-z0-9_./]+$/.test(path) || path.startsWith('/') || path.includes('..')) fail(`reference: unsafe path ${path}`)
  const file = resolve(root, path)
  if (!inside(root, file)) fail(`reference: path escapes evidence root ${path}`)
  let stat
  try { stat = lstatSync(file) } catch (error) { fail(`reference ${ref}: cannot read (${error.code ?? 'error'})`) }
  if (!stat.isFile() || stat.nlink !== 1) fail(`reference ${ref}: not a regular unlinked file`)
  const bytes = readFileSync(file)
  const text = bytes.toString('utf8')
  let value
  try { value = JSON.parse(text) } catch {
    if (pointerText !== null) fail(`reference ${ref}: JSON pointer requires JSON`) 
    value = text
  }
  if (pointerText !== null && pointerText !== '') {
    let pointer
    try { pointer = decodeURIComponent(pointerText) } catch { fail(`reference ${ref}: invalid URI fragment`) }
    if (!pointer.startsWith('/')) fail(`reference ${ref}: JSON pointer must start with /`)
    for (const segment of pointer.slice(1).split('/').map(part => part.replaceAll('~1', '/').replaceAll('~0', '~'))) {
      if (Array.isArray(value)) {
        if (!/^(0|[1-9][0-9]*)$/.test(segment) || Number(segment) >= value.length) fail(`reference ${ref}: JSON pointer does not exist`)
      } else if (value === null || typeof value !== 'object' || !Object.hasOwn(value, segment)) fail(`reference ${ref}: JSON pointer does not exist`)
      value = value[segment]
    }
  }
  return { value, bytes, sha256: sha256(bytes) }
}

function load(configFile) {
  const config = readJson(configFile, 'config')
  const { references, roleFacts } = configShape(config)
  const configDir = dirname(resolve(configFile))
  const root = resolve(configDir, config.evidenceRoot)
  let stat
  try { stat = lstatSync(root) } catch (error) { fail(`config.evidenceRoot: cannot read (${error.code ?? 'error'})`) }
  if (!stat.isDirectory()) fail('config.evidenceRoot: not a regular directory')
  const sources = new Map()
  for (const ref of references) {
    const source = referenceValue(root, ref.path)
    if (ref.expected && source.sha256 !== ref.expected) fail(`frozen reference hash mismatch: ${ref.path}`)
    sources.set(ref.path, source)
  }
  return { config, references, roleFacts, sources }
}

function resolveFact(sources, fact) {
  const hash = fact.ref.indexOf('#')
  const path = hash < 0 ? fact.ref : fact.ref.slice(0, hash)
  const source = sources.get(path)
  if (!source) fail(`fact ${fact.id}: unlisted reference ${path}`)
  return { id: fact.id, ref: fact.ref, value: referenceValueValue(source, hash < 0 ? null : fact.ref.slice(hash + 1), fact.ref) }
}

function referenceValueValue(source, pointerText, ref) {
  let value
  try { value = JSON.parse(source.bytes.toString('utf8')) } catch {
    if (pointerText !== null) fail(`reference ${ref}: JSON pointer requires JSON`)
    return source.bytes.toString('utf8')
  }
  if (pointerText === null || pointerText === '') return value
  let pointer
  try { pointer = decodeURIComponent(pointerText) } catch { fail(`reference ${ref}: invalid URI fragment`) }
  if (!pointer.startsWith('/')) fail(`reference ${ref}: JSON pointer must start with /`)
  for (const segment of pointer.slice(1).split('/').map(part => part.replaceAll('~1', '/').replaceAll('~0', '~'))) {
    if (Array.isArray(value)) {
      if (!/^(0|[1-9][0-9]*)$/.test(segment) || Number(segment) >= value.length) fail(`reference ${ref}: JSON pointer does not exist`)
    } else if (value === null || typeof value !== 'object' || !Object.hasOwn(value, segment)) fail(`reference ${ref}: JSON pointer does not exist`)
    value = value[segment]
  }
  return value
}

function packageBytes(role, facts) {
  return Buffer.from(`${JSON.stringify({ schemaVersion: SCHEMA, role, facts }, null, 2)}\n`)
}

function generatedIndex(loaded, roles) {
  const evidence = loaded.references.map(({ path }) => ({ path, bytes: loaded.sources.get(path).bytes.length, sha256: loaded.sources.get(path).sha256 }))
  const roleIndex = {}
  for (const role of ROLES) {
    const bytes = roles.get(role)
    roleIndex[role] = { path: `${role}.json`, bytes: bytes.length, sha256: sha256(bytes), factIds: loaded.roleFacts[role].map(fact => fact.id) }
  }
  return { schemaVersion: SCHEMA, evidence, packages: roleIndex }
}

function writeGenerated(loaded, out) {
  mkdirSync(out, { recursive: true })
  const roles = new Map()
  for (const role of ROLES) {
    const facts = loaded.roleFacts[role].map(fact => resolveFact(loaded.sources, fact))
    roles.set(role, packageBytes(role, facts))
  }
  for (const role of ROLES) writeFileSync(join(out, `${role}.json`), roles.get(role), { mode: 0o644 })
  const index = Buffer.from(`${JSON.stringify(generatedIndex(loaded, roles), null, 2)}\n`)
  writeFileSync(join(out, 'manifest.json'), index, { mode: 0o644 })
  return JSON.parse(index)
}

function checkPackage(loaded, out, role, expectedIndex) {
  const entry = expectedIndex.packages[role]
  if (!entry || entry.path !== `${role}.json`) fail(`manifest.packages.${role}: invalid package path`)
  const file = join(out, entry.path)
  let bytes
  try { bytes = readFileSync(file) } catch (error) { fail(`${role}: missing package (${error.code ?? 'error'})`) }
  if (bytes.length !== entry.bytes || sha256(bytes) !== entry.sha256) fail(`${role}: package hash or byte count mismatch`)
  const pkg = readJson(file, role)
  exactKeys(pkg, ['schemaVersion', 'role', 'facts'], role)
  if (pkg.schemaVersion !== SCHEMA || pkg.role !== role || !Array.isArray(pkg.facts)) fail(`${role}: invalid package header`)
  const expected = new Map(loaded.roleFacts[role].map(fact => [fact.id, fact]))
  const seen = new Set()
  if (pkg.facts.length !== expected.size) fail(`${role}: missing or extra facts`)
  for (const [index, fact] of pkg.facts.entries()) {
    object(fact, `${role}.facts[${index}]`)
    exactKeys(fact, ['id', 'ref', 'value'], `${role}.facts[${index}]`)
    if (typeof fact.id !== 'string' || seen.has(fact.id)) fail(`${role}: duplicate or invalid fact ${fact.id}`)
    seen.add(fact.id)
    const wanted = expected.get(fact.id)
    if (!wanted) fail(`${role}: extra fact ${fact.id}`)
    if (fact.ref !== wanted.ref) fail(`${role}: fact ${fact.id} has untraceable reference`)
    const actual = resolveFact(loaded.sources, wanted)
    if (canonical(fact.value) !== canonical(actual.value)) fail(`${role}: fact ${fact.id} value does not match frozen reference`)
  }
  if (canonical([...seen].sort()) !== canonical([...expected.keys()].sort())) fail(`${role}: missing or extra facts`)
}

function check(loaded, out) {
  const indexFile = join(out, 'manifest.json')
  const index = readJson(indexFile, 'manifest')
  exactKeys(index, ['schemaVersion', 'evidence', 'packages'], 'manifest')
  if (index.schemaVersion !== SCHEMA) fail('manifest.schemaVersion: invalid')
  if (!Array.isArray(index.evidence)) fail('manifest.evidence: invalid')
  const expectedEvidence = loaded.references.map(({ path }) => ({ path, bytes: loaded.sources.get(path).bytes.length, sha256: loaded.sources.get(path).sha256 }))
  if (canonical(index.evidence) !== canonical(expectedEvidence)) fail('manifest.evidence: missing, extra, or changed references')
  object(index.packages, 'manifest.packages')
  if (canonical(Object.keys(index.packages).sort()) !== canonical([...ROLES].sort())) fail('manifest.packages: missing or extra roles')
  for (const role of ROLES) checkPackage(loaded, out, role, index)
  const allowed = new Set(['manifest.json', ...ROLES.map(role => `${role}.json`)].sort())
  for (const file of readdirSync(out)) if (!allowed.has(file)) fail(`output: unexpected file ${file}`)
  return index
}

function main(args) {
  const [command, ...rest] = args
  if (command === 'hash') {
    if (rest.length === 0) fail(usage().trim())
    for (const file of rest) {
      const bytes = readFileSync(file)
      process.stdout.write(`${sha256(bytes)}  ${file}\n`)
    }
    return
  }
  if (!['generate', 'check'].includes(command) || rest.length !== 2) fail(usage().trim())
  const [configFile, out] = rest
  const loaded = load(configFile)
  if (command === 'generate') {
    const index = writeGenerated(loaded, resolve(out))
    process.stdout.write(`${JSON.stringify(index, null, 2)}\n`)
  } else {
    check(loaded, resolve(out))
    process.stdout.write('ok\n')
  }
}

try { main(process.argv.slice(2)) } catch (error) {
  process.stderr.write(`minctx-package: ${error.message}\n`)
  process.exitCode = 2
}
