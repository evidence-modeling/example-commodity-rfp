import { http } from 'msw';

// This module also ships verbatim in handlers.ts. Keep it self-contained
// and portable between browser workers, Node and downstream TS projects.
interface Exchange {
  roleRef: string;
  actorSlot: string;
  request: {
    method: string;
    path: string;
    headers: Record<string, string>;
    body?: unknown;
  };
  response: {
    status: number;
    headers: Record<string, string>;
    body?: unknown;
  };
}

interface ReplayStep extends Exchange {
  occurrenceId: string;
  asOf: string;
  omitAuth?: boolean;
  idempotencyHeader?: string;
  initial?: Exchange;
  readbacks?: readonly Exchange[];
}

interface ReplayScenarios {
  kind: string;
  data: {
    flows: readonly { flowId: string; steps: readonly ReplayStep[] }[];
    unsupported: readonly { flowId: string; reason: string }[];
  };
}

interface PreparedStep {
  step: ReplayStep;
  path: string;
  keyHeader: string | undefined;
  expectedKey: string | null;
  reads: Map<string, Exchange[]>;
}

interface Session {
  next: number;
  keys: Map<string, string>;
  used: Set<string>;
  reads: Map<string, readonly Exchange[]>;
}

function route(path: string): string {
  const url = new URL(path, 'http://localhost');
  // Preserve the order and multiplicity of values of the same parameter.
  url.searchParams.sort();
  return url.pathname + url.search;
}

function equalJson(left: unknown, right: unknown): boolean {
  if (left === right) return true;
  if (!left || !right || typeof left !== 'object' || typeof right !== 'object')
    return false;
  if (Array.isArray(left) !== Array.isArray(right)) return false;
  const keys = Object.keys(left);
  return (
    keys.length === Object.keys(right).length &&
    keys.every(
      (key) =>
        Object.prototype.hasOwnProperty.call(right, key) &&
        equalJson(
          (left as Record<string, unknown>)[key],
          (right as Record<string, unknown>)[key],
        ),
    )
  );
}

function reply(
  status: number,
  body?: unknown,
  headers?: Record<string, string>,
) {
  return {
    status,
    headers: {
      ...headers,
      'Cache-Control': 'no-store',
      'X-Evidence-Mock': '1',
    },
    body: JSON.stringify(body),
  };
}

const sessionName = /^[A-Za-z0-9._-]{1,128}$/;
const forbiddenHeader =
  /(?:^|-)(?:authorization|cookie|api-key|apikey|auth|token|secret|password|callback|webhook)(?:-|$)/i;

