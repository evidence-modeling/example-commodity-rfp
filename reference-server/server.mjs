import { createHash, randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  halType as HAL_MEDIA_TYPE,
  httpSurface,
  sendJson,
  sendProblem,
  serviceLink,
} from '../../../tools/examples/hal-http.mjs';

const JSON_MEDIA_TYPE = 'application/json';
const MAX_BODY_BYTES = 1024 * 1024;
const ERROR_CODES = {
  400: 'request.malformed',
  401: 'auth.unauthenticated',
  403: 'role.forbidden',
  404: 'resource.missing',
  409: 'state.conflict',
  422: 'input.invalid',
};
const fromProject = (file) =>
  JSON.parse(readFileSync(new URL('../' + file, import.meta.url), 'utf8'));

function canonicalJson(value) {
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(',')}]`;
  if (value !== null && typeof value === 'object') {
    const properties = Object.keys(value)
      .sort()
      .map((key) => `${JSON.stringify(key)}:${canonicalJson(value[key])}`);
    return `{${properties.join(',')}}`;
  }
  if (typeof value === 'number' && !Number.isFinite(value))
    throw new Error('AcceptancePlan canonical JSON requires finite numbers');
  return JSON.stringify(value);
}

function isOwnedContract(value, kind) {
  return (
    value !== null &&
    typeof value === 'object' &&
    value.kind === kind &&
    Object.keys(value).length === 3 &&
    Object.hasOwn(value, 'source') &&
    Object.hasOwn(value, 'data')
  );
}

function readAcceptancePlan() {
  const file = '.evidence/acceptance/evidence-acceptance.json';
  const invalid = (detail) =>
    new Error(`Invalid AcceptancePlan ${file}: ${detail}`);
  let plan;
  try {
    plan = fromProject(file);
  } catch (error) {
    if (error instanceof SyntaxError) throw invalid('expected valid JSON');
    throw error;
  }
  const data = plan?.data;
  if (
    !isOwnedContract(plan, 'AcceptancePlan') ||
    !Array.isArray(data?.flows) ||
    !data.flows.length
  )
    throw invalid('expected current AcceptancePlan with nonempty data.flows');
  if (Object.hasOwn(data, 'exampleValues') || !data.examples || Array.isArray(data.examples) || typeof data.examples !== 'object')
    throw invalid('expected data.examples, run a full evidence export');
  const manifest = fromProject(
    '.evidence/delivery/implementation/manifest.json',
  );
  if (
    !isOwnedContract(manifest, 'ImplementationManifest') ||
    Object.hasOwn(manifest.data ?? {}, 'sliceVersion')
  )
    throw invalid('expected current ImplementationManifest');
  const text = (value) => typeof value === 'string' && value.trim().length > 0;
  const source = plan.source;
  if (
    !['kind', 'modelId', 'modelDigest', 'policyDigest'].every((key) =>
      text(source?.[key]),
    ) ||
    canonicalJson(source) !== canonicalJson(manifest.source)
  )
    throw invalid('source identity differs from ImplementationManifest');
  // The published plan digest hashes compact canonical JSON and one newline.
  const digest = createHash('sha256')
    .update(`${canonicalJson(plan)}\n`)
    .digest('hex');
  if (`sha256:${digest}` !== manifest.data?.planDigest)
    throw invalid('plan digest differs from ImplementationManifest');

  const { auth, acceptance } = data.execution ?? {};
  const idempotency = data.routePolicy?.idempotency;
  if (
    auth?.scheme !== 'header' ||
    !text(auth.roleHeader) ||
    !text(auth.actorHeader) ||
    (acceptance?.clockHeader !== null && !text(acceptance?.clockHeader)) ||
    ![403, 404].includes(acceptance?.ownership?.rejectionStatus) ||
    !text(idempotency?.headerName) ||
    !Number.isInteger(idempotency.payloadMismatchStatus)
  )
    throw invalid(
      'expected resolved header, clock, ownership and idempotency policies',
    );
  const roles = new Set();
  for (const flow of data.flows) {
    if (!Array.isArray(flow?.steps) || !flow.steps.length)
      throw invalid(`flow ${flow?.id} must have complete steps`);
    for (const step of flow.steps) {
      if (
        !text(step?.actingRoleRef) ||
        !text(step.route?.id) ||
        !text(step.occurrenceId) ||
        (step.actorSlot !== undefined &&
          !['primary', 'foreign'].includes(step.actorSlot))
      )
        throw invalid(`flow ${flow.id} has an invalid step or identity slot`);
      roles.add(step.actingRoleRef);
    }
  }
  return { auth, acceptance, idempotency, roles };
}

const { auth, acceptance, idempotency, roles } = readAcceptancePlan();
const surface = httpSurface(fileURLToPath(new URL('../', import.meta.url)));
const findRoute = surface.routeFor;
const CURIES = [
  {
    name: 'ev',
    href: 'https://evidence.local/rels/{rel}',
    templated: true,
  },
];

class HttpError extends Error {
  constructor(
    status,
    error,
    message = error,
    code = ERROR_CODES[status],
    field,
  ) {
    super(message);
    this.status = status;
    this.field = field;
    this.code = code;
  }
}

export const fixtureActor = (role, tenant = 'a') => `fixture-${tenant}:${role}`;

export function fixtureProfiles() {
  return Object.fromEntries(
    [
      ['primary', 'a'],
      ['foreign', 'b'],
    ].map(([slot, tenant]) => [
      slot,
      Object.fromEntries(
        [...roles].map((role) => [role, { actor: fixtureActor(role, tenant) }]),
      ),
    ]),
  );
}

// Headers in this loopback fixture stand in for an identity from a trusted gateway.
// A real deployment must not accept caller-asserted role or subject headers.
function authenticate(req, route) {
  const role = req.headers[auth.roleHeader.toLowerCase()];
  const actor = req.headers[auth.actorHeader.toLowerCase()];
  if (typeof role !== 'string' || typeof actor !== 'string')
    throw new HttpError(401, 'UNAUTHENTICATED');
  const tenant = ['a', 'b'].find(
    (tenant) => actor === fixtureActor(role, tenant),
  );
  if (!tenant) throw new HttpError(401, 'UNAUTHENTICATED');
  if (route.roles.length && !route.roles.includes(role))
    throw new HttpError(403, 'FORBIDDEN');
  return { role, actor, tenant };
}

function fingerprint(body) {
  return JSON.stringify(
    Object.entries(body).sort(([a], [b]) => a.localeCompare(b)),
  );
}

function sendRepresentation(req, res, body, contract) {
  const cacheControl =
    contract.responses['200'].headers['Cache-Control'].schema.const;
  const vary = contract.responses['200'].headers.Vary?.schema.example;
  const etag =
    contract.responses['304'] &&
    '"' + createHash('sha256').update(JSON.stringify(body)).digest('hex') + '"';
  const headers = {
    'Cache-Control': cacheControl,
    ...(vary && { Vary: vary }),
    ...(etag && { ETag: etag }),
  };
  const validators = req.headers['if-none-match']
    ?.split(',')
    .map((value) => value.trim().replace(/^W\//, ''));
  const match = req.headers['if-match'];
  if (
    etag &&
    match &&
    !match.split(',').some((value) => ['*', etag].includes(value.trim()))
  )
    return sendProblem(res, 412, 'request.preconditionFailed');
  if (etag && validators?.some((value) => value === '*' || value === etag)) {
    res.writeHead(304, { ...headers, Link: serviceLink }).end();
  } else
    sendJson(res, 200, body, { 'content-type': HAL_MEDIA_TYPE, ...headers });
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
  const name = acceptance.clockHeader;
  const header = name && req.headers[name.toLowerCase()];
  if (header == null) return formatUtcIso(Date.now());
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
  const extra = actual.find((key) => !expectedKeys.includes(key));
  if (extra !== undefined)
    throw new HttpError(
      422,
      'INVALID_INPUT',
      'Unexpected field',
      'input.forbiddenField',
      extra,
    );
  const missing = expectedKeys.find((key) => !Object.hasOwn(obj, key));
  if (missing)
    throw new HttpError(
      422,
      'INVALID_INPUT',
      'Missing required field',
      'input.invalid',
      missing,
    );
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

function halResource(selfHref, fields, rels = {}) {
  const _links = {
    curies: CURIES,
    self: { href: selfHref },
    ...Object.fromEntries(
      Object.entries(rels).map(([rel, value]) => [
        rel,
        typeof value === 'string' ? { href: value } : value,
      ]),
    ),
  };
  return { _links, ...fields };
}

function createLedger() {
  const state = {
    inquiries: new Map(),
    quotations: new Map(),
    orders: new Map(),
    orderByInquiry: new Map(),
    payments: new Map(),
    paymentConfirmations: new Map(),
    deliveries: new Map(),
    deliveryConfirmations: new Map(),
    invoices: new Map(),
    invoiceConfirmations: new Map(),
    resourcesByPath: new Map(),
    contextualItems: new Map(),
    owners: new Map(),
    idempotency: new Map(),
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
    sendProblem(res, status, 'capability.rejected', {
      detail: message,
      capabilityRef: { roleRef, operation, errorCode, retryable },
    });
    return true;
  };
  const ledger = createLedger();
  const priceList = new Map([['cotton-01', 1250]]);

  function orderTerms(body) {
    assertExactKeys(body, ['sku', 'quantity', 'unit_price_minor']);
    return {
      sku: requireString(body.sku),
      quantity: requireInt(body.quantity, 1),
      unit_price_minor: requireInt(body.unit_price_minor, 0),
    };
  }

  const fulfillment = {
    payment: {
      requests: ledger.payments,
      confirmations: ledger.paymentConfirmations,
    },
    delivery: {
      requests: ledger.deliveries,
      confirmations: ledger.deliveryConfirmations,
    },
    invoice: {
      requests: ledger.invoices,
      confirmations: ledger.invoiceConfirmations,
    },
  };
  const hrefOf = (type, record) => `/${type}/${encodeURIComponent(record.id)}`;
  function representationForRole(resource, role, clock) {
    const self = resource._links.self.href;
    const _links = { ...resource._links };
    const contract = self.startsWith('/commodity-orders/');
    const inquiry = self.startsWith('/inquiries/');
    const quote = self.startsWith('/quotations/');
    let requestState;
    if (contract) {
      for (const segment of Object.keys(fulfillment)) {
        const path = `${self}/${segment}`;
        if (ledger.contextualItems.has(path))
          _links[`ev:child-${segment}`] = { href: path };
      }
    } else if (inquiry) {
      const path = `${self}/quotation`;
      if (ledger.contextualItems.has(path))
        _links['ev:proposals'] = { href: path, name: 'proposal.quotation' };
    } else if (quote) {
      const path = `${_links['ev:rfp'].href}/quotation/commodity-orders`;
      if (ledger.contextualItems.has(path))
        _links['ev:contracts'] = [
          { href: path, name: 'contract.commodity-order' },
        ];
    }
    const request = self.match(/^\/([^/]+)-requests\//)?.[1];
    if (request) {
      const path = `${_links['ev:contract'].href}/${request}/confirmation`;
      const result = ledger.contextualItems.get(path);
      requestState =
        request === 'delivery' &&
        result &&
        ledger.resourcesByPath.get(result).delivered_quantity ===
          ledger.orders.get(
            decodeSegment(_links['ev:contract'].href.split('/').at(-1)),
          ).quantity
          ? 'completed'
          : 'open';
      if (result) {
        _links['ev:result'] = { href: result, name: `confirmation.${request}` };
        _links['ev:confirmations'] = [
          { href: path, name: `confirmation.${request}` },
        ];
      }
    }
    for (const [rel, link] of Object.entries(_links)) {
      if (!/^ev:(?:open|propose|sign|request|confirm)-/.test(rel)) continue;
      if (
        !findRoute('POST', link.href)?.roles.includes(role) ||
        ledger.contextualItems.has(link.href) ||
        (resource.expired_at &&
          !withinWindow(clock, resource.started_at, resource.expired_at))
      )
        delete _links[rel];
    }
    return {
      ...resource,
      ...(requestState && { requestState }),
      _links: surface.decorate(_links),
    };
  }

  function signOrder(created, terms, clock, auditLinks = {}) {
    const id = `r${randomUUID()}`;
    if (ledger.orders.has(id)) {
      throw new HttpError(409, 'CONFLICT', 'Order already exists');
    }

    const order = {
      id,
      signed_at: clock,
      ...terms,
      total_amount_minor: terms.quantity * terms.unit_price_minor,
    };
    ledger.orders.set(id, order);

    created(order, (selfHref) => ({
      ...auditLinks,
      'ev:request-payment': `${selfHref}/payment`,
      'ev:request-delivery': `${selfHref}/delivery`,
      'ev:request-invoice': `${selfHref}/invoice`,
    }));
  }

  function createFulfillmentRequest(
    created,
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
    const startedAt = clock;
    const expiredAt = addHours(startedAt, ttlHours);
    const record = { id, started_at: startedAt, expired_at: expiredAt };
    store.set(contractId, record);

    const owner = `/commodity-orders/${encodeURIComponent(contractId)}`;
    created(record, () => ({
      'ev:contract': owner,
      [confirmRel]: `${owner}/${segment}/confirmation`,
    }));
  }

  async function handleRequest(req, res) {
    const method = req.method === 'HEAD' ? 'GET' : req.method;
    const { pathname } = new URL(req.url ?? '/', 'http://127.0.0.1');

    if (method === 'POST' && pathname === '/__reset') {
      ledger.reset();
      sendJson(res, 200, { ok: true });
      return;
    }

    if (!surface.prepare(req, res)) return;
    const route = findRoute(method, pathname);
    if (!route) throw new HttpError(404, 'NOT_FOUND', 'Route not found');
    const { tenant, actor, role } = authenticate(req, route);
    if (pathname === '/') return surface.root(res, role);
    const parts = pathname.split('/');
    // A descendant command is authorized against its actual addressed parent.
    const parentPath = '/' + parts.slice(1, 3).join('/');
    if (parts.length > 2 && ledger.owners.get(parentPath) !== tenant)
      throw new HttpError(
        acceptance.ownership.rejectionStatus,
        'NOT_FOUND',
        'Resource not found',
      );
    if (method === 'GET') {
      if (surface.collectionOf(pathname)) {
        const clock = resolveClock(req);
        const items = [...ledger.resourcesByPath]
          .filter(
            ([href]) =>
              href.startsWith(`${pathname}/`) &&
              ledger.owners.get(href) === tenant,
          )
          .map(([, resource]) => representationForRole(resource, role, clock));
        return sendRepresentation(
          req,
          res,
          surface.page(req, items),
          route.contract,
        );
      }
      const canonical = ledger.contextualItems.get(pathname) ?? pathname;
      const resource = ledger.resourcesByPath.get(canonical);
      if (resource)
        sendRepresentation(
          req,
          res,
          pathname.endsWith('/quotation/commodity-orders')
            ? halResource(canonical, { id: resource.id })
            : representationForRole(resource, role, resolveClock(req)),
          route.contract,
        );
      else throw new HttpError(404, 'NOT_FOUND', 'Resource not found');
      return;
    }

    const clock = resolveClock(req);
    const body = await readJsonBody(req);
    if (Object.hasOwn(body, 'id')) {
      sendProblem(res, 422, 'input.forbiddenField', { field: 'id' });
      return;
    }

    const idempotencyParameter = route.contract.parameters?.find(
      (parameter) =>
        parameter.in === 'header' && parameter.name === idempotency.headerName,
    );
    const key =
      idempotencyParameter && req.headers[idempotency.headerName.toLowerCase()];
    if (idempotencyParameter?.required && !key)
      throw new HttpError(400, 'INVALID_REQUEST', 'Idempotency key required');
    const slot = key && JSON.stringify([actor, pathname, key]);
    const payload = slot && fingerprint(body);
    const prior = slot && ledger.idempotency.get(slot);
    if (prior) {
      if (prior.payload !== payload)
        throw new HttpError(
          idempotency.payloadMismatchStatus,
          'IDEMPOTENCY_CONFLICT',
          'Idempotency key already used with a different payload',
          'idempotency.conflict',
        );
      sendJson(res, 201, prior.body, {
        'content-type': HAL_MEDIA_TYPE,
        Location: prior.selfHref,
      });
      return;
    }
    // All ledger mutations after body parsing are synchronous; concurrent requests
    // cannot interleave the check for a singleton or idempotency slot and its write.
    const created = (fields, links) => {
      const selfHref = surface.locationFor(route, pathname, fields.id);
      if (ledger.resourcesByPath.has(selfHref))
        throw new HttpError(409, 'CONFLICT', 'Resource ID already exists');
      const resource = halResource(selfHref, fields, links?.(selfHref));
      ledger.resourcesByPath.set(selfHref, resource);
      ledger.owners.set(selfHref, tenant);
      if (parts.length > 2) ledger.contextualItems.set(pathname, selfHref);
      const body = representationForRole(resource, role, clock);
      if (slot) ledger.idempotency.set(slot, { payload, selfHref, body });
      sendJson(res, 201, body, {
        'content-type': HAL_MEDIA_TYPE,
        Location: selfHref,
      });
    };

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
      created(inquiry, (selfHref) => ({
        'ev:propose-quotation': `${selfHref}/quotation`,
      }));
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
      ledger.quotations.set(inquiryId, quotation);
      const inquiryHref = `/inquiries/${encodeURIComponent(inquiryId)}`;
      created(quotation, () => ({
        'ev:rfp': inquiryHref,
        'ev:sign-commodity-order': `${inquiryHref}/quotation/commodity-orders`,
      }));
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
      if (ledger.orderByInquiry.has(inquiryId))
        throw new HttpError(
          409,
          'CONFLICT',
          'An order already exists for this quotation',
        );
      const terms = orderTerms(body);
      if (!withinWindow(clock, quotation.started_at, quotation.expired_at)) {
        throw new HttpError(409, 'CONFLICT', 'Quotation window closed');
      }
      if (terms.unit_price_minor !== quotation.unit_price_minor)
        throw new HttpError(
          409,
          'CONFLICT',
          'Order price differs from quotation',
          'guard.rejected',
        );
      signOrder(created, terms, clock, {
        'ev:proposal': `/quotations/${encodeURIComponent(quotation.id)}`,
      });
      ledger.orderByInquiry.set(inquiryId, true);
      return;
    }

    if (pathname === '/commodity-orders') {
      signOrder(created, orderTerms(body), clock);
      return;
    }

    match = pathname.match(/^\/commodity-orders\/([^/]+)\/payment$/);
    if (match) {
      createFulfillmentRequest(created, decodeSegment(match[1]), body, clock, {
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
      ledger.paymentConfirmations.set(contractId, confirmation);
      const base = `/commodity-orders/${encodeURIComponent(contractId)}`;
      created(confirmation, () => ({
        'ev:contract': base,
        'ev:request': [
          {
            href: hrefOf('payment-requests', paymentReq),
            name: 'request.payment',
          },
        ],
        'ev:request-delivery': `${base}/delivery`,
        'ev:request-invoice': `${base}/invoice`,
      }));
      return;
    }

    match = pathname.match(/^\/commodity-orders\/([^/]+)\/delivery$/);
    if (match) {
      createFulfillmentRequest(created, decodeSegment(match[1]), body, clock, {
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
      ledger.deliveryConfirmations.set(contractId, confirmation);
      created(confirmation, () => ({
        'ev:contract': `/commodity-orders/${encodeURIComponent(contractId)}`,
        'ev:request': [
          {
            href: hrefOf('delivery-requests', deliveryReq),
            name: 'request.delivery',
          },
        ],
      }));
      return;
    }

    match = pathname.match(/^\/commodity-orders\/([^/]+)\/invoice$/);
    if (match) {
      createFulfillmentRequest(created, decodeSegment(match[1]), body, clock, {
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
      ledger.invoiceConfirmations.set(contractId, confirmation);
      created(confirmation, () => ({
        'ev:contract': `/commodity-orders/${encodeURIComponent(contractId)}`,
        'ev:request': [
          {
            href: hrefOf('invoice-requests', invoiceReq),
            name: 'request.invoice',
          },
        ],
      }));
      return;
    }

    throw new HttpError(404, 'NOT_FOUND', 'Route not found');
  }

  return createServer(async (req, res) => {
    try {
      await handleRequest(req, res);
    } catch (error) {
      if (error instanceof HttpError || error.code === 'request.malformed')
        return sendProblem(res, error.status, error.code, {
          detail: error.message,
          field: error.field,
        });
      sendProblem(res, 500, 'internal.error');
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
  if (!['127.0.0.1', 'localhost'].includes(host))
    throw new Error('The reference server allows loopback hosts only.');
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
    console.log(
      'For manual acceptance, load the local auth profiles as shown in examples/commodity-rfp/README.md.',
    );
  });
}
