import { beforeEach, describe, expect, it, vi } from 'vitest'

const getMenu = vi.fn(async () => ({ categories: [], settings: { showPrices: true } }))
vi.mock('@/modules/menu/queries', () => ({ getMenu: () => getMenu() }))
vi.mock('@/modules/engine/server', () => ({ apiGate: async () => null }))

const { GET } = await import('@/app/api/public/menu/route')
const { markChanged, bumpLive } = await import('@/lib/live')

const ask = (q = '') => GET(new Request(`https://abicafe.com/api/public/menu?locale=fa${q}`))

describe('the menu as it is now, over an edge copy', () => {
  beforeEach(() => getMenu.mockClear())

  it('answers 204 to a copy made after the last change', async () => {
    markChanged()
    const res = await ask(`&since=${Date.now() + 1}`)
    expect(res.status).toBe(204)
    expect(getMenu).not.toHaveBeenCalled()
  })

  it('sends the menu to an older copy, never cached, and reads it once per change', async () => {
    markChanged()
    const res = await ask('&since=1')
    expect(res.status).toBe(200)
    expect(res.headers.get('cache-control')).toContain('no-store')
    expect(await res.json()).toMatchObject({ settings: { showPrices: true } })
    await ask()
    expect(getMenu).toHaveBeenCalledTimes(1)
    bumpLive()
    await ask()
    expect(getMenu).toHaveBeenCalledTimes(2)
  })

  it('refuses an unknown locale', async () => {
    expect((await GET(new Request('https://abicafe.com/api/public/menu?locale=xx'))).status).toBe(400)
  })
})
