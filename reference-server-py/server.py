"""Loopback-only, in-memory implementation of the commodity RFP contract."""
import hashlib
import base64
import json
import math
import os
import re
from datetime import datetime, timedelta, timezone
from decimal import Decimal
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Lock
from urllib.parse import parse_qs, unquote, urlsplit
from urllib.parse import quote as url_quote
from uuid import uuid4


ROOT = Path(__file__).resolve().parent.parent
HAL = 'application/hal+json'
JSON = 'application/json'
ERROR = {400: 'request.malformed', 401: 'auth.unauthenticated', 403: 'role.forbidden',
         404: 'resource.missing', 409: 'state.conflict', 422: 'input.invalid'}


def read(file):
    return json.loads((ROOT / file).read_text(encoding='utf8'))


def is_owned_contract(value, kind):
    return (isinstance(value, dict) and value.get('kind') == kind
            and set(value) == {'kind', 'source', 'data'})


def canonical_json(value):
    if isinstance(value, list):
        return '[' + ','.join(map(canonical_json, value)) + ']'
    if isinstance(value, dict):
        # The producer sorts object keys by UTF-16 code units.
        keys = sorted(value, key=lambda key: key.encode('utf-16-be', 'surrogatepass'))
        return '{' + ','.join(canonical_json(key) + ':' + canonical_json(value[key])
                              for key in keys) + '}'
    if isinstance(value, str):
        return re.sub(r'[\ud800-\udfff]', lambda match: f'\\u{ord(match[0]):04x}',
                      json.dumps(value, ensure_ascii=False))
    if type(value) in (int, float):
        number = float(value)
        if not math.isfinite(number):
            raise ValueError('AcceptancePlan canonical JSON requires finite numbers')
        if number == 0:
            return '0'
        # Use the shortest round-trip digits with ECMAScript's notation thresholds.
        shortest = repr(number)
        coefficient, _, exponent = shortest.partition('e')
        if not exponent:
            return coefficient.removesuffix('.0')
        if 1e-6 <= abs(number) < 1e21:
            return format(Decimal(shortest), 'f')
        return f'{coefficient}e{int(exponent):+d}'
    return json.dumps(value)


def execution_policy(manifest):
    plan = read('.evidence/acceptance/evidence-acceptance.json')
    data = plan.get('data', {})
    flows = data.get('flows')
    if (not is_owned_contract(plan, 'AcceptancePlan')
            or not isinstance(flows, list) or not flows):
        raise ValueError('Expected current AcceptancePlan with nonempty data.flows')
    if 'exampleValues' in data or not isinstance(data.get('examples'), dict):
        raise ValueError('Expected data.examples, run a full evidence export')

    def text(value):
        return isinstance(value, str) and bool(value.strip())

    source = plan.get('source')
    if (not isinstance(source, dict)
            or any(not text(source.get(key)) for key in ('kind', 'modelId', 'modelDigest', 'policyDigest'))
            or canonical_json(source) != canonical_json(manifest.get('source'))):
        raise ValueError('AcceptancePlan source identity differs from ImplementationManifest')
    digest = hashlib.sha256((canonical_json(plan) + '\n').encode('utf8')).hexdigest()
    if 'sha256:' + digest != manifest['data'].get('planDigest'):
        raise ValueError('AcceptancePlan plan digest differs from ImplementationManifest')

    execution = data.get('execution', {})
    auth, acceptance = execution.get('auth', {}), execution.get('acceptance', {})
    idem = data.get('routePolicy', {}).get('idempotency', {})
    if (auth.get('scheme') != 'header' or not text(auth.get('roleHeader'))
            or not text(auth.get('actorHeader')) or 'clockHeader' not in acceptance
            or (acceptance['clockHeader'] is not None and not text(acceptance['clockHeader']))
            or acceptance.get('ownership', {}).get('rejectionStatus') not in (403, 404)
            or not text(idem.get('headerName')) or type(idem.get('payloadMismatchStatus')) is not int):
        raise ValueError('AcceptancePlan requires resolved header, clock, ownership and idempotency policies')
    for flow in flows:
        steps = flow.get('steps')
        if not isinstance(steps, list) or not steps:
            raise ValueError(f'AcceptancePlan flow {flow.get("id")} must have complete steps')
        for step in steps:
            if (not isinstance(step, dict) or not text(step.get('actingRoleRef'))
                    or not text(step.get('route', {}).get('id')) or not text(step.get('occurrenceId'))
                    or step.get('actorSlot', 'primary') not in ('primary', 'foreign')):
                raise ValueError(f'AcceptancePlan flow {flow.get("id")} has an invalid step or identity slot')
    return auth, acceptance, idem


