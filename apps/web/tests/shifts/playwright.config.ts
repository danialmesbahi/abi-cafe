import { defineConfig } from '@playwright/test'
import { requireShiftTestDatabase } from './environment'

requireShiftTestDatabase()
const baseURL = process.env.NEXT_PUBLIC_SITE_URL!
const address = new URL(baseURL)
if (address.hostname !== '127.0.0.1' || Number(address.port) < 10000) throw Error('Dedicated loopback port required')
export default defineConfig({
  webServer: { command: 'node ../../node_modules/next/dist/bin/next dev --hostname 127.0.0.1 --port ' + address.port,
    cwd: process.cwd(), url: baseURL + '/counter/login', timeout: 150_000, reuseExistingServer: false },
  testDir: '.', testMatch: ['room.spec.ts', 'attendance-access.spec.ts', 'attendance-room.spec.ts'], workers: 1, retries: 0,
  timeout: 150_000, expect: { timeout: 15_000 }, outputDir: '../../test-results/shift-browser',
  use: { baseURL, actionTimeout: 12_000, locale: 'fa-IR', timezoneId: 'Asia/Tehran', contextOptions: { reducedMotion: 'reduce', serviceWorkers: 'block' } },
  projects: [320, 390, 1280].map(width => ({ name: String(width), use: {
    browserName: 'chromium', viewport: { width, height: 850 }, hasTouch: width < 700, isMobile: width < 700,
  } })),
})
