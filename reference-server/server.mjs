import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';

const HAL_MEDIA_TYPE = 'application/hal+json';
const JSON_MEDIA_TYPE = 'application/json';
const MAX_BODY_BYTES = 1024 * 1024;
const ERROR_CODES = {
  400: 'request.malformed',
  403: 'role.forbidden',
  404: 'resource.missing',
  409: 'state.conflict',
  422: 'input.invalid',
};
const fromProject = (file) =>
  JSON.parse(readFileSync(new URL('../' + file, import.meta.url), 'utf8'));
const index = fromProject('.evidence/acceptance/index/manifest.json');
const openapi = fromProject(index.paths.openapiEntryFile);
const pathsByUnit = new Map(
  Object.entries(openapi.paths).map(([path, { $ref }]) => [
    index.paths.releaseDir + '/' + $ref.slice(2),
    path,
  ]),
);
function routeOf(operation, roles) {
  const [unit, method] = operation.split('#/');
  return {
    method: method.toUpperCase(),
    segments: pathsByUnit.get(unit).split('/'),
    roles,
  };
}
const publishedRoutes = [
  ...index.slices.flatMap(({ file }) => {
    const { refs, runtime } = fromProject(file);
    return [
      routeOf(refs.post.operation, runtime.allowedRoles),
      ...(refs.get
        ? [routeOf(refs.get.operation, runtime.readAllowedRoles)]
        : []),
    ];
  }),
  ...index.domainResources.routes.map(({ refs, allowedRoles }) =>
    routeOf(refs.operation, allowedRoles),
  ),
];
const CURIES = [
  {
    name: 'ev',
    href: 'https://evidence.local/rels/{rel}',
    templated: true,
  },
];

class HttpError extends Error {
  constructor(status, error, message = error, code = ERROR_CODES[status]) {
    super(message);
    this.status = status;
    this.error = error;
    this.code = code;
  }
}

function checkFixtureRole(req, method, pathname) {
  const role = req.headers['x-evidence-role'];
  if (role === undefined) return;
  const segments = pathname.split('/');
  const route = publishedRoutes.find(
    (route) =>
      route.method === method &&
      route.segments.length === segments.length &&
      route.segments.every(
        (segment, index) =>
          segment === segments[index] ||
          (segment.startsWith('{') && segments[index]),
      ),
  );
  if (route?.roles.length && !route.roles.includes(role))
    throw new HttpError(
      403,
      'FORBIDDEN',
      'Role is not allowed for this operation',
    );
}

function formatUtcIso(ms) {
  return new Date(ms).toISOString().replace(/\.\d{3}Z$/, 'Z');
}

function addHours(iso, hours) {
  return formatUtcIso(Date.parse(iso) + hours * 3_600_000);
}

function withinWindow(clockIso, startedAtIso, expiredAtIso) {
  const clockMs = Date.parse(clockIso);
  return (
    clockMs >= Date.parse(startedAtIso) && clockMs <= Date.parse(expiredAtIso)
  );
}

function resolveClock(req) {
  const header = req.headers['x-evidence-asof'];
  if (header === undefined) return formatUtcIso(Date.now());
  if (typeof header !== 'string' || !header.trim()) {
    throw new HttpError(422, 'INVALID_INPUT', 'Invalid x-evidence-asof header');
  }
  const ms = Date.parse(header);
  if (!Number.isFinite(ms)) {
    throw new HttpError(422, 'INVALID_INPUT', 'Invalid x-evidence-asof header');
  }
  return formatUtcIso(ms);
}

function assertPlainObject(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    throw new HttpError(422, 'INVALID_INPUT', 'Expected JSON object body');
  }
}

function assertExactKeys(obj, expectedKeys) {
  assertPlainObject(obj);
  const actual = Object.keys(obj);
  if (actual.some((key) => !expectedKeys.includes(key)))
    throw new HttpError(
      422,
      'INVALID_INPUT',
      'Unexpected field',
      'input.forbiddenField',
    );
  if (expectedKeys.some((key) => !Object.hasOwn(obj, key)))
    throw new HttpError(422, 'INVALID_INPUT', 'Missing required field');
}

function requireString(value) {
  if (typeof value !== 'string' || !value.trim()) {
    throw new HttpError(422, 'INVALID_INPUT', 'Expected non-empty string');
  }
  return value;
}

function requireInt(value, min = 0) {
  if (
    typeof value !== 'number' ||
    !Number.isSafeInteger(value) ||
    value < min
  ) {
    throw new HttpError(422, 'INVALID_INPUT', 'Expected safe integer');
  }
  return value;
}