MANIFEST = read('.evidence/delivery/implementation/manifest.json')
INDEX = MANIFEST.get('data', {})
if (not is_owned_contract(MANIFEST, 'ImplementationManifest')
        or 'sliceVersion' in INDEX
        or INDEX.get('fileBase') != 'implementation-root' or INDEX.get('openApiBase') != 'release-root'
        or INDEX.get('openApi', {}).get('file') != 'openapi.json'
        or INDEX.get('shared', {}).get('domainResources', {}).get('file') != 'domain-resources.json'):
    raise ValueError('Expected current ImplementationManifest with published OpenAPI and domain resources')
AUTH, ACCEPTANCE, IDEMPOTENCY = execution_policy(MANIFEST)


def published(file, digest):
    data = (ROOT / '.evidence/delivery' / file).read_bytes()
    if 'sha256:' + hashlib.sha256(data).hexdigest() != digest:
        raise ValueError(f'Published asset digest differs: {file}')
    return json.loads(data)


SPEC = published('release/openapi.json', INDEX['openApi']['byteDigest'])
if not re.fullmatch(r'3\.1\.\d+', SPEC.get('openapi', '')):
    raise ValueError('Expected a single OpenAPI 3.1 document')
RESOURCES = published('implementation/domain-resources.json', INDEX['shared']['domainResources']['byteDigest'])
if (not is_owned_contract(RESOURCES, 'ImplementationDomainResources')
        or RESOURCES['source']['planDigest'] != INDEX['planDigest']
        or any(RESOURCES['source'][key] != MANIFEST['source'][key]
               for key in ('modelId', 'modelDigest', 'policyDigest'))
        or not isinstance(RESOURCES['data']['reads'], list) or not isinstance(RESOURCES['data']['seeds'], list)):
    raise ValueError('Expected matching current ImplementationDomainResources')


def pointer_parts(pointer):
    if not pointer.startswith('#/'):
        raise ValueError(f'Expected a local OpenAPI reference: {pointer}')
    parts = [unquote(part, errors='strict') for part in pointer[2:].split('/')]
    if any(re.search(r'~(?![01])', part) for part in parts):
        raise ValueError(f'Invalid OpenAPI pointer: {pointer}')
    return [part.replace('~1', '/').replace('~0', '~') for part in parts]


def resolve(value, seen=frozenset()):
    if not isinstance(value, dict) or '$ref' not in value:
        return value
    reference = value['$ref']
    if reference in seen:
        raise ValueError(f'Cyclic OpenAPI reference: {reference}')
    target = SPEC
    for part in pointer_parts(reference):
        target = target[int(part) if isinstance(target, list) else part]
    resolved = resolve(target, seen | {reference})
    siblings = {key: item for key, item in value.items() if key != '$ref'}
    return {**resolved, **siblings} if siblings else resolved


