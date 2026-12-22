import type { components, operations } from '../../.evidence/delivery/development/types/api'

export type Root = components['schemas']['ApiRoot']
export type Orders = components['schemas']['contract_commodity-orderCollection']
export type Order = components['schemas']['contract_commodity-order']
export type SignInput = operations['signContractCommodityOrder']['requestBody']['content']['application/json']
type Problem = components['schemas']['ProblemDetails']

export const roles = [
  { id: '7e478f09-9208-5ddf-92c7-d48551a25827', name: '采购方' },
  { id: '156330a3-78e1-56eb-a7d0-f5a95e2247e2', name: '供货方' },
] as const
export type Role = typeof roles[number]

export class RequestProblem extends Error {
  constructor(readonly problem: Problem) {
    super(problem.detail || problem.title)
  }
}

export function message(error: unknown) {
  if (error instanceof RequestProblem) return error.message
  return '暂时无法连接采购服务，请检查网络或稍后重试。'
}

export function apiPath(href: string) {
  const url = new URL(href, window.location.origin)
  return '/api' + url.pathname + url.search
}

export async function request<T>(role: Role, href: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(apiPath(href), {
    cache: 'no-store',
    ...init,
    headers: {
      Accept: 'application/hal+json, application/problem+json',
      'x-evidence-role': role.id,
      'x-evidence-actor': 'fixture-a:' + role.id,
      ...init.headers,
    },
  })
  if (!response.ok) {
    if (response.headers.get('content-type')?.includes('application/problem+json')) {
      throw new RequestProblem(await response.json())
    }
    throw new Error(response.statusText)
  }
  return response.json()
}

export function signOrder(role: Role, href: string, input: SignInput, key: string) {
  return request<Order>(role, href, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Idempotency-Key': key },
    body: JSON.stringify(input),
    signal: AbortSignal.timeout(15000),
  })
}
