import { expect, test as base, type Page } from '@playwright/test'

export { expect }

const expectedNotFound = new WeakMap<Page, Set<string>>()

export function expectReadNotFound(page: Page, path: string) {
  let urls = expectedNotFound.get(page)
  if (!urls) {
    urls = new Set()
    expectedNotFound.set(page, urls)
  }
  urls.add(new URL(path, page.url()).href)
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
      if (/^Failed to load resource: .*404\b/.test(message.text()) && expectedNotFound.get(page)?.delete(url)) return
      errors.push(`${url}: ${message.text()}`)
    })
    await use(page)
    expect(errors, 'Uncaught exceptions or console errors').toEqual([])
  },
})
