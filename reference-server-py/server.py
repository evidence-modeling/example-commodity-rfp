"""Loopback-only, in-memory implementation of the commodity RFP contract."""
import hashlib
import base64
import json
import os
import re
from datetime import datetime, timedelta, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Lock
from urllib.parse import parse_qs, urlsplit
from uuid import uuid4


ROOT = Path(__file__).resolve().parent.parent
HAL = 'application/hal+json'
JSON = 'application/json'
ERROR = {400: 'request.malformed', 401: 'auth.unauthenticated', 403: 'role.forbidden',
         404: 'resource.missing', 409: 'state.conflict', 422: 'input.invalid'}


def read(file):
    return json.loads((ROOT / file).read_text(encoding='utf8'))


INDEX = read('.evidence/acceptance/index/manifest.json')
IDEMPOTENCY = read('.evidence/config.json')['delivery']['idempotency']
RELEASE = INDEX['paths']['releaseDir']
UNITS = {RELEASE + '/' + ref['$ref'][2:]: path
         for path, ref in read(INDEX['paths']['openapiEntryFile'])['paths'].items()}
SPEC = read(INDEX['paths']['openapiEntryFile'])
DOCUMENTS = {'/openapi.json': SPEC}
for group in (SPEC['paths'], SPEC['components']['schemas'], SPEC['components']['examples']):
    for ref in group.values():
        if '$ref' in ref:
            DOCUMENTS[ref['$ref'][1:]] = read(RELEASE + '/' + ref['$ref'][2:])


def routes():
    result = {}
    for ref in INDEX['slices']:
        card = read(ref['file'])
        for verb, name in [('post', 'allowedRoles'), ('get', 'readAllowedRoles')]:
            if card['refs'].get(verb):
                unit, method = card['refs'][verb]['operation'].split('#/')
                result[method, UNITS[unit]] = (read(unit)[method], card['runtime'][name])
    for card in INDEX['domainResources']['routes']:
        unit, method = card['refs']['operation'].split('#/')
        result[method, UNITS[unit]] = (read(unit)[method], card['allowedRoles'])
    for unit, path in UNITS.items():
        get = read(unit).get('get')
        if get and ('get', path) not in result:
            roles = next((entry[1] for (verb, pattern), entry in result.items()
                          if verb == 'get' and pattern.split('/')[1] == path.split('/')[1]), [])
            result['get', path] = (get, roles)
    return [(verb.upper(), re.compile(re.sub(r'\{[^}]+\}', r'([^/]+)', path)), spec, roles)
            for (verb, path), (spec, roles) in result.items()]


ROUTES = routes()


def route(method, path):
    return next(((spec, roles) for verb, pattern, spec, roles in ROUTES
                 if verb == method and pattern.fullmatch(path)), None)


class Rejection(Exception):
    def __init__(self, status, code=None, message=None, field=None):
        self.status = status
        self.code = code or ERROR[status]
        self.field = field
        super().__init__(message or self.code)


def timestamp(iso=None, hours=0):
    try:
        moment = datetime.fromisoformat(iso.replace('Z', '+00:00')) if iso is not None else datetime.now(timezone.utc)
        if moment.tzinfo is None:
            raise ValueError('Missing offset')
        return (moment.astimezone(timezone.utc) + timedelta(hours=hours)).isoformat(timespec='seconds').replace('+00:00', 'Z')
    except (ValueError, OverflowError) as exc:
        raise Rejection(422) from exc


def window(now, item):
    return item['started_at'] <= now <= item['expired_at']


def unique_id():
    return 'r' + str(uuid4())


def link(url, name=None):
    return {'href': url, **({'name': name} if name else {})}


def hal(path, fields, links=None):
    return {**fields, '_links': {'self': link(path), 'start': link('/'),
                                 'curies': [{'name': 'ev', 'href': 'https://evidence.local/rels/{rel}', 'templated': True}],
                                 **(links or {})}}


def string(value):
    if not isinstance(value, str) or not value.strip():
        raise Rejection(422)
    return value


def integer(value, minimum=0):
    if type(value) is not int or not minimum <= value <= 2**53 - 1:
        raise Rejection(422)
    return value


