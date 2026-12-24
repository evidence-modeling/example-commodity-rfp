import { isUtf8 } from 'node:buffer';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  closeSync, constants, fstatSync, lstatSync, openSync, readFileSync, readSync, realpathSync, writeSync,
} from 'node:fs';
import { join, resolve } from 'node:path';

const implementation = '.evidence/delivery/implementation';
const release = '.evidence/delivery/release';
const development = '.evidence/delivery/development';
const manifest = `${implementation}/manifest.json`;
const plan = `${implementation}/plan.json`;
const api = `${release}/openapi.json`;
const acceptance = '.evidence/acceptance/evidence-acceptance.json';
const sliceDir = `${implementation}/slices/`;
const publication = new Set([
  'impact.json', 'diff.json', '.evidence/INDEX.md',
  '.evidence/stories/journeys.md', '.evidence/stories/stories.json', '.evidence/stories/story.md',
  manifest, plan, `${implementation}/domain-resources.json`, `${implementation}/interactions.md`,
  `${implementation}/protocol.json`, `${implementation}/tasks.md`, `${implementation}/triage.json`,
  api, `${release}/delivery-status.json`, `${release}/interaction-map.json`, `${release}/topology.json`,
  `${development}/manifest.json`, `${development}/mock/msw/handlers.ts`, `${development}/mock/scenarios.json`,
  `${development}/types/api.d.ts`, acceptance,
]);
const roleGuides = new Map([
  ['product', '只交 product.md：用影响矩阵区分要变、要复验和不应变的行为，并写产品验收。'],
  ['backend', '只改 backend/src/main 并交 service.md：核对动作、写入、旧单据、待办与拒绝。'],
  ['frontend', '只改 frontend/src 并交 client.md：核对双角色的实际入口、详情、异常与提示。'],
  ['acceptance', '只交 verify.mjs 和 acceptance.md：独立核对新旧边界与拒绝；脚本只接本机服务。'],
]);
const firstCalls = [
  ['order-from-quotation-procurement-negotiation', 'quote', '发出报价'],
  ['order-from-quotation', 'sign', '按报价签约'],
  ['direct-order', 'sign', '直接签约'],
  ['direct-order', 'ship', '交付申请'],
  ['direct-order', 'deliver', '交付确认'],
];
const safeOpen = constants.O_NOFOLLOW | constants.O_NONBLOCK;
const pageBytes = 8_000;
const sourceLimit = 16 * 1024 * 1024;
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const noOutput = Buffer.alloc(0);
const batchSchema = 'demand-read-batch/v1';
const batchMaxItems = 128;
const batchItemBytes = 8_192;
const batchTotalBytes = 64 * 1024;

class RequestError extends Error {}
const reject = message => { throw new RequestError(message); };

function start(role) {
  return `# ${role} · 期限变更\n${roleGuides.get(role)}\n\n先看共同 spec.md；本入口只按需给依据，不替代规格。完成时说明实际查了什么。\n\n可读键（本岗每次先取 start）：\n- start：本指引；catalog：精确调用示例和原件路径。\n- impact：本岗影响与复验导航；diff：原始接口差异，不代表业务未变。\n- call:FLOW:OCCURRENCE：单次调用，例如 'call:direct-order:direct-order#sign'。\n- ref:相对发布路径[#/JSON指针]：按输出中引用回查原件，例如 'ref:${plan}#/data/tasks/0'。\n\n键用单引号包住；多页按首行提示追加页码（默认 1）。无需遍读。\n`;
}

function catalog() {
  return `# 按需取证目录\n\n## 调用键示例（其他调用可按 impact 或验收计划中的同一对 ID 查询）\n${firstCalls.map(([flow, step, label]) => `- call:${flow}:${flow}#${step} · ${label}`).join('\n')}\n\n## 原件键（可追加 #/JSON指针）\n${[...publication].map(path => `- ref:${path}`).join('\n')}\n- 切片：从 ref:${manifest}#/data/slices 取 file；加前缀 ref:${implementation}/，或直接使用调用输出的切片引用。\n`;
}

function checkFile(refRoot, path) {
  const parts = path.split('/');
  let current = refRoot;
  for (const part of parts.slice(0, -1)) {
    current = join(current, part);
    if (!lstatSync(current).isDirectory()) throw new Error();
  }
  current = join(current, parts.at(-1));
  const file = lstatSync(current);
  if (!file.isFile() || file.nlink !== 1 || file.size > sourceLimit) throw new Error();
  return current;
}

