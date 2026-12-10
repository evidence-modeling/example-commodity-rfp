"""Loopback-only, in-memory implementation of the commodity RFP contract."""
import hashlib
import json
import os
import re
from datetime import datetime, timedelta, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Lock
from urllib.parse import urlsplit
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


def routes():
    result = {}
    for ref in INDEX['slices']:
        card = read(ref['file'])
        for verb, name in [('post', 'allowedRoles'), ('get', 'readAllowedRoles')]:
            if verb in card['refs']:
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
    def __init__(self, status, code=None, message=None):
        self.status = status
        self.code = code or ERROR[status]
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
    return {**fields, '_links': {'self': link(path),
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
    def do_HEAD(self):
        self.respond(204 if self.path == '/' else 404)

    def do_GET(self):
        with self.server.ledger_lock:
            self.handle_command()

    def do_POST(self):
        # Keep singleton writes and idempotency replay atomic even when the
        # runner opens several connections for a concurrency check.
        with self.server.ledger_lock:
            self.handle_command()

    def log_message(self, *_args):
        pass

    def respond(self, status, body=None, content=JSON, **headers):
        data = b'' if body is None else json.dumps(body, ensure_ascii=False).encode('utf8')
        self.send_response(status)
        if body is not None:
            self.send_header('Content-Type', content)
        if status not in (204, 304):
            self.send_header('Content-Length', str(len(data)))
        for name, value in headers.items():
            self.send_header(name, value)
        self.end_headers()
        if data:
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
        if data.keys() - schema.get('properties', {}).keys():
            raise Rejection(422, 'input.forbiddenField')
        if set(schema.get('required', [])) - data.keys():
            raise Rejection(422)
        return data

    def handle_command(self):
        db = self.server.db
        path = urlsplit(self.path).path
        try:
            if path == '/':
                return self.respond(200, {'ok': True, 'service': 'commodity-rfp-python'})
            if path == '/__reset' and self.command == 'POST':
                for table in db.values():
                    table.clear()
                return self.respond(200, {'ok': True})
            match = route(self.command, path)
            if match is None:
                raise Rejection(404)
            spec, roles = match
            role, actor = self.headers.get('x-evidence-role'), self.headers.get('x-evidence-actor')
            tenant = next((t for t in ('a', 'b') if role and actor == f'fixture-{t}:{role}'), None)
            if tenant is None:
                raise Rejection(401)
            if roles and role not in roles:
                raise Rejection(403)
            components = path.strip('/').split('/')
            root = '/' + '/'.join(components[:2])
            nested = len(components) > 1
            if nested and db['owners'].get(root) != tenant:
                raise Rejection(404)
            now = timestamp(self.headers.get('x-evidence-asof'))
            actual = db['children'].get(path, path)
            if self.command == 'GET':
                item = db['records'].get(actual)
                if item is None:
                    raise Rejection(404)
                data = (hal(actual, {'id': item['id']}) if path.endswith('/quotation/commodity-orders')
                        else self.representation(item, role, now))
                declarations = spec['responses']['200']['headers']
                headers = {'Cache-Control': declarations['Cache-Control']['schema']['const']}
                if 'Vary' in declarations:
                    headers['Vary'] = declarations['Vary']['schema']['example']
                if '304' in spec['responses']:
                    tag = '"' + hashlib.sha256(json.dumps(data, sort_keys=True).encode()).hexdigest() + '"'
                    headers['ETag'] = tag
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
            self.respond(exc.status, {'error': exc.code, 'code': exc.code, 'message': str(exc)})

    def capability_rejected(self, op, role, missing_price=False):
        file = os.environ.get('CAPABILITY_FIXTURE_FILE')
        fail = json.loads(Path(file).read_text()) if file else None
        if not fail or fail['operation'] != op:
            if not missing_price:
                return False
            fail = {'status': 409, 'errorCode': 'QUOTE_EXPIRED', 'retryable': False}
        code = 'capability.rejected'
        self.respond(fail['status'], {'code': code, 'error': code,
                     'message': 'Dependency rejected the command',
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
        def sign(terms, audit=None):
            return created('commodity-orders', {**terms, 'signed_at': now,
                           'total_amount_minor': terms['quantity'] * terms['unit_price_minor']},
                           lambda href: {**(audit or {}), **{f'ev:request-{k}': link(f'{href}/{k}') for k in ('payment', 'delivery', 'invoice')}})
        if path == '/inquiries':
            return created('inquiries', {**request_fields(72), 'sku': string(body['sku']), 'quantity': integer(body['quantity'], 1)},
                           lambda href: {'ev:propose-quotation': link(href + '/quotation')})
        if path == '/commodity-orders':
            return sign({'sku': string(body['sku']), 'quantity': integer(body['quantity'], 1), 'unit_price_minor': integer(body['unit_price_minor'])})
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
            return sign({'sku': inquiry['sku'], 'quantity': inquiry['quantity'], 'unit_price_minor': quote['unit_price_minor']},
                        {'ev:proposal': quote['_links']['self']})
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
        return {**item, **state, '_links': links}


if __name__ == '__main__':
    server = ReferenceServer(('127.0.0.1', int(os.environ.get('PORT', '8080'))))
    print(f'http://127.0.0.1:{server.server_port}', flush=True)
    try:
        server.serve_forever()
    finally:
        server.server_close()
