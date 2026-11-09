import { afterEach, describe, expect, it, vi } from 'vitest'

/** Showing the SMS code on the page lets anyone in as any number: only a local build may do it. */
async function load(env: Record<string, string>) {
  vi.resetModules()
  for (const [k, v] of Object.entries(env)) vi.stubEnv(k, v)
  return import('@/modules/members/sms')
}

afterEach(() => vi.unstubAllEnvs())

const prod = { NODE_ENV: 'production', MEMBERS_ENABLED: 'true', SMS_PROVIDER: 'dev' }

describe('the code on the page', () => {
  it('stays closed on a production build', async () => {
    const m = await load({ ...prod, NEXT_PUBLIC_SITE_URL: 'http://localhost:3200' })
    expect(m.membersEnabled()).toBe(false)
    expect(m.showsCodeOnScreen()).toBe(false)
  })
  it('opens for a local preview that asks', async () => {
    const m = await load({ ...prod, NEXT_PUBLIC_SITE_URL: 'http://localhost:3200', LOCAL_PREVIEW_SMS: 'true' })
    expect(m.membersEnabled()).toBe(true)
    expect(m.showsCodeOnScreen()).toBe(true)
  })
  it('is refused on an https site, whatever the settings say', async () => {
    const m = await load({ ...prod, NEXT_PUBLIC_SITE_URL: 'https://example.com', LOCAL_PREVIEW_SMS: 'true' })
    expect(m.membersEnabled()).toBe(false)
    expect(m.showsCodeOnScreen()).toBe(false)
  })
})
