import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, linkSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import test from 'node:test'

const cli = fileURLToPath(new URL('./triad-sandbox', import.meta.url))
const withDocker = process.env.TRIAD_SANDBOX_DOCKER === '1'
const notes = ['service.md', 'product.md', 'client.md', 'acceptance.md', 'verify.mjs']
let sequence = 0
const name = () => `triad-sandbox-test-${process.pid}-${sequence++}`
const call = (command, args, input) => spawnSync(command, args, { encoding: 'utf8', input, timeout: 15_000 })
const sandbox = (...args) => call(cli, args)

function ok(result) {
  assert.ifError(result.error)
  assert.equal(result.status, 0, result.stderr)
  return result.stdout.trim()
}

function rejection(result, message) {
  assert.ifError(result.error)
  assert.equal(result.status, 1, result.stderr)
  assert.match(result.stderr, message)
}

function put(root, path, data) {
  const file = join(root, path)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, data)
  return file
}

function fixture(t) {
  const temp = mkdtempSync(join(realpathSync(tmpdir()), 'triad-sandbox-test-'))
  t.after(() => rmSync(temp, { recursive: true, force: true }))
  const root = join(temp, 'input')
  put(root, 'spec.md', 'neutral spec\n')
  put(root, 'backend/pom.xml', '<project/>\n')
  put(root, 'backend/src/main/App.java', 'class App {}\n')
  put(root, 'frontend/package.json', '{}\n')
  put(root, 'frontend/public/mark.svg', '<svg/>\n')
  put(root, 'frontend/src/App.vue', '<template/>\n')
  put(root, '.evidence/delivery/development/types/api.d.ts', 'export {}\n')
  return { temp, root, output: join(temp, 'output') }
}

function group(t, root) {
  const id = name()
  assert.equal(ok(sandbox('start', id, root)), `docker exec -i ${id} sh -eu`)
  t.after(() => { sandbox('stop', id) })
  return id
}

const shell = (id, source) => ok(call('docker', ['exec', '-i', id, 'sh', '-eu'], source))
const inspect = id => JSON.parse(ok(call('docker', ['container', 'inspect', id])))[0]
const deliver = notes.map(file => `printf '%s\n' '${file} handoff' > ${file}`).join('\n')

test('rejects links, Git data, foreign artifact paths, and missing baseline before provisioning', t => {
  const { temp, root } = fixture(t)
  const id = name()
  const source = join(root, 'frontend/src/App.vue')
  const alias = join(root, 'frontend/src/alias.vue')
  symlinkSync(source, alias)
  rejection(sandbox('start', id, root), /link, special file or mount/)
  rmSync(alias)
  linkSync(source, alias)
  rejection(sandbox('start', id, root), /link, special file or mount/)
  rmSync(alias)
  const linkedRoot = join(temp, 'linked')
  symlinkSync(root, linkedRoot)
  rejection(sandbox('start', id, linkedRoot), /not a physical directory/)
  for (const [path, message] of [
    ['frontend/src/.git/config', /unsafe path/], ['frontend/src/score.mjs', /outside blind-pack allowlist/],
    ['reference/score.json', /outside blind-pack allowlist/], ['scoped/service/private.md', /outside blind-pack allowlist/],
    ['docs/history.md', /outside blind-pack allowlist/],
  ]) {
    put(root, path, 'must not reach the role')
    rejection(sandbox('start', id, root), message)
    const added = path.startsWith('frontend/src/') ? (path.includes('/.git/') ? 'frontend/src/.git' : path) : path.split('/')[0]
    rmSync(join(root, added), { recursive: true })
  }
  rmSync(join(root, 'spec.md'))
  rejection(sandbox('start', id, root), /missing required file: spec\.md/)
  rejection(sandbox('start', '--all', root), /usage:/)
})

