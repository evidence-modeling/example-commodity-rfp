import { expect, test as base, type Page } from '@playwright/test'

export { expect }

export type ReadFailure = 403 | 404 | 503 | 'net::ERR_CONNECTION_RESET'
const expectedReadFailures = new WeakMap<Page, Map<string, Set<ReadFailure>>>()

export function expectReadFailure(page: Page, path: string, failure: ReadFailure) {
  const urls = expectedReadFailures.get(page) ?? new Map<string, Set<ReadFailure>>()
  const url = new URL(path, page.url()).href
  const failures = urls.get(url) ?? new Set<ReadFailure>()
  failures.add(failure)
  urls.set(url, failures)
  expectedReadFailures.set(page, urls)
}
export const test = base.extend({
  page: async ({ page }, use, info) => {
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => {
      if (message.type() !== 'error') return
      const url = message.location().url
      // Chromium logs the rejected requests that these recovery tests assert explicitly.
      if (info.title.startsWith('Q1-mobile ') && url.endsWith('/quotation') &&
          /^Failed to load resource: .*409\b/.test(message.text())) return
      const failures = expectedReadFailures.get(page)?.get(url)
      if (failures && message.text().startsWith('Failed to load resource: ')) {
        const status = message.text().match(/\bstatus of (403|404|503)\b/)?.[1]
        if (status && failures.delete(Number(status) as ReadFailure)) return
        if (message.text().endsWith('net::ERR_CONNECTION_RESET') && failures.delete('net::ERR_CONNECTION_RESET')) return
      }
      errors.push(`${url}: ${message.text()}`)
    })
    await use(page)
    expect(errors, 'Uncaught exceptions or console errors').toEqual([])
  },
})
