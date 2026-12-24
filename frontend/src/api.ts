import type { components, operations } from '../../.evidence/delivery/development/types/api'

export type Root = components['schemas']['ApiRoot']
type ExactOrderNumbers<T> = {
  [K in keyof T]: K extends 'quantity' | 'unit_price_minor' | 'total_amount_minor' ? T[K] | bigint : T[K]
}
type OrderSummary = ExactOrderNumbers<components['schemas']['contract_commodity-orderSummary']>
export type Orders = Omit<components['schemas']['contract_commodity-orderCollection'], '_embedded'> & {
  _embedded: { 'ev:commodity-orders': OrderSummary[] }
}
export type Order = ExactOrderNumbers<components['schemas']['contract_commodity-order']>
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

export async function request<T>(role: Role, href: string, init: RequestInit = {},
  read: (response: Response) => Promise<T> = response => response.json(),
): Promise<T> {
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
  return read(response)
}

export function requestOrderResource<T extends Order | Orders>(role: Role, href: string, init?: RequestInit) {
  return request<T>(role, href, init, async response => {
    // Match complete JSON strings to skip escaped text in SKUs. Protect long integer
    // fields before JSON.parse can round them, without depending on reviver context.source.
    const exact = (await response.text()).replace(
      /("(?:quantity|unit_price_minor|total_amount_minor)"\s*:\s*)(-?\d{16,})(?=\s*[,}])|"(?:[^"\\]|\\.)*"/g,
      (token, key?: string, integer?: string) => key && integer ? `${key}"${integer}"` : token,
    )
    return JSON.parse(exact, (key, value) =>
      typeof value === 'string' && (key === 'quantity' || key === 'unit_price_minor' || key === 'total_amount_minor')
        ? BigInt(value) : value)
  })
}

export function post<T>(role: Role, href: string, input: object, key?: string) {
  return request<T>(role, href, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(key ? { 'Idempotency-Key': key } : {}) },
    body: JSON.stringify(input),
    signal: AbortSignal.timeout(15000),
  })
}

export function signOrder(role: Role, href: string, input: SignInput, key?: string) {
  return post<Order>(role, href, input, key)
}