test('real Docker: separate B and C groups; stopped export retains code and removes assigned material', { skip: !withDocker }, t => {
  const b = fixture(t)
  const c = fixture(t)
  const longSlice = `reference/.evidence/delivery/implementation/slices/${'cap-'.repeat(33)}.json`
  put(b.root, longSlice, '{"reference":true}\n')
  put(b.root, 'reference/impact.json', '{}\n')
  put(b.root, 'verify.mjs', '// prior acceptance\n')
  put(b.root, 'service.md', 'prior service\n')
  put(c.root, 'scoped/backend/impact.md', 'backend brief\n')
  put(c.root, 'scoped/acceptance/direct-order-deliver.md', 'acceptance brief\n')
  const bn = group(t, b.root)
  const cn = group(t, c.root)
  const bi = inspect(bn)
  const ci = inspect(cn)
  const opts = bi.HostConfig
  assert.equal(bi.Image, ok(call('docker', ['image', 'inspect', '--format', '{{.Id}}', 'node:22-bookworm-slim'])))
  assert.equal(bi.Config.User, '1000:1000')
  assert.equal(opts.NetworkMode, 'none')
  assert.equal(opts.Privileged, false)
  assert.equal(opts.ReadonlyRootfs, true)
  assert.ok(opts.CapDrop.includes('ALL'))
  assert.ok(opts.SecurityOpt.some(option => option.startsWith('no-new-privileges')))
  assert.ok(!opts.CapAdd?.length)
  assert.deepEqual(bi.Mounts.filter(m => m.Destination !== '/tmp').map(m => [m.Type, m.Destination]), [['volume', '/work']])
  const volume = bi.Mounts.find(m => m.Destination === '/work').Name
  assert.notEqual(volume, ci.Mounts.find(m => m.Destination === '/work').Name)
  rejection(sandbox('start', bn, b.root), /already in use|conflict/i)
  assert.equal(inspect(bn).Id, bi.Id)

  shell(bn, `
    test "$(pwd)" = /work
    test "$(hostname)" = triad
    test "$(id -u)" = 1000
    test "$(cat service.md)" = 'prior service'
    test -r '${longSlice}'
    test ! -e scoped
    test ! -S /var/run/docker.sock
    test ! -e .git
    test "$HISTFILE" = /dev/null
    if command -v git || test -w spec.md || test -w reference/impact.json || test -w backend/pom.xml; then exit 23; fi
    if mv spec.md /tmp/spec.md 2>/dev/null; then exit 24; fi
    ${deliver}
    echo 'class App { int hours = 24; }' > backend/src/main/App.java
    rm frontend/src/App.vue
    printf 'export const edited = true\n' > 'frontend/src/变更.ts'
    mkdir frontend/src/new
    echo local > frontend/src/new/marker.ts
  `)
  shell(cn, `
    test ! -e reference
    test ! -e frontend/src/new/marker.ts
    test "$(cat scoped/backend/impact.md)" = 'backend brief'
    test ! -w scoped/acceptance/direct-order-deliver.md
    ${deliver}
  `)
  mkdirSync(b.output)
  const marker = put(b.output, 'keep', 'existing output')
  rejection(sandbox('freeze', bn, b.root, b.output), /output already exists/)
  assert.equal(readFileSync(marker, 'utf8'), 'existing output')
  const alias = join(b.temp, 'alias')
  symlinkSync(b.output, alias)
  rejection(sandbox('freeze', bn, b.root, join(alias, 'escape')), /not a physical directory/)
  rejection(sandbox('freeze', bn, b.root, join(b.root, 'nested')), /outside the input directory/)
  assert.equal(inspect(bn).State.Running, true)
  rmSync(b.output, { recursive: true })

  assert.equal(ok(sandbox('freeze', bn, b.root, b.output)), b.output)
  assert.equal(inspect(bn).State.Running, false)
  assert.notEqual(call('docker', ['exec', bn, 'sh', '-eu', '-c', 'touch /work/after']).status, 0)
  assert.deepEqual(readdirSync(b.output).sort(), ['.evidence', 'backend', 'frontend', 'spec.md', ...notes].sort())
  assert.equal(readFileSync(join(b.output, 'frontend/src/变更.ts'), 'utf8'), 'export const edited = true\n')
  assert.equal(readFileSync(join(b.output, 'frontend/public/mark.svg'), 'utf8'), '<svg/>\n')
  assert.match(readFileSync(join(b.output, 'backend/src/main/App.java'), 'utf8'), /hours = 24/)
  assert.equal(existsSync(join(b.output, 'frontend/src/App.vue')), false)
  for (const file of notes) assert.equal(readFileSync(join(b.output, file), 'utf8'), `${file} handoff\n`)
  assert.equal(readFileSync(join(b.root, 'backend/src/main/App.java'), 'utf8'), 'class App {}\n')
  assert.equal(readFileSync(join(b.root, 'verify.mjs'), 'utf8'), '// prior acceptance\n')
  assert.equal(ok(sandbox('freeze', cn, c.root, c.output)), c.output)
  assert.equal(existsSync(join(c.output, 'scoped')), false)
  ok(sandbox('stop', bn))
  assert.notEqual(call('docker', ['volume', 'inspect', volume]).status, 0)
  assert.equal(inspect(cn).Id, ci.Id)
})