function withFile(refRoot, path, read) {
  const fd = openSync(checkFile(refRoot, path), constants.O_RDONLY | safeOpen);
  try {
    const file = fstatSync(fd);
    if (!file.isFile() || file.nlink !== 1 || file.size > sourceLimit) throw new Error();
    return read(fd, file.size);
  } finally {
    closeSync(fd);
  }
}

function readWindow(fd, offset, size) {
  const bytes = Buffer.allocUnsafe(size);
  let filled = 0;
  while (filled < size) {
    const count = readSync(fd, bytes, filled, size - filled, offset + filled);
    if (!count) throw new Error();
    filled += count;
  }
  return bytes;
}

// Align both ends backward so consecutive pages preserve all UTF-8 bytes and no tail page is empty.
function paginate(size, read, page) {
  const pages = Math.max(1, Math.ceil(size / pageBytes));
  if (page > pages) reject('页码超出范围');
  const start = (page - 1) * pageBytes;
  const end = Math.min(size, start + pageBytes);
  const from = Math.max(0, start - 3);
  const bytes = read(from, Math.min(size, end + 1) - from);
  const boundary = index => {
    while (index > 0 && index < bytes.length && (bytes[index] & 0xc0) === 0x80) index--;
    return index;
  };
  const payload = bytes.subarray(boundary(start - from), boundary(end - from));
  if (!isUtf8(payload)) throw new Error();
  return pages === 1 ? payload : Buffer.concat([Buffer.from(`--- page ${page}/${pages} ---\n`), payload]);
}

function pageOf(value, page) {
  const bytes = Buffer.isBuffer(value) ? value : Buffer.from(value);
  return paginate(bytes.length, (offset, size) => bytes.subarray(offset, offset + size), page);
}

const isSlicePath = path => path.startsWith(sliceDir) && /^[\w-][\w.-]*\.json$/.test(path.slice(sliceDir.length));

function readJson(refRoot, path) {
  return withFile(refRoot, path, fd => JSON.parse(readFileSync(fd)));
}

function slicePaths(refRoot) {
  const { data } = readJson(refRoot, manifest);
  return data.slices.map(({ file, sliceKey }) => {
    const path = `${implementation}/${file}`;
    if (!isSlicePath(path) || file !== `slices/${sliceKey}.json`) throw new Error();
    return path;
  });
}

function jsonPointer(fragment) {
  if (!fragment) return [];
  let pointer;
  try {
    pointer = decodeURIComponent(fragment);
  } catch {
    reject('JSON 指针无效');
  }
  if (!pointer.startsWith('/') || /~(?![01])/.test(pointer)) reject('JSON 指针无效');
  return pointer.slice(1).split('/').map(part => part.replaceAll('~1', '/').replaceAll('~0', '~'));
}

function select(value, pointer) {
  for (const part of pointer) {
    if (value === null || typeof value !== 'object' ||
        (Array.isArray(value) && !/^(?:0|[1-9][0-9]*)$/.test(part)) || !Object.hasOwn(value, part)) {
      reject('JSON 引用不存在');
    }
    value = value[part];
  }
  return value;
}

function raw(refRoot, reference, page) {
  const split = reference.indexOf('#');
  const path = split === -1 ? reference : reference.slice(0, split);
  if (!publication.has(path) && !(isSlicePath(path) && slicePaths(refRoot).includes(path))) reject('发布物不在白名单');
  const pointer = jsonPointer(split === -1 ? '' : reference.slice(split + 1));
  if (pointer.length) {
    if (!path.endsWith('.json')) reject('只有 JSON 发布物支持指针');
    return pageOf(`${JSON.stringify(select(readJson(refRoot, path), pointer), null, 2)}\n`, page);
  }
  return withFile(refRoot, path, (fd, size) => paginate(size, (offset, length) => readWindow(fd, offset, length), page));
}

function project(refRoot, role, call) {
  // The reused tools follow the manifest to read cards. Preflight those paths and all their fixed inputs.
  const inputs = call ? [plan, acceptance, ...(role === 'backend' || role === 'frontend' ? [api] : [])] :
    [plan, acceptance, api, 'impact.json', 'diff.json'];
  for (const path of [...inputs, ...slicePaths(refRoot)]) checkFile(refRoot, path);
  const [script, args] = call ? ['task-context.mjs', [...call, role]] : ['task-impact.mjs', [role]];
  const result = spawnSync(process.execPath, [join(import.meta.dirname, script), ...args, '--root', refRoot], {
    env: {}, maxBuffer: 2 * 1024 * 1024, timeout: 15_000,
  });
  if (result.status !== 0) {
    if (call && result.stderr?.toString().startsWith('task-context: 未知 flow / occurrence')) reject('未发布的调用引用');
    throw new Error();
  }
  if (call) return result.stdout;
  // Replace only the original tool's navigation hints with equivalents usable at this entry point.
  return result.stdout.toString()
    .replace(/node scripts\/task-context\.mjs ([\w.-]+) '([\w.#-]+)' \w+ --root "\$ref"/g, 'call:$1:$2')
    .replace('`--json` 可查主流程、精确引用及派生调用计数', '完整调用与派生检查可按验收计划引用回查');
}