def routes():
    paths = {path: resolve(item) for path, item in SPEC['paths'].items()}
    by_route, by_address, operation_ids = {}, {}, set()
    context_kinds = {context['id']: context['kind'] for context in INDEX['contexts']}

    def register(address, slice_key, context_ref, roles):
        verb, path = address['method'].lower(), address['path']
        route_id, operation_id = address['routeId'], address['operationId']
        spec = resolve(paths.get(path, {}).get(verb))
        if (pointer_parts(address['pointer']) != ['paths', path, verb]
                or not spec or spec.get('operationId') != operation_id
                or route_id in by_route or operation_id in operation_ids or (verb, path) in by_address):
            raise ValueError(f'Invalid OpenAPI operation binding: {route_id} {verb} {path}')
        operation = {**address, 'spec': spec, 'sliceKey': slice_key, 'contextRef': context_ref, 'roles': roles}
        by_route[route_id] = by_address[verb, path] = operation
        operation_ids.add(operation_id)

    for card in INDEX['slices']:
        if card['contextRef'] not in context_kinds:
            raise ValueError(f'Unknown context for {card["sliceKey"]}')
        for address in card['operations']:
            if not isinstance(address.get('allowedRoles'), list):
                raise ValueError(f'Missing role policy for {address["routeId"]}')
            register(address, card['sliceKey'], card['contextRef'], address['allowedRoles'])
    for address in INDEX['excludedOperations']:
        if address['method'] != 'GET' or address['path'] != '/':
            raise ValueError(f'Unexpected excluded operation: {address["routeId"]}')
        register(address, None, None, [])
    for path, methods in paths.items():
        for verb in ('get', 'post', 'patch', 'put', 'delete'):
            if verb in methods and (verb, path) not in by_address:
                raise ValueError(f'Missing implementation operation: {verb} {path}')
    domain_reads = set()
    for read_policy in RESOURCES['data']['reads']:
        route_id = read_policy['routeId']
        operation = by_route.get(route_id)
        if (not operation or operation['method'] != 'GET' or route_id in domain_reads
                or any(operation[key] != read_policy[key] for key in ('operationId', 'pointer', 'sliceKey'))
                or not isinstance(read_policy['allowedRoles'], list)):
            raise ValueError(f'Invalid domain read binding: {route_id}')
        domain_reads.add(route_id)
        operation['roles'] = read_policy['allowedRoles']
    for operation in by_route.values():
        if (operation['method'] == 'GET' and context_kinds.get(operation['contextRef']) == 'domain'
                and operation['routeId'] not in domain_reads):
            raise ValueError(f'Missing domain read policy: {operation["routeId"]}')
        spec = operation['spec']
        parameters = [resolve(item) for item in spec.get('parameters', [])]
        if operation['method'] == 'GET':
            limit = next((item for item in parameters if item['name'] == 'limit'), None)
            if limit:
                response = resolve(spec['responses']['200'])
                collection = resolve(response['content'][HAL]['schema'])
                rel, array = next(iter(collection['properties']['_embedded']['properties'].items()))
                fields = resolve(resolve(array)['items'])['properties']
                operation['collection'] = (resolve(limit['schema']), rel, fields)
        if operation['method'] == 'POST':
            detail = by_route.get(operation.get('canonicalReadRouteId'))
            if (not detail or detail['method'] != 'GET' or detail['entityRef'] != operation['entityRef']
                    or len(re.findall(r'\{[^}]+\}', detail['path'])) != 1):
                raise ValueError(f'Invalid canonical detail GET for {operation["operationId"]}')
            operation['canonicalReadPath'] = detail['path']
            operation['requestSchema'] = resolve(resolve(spec['requestBody'])['content'][JSON]['schema'])
            operation['idempotency'] = next((item for item in parameters if item.get('in') == 'header'
                                             and item['name'] == IDEMPOTENCY['headerName']), None)

    templates = [(verb.upper(), re.compile(''.join('([^/]+)' if index % 2 else re.escape(part)
                  for index, part in enumerate(re.split(r'(\{[^}]+\})', path)))), operation)
                 for (verb, path), operation in by_address.items() if '{' in path]
    return by_address, templates


ADDRESSES, TEMPLATES = routes()


