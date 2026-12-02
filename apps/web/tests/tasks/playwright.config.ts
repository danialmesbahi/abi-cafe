import { defineConfig, devices } from '@playwright/test'
import { requireTestCluster } from './environment'

requireTestCluster()
const port = Number(process.env.ABI_TASK_QA_PORT)
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error('Dedicated test port required')
const baseURL = 'http://127.0.0.1:' + port
export default defineConfig({
  testDir: '.', testMatch: 'mobile.spec.ts', workers: 1, retries: 0,
  outputDir: '../../test-results/tasks', timeout: 90_000, expect: { timeout: 12_000 },
  use: { ...devices['iPhone 14'], baseURL, actionTimeout: 12_000, locale: 'fa-IR', contextOptions: { reducedMotion: 'reduce', serviceWorkers: 'block' } },
  webServer: {
    cwd: process.cwd(), command: 'npm run dev -- --hostname 127.0.0.1 --port ' + port,
    url: baseURL + '/counter/login', reuseExistingServer: false, timeout: 120_000,
    env: { NEXT_PUBLIC_SITE_URL: baseURL, PAYLOAD_MIGRATING: 'true' },
  },
})
