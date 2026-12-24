#!/usr/bin/env node
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

const roles = {
  buyer: '7e478f09-9208-5ddf-92c7-d48551a25827',
  supplier: '156330a3-78e1-56eb-a7d0-f5a95e2247e2',
  inquirer: 'afcb98fa-15d1-5ab4-9b33-78b41085755d',
  quoter: 'bcf7ec24-960e-5c7d-b93e-c00e2744e37b',
};
const tenant = 'fixture-a'; // The browser's existing fixture identity.
const outsider = `verify-${randomUUID()}`;
const orderRel = 'ev:commodity-orders';
const signRel = 'ev:sign-commodity-order';
const sku = 'cotton-01';
const openTime = '2025-01-01T00:00:00Z';
const quoteTime = '2025-01-01T00:01:00Z';
const readTime = '2025-01-05T00:00:00Z';
const orders = [];
let rootUrl;
let signAt = Date.parse('2025-01-01T00:02:00Z');

function localRoot(args) {
  assert.equal(args.length, 1, '用法：./verify.mjs http://127.0.0.1:8080');
  const url = new URL(args[0]);
  assert(['http:', 'https:'].includes(url.protocol) && ['127.0.0.1', '[::1]'].includes(url.hostname)
    && !url.username && !url.password && url.pathname === '/' && !url.search && !url.hash,
  '只接受隔离本地服务的回环根地址（127.0.0.1 或 [::1]）');
  return url;
}

function local(href) {
  const url = new URL(href, rootUrl);
  assert(url.origin === rootUrl.origin && !url.username && !url.password, `拒绝访问非本地服务链接：${href}`);
  return url;
}

function advertised(resource, rel) {
  const raw = resource?._links?.[rel];
  const link = Array.isArray(raw) ? raw[0] : raw;
  assert.equal(typeof link?.href, 'string', `缺少 HAL 链接 ${rel}`);
  assert(!link.templated, `不能直接访问模板链接 ${rel}`);
  return link.href;
}

function query(href, params) {
  const url = local(href);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
  return url;
}

async function request(href, role, { actor = tenant, at = readTime, body, key, status = 200 } = {}) {
  const url = local(href);
  const method = body === undefined ? 'GET' : 'POST';
  const headers = { Accept: 'application/hal+json, application/problem+json', 'x-evidence-asof': at };
  if (role) {
    headers['x-evidence-role'] = roles[role];
    headers['x-evidence-actor'] = `${actor}:${roles[role]}`;
  }
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (key) headers['Idempotency-Key'] = key;
  const response = await fetch(url, {
    method, headers, body: body === undefined ? undefined : JSON.stringify(body),
    redirect: 'error', signal: AbortSignal.timeout(10000),
  });
  const text = await response.text();
  const context = `${method} ${url.pathname}${url.search} [${role ?? '无凭据'}/${actor}]`;
  assert.equal(response.status, status, `${context}：期望 ${status}，实际 ${response.status}；${text.slice(0, 300)}`);
  const mediaType = status >= 400 ? 'application/problem+json' : 'application/hal+json';
  assert.equal(response.headers.get('content-type')?.split(';')[0], mediaType, context);
  const doc = JSON.parse(text);
  if (status >= 400) assert.equal(doc.status, status, context);
  if (status === 201) {
    const location = response.headers.get('location');
    assert(location, `${context}：缺 Location`);
    assert.equal(local(location).href, local(advertised(doc, 'self')).href, `${context}：Location 应指向原资源`);
  }
  return doc;
}

function assertTerms(doc, terms, label) {
  assert.deepEqual([doc.sku, doc.quantity, doc.unit_price_minor, doc.total_amount_minor],
    [terms.sku, terms.quantity, terms.unit_price_minor, terms.quantity * terms.unit_price_minor], label);
}

function record(doc, terms, source, actor = tenant) {
  assert(typeof doc.id === 'string' && doc.id.length > 0, '签约响应缺凭证编号');
  assertTerms(doc, terms, `${source} 签约回执 ${doc.id}`);
  const order = { id: doc.id, href: advertised(doc, 'self'), terms, source, actor };
  assert(!orders.some(item => item.id === order.id), `新签约重用了订单编号 ${order.id}`);
  orders.push(order);
  return order;
}

function terms(quantity, unit_price_minor = 1250) {
  return { sku, quantity, unit_price_minor };
}

async function direct(href, input, actor = tenant, testOverride = false) {
  const at = new Date(signAt += 1000).toISOString();
  if (testOverride) {
    const problem = await request(href, 'buyer', {
      actor, at, body: { ...input, total_amount_minor: 1 }, key: randomUUID(), status: 422,
    });
    assert(problem.errors?.some(error => error.pointer === '/total_amount_minor'), '直签必须拒绝总价覆盖');
  }
  return record(await request(href, 'buyer', { actor, at, body: input, key: randomUUID(), status: 201 }),
    input, 'direct', actor);
}