function response(root, role, key, page) {
  if (key === 'start') return pageOf(start(role), page);
  if (key === 'catalog') return pageOf(catalog(), page);
  const call = /^call:([\w.-]+):([\w.#-]+)$/.exec(key);
  if (key !== 'impact' && key !== 'diff' && !key.startsWith('ref:') && !call) reject('未知读取键；先取 start');
  const refRoot = join(root, 'reference');
  if (!lstatSync(refRoot).isDirectory()) throw new Error();
  if (key === 'impact' || call) return pageOf(project(refRoot, role, call?.slice(1)), page);
  return raw(refRoot, key === 'diff' ? 'diff.json' : key.slice(4), page);
}

function writeLog(root, record) {
  const line = Buffer.from(`${JSON.stringify(record)}\n`);
  const fd = openSync(join(root, 'reads.jsonl'), constants.O_WRONLY | constants.O_APPEND | constants.O_CREAT | safeOpen, 0o600);
  try {
    const file = fstatSync(fd);
    if (!file.isFile() || file.nlink !== 1 || writeSync(fd, line) !== line.length) throw new Error();
  } finally {
    closeSync(fd);
  }
}

function boundedArg(arg, limit) {
  if (arg === undefined) return null;
  const bytes = Buffer.byteLength(arg);
  return bytes <= limit ? arg : { bytes, sha256: hash(arg) };
}

function batchLimit(value, fallback, name, maximum) {
  if (value === undefined) return fallback;
  if (!Number.isSafeInteger(value) || value < 0 || value > maximum) reject(`${name} 超出范围`);
  return value;
}

function batchError(error) {
  const message = error instanceof RequestError ? error.message : '无法读取冻结发布物';
  let code = 'read_failed';
  if (/页码超出范围/.test(message)) code = 'page_out_of_range';
  else if (/未知读取键|发布物不在白名单|JSON 引用不存在/.test(message)) code = 'unknown_key';
  else if (/JSON 指针无效/.test(message)) code = 'invalid_reference';
  return { code, message };
}

function parseBatch(raw) {
  let request;
  try {
    request = JSON.parse(raw);
  } catch {
    reject('batch 请求必须是 JSON');
  }
  if (Array.isArray(request)) request = { items: request };
  if (!request || typeof request !== 'object' || Array.isArray(request)) reject('batch 请求格式无效');
  const items = request.items;
  if (!Array.isArray(items) || items.length > batchMaxItems) reject('batch 项数超出范围');
  const maxItems = batchLimit(request.maxItems, batchMaxItems, 'maxItems', batchMaxItems);
  if (items.length > maxItems) reject('batch 项数超出范围');
  return {
    items,
    maxItemBytes: batchLimit(request.maxItemBytes, batchItemBytes, 'maxItemBytes', batchItemBytes),
    maxTotalBytes: batchLimit(request.maxTotalBytes, batchTotalBytes, 'maxTotalBytes', batchTotalBytes),
  };
}

function batchResponse(root, role, request) {
  const cache = new Map();
  let totalBytes = 0;
  let cacheHits = 0;
  const items = request.items.map((entry, index) => {
    const key = entry && typeof entry === 'object' ? entry.key : undefined;
    const page = entry && typeof entry === 'object' && entry.page === undefined ? 1 : entry?.page;
    const base = { key: typeof key === 'string' ? key : null, page: page ?? null };
    if (typeof key !== 'string' || !key || /[\u0000-\u001f\u007f]/.test(key) || Buffer.byteLength(key) > 1024) {
      return { ...base, status: 'failed', ok: false, sha256: null, bytes: 0,
        error: { code: 'invalid_key', message: '读取键无效' } };
    }
    if (!Number.isInteger(page) || page <= 0 || page > 999_999_999) {
      return { ...base, status: 'failed', ok: false, sha256: null, bytes: 0,
        error: { code: 'invalid_page', message: '页码必须为正整数' } };
    }
    const cacheKey = `${key}\u0000${page}`;
    const cached = cache.get(cacheKey);
    if (cached) {
      const bytes = cached.length;
      if (totalBytes + bytes > request.maxTotalBytes) {
        return { ...base, status: 'failed', ok: false, sha256: null, bytes: 0,
          error: { code: 'total_bytes_limit', message: 'batch 总字节上限' } };
      }
      totalBytes += bytes;
      cacheHits++;
      return { ...base, status: 'ok', ok: true, sha256: hash(cached), bytes, content: cached.toString(), cacheHit: true };
    }
    let output;
    try {
      output = response(root, role, key, page);
    } catch (error) {
      return { ...base, status: 'failed', ok: false, sha256: null, bytes: 0, error: batchError(error) };
    }
    if (output.length > request.maxItemBytes) {
      return { ...base, status: 'failed', ok: false, sha256: null, bytes: 0,
        error: { code: 'item_bytes_limit', message: 'batch 单项字节上限' } };
    }
    if (totalBytes + output.length > request.maxTotalBytes) {
      return { ...base, status: 'failed', ok: false, sha256: null, bytes: 0,
        error: { code: 'total_bytes_limit', message: 'batch 总字节上限' } };
    }
    cache.set(cacheKey, output);
    totalBytes += output.length;
    return { ...base, status: 'ok', ok: true, sha256: hash(output), bytes: output.length, content: output.toString(), cacheHit: false };
  });
  const fingerprintItems = items.map(({ key, page, status, sha256, bytes, error }) =>
    ({ key, page, status, sha256, bytes, ...(error ? { error: error.code } : {}) }));
  const fingerprint = hash(JSON.stringify({ schema: batchSchema, role, maxItemBytes: request.maxItemBytes,
    maxTotalBytes: request.maxTotalBytes, items: fingerprintItems }));
  return { schema: batchSchema, role, fingerprint, items, totalBytes, cacheHits };
}

function batchLogs(root, role, fingerprint, items) {
  items.forEach((item, index) => writeLog(root, {
    mode: 'batch', role: boundedArg(role, 64), key: typeof item.key === 'string' ? boundedArg(item.key, 1024) : item.key, page: item.page,
    bytes: item.bytes, sha256: item.sha256, ok: item.ok, status: item.status,
    cacheHit: item.cacheHit === true, index, fingerprint,
  }));
}

function main([inputRoot, role, key, pageArg, ...extra]) {
  let root;
  try {
    if (!inputRoot || !lstatSync(resolve(inputRoot)).isDirectory()) throw new Error();
    root = realpathSync(inputRoot);
  } catch {
    console.error('demand-read: 缺少可审计的协调者目录；用法 ROOT ROLE KEY [PAGE]');
    process.exitCode = 2;
    return;
  }
  const batchMode = key === '--batch';
  const page = pageArg === undefined ? 1 : Number(pageArg);
  const validPage = Number.isInteger(page) && page > 0 && page <= 999_999_999 &&
    (pageArg === undefined || String(page) === pageArg);
  const loggedKey = boundedArg(key, 1024);
  let output = noOutput;
  let failure;
  let batchResult;
  try {
    if (extra.length) reject(batchMode ? '用法 ROOT ROLE --batch JSON' : '用法 ROOT ROLE KEY [PAGE]');
    if (!roleGuides.has(role)) reject('岗位无效');
    if (batchMode) {
      const raw = pageArg === undefined ? readFileSync(0, 'utf8') : pageArg;
      const request = parseBatch(raw);
      batchResult = batchResponse(root, role, request);
      output = Buffer.from(`${JSON.stringify(batchResult)}\n`);
    } else {
      if (typeof loggedKey !== 'string' || !loggedKey || /[\u0000-\u001f\u007f]/.test(loggedKey)) reject('读取键无效');
      if (!validPage) reject('页码必须为无前导零的正整数');
      output = response(root, role, key, page);
    }
  } catch (error) {
    failure = error instanceof RequestError ? error : new Error('无法读取冻结发布物');
    process.exitCode = error instanceof RequestError ? 2 : 1;
  }
  try {
    if (batchResult && !failure) batchLogs(root, role, batchResult.fingerprint, batchResult.items);
    else writeLog(root, {
      role: boundedArg(role, 64), key: loggedKey, page: validPage ? page : boundedArg(pageArg, 32),
      bytes: output.length, sha256: hash(output), ok: !failure,
    });
  } catch {
    console.error('demand-read: 无法追加读取日志');
    process.exitCode = 1;
    return;
  }
  if (failure) console.error(`demand-read: ${failure.message}`);
  else process.stdout.write(output);
}

main(process.argv.slice(2));
