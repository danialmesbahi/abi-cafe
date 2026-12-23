import { beforeEach, describe, expect, it, vi } from 'vitest'

/** `needGuest` (modules/members/gate.ts) and `requireGuest` (guard.ts): who is asked, and when. */

let cookie = ''
const doc = {
  get cookie() {
    return cookie
  },
  set cookie(v: string) {
    const [pair] = v.split(';')
    cookie = v.includes('max-age=0') ? '' : pair!
  },
}
vi.stubGlobal('document', doc)
vi.stubGlobal('window', { dispatchEvent: () => true })
const card = (n: string) => (cookie = `abi_card=${encodeURIComponent(JSON.stringify({ n, a: 'whale', p: null }))}`)
const server = (status: number, body: unknown = {}) => vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify(body), { status })))

describe('needGuest', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.useRealTimers()
    cookie = ''
    server(401)
  })

  it('lets a guest with a card through without asking anyone', async () => {
    const { needGuest, isGuest } = await import('@/modules/members/gate')
    card('سارا')
    expect(isGuest()).toBe(true)
    expect(await needGuest('voice')).toBe(true)
    expect(fetch).not.toHaveBeenCalled()
  })

  it('opens the sheet for a stranger and answers with what they did', async () => {
    const { needGuest, mountGate } = await import('@/modules/members/gate')
    const open = vi.fn((a: { reason: string; done: (ok: boolean) => void }) => a.done(a.reason === 'voice'))
    mountGate(open)
    expect(await needGuest('voice')).toBe(true)
    expect(await needGuest('survey')).toBe(false)
    expect(open).toHaveBeenCalledTimes(2)
  })

  it('waits for the page to come alive (a ticket read from a QR asks at once)', async () => {
    const { needGuest, mountGate } = await import('@/modules/members/gate')
    const answer = needGuest('game')
    mountGate((a) => a.done(true))
    expect(await answer).toBe(true)
  })

  it('asks nobody while the cards are off', async () => {
    const { needGuest, mountGate, isGuest } = await import('@/modules/members/gate')
    mountGate(null)
    expect(isGuest()).toBe(true)
    expect(await needGuest('call')).toBe(true)
    // but the server's no stays a no
    expect(await needGuest('call', { again: true })).toBe(false)
  })

  it('after a 401 forgets the stale card and asks for the number', async () => {
    const { needGuest, mountGate } = await import('@/modules/members/gate')
    card('سارا')
    const open = vi.fn((a: { member: unknown; done: (ok: boolean) => void }) => a.done(true))
    mountGate(open)
    expect(await needGuest('voice', { again: true })).toBe(true)
    expect(cookie).toBe('')
    expect(open.mock.calls[0]![0].member).toBeNull()
  })

  it('goes straight to the name when only that is missing, and nowhere when nothing is', async () => {
    const { needGuest, mountGate } = await import('@/modules/members/gate')
    const open = vi.fn((a: { member: unknown; done: (ok: boolean) => void }) => a.done(true))
    mountGate(open)
    card('')
    server(200, { member: { name: '', avatar: null } })
    await needGuest('voice')
    expect(open.mock.calls[0]![0].member).toMatchObject({ name: '' })
    server(200, { member: { name: 'سارا' } })
    expect(await needGuest('voice', { again: true })).toBe(true)
    server(503)
    expect(await needGuest('voice', { again: true })).toBe(true)
    expect(open).toHaveBeenCalledTimes(1)
  })
})

describe('requireGuest', () => {
  const at = async (o: { enabled?: boolean; mode?: string; me?: { id: number; view: { name: string } } | null }) => {
    vi.resetModules()
    vi.doMock('server-only', () => ({}))
    vi.doMock('@/modules/members/sms', () => ({ membersEnabled: () => o.enabled ?? true }))
    vi.doMock('@/modules/engine/server', () => ({ guestMode: async () => o.mode ?? 'on' }))
    vi.doMock('@/modules/members/server', () => ({ currentMember: async () => o.me ?? null }))
    return (await import('@/modules/members/guard')).requireGuest()
  }

  it('names the guest, and turns away a stranger or a card without a name', async () => {
    expect(await at({ me: { id: 7, view: { name: 'سارا' } } })).toEqual({ id: 7, name: 'سارا' })
    for (const me of [null, { id: 7, view: { name: '' } }]) {
      const r = (await at({ me })) as Response
      expect(r.status).toBe(401)
      expect(await r.json()).toEqual({ error: 'signed_out' })
    }
  })

  it('lets everyone through while nobody could sign in', async () => {
    expect(await at({ enabled: false })).toEqual({ id: null, name: '' })
    expect(await at({ mode: 'readonly' })).toEqual({ id: null, name: '' })
    // a guest who already holds a card keeps their name on what they do
    expect(await at({ mode: 'readonly', me: { id: 7, view: { name: 'سارا' } } })).toEqual({ id: 7, name: 'سارا' })
  })
})