async function quoteAndSign(openInquiry, input, probe = false) {
  const inquiry = await request(openInquiry, 'inquirer', {
    at: openTime, body: { sku: input.sku, quantity: input.quantity }, key: randomUUID(), status: 201,
  });
  const asQuoter = await request(advertised(inquiry, 'self'), 'quoter', { at: quoteTime });
  const quote = await request(advertised(asQuoter, 'ev:propose-quotation'), 'quoter', {
    at: quoteTime, body: {}, status: 201,
  });
  const at = new Date(signAt += 1000).toISOString();
  const asInquirer = await request(advertised(quote, 'self'), 'inquirer', { at });
  assert.deepEqual([asInquirer.unit_price_minor, asInquirer.quoted_total_minor],
    [input.unit_price_minor, input.quantity * input.unit_price_minor], '有效报价金额应符合询价条款');
  const action = advertised(asInquirer, signRel);
  if (probe) {
    assert.equal(quote._links[signRel], undefined, '报价方不应取得按报价签约动作');
    await request(action, 'buyer', { at, body: input, status: 403 });
    const problem = await request(action, 'inquirer', { at, body: { ...input, total_amount_minor: 1 }, status: 422 });
    assert(problem.errors?.some(error => error.pointer === '/total_amount_minor'), '按报价签约必须拒绝总价覆盖');
    await request(action, 'inquirer', { at, body: { ...input, unit_price_minor: input.unit_price_minor + 1 }, status: 409 });
  }
  const order = record(await request(action, 'inquirer', { at, body: input, status: 201 }), input, 'quotation');
  if (probe) {
    assert(Date.parse(asInquirer.expired_at) < Date.parse(readTime), '验收读取时间必须晚于报价有效期');
    const historical = await request(advertised(quote, 'self'), 'inquirer');
    assert.equal(historical._links[signRel], undefined, '历史报价不能重新签约');
    const related = await request(advertised(historical, 'ev:contracts'), 'inquirer');
    assert.equal(related.id, order.id, '报价侧关联必须指向签成的原订单');
    assert.equal(local(advertised(related, 'self')).href, local(order.href).href, '两边必须指向同一原订单地址');
    await request(action, 'inquirer', { body: input, status: 409 });
  }
  return order;
}

function collectionRows(doc) {
  const rows = doc._embedded?.[orderRel];
  assert(Array.isArray(rows), `集合响应缺 _embedded[${orderRel}]`);
  return rows;
}

async function walk(href, role, expected, { actor = tenant, source, limit } = {}) {
  const count = limit ?? 20;
  const pageCount = Math.max(1, Math.ceil(expected.length / count));
  let next = href;
  let firstNext;
  for (let page = 0; page < pageCount; page++) {
    const context = `${actor}/${role}/来源 ${source ?? '既有核心'}/第 ${page + 1} 页`;
    const result = await request(next, role, { actor });
    const rows = collectionRows(result);
    const slice = expected.slice(page * count, (page + 1) * count);
    assert.deepEqual(rows.map(row => row.id), slice.map(order => order.id), `${context}：遗漏、重单、越权或顺序错误`);
    for (const [index, row] of rows.entries()) {
      const expectedOrder = slice[index];
      assertTerms(row, expectedOrder.terms, `${context}：摘要金额或条款错误 ${row.id}`);
      assert.equal(local(advertised(row, 'self')).href, local(expectedOrder.href).href, `${context}：不是原订单链接`);
    }
    if (source !== undefined) {
      const first = local(advertised(result, 'first'));
      assert.equal(first.searchParams.get('source'), source, `${context}：first 丢失来源`);
      assert.equal(first.searchParams.get('cursor'), null, `${context}：first 不应包含 cursor`);
      assert.equal(local(advertised(result, 'self')).searchParams.get('source'), source, `${context}：self 丢失来源`);
    }
    if (page < pageCount - 1) {
      next = advertised(result, 'next');
      const nextUrl = local(next);
      if (source !== undefined) assert.equal(nextUrl.searchParams.get('source'), source, `${context}：next 丢失来源`);
      assert.equal(nextUrl.searchParams.get('limit'), String(count), `${context}：next 丢失页长`);
      if (page === 0) firstNext = next;
    } else {
      assert.equal(result._links?.next, undefined, `${context}：末页不能继续翻页`);
      assert.equal(result.nextCursor, null, `${context}：末页 nextCursor 必须为空`);
    }
  }
  return firstNext;
}

