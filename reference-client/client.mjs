const { fault, buyer } = document.body.dataset;
const identity = document.querySelector('[data-testid="client-identity"]');
const ready = document.querySelector('[data-testid="client-ready"]');
const form = document.querySelector('form');
const button = form.querySelector('button');
const availability = document.getElementById('availability');
const problem = document.getElementById('problem');
const result = document.getElementById('result');
const total = result.querySelector('data');
const quotationId = new URL(location.href).searchParams.get('quotation');
const quotation =
  quotationId === null
    ? null
    : `/quotations/${encodeURIComponent(quotationId)}`;
const entry = quotation ?? '/api/entry';
const signRelation = 'ev:sign-commodity-order';
const quoteSignPath =
  /^\/inquiries\/[a-zA-Z0-9_-]+\/quotation\/commodity-orders$/;
const orderDetailPath = /^\/commodity-orders\/[a-zA-Z0-9_-]+$/;

function localPath(href, allowed) {
  if (typeof href !== 'string') throw new Error('订单服务未提供所需地址。');
  const url = new URL(href, location.origin);
  if (
    url.origin !== location.origin ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    !allowed(url.pathname)
  ) {
    throw new Error('订单服务返回了未经授权的地址。');
  }
  return url.pathname;
}

async function readHal(path, options) {
  const response = await fetch(path, {
    ...options,
    mode: 'same-origin',
    redirect: 'error',
  });
  if (!response.ok) {
    const detail = response.headers
      .get('content-type')
      ?.startsWith('application/problem+json')
      ? (await response.json()).detail
      : null;
    throw new Error(detail || `订单服务请求失败（${response.status}）。`);
  }
  return response.json();
}

function renderEntry(resource, signed = false) {
  const relation = resource._links?.[signRelation];
  // This page handles the buyer's direct signature. The shared service also
  // supports the supplier's direct-signature workflow in other clients.
  const purchaseAccess = quotation || identity.dataset.role === buyer;
  const forcedAction = fault === 'unauthorized' && !purchaseAccess;
  const available =
    !signed &&
    fault !== 'missing' &&
    Boolean((purchaseAccess && relation) || forcedAction);
  if (available) {
    form.action = localPath(relation?.href ?? '/commodity-orders', (path) =>
      quotation ? quoteSignPath.test(path) : path === '/commodity-orders',
    );
  }
  form.hidden = !available;
  availability.textContent = available
    ? '当前可以签署订单。'
    : '当前无法签署订单。';
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (form.hidden || button.disabled) return;
  const values = new FormData(form);
  const body = {
    sku: values.get('sku'),
    quantity: Number(values.get('quantity')),
    unit_price_minor: Number(values.get('unit_price_minor')),
  };
  if (fault === 'forbidden')
    body.total_amount_minor = body.quantity * body.unit_price_minor;
  for (const submit of form.querySelectorAll('button')) submit.disabled = true;
  availability.textContent = '正在签署订单。';
  let created;
  try {
    created = await readHal(form.action, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotency-Key': crypto.randomUUID(),
      },
      body: JSON.stringify(body),
    });
  } catch (error) {
    form.hidden = true;
    availability.textContent = '';
    problem.textContent = error.message;
    return;
  }

  form.hidden = true;
  availability.textContent = '订单已提交，正在读取签约结果。';
  try {
    renderEntry(quotation ? await readHal(quotation) : created, !quotation);
    availability.textContent = '订单已提交。' + availability.textContent;
    const detail = await readHal(
      localPath(created._links?.self?.href, (path) =>
        orderDetailPath.test(path),
      ),
    );
    if (!Number.isSafeInteger(detail.total_amount_minor))
      throw new Error('订单详情缺少有效总额。');
    const amount = detail.total_amount_minor - (fault === 'display' ? 1 : 0);
    total.value = String(amount);
    if (fault === 'layout') {
      const units = Math.trunc(amount / 100);
      const cents = String(amount % 100).padStart(2, '0');
      total.textContent = `${units}.${cents}`;
    } else {
      total.textContent = total.value;
    }
    result.hidden = false;
  } catch (error) {
    problem.textContent = error.message;
  }
});

try {
  const resource = await readHal(entry);
  if (fault === 'ambiguous') form.append(button.cloneNode(true));
  if (fault === 'layout') {
    identity.before(form);
    button.textContent = '确认签约';
    result.replaceChildren('实付总额 ', total, ' 元。');
  }
  renderEntry(resource);
  identity.querySelector('span').textContent = identity.dataset.role;
  identity.hidden = false;
  ready.hidden = false;
} catch (error) {
  problem.textContent = error.message;
}