function decodeSegment(segment) {
  try {
    return decodeURIComponent(segment);
  } catch {
    throw new HttpError(422, 'INVALID_INPUT', 'Malformed URI segment');
  }
}

async function readJsonBody(req) {
  const mediaType = req.headers['content-type']
    ?.split(';')[0]
    ?.trim()
    .toLowerCase();
  if (mediaType !== JSON_MEDIA_TYPE) {
    req.resume();
    throw new HttpError(400, 'INVALID_REQUEST', 'Expected application/json');
  }
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > MAX_BODY_BYTES) {
      throw new HttpError(422, 'INVALID_INPUT', 'Request body too large');
    }
    chunks.push(chunk);
  }
  let parsed;
  try {
    parsed = JSON.parse(
      new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks)),
    );
  } catch {
    throw new HttpError(400, 'INVALID_REQUEST', 'Invalid JSON');
  }
  assertPlainObject(parsed);
  return parsed;
}

function sendJson(res, status, body, contentType = JSON_MEDIA_TYPE, headers) {
  res.writeHead(status, {
    'content-type': contentType,
    ...headers,
  });
  res.end(JSON.stringify(body));
}

function halResource(selfHref, fields, rels = {}) {
  const _links = {
    curies: CURIES,
    self: { href: selfHref },
    ...Object.fromEntries(
      Object.entries(rels).map(([rel, href]) => [rel, { href }]),
    ),
  };
  return { _links, ...fields };
}

function createLedger() {
  const state = {
    inquiries: new Map(),
    quotations: new Map(),
    orders: new Map(),
    payments: new Map(),
    paymentConfirmations: new Map(),
    deliveries: new Map(),
    deliveryConfirmations: new Map(),
    invoices: new Map(),
    invoiceConfirmations: new Map(),
    resourcesByPath: new Map(),
  };

  function reset() {
    for (const map of Object.values(state)) {
      map.clear();
    }
  }

  return { ...state, reset };
}

