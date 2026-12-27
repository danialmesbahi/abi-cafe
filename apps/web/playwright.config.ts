import 'dotenv/config'
import { defineConfig, devices } from '@playwright/test'

const baseURL = process.env.E2E_BASE_URL || 'http://localhost:3000'

/** Chromium only: a fake microphone (the voice flow) and sound that may start on its own (the gramophone). */
const chromium = { args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] }

/**
 * E2E runs against a running app (dev or `next start`). Set E2E_BASE_URL to test a
 * deployed build.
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
  },
  projects: [
    { name: 'mobile', use: { ...devices['Pixel 7'], launchOptions: chromium }, testIgnore: /desktop|seo|counter/ },
    // Real WebKit, iPhone profile: Safari is the phone browser most guests will scan the QR with.
    // (WebKit refuses Chromium's switches, so they stay on the Chromium projects.)
    { name: 'iphone', use: { ...devices['iPhone 14'] }, testMatch: /menu|safari|counter/ },
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1360, height: 900 }, launchOptions: chromium }, testMatch: /desktop|seo|a11y|music/ },
  ],
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : [
        { command: 'npm run dev', url: baseURL, reuseExistingServer: true, timeout: 180_000 },
        // the game server («بازی‌های آبی»), for games.spec.ts
        { command: 'npx tsx ../games/src/index.ts', url: 'http://localhost:2567/health', reuseExistingServer: true, timeout: 60_000 },
      ],
})
