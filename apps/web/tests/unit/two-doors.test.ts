import { describe, expect, it, vi } from 'vitest'

vi.mock('next/headers', () => ({ headers: async () => new Headers() }))

describe('two addresses (abicafe.com through the bridge, abicafe.ir in Iran)', () => {
  it('finds the game server twin for the other address', async () => {
    const { twinAddress } = await import('@/modules/games/address')
    expect(twinAddress('wss://games.abicafe.com', 'abicafe.com', 'abicafe.ir')).toBe('wss://games.abicafe.ir')
    expect(twinAddress('wss://play.example.org', 'abicafe.com', 'abicafe.ir')).toBe('wss://play.example.org')
  })

  it('writes a service worker that knows both addresses and parses', async () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://abicafe.com')
    vi.stubEnv('ALT_SITE_URLS', 'https://abicafe.ir/')
    vi.resetModules()
    const { siteWorker } = await import('@/lib/pwa')
    const sw = siteWorker()
    expect(sw).toContain('const DOORS = ["https://abicafe.com","https://abicafe.ir"]')
    expect(() => new Function(sw)).not.toThrow()
    vi.unstubAllEnvs()
  })
})


describe('the service workers', () => {
  it('writes workers that move between the addresses and parse', async () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://abicafe.com')
    vi.stubEnv('ALT_SITE_URLS', 'https://abicafe.ir')
    vi.resetModules()
    const { siteWorker, counterWorker } = await import('@/lib/pwa')
    for (const sw of [siteWorker(), counterWorker()]) {
      expect(sw).toContain('/api/public/door/ping')
      expect(sw).toContain('async function navigate(')
      expect(() => new Function(sw)).not.toThrow()
    }
    vi.unstubAllEnvs()
  })
})