function createReplay(
  scenarios: ReplayScenarios,
  flowId: string,
  defaultSession?: string,
) {
  if (scenarios.kind !== 'DevelopmentScenarios')
    throw new Error('Expected DevelopmentScenarios. Run evidence export.');
  if (defaultSession !== undefined && !sessionName.test(defaultSession))
    throw new Error('Invalid development session');
  const gap = scenarios.data.unsupported.find((item) => item.flowId === flowId);
  if (gap) throw new Error(`Unsupported mock flow ${flowId}: ${gap.reason}`);
  const flows = scenarios.data.flows.filter((flow) => flow.flowId === flowId);
  if (!flows.length) throw new Error(`Unknown mock flow ${flowId}`);
  if (flows.length !== 1) throw new Error(`Ambiguous mock flow ${flowId}`);
  // Prerequisites are already expanded in this flow's ordered steps.
  const steps = flows[0]!.steps;
  if (!steps.length) throw new Error(`Empty mock flow ${flowId}`);
  const ids = new Set<string>();
  const keyHeaders = new Set(['idempotency-key']);
  function prepare(step: ReplayStep) {
    const keyHeader = step.idempotencyHeader?.toLowerCase();
    const expectedKey = keyHeader
      ? new Headers(step.request.headers).get(keyHeader)
      : null;
    if (keyHeader) {
      if (!expectedKey)
        throw new Error(`Missing scenario key for ${step.occurrenceId}`);
      keyHeaders.add(keyHeader);
    }
    const reads = new Map<string, Exchange[]>();
    for (const read of step.readbacks ?? []) {
      const path = route(read.request.path);
      const group = reads.get(path) ?? [];
      group.push(read);
      reads.set(path, group);
    }
    return {
      step,
      path: route(step.request.path),
      reads,
      keyHeader,
      expectedKey,
    };
  }
  const sequence: PreparedStep[] = [];
  for (const step of steps) {
    if (ids.has(step.occurrenceId))
      throw new Error(`Ambiguous occurrence ${step.occurrenceId} in ${flowId}`);
    ids.add(step.occurrenceId);
    // One conditional GET or idempotency probe spans two HTTP exchanges.
    if (step.initial)
      sequence.push(prepare({ ...step, ...step.initial, readbacks: [] }));
    sequence.push(prepare(step));
  }
  const sessions = new Map<string, Session>();

  function reset(session = defaultSession) {
    if (!session || !sessionName.test(session))
      throw new Error('Invalid development session');
    sessions.delete(session);
  }

  function diagnose(message: string, step?: ReplayStep) {
    return reply(
      400,
      { diagnostic: message, flowId, occurrenceId: step?.occurrenceId },
      { 'Content-Type': 'application/json' },
    );
  }

  function respond(
    method: string,
    path: string,
    headers: Headers,
    text: string,
  ) {
    let forbidden = false;
    headers.forEach((_, name) => {
      if (forbiddenHeader.test(name)) forbidden = true;
    });
    if (forbidden) return diagnose('Credentials and callbacks are forbidden');
    if (!path.startsWith('/') || /^\/[/\\]|#/.test(path))
      return diagnose('Expected a local API path');
    const name = headers.get('X-Evidence-Session') ?? defaultSession;
    if (!name || !sessionName.test(name))
      return diagnose('Missing or invalid X-Evidence-Session');
    if (method === 'POST' && path === '/__evidence/reset' && !text) {
      reset(name);
      return reply(204);
    }
    const session = sessions.get(name);
    const current = sequence[session?.next ?? 0];
    const step = current?.step;
    let body: unknown;
    if (text) {
      try {
        body = JSON.parse(text);
      } catch {
        return diagnose('Invalid JSON request body', step);
      }
    }
    const target = route(path);
    const role = headers.get('X-Evidence-Role');
    const actor = headers.get('X-Evidence-Actor') ?? 'primary';
    const clock = headers.get('X-Evidence-AsOf');
    const mismatch = (item: Exchange, planned?: ReplayStep) => {
      if (role !== (planned?.omitAuth ? null : item.roleRef || null))
        return 'Unexpected X-Evidence-Role';
      if (actor !== item.actorSlot) return 'Unexpected X-Evidence-Actor';
      if (clock !== null && clock !== planned?.asOf)
        return 'Unexpected virtual clock';
      if (method !== item.request.method.toUpperCase())
        return 'Unexpected HTTP method';
      const keyHeader = planned && current?.keyHeader;
      for (const header of keyHeaders) {
        if (headers.has(header) && header !== keyHeader)
          return 'Unexpected idempotency key';
      }
      for (const condition of ['if-match', 'if-none-match']) {
        if (
          headers.has(condition) &&
          !new Headers(item.request.headers).has(condition)
        )
          return 'Unexpected conditional request';
      }
      for (const [header, expected] of Object.entries(item.request.headers)) {
        const actual = headers.get(header);
        const lower = header.toLowerCase();
        if (lower === keyHeader) {
          const bound = session?.keys.get(expected);
          if (
            !actual ||
            actual.includes(',') ||
            (bound ? bound !== actual : session?.used.has(actual))
          )
            return 'Missing, ambiguous or conflicting idempotency key';
        } else if (lower === 'content-type') {
          if (
            actual?.split(';', 1)[0]?.trim().toLowerCase() !==
            expected.toLowerCase()
          )
            return 'Unexpected Content-Type';
        } else if (actual !== expected) return `Unexpected ${header} header`;
      }
      if (!equalJson(body, item.request.body)) return 'Unexpected request body';
      return undefined;
    };

    const error = !current
      ? 'Flow complete. Reset this session to replay it.'
      : target !== current.path
        ? 'Unexpected path, query or step order'
        : mismatch(current.step, current.step);
    if (error) {
      const reads = session?.reads.get(target);
      if (method === 'GET' && reads) {
        const candidates = reads.filter((read) => !mismatch(read));
        if (candidates.length > 1) return diagnose('Ambiguous readback', step);
        const response = candidates[0]?.response;
        if (response)
          return reply(response.status, response.body, response.headers);
      }
      return diagnose(error, step);
    }

    // Only matching planned requests consume a step or bind a key. A
    // declared business rejection is itself one such planned request.
    const state = session ?? {
      next: 0,
      keys: new Map<string, string>(),
      used: new Set<string>(),
      reads: new Map<string, Exchange[]>(),
    };
    const { step: matched, keyHeader, expectedKey, reads } = current!;
    const { response } = matched;
    if (keyHeader && expectedKey) {
      const actual = headers.get(keyHeader)!;
      state.keys.set(expectedKey, actual);
      state.used.add(actual);
    }
    if (method === 'DELETE' && response.status === 204)
      state.reads.delete(target);
    for (const [resource, group] of reads) state.reads.set(resource, group);
    state.next++;
    if (!session) sessions.set(name, state);
    return reply(response.status, response.body, response.headers);
  }

  return { respond, reset };
}

interface HandlerOptions {
  scenarios: ReplayScenarios;
  baseUrl: string;
  flowId: string;
  session: string;
}

export function handlersFor({ scenarios, baseUrl, flowId, session }: HandlerOptions) {
  const base = new URL(baseUrl);
  if (!/^https?:$/.test(base.protocol) || base.username || base.password ||
      base.search || base.hash)
    throw new Error('Expected an HTTP API base URL without credentials, query or fragment');
  if (!session) throw new Error('Expected a development session');
  const prefix = base.pathname.replace(/\/$/, '');
  const escaped = (base.origin + prefix).replace(/[.*+?^$()|[\]{}\\]/g, '\\$&');
  const replay = createReplay(scenarios, flowId, session);
  const handler = http.all(new RegExp('^' + escaped + '(?:/|$)'), async ({ request }) => {
    const url = new URL(request.url);
    const path = (url.pathname.slice(prefix.length) || '/') + url.search;
    const result = replay.respond(request.method, path, request.headers, await request.text());
    return new Response(result.body, result);
  });
  return Object.assign([handler], { reset: replay.reset });
}

export function reset(handlers: { reset(session?: string): void }, session?: string) {
  handlers.reset(session);
}
