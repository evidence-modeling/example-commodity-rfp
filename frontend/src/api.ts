import type { components, operations } from '../../.evidence/delivery/development/types/api'

export type Root = components['schemas']['ApiRoot']
export type Order = components['schemas']['contract_commodity-order']
export type Orders = {
  total: number
  _embedded: {
    'ev:commodity-orders': (Pick<Order, 'id' | 'sku' | 'quantity' | 'signed_at' | 'total_amount_minor'> & {
      _links: { self: components['schemas']['HALLink'] }
    })[]
  }
  _links: { next?: components['schemas']['HALLink'] }
}
export type SignInput = operations['signContractCommodityOrder']['requestBody']['content']['application/json']
type Problem = components['schemas']['ProblemDetails']

export const roles = [
  { id: '7e478f09-9208-5ddf-92c7-d48551a25827', name: '采购方' },
  { id: '156330a3-78e1-56eb-a7d0-f5a95e2247e2', name: '供货方' },
] as const
export const inquiryRoles = [
  { id: 'afcb98fa-15d1-5ab4-9b33-78b41085755d', name: '采购方' },
  { id: 'bcf7ec24-960e-5c7d-b93e-c00e2744e37b', name: '供货方' },
] as const
export type Role = typeof roles[number] | typeof inquiryRoles[number]

export type Inquiries = components['schemas']['rfp_inquiryCollection']
export type Inquiry = components['schemas']['rfp_inquiry']
export type InquiryInput = operations['openRfpInquiry']['requestBody']['content']['application/json']
export type Quotation = components['schemas']['proposal_quotation']
export type ContractEntry = operations['read-from-proposal.quotationContractCommodityOrder']['responses'][200]['content']['application/hal+json']

// The generated HALLinks index permits both a single link and a link array.
export function links(resource: Inquiry | Quotation, rel: string) {
  const value = resource._links[rel]
  return Array.isArray(value) ? value : value ? [value] : []
}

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

async function send(role: Role, href: string, init: RequestInit = {}) {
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
  return response
}

export async function request<T>(role: Role, href: string, init?: RequestInit): Promise<T> {
  return (await send(role, href, init)).json()
}

function postInit(input: object, key?: string): RequestInit {
  return {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(key ? { 'Idempotency-Key': key } : {}) },
    body: JSON.stringify(input),
    signal: AbortSignal.timeout(15000),
  }
}

export function post<T>(role: Role, href: string, input: object, key?: string) {
  return request<T>(role, href, postInit(input, key))
}

export async function signOrder(role: Role, href: string, input: SignInput, key?: string) {
  const response = await send(role, href, postInit(input, key))
  return response.headers.get('Location')
}
