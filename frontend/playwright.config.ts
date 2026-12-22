import { defineConfig } from '@playwright/test'

const baseURL = process.env.E2E_BASE_URL || `http://127.0.0.1:${process.env.RFP_UI_PORT || 5173}`

export default defineConfig({
  testDir: './e2e',
  use: { baseURL, trace: 'retain-on-failure' },
  webServer: process.env.E2E_BASE_URL ? undefined : {
    command: 'npm run dev',
    url: baseURL,
    reuseExistingServer: !process.env.CI && !process.env.API_TARGET,
  },
})