def route(method, path):
    exact = ADDRESSES.get((method.lower(), path))
    return exact or next((operation for verb, pattern, operation in TEMPLATES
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
        links = resolve(resolve(spec['responses']['200'])['content'][HAL]['example'])['_links']
        def visible(rel, target):
            if not rel.startswith('ev:'):
                return True
            path = target['href']
            command = route('GET' if rel == 'ev:' + path[1:] else 'POST', path)
            return command and (not command['roles'] or role in command['roles'])
        return {'_links': {rel: target for rel, target in links.items() if visible(rel, target)}}

    def collection(self, path, contract, role, tenant, now):
        query = parse_qs(urlsplit(self.path).query, keep_blank_values=True)
        limits, rel, fields = contract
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
            document = path == '/openapi.json'
            self.allowed = ['GET', 'HEAD'] if route('GET', path) or document else []
            if route('POST', path):
                self.allowed.append('POST')
            if not self.allowed:
                raise Rejection(404, 'route.missing')
            self.allowed.append('OPTIONS')
            if self.command not in self.allowed:
                raise Rejection(405, 'route.methodNotAllowed')
            if self.command == 'OPTIONS':
                return self.respond(204)
            if document:
                return self.respond(200, SPEC)
            method = 'GET' if self.command == 'HEAD' else self.command
            match = route(method, path)
            accept = [re.split(r'\s*;\s*', value.strip().lower()) for value in self.headers.get('Accept', '*/*').split(',')]
            selected = next((parts for media in (HAL, 'application/*', '*/*') for parts in accept if parts[0] == media), None)
            if not selected or any(re.fullmatch(r'q=0(?:\.0*)?', part.strip()) for part in selected[1:]):
                raise Rejection(406, 'request.notAcceptable')
            spec, roles = match['spec'], match['roles']
            role = self.headers.get(AUTH['roleHeader'])
            actor = self.headers.get(AUTH['actorHeader'])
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
                raise Rejection(ACCEPTANCE['ownership']['rejectionStatus'])
            clock_header = ACCEPTANCE['clockHeader']
            now = timestamp(self.headers.get(clock_header) if clock_header is not None else None)
            actual = db['children'].get(path, path)
            if method == 'GET':
                item = db['records'].get(actual)
                if 'collection' in match:
                    data = self.collection(path, match['collection'], role, tenant, now)
                elif item is None:
                    raise Rejection(404)
                else:
                    data = (hal(actual, {'id': item['id']}) if path.endswith('/quotation/commodity-orders')
                            else self.representation(item, role, now))
                declarations = resolve(spec['responses']['200'])['headers']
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
            body = self.parse_body(match['requestSchema'])
            parameter = match['idempotency']
            key = self.headers.get(IDEMPOTENCY['headerName']) if parameter else None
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
            item = self.command_result(path, root, components, body, now, match['canonicalReadPath'])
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

    def command_result(self, path, root, parts, body, now, canonical_path):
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
        def created(fields, make_links=lambda _path: {}):
            key = unique_id()
            href = re.sub(r'\{[^}]+\}', url_quote(key, safe=''), canonical_path)
            return hal(href, {'id': key, **fields}, make_links(href))
        def request_fields(hours):
            return {'started_at': now, 'expired_at': timestamp(now, hours)}
        def sign(audit=None):
            terms = {'sku': string(body['sku']), 'quantity': integer(body['quantity'], 1),
                     'unit_price_minor': integer(body['unit_price_minor'])}
            return created({**terms, 'signed_at': now,
                           'total_amount_minor': terms['quantity'] * terms['unit_price_minor']},
                           lambda href: {**(audit or {}), **{f'ev:request-{k}': link(f'{href}/{k}') for k in ('payment', 'delivery', 'invoice')}})
        if path == '/inquiries':
            return created({**request_fields(72), 'sku': string(body['sku']), 'quantity': integer(body['quantity'], 1)},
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
                return created({**request_fields(48), 'unit_price_minor': price,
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
            return created(request_fields({'payment': 24, 'delivery': 72, 'invoice': 48}[segment]),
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
        return created({'confirmed_at': now, **fields},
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
                if not command or role not in command['roles'] or href in db['children'] or ('expired_at' in item and not window(now, item)):
                    del links[rel]
                else:
                    links[rel] = {**target, 'title': command['spec']['summary']}
        return {**item, **state, '_links': links}


if __name__ == '__main__':
    server = ReferenceServer(('127.0.0.1', int(os.environ.get('PORT', '8080'))))
    print(f'http://127.0.0.1:{server.server_port}', flush=True)
    try:
        server.serve_forever()
    finally:
        server.server_close()
