import type { components } from '../../.evidence/delivery/development/types/api'
import { message, request, RequestProblem, type Order, type Role } from './api'
import { money } from './format'

export const kinds = ['payment', 'delivery', 'invoice'] as const
export type Kind = typeof kinds[number]
export const kindNames = { payment: '付款', delivery: '交付', invoice: '开票' } as const

export type Application = components['schemas'][`request_${Kind}`]
export type Receipt = components['schemas'][`confirmation_${Kind}`]
export type Source = { source: 'direct' } | { source: 'quotation'; quotationId?: string }
type Resource = { _links: components['schemas']['HALLinks'] }

export type Read<T> = { data: T; error?: never } | { data?: never; error: string }
export type Stage = { kind: Kind; application?: Read<Application>; receipt?: Read<Receipt> }

export function href(resource: Resource | undefined, rel: string) {
  const link = resource?._links[rel]
  if (Array.isArray(link)) return link.find(item => !item.templated)?.href
  return link?.templated ? undefined : link?.href
}

export function problemMessage(cause: unknown) {
  if (cause instanceof RequestProblem) {
    switch (cause.problem.status) {
      case 401: return '请重新认证后再试。'
      case 403: return '当前身份无权访问，请核对身份。'
      case 404: return '当前无法访问。'
    }
  }
  return message(cause)
}

export async function read<T>(role: Role, url: string, scope: AbortSignal): Promise<Read<T>> {
  try {
    const signal = AbortSignal.any([scope, AbortSignal.timeout(15000)])
    return { data: await request<T>(role, url, { signal }) }
  } catch (cause) {
    return { error: problemMessage(cause) }
  }
}

export async function readStage(role: Role, order: Order, kind: Kind, signal: AbortSignal): Promise<Stage> {
  const applicationHref = href(order, `ev:child-${kind}`)
  if (!applicationHref) return { kind }
  const application = await read<Application>(role, applicationHref, signal)
  const resultHref = href(application.data, 'ev:result')
  if (!resultHref || signal.aborted) return { kind, application }
  return { kind, application, receipt: await read<Receipt>(role, resultHref, signal) }
}

export function receiptFields(receipt: Receipt) {
  if ('payment_proof_id' in receipt) {
    return [ ['付款凭证编号', receipt.payment_proof_id], ['已付货款', money(receipt.paid_minor)] ]
  }
  if ('dispatch_note_id' in receipt) {
    return [ ['发货单号', receipt.dispatch_note_id], ['交付数量', `${receipt.delivered_quantity} 件`] ]
  }
  const fields = [ ['发票号码', receipt.invoice_number], ['票面金额', money(receipt.invoiced_minor)] ]
  if (receipt.tax_minor !== undefined) fields.push(['税额', money(receipt.tax_minor)])
  return fields
}

// Date.parse handles offsets but truncates fractional seconds past milliseconds.
export function compareTime(a: string, b: string) {
  const precision = (value: string) => (value.match(/\.\d{3}(\d+)/)?.[1] ?? '').replace(/0+$/, '')
  return Date.parse(a) - Date.parse(b) || compareText(precision(a), precision(b))
}

export function compareText(a: string, b: string) {
  return a < b ? -1 : a > b ? 1 : 0
}