class ReferenceServer(ThreadingHTTPServer):
    request_queue_size = 128

    def __init__(self, address):
        super().__init__(address, Handler)
        self.db = {name: {} for name in ('records', 'children', 'owners', 'idem')}
        self.ledger_lock = Lock()


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        with self.server.ledger_lock:
            self.handle_command()

    do_HEAD = do_OPTIONS = do_PATCH = do_DELETE = do_PUT = do_TRACE = do_GET

    def do_POST(self):
        # Keep singleton writes and idempotency replay atomic even when the
        # runner opens several connections for a concurrency check.
        with self.server.ledger_lock:
            self.handle_command()

    def log_message(self, *_args):
        pass

    def respond(self, status, body=None, content=JSON, **headers):
        path = urlsplit(self.path).path
        if status >= 400:
            content = 'application/problem+json'
            code = body['code']
            title = self.responses[status][0]
            body = {'type': 'https://evidence.local/problems/' + code, 'title': title,
                    'detail': title, 'instance': path, 'status': status, **body}
        if getattr(self, 'allowed', None):
            headers['Allow'] = ', '.join(self.allowed)
        if status in (204, 304) or self.command == 'HEAD':
            headers['Link'] = '</openapi.json>; rel="service-desc"; type="application/json"'
        headers.setdefault('Vary', 'Accept')
        data = b'' if body is None else json.dumps(body, ensure_ascii=False).encode('utf8')
        self.send_response(status)
        if body is not None:
            self.send_header('Content-Type', content)
        if status not in (204, 304):
            self.send_header('Content-Length', str(len(data)))
        for name, value in headers.items():
            self.send_header(name, value)
        self.end_headers()
        if data and self.command != 'HEAD':
            self.wfile.write(data)

    def parse_body(self, schema):
        if self.headers.get_content_type() != JSON:
            raise Rejection(400)
        try:
            size = int(self.headers.get('Content-Length', '0'))
            if not 0 < size <= 1024 * 1024:
                raise Rejection(422 if size else 400)
            data = json.loads(self.rfile.read(size).decode('utf8'))
        except (ValueError, UnicodeError) as exc:
            raise Rejection(400) from exc
        if not isinstance(data, dict):
            raise Rejection(422)
        extra = data.keys() - schema.get('properties', {}).keys()
        if extra:
            raise Rejection(422, 'input.forbiddenField', field=min(extra))
        missing = set(schema.get('required', [])) - data.keys()
        if missing:
            raise Rejection(422, field=min(missing))
        for key, value in data.items():
            prop = schema['properties'][key]
            if prop.get('type') == 'integer' and (type(value) is not int or not prop.get('minimum', -(2**53 - 1)) <= value <= prop.get('maximum', 2**53 - 1)):
                raise Rejection(422, field=key)
        return data

    def discovery(self, spec, role):
        links = spec['responses']['200']['content'][HAL]['example']['_links']
        def visible(rel, target):
            if not rel.startswith('ev:'):
                return True
            path = target['href']
            command = route('GET' if rel == 'ev:' + path[1:] else 'POST', path)
            return command and (not command[1] or role in command[1])
        return {'_links': {rel: target for rel, target in links.items() if visible(rel, target)}}

    def collection(self, path, spec, role, tenant, now):
        query = parse_qs(urlsplit(self.path).query, keep_blank_values=True)
        limits = next(param['schema'] for param in spec['parameters'] if param['name'] == 'limit')
        raw = query.get('limit', [str(limits['default'])])
        if len(raw) != 1 or not re.fullmatch('[0-9]{1,15}', raw[0]) or not 1 <= int(raw[0]) <= limits['maximum']:
            raise Rejection(400)
        limit = int(raw[0])
        db = self.server.db
        records = [item for href, item in sorted(db['records'].items())
                   if href.startswith(path + '/') and db['owners'][href] == tenant]
        def token(item):
            return base64.urlsafe_b64encode(item['id'].encode()).decode().rstrip('=')
        offset = 0
        if 'cursor' in query:
            offset = next((index + 1 for index, item in enumerate(records) if [token(item)] == query['cursor']), 0)
            if not offset:
                raise Rejection(400)
        page = records[offset:offset + limit]
        cursor = token(page[-1]) if offset + limit < len(records) else None
        links = {'first': link(f'{path}?limit={limit}'),
                 'search': {'href': path + '{?cursor,limit}', 'templated': True}}
        if cursor:
            links['next'] = link(f'{path}?cursor={cursor}&limit={limit}')
        def schema(ref):
            return DOCUMENTS['/components/schemas/' + ref['$ref'].split('/')[-1]]
        collection = schema(spec['responses']['200']['content'][HAL]['schema'])
        rel, array = next(iter(collection['properties']['_embedded']['properties'].items()))
        fields = schema(array['items'])['properties']
        summaries = [{key: value for key, value in self.representation(item, role, now).items()
                      if key in fields} for item in page]
        return hal(self.path, {'nextCursor': cursor, '_embedded': {rel: summaries}}, links)

    def handle_command(self):
        db = self.server.db
        path = urlsplit(self.path).path
        try:
            if path == '/__reset' and self.command == 'POST':
                for table in db.values():
                    table.clear()
                return self.respond(200, {'ok': True})
            self.allowed = ['GET', 'HEAD'] if route('GET', path) or path in DOCUMENTS else []
            if route('POST', path):
                self.allowed.append('POST')
            if not self.allowed:
                raise Rejection(404, 'route.missing')
            self.allowed.append('OPTIONS')
            if self.command not in self.allowed:
                raise Rejection(405, 'route.methodNotAllowed')
            if self.command == 'OPTIONS':
                return self.respond(204)
            if path in DOCUMENTS:
                return self.respond(200, DOCUMENTS[path])
            method = 'GET' if self.command == 'HEAD' else self.command
            match = route(method, path)
            accept = [re.split(r'\s*;\s*', value.strip().lower()) for value in self.headers.get('Accept', '*/*').split(',')]
            selected = next((parts for media in (HAL, 'application/*', '*/*') for parts in accept if parts[0] == media), None)
            if not selected or any(re.fullmatch(r'q=0(?:\.0*)?', part.strip()) for part in selected[1:]):
                raise Rejection(406, 'request.notAcceptable')
            spec, roles = match
            role, actor = self.headers.get('x-evidence-role'), self.headers.get('x-evidence-actor')
            tenant = next((t for t in ('a', 'b') if role and actor == f'fixture-{t}:{role}'), None)
            if tenant is None:
                raise Rejection(401)
            if roles and role not in roles:
                raise Rejection(403)
            if path == '/':
                return self.respond(200, self.discovery(spec, role), HAL, **{'Cache-Control': 'private, no-store'})
            components = path.strip('/').split('/')
            root = '/' + '/'.join(components[:2])
            nested = len(components) > 1
            if nested and db['owners'].get(root) != tenant:
                raise Rejection(404)
            now = timestamp(self.headers.get('x-evidence-asof'))
            actual = db['children'].get(path, path)
            if method == 'GET':
                item = db['records'].get(actual)
                if not nested:
                    data = self.collection(path, spec, role, tenant, now)
                elif item is None:
                    raise Rejection(404)
                else:
                    data = (hal(actual, {'id': item['id']}) if path.endswith('/quotation/commodity-orders')
                            else self.representation(item, role, now))
                declarations = spec['responses']['200']['headers']
                headers = {'Cache-Control': declarations['Cache-Control']['schema']['const']}
                if 'Vary' in declarations:
                    headers['Vary'] = declarations['Vary']['schema']['example']
                if '304' in spec['responses']:
                    tag = '"' + hashlib.sha256(json.dumps(data, sort_keys=True).encode()).hexdigest() + '"'
                    headers['ETag'] = tag
                    matches = [part.strip() for part in self.headers.get('If-Match', '*').split(',')]
                    if tag not in matches and '*' not in matches:
                        raise Rejection(412, 'request.preconditionFailed')
                    validators = [value.strip().removeprefix('W/') for value in self.headers.get('If-None-Match', '').split(',')]
                    if tag in validators or '*' in validators:
                        return self.respond(304, **headers)
                return self.respond(200, data, HAL, **headers)
            body = self.parse_body(spec['requestBody']['content'][JSON]['schema'])
            header = IDEMPOTENCY['headerName']
            parameter = next((p for p in spec.get('parameters', []) if p.get('in') == 'header' and p['name'] == header), None)
            key = self.headers.get(header) if parameter else None
            if parameter and parameter.get('required') and not key:
                raise Rejection(400)
            slot = (actor, path, key) if key else None
            fingerprint = json.dumps(body, sort_keys=True)
            if slot in db['idem']:
                prior, data = db['idem'][slot]
                if prior != fingerprint:
                    raise Rejection(IDEMPOTENCY['payloadMismatchStatus'], 'idempotency.conflict')
                return self.respond(201, data, HAL, Location=data['_links']['self']['href'])
            if path in db['children']:
                raise Rejection(409)
            item = self.command_result(path, root, components, body, now)
            if item is None:
                return  # An injected dependency rejection already sent a response.
            href = item['_links']['self']['href']
            db['records'][href] = item
            db['owners'][href] = tenant
            if nested:
                db['children'][path] = href
            data = self.representation(item, role, now)
            if slot:
                db['idem'][slot] = (fingerprint, data)
            self.respond(201, data, HAL, Location=href)
        except Rejection as exc:
            problem = {'code': exc.code, 'detail': str(exc)}
            if exc.field is not None:
                pointer = '/' + exc.field.replace('~', '~0').replace('/', '~1')
                problem['errors'] = [{'pointer': pointer, 'code': exc.code}]
            self.respond(exc.status, problem)

    def capability_rejected(self, op, role, missing_price=False):
        file = os.environ.get('CAPABILITY_FIXTURE_FILE')
        fail = json.loads(Path(file).read_text()) if file else None
        if not fail or fail['operation'] != op:
            if not missing_price:
                return False
            fail = {'status': 409, 'errorCode': 'QUOTE_EXPIRED', 'retryable': False}
        code = 'capability.rejected'
        self.respond(fail['status'], {'code': code,
                     'detail': 'Dependency rejected the command',
                     'capabilityRef': {'roleRef': role, 'operation': op,
                                       'errorCode': fail['errorCode'], 'retryable': fail['retryable']}})
        return True

    def command_result(self, path, root, parts, body, now):
        db = self.server.db
        children, records = db['children'], db['records']
        def child(path):
            return records.get(children.get(path))
        def required(item):
            if item is None:
                raise Rejection(404)
            return item
        def fresh(item):
            if not window(now, item):
                raise Rejection(409)
        def created(collection, fields, make_links=lambda _path: {}):
            key = unique_id()
            href = f'/{collection}/{key}'
            return hal(href, {'id': key, **fields}, make_links(href))
        def request_fields(hours):
            return {'started_at': now, 'expired_at': timestamp(now, hours)}
        def sign(audit=None):
            terms = {'sku': string(body['sku']), 'quantity': integer(body['quantity'], 1),
                     'unit_price_minor': integer(body['unit_price_minor'])}
            return created('commodity-orders', {**terms, 'signed_at': now,
                           'total_amount_minor': terms['quantity'] * terms['unit_price_minor']},
                           lambda href: {**(audit or {}), **{f'ev:request-{k}': link(f'{href}/{k}') for k in ('payment', 'delivery', 'invoice')}})
        if path == '/inquiries':
            return created('inquiries', {**request_fields(72), 'sku': string(body['sku']), 'quantity': integer(body['quantity'], 1)},
                           lambda href: {'ev:propose-quotation': link(href + '/quotation')})
        if path == '/commodity-orders':
            return sign()
        if parts[0] == 'inquiries':
            inquiry = required(records.get(root))
            if path.endswith('/quotation'):
                fresh(inquiry)
                price = {'cotton-01': 1250}.get(inquiry['sku'])
                if self.capability_rejected('calculate_quote_price', '01627e19-0787-5fac-bfa8-13a251d8c045', price is None):
                    return None
                return created('quotations', {**request_fields(48), 'unit_price_minor': price,
                               'quoted_total_minor': inquiry['quantity'] * price},
                               lambda _: {'ev:rfp': link(root), 'ev:sign-commodity-order': link(path + '/commodity-orders')})
            quote = required(child(root + '/quotation'))
            fresh(quote)
            if integer(body['unit_price_minor']) != quote['unit_price_minor']:
                raise Rejection(409, 'guard.rejected')
            return sign({'ev:proposal': quote['_links']['self']})
        order = required(records.get(root))
        segment = parts[2]
        parent = f'{root}/{segment}'
        paid = child(root + '/payment/confirmation')
        delivered = child(root + '/delivery/confirmation')
        if path == parent:
            if (segment == 'delivery' and not paid) or (segment == 'invoice' and not (paid and delivered)):
                raise Rejection(409)
            return created(f'{segment}-requests', request_fields({'payment': 24, 'delivery': 72, 'invoice': 48}[segment]),
                           lambda _: {'ev:contract': link(root), f'ev:confirm-{segment}': link(path + '/confirmation')})
        request = required(child(parent))
        fresh(request)
        extra = {}
        if segment == 'payment':
            fields = {'paid_minor': order['total_amount_minor'], 'payment_proof_id': string(body['payment_proof_id'])}
            extra = {f'ev:request-{k}': link(f'{root}/{k}') for k in ('delivery', 'invoice')}
        elif segment == 'delivery':
            fields = {'delivered_quantity': integer(body['delivered_quantity']), 'dispatch_note_id': string(body['dispatch_note_id'])}
        else:
            if self.capability_rejected('issue_electronic_invoice', '942e3e12-91ff-5c99-8a5d-9e7ca9e33d77'):
                return None
            if not paid:
                raise Rejection(409)
            fields = {'invoice_number': request['id'], 'invoiced_minor': paid['paid_minor']}
        return created(f'{segment}-confirmations', {'confirmed_at': now, **fields},
                       lambda _: {'ev:contract': link(root), 'ev:request': [link(request['_links']['self']['href'], f'request.{segment}')], **extra})

    def representation(self, item, role, now):
        db = self.server.db
        links = item['_links'].copy()
        own = links['self']['href']
        collection = own.rsplit('/', 1)[0]
        if route('GET', collection):
            links['collection'] = link(collection)
        state = {}
        if own.startswith('/commodity-orders/'):
            links.update({f'ev:child-{k}': link(f'{own}/{k}') for k in ('payment', 'delivery', 'invoice')
                          if f'{own}/{k}' in db['children']})
        if own.startswith('/inquiries/') and own + '/quotation' in db['children']:
            links['ev:proposals'] = link(own + '/quotation', 'proposal.quotation')
        if own.startswith('/quotations/'):
            contract = links['ev:rfp']['href'] + '/quotation/commodity-orders'
            if contract in db['children']:
                links['ev:contracts'] = [link(contract, 'contract.commodity-order')]
        match = re.match(r'^/([^/]+)-requests/', own)
        if match:
            segment = match.group(1)
            contract = links['ev:contract']['href']
            parent = f'{contract}/{segment}/confirmation'
            result = db['children'].get(parent)
            delivered = result and db['records'][result].get('delivered_quantity') == db['records'][contract]['quantity']
            state['requestState'] = 'completed' if segment == 'delivery' and delivered else 'open'
            if result:
                links['ev:result'] = link(result, f'confirmation.{segment}')
                links['ev:confirmations'] = [link(parent, f'confirmation.{segment}')]
        for rel, target in list(links.items()):
            if re.match(r'^ev:(open|propose|sign|request|confirm)-', rel):
                href = target['href']
                command = route('POST', href)
                if not command or role not in command[1] or href in db['children'] or ('expired_at' in item and not window(now, item)):
                    del links[rel]
                else:
                    links[rel] = {**target, 'title': command[0]['summary']}
        return {**item, **state, '_links': links}


if __name__ == '__main__':
    server = ReferenceServer(('127.0.0.1', int(os.environ.get('PORT', '8080'))))
    print(f'http://127.0.0.1:{server.server_port}', flush=True)
    try:
        server.serve_forever()
    finally:
        server.server_close()
