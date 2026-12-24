import assert from 'node:assert/strict';
import { execFile, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { linkSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';

const repo = resolve(import.meta.dirname, '..');
const script = join(import.meta.dirname, 'demand-read.mjs');
const implementation = '.evidence/delivery/implementation';
const manifest = `${implementation}/manifest.json`;
const acceptance = '.evidence/acceptance/evidence-acceptance.json';
const roles = ['product', 'backend', 'frontend', 'acceptance'];
const stdoutHash = bytes => createHash('sha256').update(bytes).digest('hex');
const cli = (root, ...args) => spawnSync(process.execPath, [script, root, ...args], { cwd: tmpdir() });

function temporary(t) {
  const dir = mkdtempSync(join(tmpdir(), 'demand-read-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

function put(root, path, data) {
  const file = join(root, 'reference', path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, data);
  return file;
}

function success(result) {
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr.toString());
  assert.equal(result.stderr.length, 0);
  assert.ok(result.stdout.length <= 8192);
  return result.stdout;
}

function failure(result, pattern, status = 2) {
  assert.ifError(result.error);
  assert.equal(result.status, status, result.stderr.toString());
  assert.equal(result.stdout.length, 0);
  assert.match(result.stderr.toString(), pattern);
  assert.doesNotMatch(result.stderr.toString(), /demand-read-[^\s]+\/|file:\/\/|ENOENT|ELOOP/);
}

function records(root) {
  const text = readFileSync(join(root, 'reads.jsonl'), 'utf8');
  assert.ok(text.endsWith('\n'));
  return text.slice(0, -1).split('\n').map(line => JSON.parse(line));
}

function record(role, key, page, stdout, ok = true) {
  return { role, key, page, bytes: stdout.length, sha256: stdoutHash(stdout), ok };
}

function collect(root, role, key) {
  const first = success(cli(root, role, key));
  const marker = /^--- page 1\/([1-9][0-9]*) ---\n/.exec(first.toString());
  if (!marker) return first;
  const pages = Number(marker[1]);
  const payloads = [first.subarray(marker[0].length)];
  for (let page = 2; page <= pages; page++) {
    const bytes = success(cli(root, role, key, String(page)));
    const header = `--- page ${page}/${pages} ---\n`;
    assert.equal(bytes.subarray(0, header.length).toString(), header);
    payloads.push(bytes.subarray(header.length));
  }
  return Buffer.concat(payloads);
}

test('raw pages reconstruct exact UTF-8 and the returned page bytes are audited', t => {
  const root = temporary(t);
  const path = '.evidence/INDEX.md';
  const raw = Buffer.from(`${'a'.repeat(7999)}𠮷${'b'.repeat(7996)}测\n${'c'.repeat(100)}`);
  put(root, path, raw);
  const key = `ref:${path}`;
  assert.deepEqual(collect(root, 'product', key), raw);
  const results = ['1', '2', '3'].map(page => success(cli(root, 'product', key, page)));
  assert.ok(results.every(bytes => !bytes.toString().includes('\ufffd')));
  const denied = cli(root, 'product', key, '4');
  failure(denied, /页码超出范围/);
  const expected = results.map((stdout, i) => record('product', key, i + 1, stdout));
  assert.deepEqual(records(root), [...expected, ...expected, record('product', key, 4, denied.stdout, false)]);
  put(root, path, `${'a'.repeat(7999)}𠮷`);
  assert.equal(success(cli(root, 'product', key, '2')).toString(), '--- page 2/2 ---\n𠮷');
});

test('JSON pointers select own values with URI and JSON Pointer escaping', t => {
  const root = temporary(t);
  put(root, 'impact.json', JSON.stringify({ '交/付': { '~0': [null, 17] }, '': false }));
  const get = fragment => cli(root, 'acceptance', `ref:impact.json#${fragment}`);
  assert.equal(success(get('/%E4%BA%A4~1%E4%BB%98/~00/0')).toString(), 'null\n');
  assert.equal(success(get('/%E4%BA%A4~1%E4%BB%98/~00/1')).toString(), '17\n');
  assert.equal(success(get('/')).toString(), 'false\n');
  for (const pointer of ['/__proto__', '/constructor', '/交~1付/~00/length', '/交~1付/~00/01', '/交~1付/~00/2', '/交~1付/~00/0/x']) {
    failure(get(pointer), /JSON 引用不存在/);
  }
  for (const pointer of ['anchor', '/a~2b', '/%F0']) failure(get(pointer), /JSON 指针无效/);
});

test('invalid requests are rejected without stdout and preserve their failed audit rows', t => {
  const root = temporary(t);
  mkdirSync(join(root, 'reference'));
  const cases = [
    { args: [], role: null, key: null, page: 1, error: /岗位无效/ },
    { args: ['ops', 'start'], role: 'ops', key: 'start', page: 1, error: /岗位无效/ },
    { args: ['product'], role: 'product', key: null, page: 1, error: /读取键无效/ },
    { args: ['product', 'start\n'], role: 'product', key: 'start\n', page: 1, error: /读取键无效/ },
    { args: ['backend', 'start', '01'], role: 'backend', key: 'start', page: '01', error: /正整数/ },
    { args: ['backend', 'start', '0'], role: 'backend', key: 'start', page: '0', error: /正整数/ },
    { args: ['frontend', 'start', '-1'], role: 'frontend', key: 'start', page: '-1', error: /正整数/ },
    { args: ['frontend', 'start', '2'], role: 'frontend', key: 'start', page: 2, error: /页码超出范围/ },
    { args: ['acceptance', 'start', '1', 'extra'], role: 'acceptance', key: 'start', page: 1, error: /用法/ },
    { args: ['product', 'call:--root:direct-order#sign:extra'], role: 'product', key: 'call:--root:direct-order#sign:extra', page: 1, error: /未知读取键/ },
  ];
  const expected = cases.map(({ args, role, key, page, error }) => {
    const result = cli(root, ...args);
    failure(result, error);
    return record(role, key, page, result.stdout, false);
  });
  const long = '测'.repeat(350);
  const result = cli(root, 'product', long);
  failure(result, /读取键无效/);
  expected.push(record('product', { bytes: Buffer.byteLength(long), sha256: stdoutHash(long) }, 1, result.stdout, false));
  assert.deepEqual(records(root), expected);
});

test('whitelist, component checks and the manifest prevent reads outside the published files', t => {
  const root = temporary(t);
  const external = join(root, 'private');
  const privateBytes = 'host-only content';
  writeFileSync(external, privateBytes);
  put(root, manifest, '{"data":{"slices":[]}}');
  put(root, `${implementation}/slices/unlisted.json`, '{}');
  put(root, 'scripts/tasks', 'not a publication');
  for (const path of ['../private', external, '%2E%2E/private', 'https://example.invalid/file', 'scripts/tasks',
    `./${manifest}`, `${implementation}/slices/unlisted.json`]) {
    failure(cli(root, 'backend', `ref:${path}`), /不在白名单/);
  }
  const diff = join(root, 'reference', 'diff.json');
  symlinkSync(external, diff);
  failure(cli(root, 'backend', 'diff'), /无法读取冻结发布物/, 1);
  rmSync(diff);
  linkSync(external, diff);
  failure(cli(root, 'backend', 'diff'), /无法读取冻结发布物/, 1);
  const delivery = join(root, 'reference', '.evidence', 'delivery');
  mkdirSync(join(root, 'outside-release'));
  symlinkSync(join(root, 'outside-release'), join(delivery, 'release'));
  failure(cli(root, 'backend', 'ref:.evidence/delivery/release/openapi.json'), /无法读取冻结发布物/, 1);
  const slice = `${implementation}/slices/cap-safe.json`;
  put(root, manifest, '{"data":{"slices":[{"file":"slices/cap-safe.json","sliceKey":"cap-safe"}]}}');
  symlinkSync(external, join(root, 'reference', slice));
  failure(cli(root, 'acceptance', `ref:${slice}`), /无法读取冻结发布物/, 1);
  const separate = temporary(t);
  symlinkSync(join(root, 'reference'), join(separate, 'reference'));
  failure(cli(separate, 'product', 'diff'), /无法读取冻结发布物/, 1);
  assert.equal(readFileSync(external, 'utf8'), privateBytes);
});

test('concurrent processes append whole audit rows and refuse linked logs', async t => {
  const root = temporary(t);
  const requested = Array.from({ length: 24 }, (_, i) => [roles[i % roles.length], i % 2 ? `unknown-${i}` : 'start']);
  const expected = await Promise.all(requested.map(([role, key]) => new Promise((done, fail) => {
    execFile(process.execPath, [script, root, role, key], { encoding: 'buffer' }, (error, stdout, stderr) => {
      try {
        if (key === 'start') success({ status: error?.code ?? 0, stdout, stderr });
        else failure({ status: error?.code, stdout, stderr }, /未知读取键/);
        done(record(role, key, 1, stdout, key === 'start'));
      } catch (err) {
        fail(err);
      }
    });
  })));
  const sorted = rows => rows.map(row => JSON.stringify(row)).sort();
  assert.deepEqual(sorted(records(root)), sorted(expected));
  const separate = temporary(t);
  const target = join(root, 'reads.jsonl');
  const log = join(separate, 'reads.jsonl');
  symlinkSync(target, log);
  failure(cli(separate, 'product', 'start'), /无法追加读取日志/, 1);
  rmSync(log);
  linkSync(target, log);
  failure(cli(separate, 'product', 'start'), /无法追加读取日志/, 1);
  assert.deepEqual(sorted(records(root)), sorted(expected));
});

test('all four roles can start, locate impact and calls, and follow frozen E6 publication references', t => {
  const work = temporary(t);
  const generated = spawnSync(join(repo, 'scripts/lifecycle-inputs'), [], {
    cwd: repo, encoding: 'utf8', env: { ...process.env, TMPDIR: work },
  });
  assert.ifError(generated.error);
  assert.equal(generated.status, 0, generated.stderr);
  const root = join(generated.stdout.split('\n')[0], 'change-B');
  const planned = [
    ['product', 'order-from-quotation:order-from-quotation#sign', /目标与边界/, 'product.md'],
    ['backend', 'direct-order:direct-order#sign', /授权、规则与持久化边界/, 'service.md'],
    ['frontend', 'direct-order:direct-order#ship', /导航与交互边界/, 'client.md'],
    ['acceptance', 'direct-order:direct-order#deliver', /可复核义务（未执行）/, 'verify.mjs'],
  ];
  for (const [role, call, section, delivery] of planned) {
    const start = success(cli(root, role, 'start'));
    assert.ok(start.length <= 1024);
    assert.ok(start.includes(delivery));
    assert.doesNotMatch(start.toString(), /guard\.rejected|expired_at|72 小时/);
    const impact = success(cli(root, role, 'impact')).toString();
    assert.match(impact, /变化与复验交接/);
    assert.match(impact, /call:order-from-quotation:order-from-quotation#sign/);
    assert.doesNotMatch(impact, /--root|task-context\.mjs/);
    const context = collect(root, role, `call:${call}`).toString();
    assert.match(context, section);
    assert.ok(context.includes(call.split(':')[1]));
    const card = context.match(/(\.evidence\/delivery\/implementation\/slices\/[\w.-]+\.json#\/data\/(?:cases|derivedPrefixes)\/\d+)/)?.[1];
    assert.ok(card);
    const selected = JSON.parse(collect(root, role, `ref:${card}`));
    assert.equal(selected.occurrenceId, call.split(':')[1]);
  }
  const catalog = success(cli(root, 'frontend', 'catalog')).toString();
  assert.match(catalog, /call:order-from-quotation-procurement-negotiation:order-from-quotation-procurement-negotiation#quote/);
  for (const [path, pointer, expected] of [
    [`${implementation}/plan.json`, '/kind', 'ImplementationPlan'],
    [acceptance, '/kind', 'AcceptancePlan'],
    ['.evidence/delivery/release/openapi.json', '/openapi', '3.1.0'],
    ['impact.json', '/status', 'comparable'],
  ]) assert.equal(JSON.parse(success(cli(root, 'frontend', `ref:${path}#${pointer}`))), expected);
  assert.deepEqual(success(cli(root, 'product', 'diff')), readFileSync(join(root, 'reference/diff.json')));
  failure(cli(root, 'product', 'call:direct-order:order-from-quotation#sign'), /未发布的调用引用/);
  const rows = records(root);
  for (const role of roles) assert.equal(rows.find(row => row.role === role).key, 'start');
  assert.ok(rows.every(row => !JSON.stringify(row).includes(root)));
});