export function createReferenceServer({
  capabilityFailure = () => undefined,
} = {}) {
  // Inject dependency failures out of band in tests, never from an HTTP header.
  const rejectCapability = (res, operation, roleRef, fallback) => {
    const failure = capabilityFailure(operation) ?? fallback;
    if (!failure) return false;
    const { status, errorCode, retryable, message } = failure;
    sendJson(res, status, {
      code: 'capability.rejected',
      error: 'capability.rejected',
      message,
      capabilityRef: { roleRef, operation, errorCode, retryable },
    });
    return true;
  };
  const ledger = createLedger();
  const priceList = new Map([['cotton-01', 1250]]);

  function newResourcePath(collection, id) {
    const href = `/${collection}/${encodeURIComponent(id)}`;
    if (ledger.resourcesByPath.has(href)) {
      throw new HttpError(409, 'CONFLICT', 'Resource ID already exists');
    }
    return href;
  }

  function created(res, selfHref, fields, rels) {
    const body = halResource(selfHref, fields, rels);
    ledger.resourcesByPath.set(selfHref, body);
    sendJson(res, 201, body, HAL_MEDIA_TYPE, { Location: selfHref });
  }

  function signOrder(res, body, clock, quotation) {
    assertExactKeys(body, ['sku', 'quantity', 'unit_price_minor']);
    const id = `r${randomUUID()}`;
    const sku = requireString(body.sku);
    const quantity = requireInt(body.quantity, 1);
    const unitPriceMinor = requireInt(body.unit_price_minor, 0);

    if (quotation) {
      if (!withinWindow(clock, quotation.started_at, quotation.expired_at)) {
        throw new HttpError(409, 'CONFLICT', 'Quotation window closed');
      }
      if (unitPriceMinor !== quotation.unit_price_minor) {
        throw new HttpError(
          422,
          'INVALID_INPUT',
          'Order unit price must match quotation',
        );
      }
    }

    if (ledger.orders.has(id)) {
      throw new HttpError(409, 'CONFLICT', 'Order already exists');
    }

    const totalAmountMinor = quantity * unitPriceMinor;
    const order = {
      id,
      signed_at: clock,
      sku,
      quantity,
      unit_price_minor: unitPriceMinor,
      total_amount_minor: totalAmountMinor,
    };
    ledger.orders.set(id, order);

    const selfHref = `/commodity-orders/${encodeURIComponent(id)}`;
    created(res, selfHref, order, {
      ...(quotation && {
        'ev:proposal': `/quotations/${encodeURIComponent(quotation.id)}`,
      }),
      'ev:request-payment': `${selfHref}/payment`,
      'ev:request-delivery': `${selfHref}/delivery`,
      'ev:request-invoice': `${selfHref}/invoice`,
    });
  }

  function createFulfillmentRequest(
    res,
    contractId,
    body,
    clock,
    { segment, ttlHours, confirmRel, store, requirePrerequisites },
  ) {
    const order = ledger.orders.get(contractId);
    if (!order) {
      throw new HttpError(404, 'NOT_FOUND', 'Order not found');
    }
    requirePrerequisites?.(contractId);
    if (store.has(contractId)) {
      throw new HttpError(409, 'CONFLICT', 'Request already exists');
    }

    assertExactKeys(body, []);
    const id = `r${randomUUID()}`;
    const selfHref = newResourcePath(`${segment}-requests`, id);
    const startedAt = clock;
    const expiredAt = addHours(startedAt, ttlHours);
    const record = { id, started_at: startedAt, expired_at: expiredAt };
    store.set(contractId, record);

    const owner = `/commodity-orders/${encodeURIComponent(contractId)}`;
    created(res, selfHref, record, {
      'ev:contract': owner,
      [confirmRel]: `${owner}/${segment}/confirmation`,
    });
  }

  async function handleRequest(req, res) {
    const method = req.method ?? 'GET';
    const { pathname } = new URL(req.url ?? '/', 'http://127.0.0.1');
    checkFixtureRole(req, method, pathname);

    if (method === 'HEAD' && pathname === '/') {
      res.writeHead(204);
      res.end();
      return;
    }

    if (method === 'GET' && pathname === '/') {
      sendJson(res, 200, {
        service: 'commodity-rfp-reference-server',
        ok: true,
      });
      return;
    }

    if (method === 'GET') {
      const resource = ledger.resourcesByPath.get(pathname);
      if (!resource) {
        throw new HttpError(404, 'NOT_FOUND', 'Resource not found');
      }
      sendJson(res, 200, resource, HAL_MEDIA_TYPE);
      return;
    }

    if (method !== 'POST') {
      throw new HttpError(404, 'NOT_FOUND', 'Route not found');
    }

    if (pathname === '/__reset') {
      ledger.reset();
      sendJson(res, 200, { ok: true });
      return;
    }

    const clock = resolveClock(req);
    const body = await readJsonBody(req);
    if (Object.hasOwn(body, 'id')) {
      sendJson(res, 422, {
        error: 'INVALID_INPUT',
        code: 'input.forbiddenField',
      });
      return;
    }

    if (pathname === '/inquiries') {
      assertExactKeys(body, ['sku', 'quantity']);
      const id = `r${randomUUID()}`;
      const sku = requireString(body.sku);
      const quantity = requireInt(body.quantity, 1);
      if (ledger.inquiries.has(id)) {
        throw new HttpError(409, 'CONFLICT', 'Inquiry already exists');
      }
      const startedAt = clock;
      const expiredAt = addHours(startedAt, 72);
      const inquiry = {
        id,
        started_at: startedAt,
        expired_at: expiredAt,
        sku,
        quantity,
      };
      ledger.inquiries.set(id, inquiry);
      const selfHref = `/inquiries/${encodeURIComponent(id)}`;
      created(res, selfHref, inquiry, {
        'ev:propose-quotation': `${selfHref}/quotation`,
      });
      return;
    }

    let match = pathname.match(/^\/inquiries\/([^/]+)\/quotation$/);
    if (match) {
      const inquiryId = decodeSegment(match[1]);
      const inquiry = ledger.inquiries.get(inquiryId);
      if (!inquiry) {
        throw new HttpError(404, 'NOT_FOUND', 'Inquiry not found');
      }
      if (!withinWindow(clock, inquiry.started_at, inquiry.expired_at)) {
        throw new HttpError(409, 'CONFLICT', 'Inquiry window closed');
      }
      if (ledger.quotations.has(inquiryId)) {
        throw new HttpError(409, 'CONFLICT', 'Quotation already exists');
      }
      assertExactKeys(body, []);
      const id = `r${randomUUID()}`;
      const unitPriceMinor = priceList.get(inquiry.sku);
      if (
        rejectCapability(
          res,
          'calculate_quote_price',
          '01627e19-0787-5fac-bfa8-13a251d8c045',
          unitPriceMinor === undefined
            ? {
                status: 409,
                errorCode: 'QUOTE_EXPIRED',
                retryable: false,
                message: 'No current price for this SKU',
              }
            : undefined,
        )
      )
        return;
      const startedAt = clock;
      const expiredAt = addHours(startedAt, 48);
      const quotation = {
        id,
        started_at: startedAt,
        expired_at: expiredAt,
        unit_price_minor: unitPriceMinor,
        quoted_total_minor: inquiry.quantity * unitPriceMinor,
      };
      const selfHref = newResourcePath('quotations', id);
      ledger.quotations.set(inquiryId, quotation);
      const inquiryHref = `/inquiries/${encodeURIComponent(inquiryId)}`;
      created(res, selfHref, quotation, {
        'ev:rfp': inquiryHref,
        'ev:sign-commodity-order': `${inquiryHref}/quotation/commodity-orders`,
      });
      return;
    }

    match = pathname.match(
      /^\/inquiries\/([^/]+)\/quotation\/commodity-orders$/,
    );
    if (match) {
      const inquiryId = decodeSegment(match[1]);
      const inquiry = ledger.inquiries.get(inquiryId);
      const quotation = ledger.quotations.get(inquiryId);
      if (!inquiry || !quotation) {
        throw new HttpError(404, 'NOT_FOUND', 'Quotation not found');
      }
      signOrder(res, body, clock, quotation);
      return;
    }

    if (pathname === '/commodity-orders') {
      signOrder(res, body, clock);
      return;
    }

    match = pathname.match(/^\/commodity-orders\/([^/]+)\/payment$/);
    if (match) {
      createFulfillmentRequest(res, decodeSegment(match[1]), body, clock, {
        segment: 'payment',
        ttlHours: 24,
        confirmRel: 'ev:confirm-payment',
        store: ledger.payments,
      });
      return;
    }

    match = pathname.match(
      /^\/commodity-orders\/([^/]+)\/payment\/confirmation$/,
    );
    if (match) {
      const contractId = decodeSegment(match[1]);
      const order = ledger.orders.get(contractId);
      const paymentReq = ledger.payments.get(contractId);
      if (!order || !paymentReq) {
        throw new HttpError(404, 'NOT_FOUND', 'Payment request not found');
      }
      if (
        ledger.paymentConfirmations.has(contractId) ||
        !withinWindow(clock, paymentReq.started_at, paymentReq.expired_at)
      ) {
        throw new HttpError(409, 'CONFLICT', 'Payment window closed');
      }
      assertExactKeys(body, ['payment_proof_id']);
      const id = `r${randomUUID()}`;
      const paymentProofId = requireString(body.payment_proof_id);
      const confirmation = {
        id,
        confirmed_at: clock,
        paid_minor: order.total_amount_minor,
        payment_proof_id: paymentProofId,
      };
      const selfHref = newResourcePath('payment-confirmations', id);
      ledger.paymentConfirmations.set(contractId, confirmation);
      const base = `/commodity-orders/${encodeURIComponent(contractId)}`;
      created(res, selfHref, confirmation, {
        'ev:contract': base,
        'ev:request-delivery': `${base}/delivery`,
        'ev:request-invoice': `${base}/invoice`,
      });
      return;
    }

    match = pathname.match(/^\/commodity-orders\/([^/]+)\/delivery$/);
    if (match) {
      createFulfillmentRequest(res, decodeSegment(match[1]), body, clock, {
        segment: 'delivery',
        ttlHours: 72,
        confirmRel: 'ev:confirm-delivery',
        store: ledger.deliveries,
        requirePrerequisites(contractId) {
          if (!ledger.paymentConfirmations.has(contractId)) {
            throw new HttpError(
              409,
              'CONFLICT',
              'Payment confirmation is required before delivery',
            );
          }
        },
      });
      return;
    }

    match = pathname.match(
      /^\/commodity-orders\/([^/]+)\/delivery\/confirmation$/,
    );
    if (match) {
      const contractId = decodeSegment(match[1]);
      const order = ledger.orders.get(contractId);
      const deliveryReq = ledger.deliveries.get(contractId);
      if (!order || !deliveryReq) {
        throw new HttpError(404, 'NOT_FOUND', 'Delivery request not found');
      }
      if (
        ledger.deliveryConfirmations.has(contractId) ||
        !withinWindow(clock, deliveryReq.started_at, deliveryReq.expired_at)
      ) {
        throw new HttpError(409, 'CONFLICT', 'Delivery window closed');
      }
      assertExactKeys(body, ['delivered_quantity', 'dispatch_note_id']);
      const id = `r${randomUUID()}`;
      const deliveredQuantity = requireInt(body.delivered_quantity, 0);
      const dispatchNoteId = requireString(body.dispatch_note_id);
      const confirmation = {
        id,
        confirmed_at: clock,
        delivered_quantity: deliveredQuantity,
        dispatch_note_id: dispatchNoteId,
      };
      const selfHref = newResourcePath('delivery-confirmations', id);
      ledger.deliveryConfirmations.set(contractId, confirmation);
      created(res, selfHref, confirmation, {
        'ev:contract': `/commodity-orders/${encodeURIComponent(contractId)}`,
      });
      return;
    }

    match = pathname.match(/^\/commodity-orders\/([^/]+)\/invoice$/);
    if (match) {
      createFulfillmentRequest(res, decodeSegment(match[1]), body, clock, {
        segment: 'invoice',
        ttlHours: 48,
        confirmRel: 'ev:confirm-invoice',
        store: ledger.invoices,
        requirePrerequisites(contractId) {
          if (
            !ledger.paymentConfirmations.has(contractId) ||
            !ledger.deliveryConfirmations.has(contractId)
          ) {
            throw new HttpError(
              409,
              'CONFLICT',
              'Payment and delivery confirmations are required before invoicing',
            );
          }
        },
      });
      return;
    }

    match = pathname.match(
      /^\/commodity-orders\/([^/]+)\/invoice\/confirmation$/,
    );
    if (match) {
      const contractId = decodeSegment(match[1]);
      const invoiceReq = ledger.invoices.get(contractId);
      const paymentConf = ledger.paymentConfirmations.get(contractId);
      if (!invoiceReq) {
        throw new HttpError(404, 'NOT_FOUND', 'Invoice request not found');
      }
      if (!paymentConf) {
        throw new HttpError(409, 'CONFLICT', 'Payment confirmation missing');
      }
      if (
        ledger.invoiceConfirmations.has(contractId) ||
        !withinWindow(clock, invoiceReq.started_at, invoiceReq.expired_at)
      ) {
        throw new HttpError(409, 'CONFLICT', 'Invoice window closed');
      }
      assertExactKeys(body, []);
      if (
        rejectCapability(
          res,
          'issue_electronic_invoice',
          '942e3e12-91ff-5c99-8a5d-9e7ca9e33d77',
        )
      )
        return;
      const id = `r${randomUUID()}`;
      const invoiceNumber = invoiceReq.id;
      const confirmation = {
        id,
        confirmed_at: clock,
        invoice_number: invoiceNumber,
        invoiced_minor: paymentConf.paid_minor,
      };
      const selfHref = newResourcePath('invoice-confirmations', id);
      ledger.invoiceConfirmations.set(contractId, confirmation);
      created(res, selfHref, confirmation, {
        'ev:contract': `/commodity-orders/${encodeURIComponent(contractId)}`,
      });
      return;
    }

    throw new HttpError(404, 'NOT_FOUND', 'Route not found');
  }

  return createServer(async (req, res) => {
    try {
      await handleRequest(req, res);
    } catch (error) {
      if (error instanceof HttpError) {
        sendJson(res, error.status, {
          code: error.code,
          error: error.error,
          message: error.message,
        });
        return;
      }
      sendJson(res, 500, {
        code: 'internal.error',
        error: 'INTERNAL_ERROR',
        message: error instanceof Error ? error.message : String(error),
      });
    }
  });
}

function isMainModule() {
  return (
    process.argv[1] !== undefined &&
    import.meta.url === pathToFileURL(process.argv[1]).href
  );
}

if (isMainModule()) {
  const port = process.env.PORT !== undefined ? Number(process.env.PORT) : 8080;
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new Error(`Invalid PORT: ${process.env.PORT}`);
  }
  const host = process.env.HOST || '127.0.0.1';
  const server = createReferenceServer();

  const shutdown = () => {
    server.closeAllConnections?.();
    server.close(() => process.exit(0));
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);

  server.listen(port, host, () => {
    const address = server.address();
    const boundPort =
      typeof address === 'object' && address ? address.port : port;
    const baseUrl = `http://${host}:${boundPort}`;
    console.log(`commodity-rfp reference server listening on ${baseUrl}`);
    console.log('Run black-box HTTP acceptance:');
    console.log(
      `  pnpm evidence test --workspace examples/commodity-rfp --target ${baseUrl} --verbose`,
    );
  });
}