test('real Docker: changed original, immutable workspace, missing role note, and unexpected score outputs fail closed', { skip: !withDocker }, async t => {
  for (const [title, mutate, message] of [
    ['changed input', (id, root) => put(root, 'spec.md', 'different\n'), /input directory or contents differ/],
    ['different input', () => {}, /input directory or contents differ/],
    ['immutable workspace', id => ok(call('docker', ['exec', '-u', '0:0', id, 'sh', '-eu', '-c', 'chmod u+w spec.md; echo drift > spec.md; chmod u-w spec.md'])), /immutable input changed.*spec\.md/],
    ['missing note', id => shell(id, 'rm acceptance.md'), /missing required file: acceptance\.md/],
    ['new allowed-input directory outside delivery scope', id => shell(id, 'mkdir reference'), /change outside delivery allowlist: reference/],
    ['new score output', id => shell(id, 'echo forbidden > frontend/src/score.json'), /outside blind-pack allowlist/],
    ['symbolic link', id => shell(id, 'ln -s /etc/passwd frontend/src/escape.ts'), /link or special file/],
    ['hard link', id => shell(id, 'ln frontend/src/App.vue frontend/src/alias.vue'), /link or special file/],
    ['FIFO', id => shell(id, 'mkfifo frontend/src/pipe'), /link or special file/],
  ]) await t.test(title, sub => {
    const { root, output } = fixture(sub)
    const id = group(sub, root)
    shell(id, deliver)
    mutate(id, root)
    const actualRoot = title === 'different input' ? fixture(sub).root : root
    rejection(sandbox('freeze', id, actualRoot, output), message)
    assert.equal(existsSync(output), false)
    assert.equal(inspect(id).State.Running, false)
  })
})

test('real Docker: refuses foreign containers without stopping or removing them', { skip: !withDocker }, t => {
  const { root, output } = fixture(t)
  const foreign = name()
  const id = ok(call('docker', ['create', '--name', foreign, '--network', 'none', '--pull', 'never',
    '--entrypoint', '/bin/sleep', 'node:22-bookworm-slim', 'infinity']))
  t.after(() => { ok(call('docker', ['rm', '-f', id])) })
  ok(call('docker', ['start', id]))
  rejection(sandbox('freeze', foreign, root, output), /not created by triad-sandbox/)
  rejection(sandbox('stop', foreign), /not created by triad-sandbox/)
  assert.equal(inspect(foreign).Id, id)
  assert.equal(inspect(foreign).State.Running, true)
  assert.equal(existsSync(output), false)
})
