import { expect, test as base } from '@playwright/test'

export { expect }
export const test = base.extend({
  page: async ({ page }, use, info) => {
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => {
      if (message.type() !== 'error') return
      const url = message.location().url
      // Chromium logs the rejected request that this recovery test asserts explicitly.
      if (info.title.startsWith('Q1-mobile ') && url.endsWith('/quotation') &&
          /^Failed to load resource: .*409\b/.test(message.text())) return
      errors.push(`${url}: ${message.text()}`)
    })
    await use(page)
    expect(errors, 'Uncaught exceptions or console errors').toEqual([])
  },
})