async function checkDetail(order, role) {
  const doc = await request(order.href, role);
  assert.equal(doc.id, order.id, `${role} 打开的不是原订单`);
  assertTerms(doc, order.terms, `${role} 详情的金额或条款错误 ${order.id}`);
  if (order.source === 'quotation') advertised(doc, 'ev:proposal');
  else assert.equal(doc._links['ev:proposal'], undefined, '直签不应关联报价');
}

async function main() {
  rootUrl = localRoot(process.argv.slice(2));
  const buyerRoot = await request('/', 'buyer');
  const supplierRoot = await request('/', 'supplier');
  const inquirerRoot = await request('/', 'inquirer');
  const list = advertised(buyerRoot, orderRel);
  const supplierList = advertised(supplierRoot, orderRel);
  const signDirect = advertised(buyerRoot, signRel);
  const openInquiry = advertised(inquirerRoot, 'ev:open-inquiry');
  assert.equal(inquirerRoot._links[orderRel], undefined, '询价上下文不应获得订单集合入口');
  assert.deepEqual(collectionRows(await request(list, 'buyer')), [],
    'fixture-a 已有订单；本脚本写入验收样本，请使用新的独立 MySQL 卷');

  const originalDirect = await direct(signDirect, terms(3, 1500), tenant, true);
  const equalDirect = await direct(signDirect, terms(2));
  const equalQuotation = await quoteAndSign(openInquiry, terms(2), true);
  const originalQuotation = await quoteAndSign(openInquiry, terms(12));
  for (const order of [originalDirect, originalQuotation]) await checkDetail(order, 'buyer');
  console.log('PASS 既有两条签约：4500 / 15000 分；拒绝总价覆盖、变价、错角色和重签，保留原合同关联。');

  // 41 quotation orders make the browser's second quotation page non-terminal.
  // Exactly 20 newer direct orders occupy the unfiltered first page.
  for (let i = 0; i < 39; i++) await quoteAndSign(openInquiry, terms(50 + i));
  for (let i = 0; i < 20; i++) await direct(signDirect, terms(1 + i, 1251));
  const otherOrder = await direct(signDirect, terms(2), outsider);
  const expected = orders.filter(order => order.actor === tenant).reverse();
  const directOrders = expected.filter(order => order.source === 'direct');
  const quotationOrders = expected.filter(order => order.source === 'quotation');
  let quotationNext;
  for (const [role, entry] of [['buyer', list], ['supplier', supplierList]]) {
    await walk(entry, role, expected);
    await walk(query(entry, { source: 'all' }), role, expected, { source: 'all' });
    await walk(query(entry, { source: 'direct' }), role, directOrders, { source: 'direct' });
    const next = await walk(query(entry, { source: 'quotation' }), role, quotationOrders, { source: 'quotation' });
    if (role === 'buyer') quotationNext = next;
    await walk(query(entry, { source: 'quotation', limit: 3 }), role, quotationOrders, { source: 'quotation', limit: 3 });
    await checkDetail(equalDirect, role);
    await checkDetail(equalQuotation, role);
    console.log(`PASS ${role} 旧列表及三种来源：${expected.length} 笔全部 / ${directOrders.length} 笔直签 / ${quotationOrders.length} 笔报价；跨页顺序、原详情、同价 2500 分。`);
  }

  for (const role of ['buyer', 'supplier']) {
    await walk(query(list, { source: 'quotation' }), role, [], { actor: outsider, source: 'quotation' });
    await walk(query(list, { source: 'all' }), role, [otherOrder], { actor: outsider, source: 'all' });
    await request(equalQuotation.href, role, { actor: outsider, status: 404 });
    await request(otherOrder.href, role, { status: 404 });
    await request(quotationNext, role, { actor: outsider, status: 400 });
  }
  for (const role of ['inquirer', 'quoter']) {
    await request(query(list, { source: 'quotation' }), role, { status: 403 });
    await request(equalQuotation.href, role, { status: 403 });
  }
  await request(query(list, { source: 'all' }), undefined, { status: 401 });
  await request(query(list, { source: 'guess' }), 'buyer', { status: 400 });
  await request(query(list, { source: 'quotation', limit: 0 }), 'buyer', { status: 400 });
  await request(query(quotationNext, { source: 'direct' }), 'buyer', { status: 400 });
  console.log('PASS 隔离及异常：无匹配 200 空集；无凭据 401、错误上下文 403、越主体详情 404、跨主体/来源游标或无效参数 400。');
  console.log(`浏览器样本（${tenant}）：直签 D=${equalDirect.id}，报价 Q=${equalQuotation.id}，同为 ${sku} / 2 × 1250 分。`);
}

try {
  await main();
} catch (error) {
  console.error('FAIL 验收：', error);
  process.exitCode = 1;
}
