import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createServer, request } from 'node:http';

const buyer = '7e478f09-9208-5ddf-92c7-d48551a25827';
const supplier = '156330a3-78e1-56eb-a7d0-f5a95e2247e2';
const inquirer = 'afcb98fa-15d1-5ab4-9b33-78b41085755d';
const quoter = 'bcf7ec24-960e-5c7d-b93e-c00e2744e37b';
const roles = [buyer, supplier, inquirer, quoter];
const loopbackHosts = new Set(['127.0.0.1', '[::1]', 'localhost']);
const loopbackSockets = new Set(['127.0.0.1', '::1', '::ffff:127.0.0.1']);
const faults = new Set([
  'none',
  'display',
  'forbidden',
  'unauthorized',
  'missing',
  'ambiguous',
  'build',
  'layout',
]);
const roleHeader = 'x-evidence-role';
const actorHeader = 'x-evidence-actor';
const halAccept = 'application/hal+json, application/problem+json';
const detailPath = /^\/(?:commodity-orders|quotations)\/[a-zA-Z0-9_-]+$/;
const quoteSignPath =
  /^\/inquiries\/[a-zA-Z0-9_-]+\/quotation\/commodity-orders$/;
const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const script = readFileSync(new URL('./client.mjs', import.meta.url));
const gateway = readFileSync(new URL(import.meta.url));
const buildDigest = `sha256:${createHash('sha256').update(html).update(script).update(gateway).digest('hex')}`;

export function fixtureProfiles() {
  return Object.fromEntries(
    [
      ['primary', 'a'],
      ['foreign', 'b'],
    ].map(([slot, tenant]) => [
      slot,
      Object.fromEntries(
        roles.map((role) => [role, { actor: `fixture-${tenant}:${role}` }]),
      ),
    ]),
  );
}

function send(res, status, body, headers = {}) {
  res
    .writeHead(status, {
      'content-type': 'text/plain; charset=utf-8',
      ...headers,
    })
    .end(body);
}

function proxy(req, res, backend, path) {
  const headers = { accept: halAccept };
  for (const name of [
    roleHeader,
    actorHeader,
    'content-type',
    'content-length',
    'idempotency-key',
    'x-evidence-asof',
  ]) {
    if (typeof req.headers[name] === 'string')
      headers[name] = req.headers[name];
  }
  const upstream = request(
    new URL(path, backend),
    { method: req.method, headers },
    (response) => {
      const status = response.statusCode;
      const contentType = response.headers['content-type'];
      const location = response.headers.location;
      let localLocation;
      if (location) {
        try {
          const url = new URL(location, backend);
          if (
            url.origin === backend.origin &&
            detailPath.test(url.pathname) &&
            !url.search &&
            !url.hash
          ) {
            localLocation = url.pathname;
          }
        } catch {
          // Only a valid, local detail location can be returned to the browser.
        }
      }
      if ((status >= 300 && status < 400) || (location && !localLocation)) {
        response.resume();
        return send(res, 502, '订单服务返回了未经授权的地址。');
      }
      res.writeHead(status, {
        ...(contentType && { 'content-type': contentType }),
        ...(localLocation && { location: localLocation }),
      });
      response.on('error', (error) => res.destroy(error));
      response.pipe(res);
    },
  );
  upstream.on('error', () => {
    if (res.headersSent) res.destroy();
    else send(res, 502, '无法连接订单服务。');
  });
  res.on('close', () => {
    if (!res.writableEnded) upstream.destroy();
  });
  req.pipe(upstream);
}

export function createClientServer({ backend, fault = 'none' }) {
  if (typeof backend !== 'string')
    throw new TypeError('backend must be a loopback HTTP URL string');
  const target = new URL(backend);
  if (
    target.protocol !== 'http:' ||
    !loopbackHosts.has(target.hostname) ||
    target.pathname !== '/' ||
    target.username ||
    target.password ||
    target.search ||
    target.hash
  ) {
    throw new TypeError('backend must be a loopback HTTP origin');
  }
  if (target.hostname === 'localhost') target.hostname = '127.0.0.1';
  if (!faults.has(fault)) throw new TypeError(`Unknown client fault: ${fault}`);

  return createServer((req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader(
      'Content-Security-Policy',
      "default-src 'none'; script-src 'self'; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
    );
    const host = req.headers.host ?? '';
    const origin = URL.parse(`http://${host}`)?.origin;
    if (
      !origin ||
      !loopbackSockets.has(req.socket.remoteAddress) ||
      !/^(?:127\.0\.0\.1|localhost|\[::1\])(?::[0-9]+)?$/.test(host)
    ) {
      return send(res, 403, '客户端网关仅供本机使用。');
    }
    if (req.headers.origin && req.headers.origin !== origin) {
      return send(res, 403, '请求必须来自客户端同源地址。');
    }
    const url = URL.parse(req.url, origin);
    if (url?.origin !== origin || url.pathname + url.search !== req.url) {
      return send(res, 400, '请求地址无效。');
    }

    const { pathname } = url;
    const role = req.headers[roleHeader];
    if (!roles.includes(role) || !req.headers[actorHeader]) {
      return send(res, 401, '请使用本地测试身份登录。');
    }
    if (req.method === 'GET' && pathname === '/') {
      const body = html
        .replace('%%FAULT%%', fault)
        .replace('%%ROLE%%', role)
        .replace('%%BUYER%%', buyer)
        .replace('%%BUILD_DIGEST%%', buildDigest)
        .replace(
          '%%BUILD_VERSION%%',
          fault === 'build' ? 'incorrect' : '1.0.0',
        );
      return send(res, 200, body, {
        'content-type': 'text/html; charset=utf-8',
      });
    }
    if (!url.search && req.method === 'GET' && pathname === '/client.mjs') {
      return send(res, 200, script, {
        'content-type': 'text/javascript; charset=utf-8',
      });
    }
    if (
      !url.search &&
      req.method === 'GET' &&
      (pathname === '/api/entry' || detailPath.test(pathname))
    ) {
      return proxy(
        req,
        res,
        target,
        pathname === '/api/entry' ? '/' : pathname,
      );
    }
    if (
      !url.search &&
      req.method === 'POST' &&
      (pathname === '/commodity-orders' || quoteSignPath.test(pathname))
    ) {
      if (pathname === '/commodity-orders' && role !== buyer) {
        return send(res, 403, '只有采购方可以从此处直接签约。');
      }
      return proxy(req, res, target, pathname);
    }
    send(res, 404, '客户端网关没有此路径。');
  });
}
