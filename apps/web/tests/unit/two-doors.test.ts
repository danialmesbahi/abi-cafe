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

describe('«دست‌به‌دست»: a visit carried between the two addresses', () => {
  const load = async () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://abicafe.com')
    vi.stubEnv('ALT_SITE_URLS', 'https://abicafe.ir')
    vi.resetModules()
    return import('@/modules/site/doors')
  }
  const visit = { cookies: { abi_member: '1.secret' }, state: { 'abi.tray.v1': '[]' } }

  it('hands a ticket over once, to the same browser, while it is fresh', async () => {
    const { mint, take } = await load()
    const t = mint(visit, 'Safari', 'hop', 1000)
    expect(take(t, 'Chrome', 1001)).toBeNull()
    const u = mint(visit, 'Safari', 'hop', 1000)
    expect(take(u, 'Safari', 1001)).toEqual(visit)
    expect(take(u, 'Safari', 1002)).toBeNull()
    const old = mint(visit, 'Safari', 'hop', 1000)
    expect(take(old, 'Safari', 1000 + 61_000)).toBeNull()
    expect(take(mint(visit, 'Safari', 'spare', 1000), 'Safari', 1000 + 3600_000)).toEqual(visit)
    vi.unstubAllEnvs()
  })

  it('opens only paths on this site, and knows which address is the other', async () => {
    const { safePath, doorsOf, carriedCookies } = await load()
    expect(safePath('/menu?x=1')).toBe('/menu?x=1')
    for (const bad of ['//evil.com', '/\\evil.com', 'https://evil.com', '', null]) expect(safePath(bad)).toBe('/')
    expect(doorsOf('abicafe.com')).toEqual({ here: 'https://abicafe.com', there: 'https://abicafe.ir' })
    expect(doorsOf('abicafe.ir')?.there).toBe('https://abicafe.com')
    expect(doorsOf('evil.com')).toBeNull()
    const jar: Record<string, string> = { 'payload-token': 'a.b.c', 'abi-engine': 'never', abi_pass: '9.x' }
    expect(carriedCookies((n) => jar[n])).toEqual({ 'payload-token': 'a.b.c', abi_pass: '9.x' })
    vi.unstubAllEnvs()
  })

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
