import 'dotenv/config'
import { defineConfig, devices } from '@playwright/test'

const baseURL = process.env.E2E_BASE_URL || 'http://localhost:3000'

/**
 * E2E runs against a running app (dev or `next start`). Set E2E_BASE_URL to test a
 * deployed build. Chromium gets a fake microphone so the voice flow is fully exercised.
 */
export default defineConfig({
  testDir: './tests/e2e',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list']],
  use: {
    baseURL,
    locale: 'fa-IR',
    trace: 'retain-on-failure',
    launchOptions: { args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] },
  },
  projects: [
    { name: 'mobile', use: { ...devices['Pixel 7'] }, testIgnore: /desktop|seo|counter/ },
    // Real WebKit, iPhone profile: Safari is the phone browser most guests will scan the QR with.
    { name: 'iphone', use: { ...devices['iPhone 14'] }, testMatch: /menu|safari|counter/ },
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1360, height: 900 } }, testMatch: /desktop|seo|a11y|music/ },
  ],
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : [
        { command: 'npm run dev', url: baseURL, reuseExistingServer: true, timeout: 180_000 },
        // the game server («بازی‌های آبی»), for games.spec.ts
        { command: 'npx tsx ../games/src/index.ts', url: 'http://localhost:2567/health', reuseExistingServer: true, timeout: 60_000 },
      ],
})
