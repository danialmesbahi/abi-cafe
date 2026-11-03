import { Client } from '@colyseus/sdk'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { signGuestToken } from '@abi/contracts/game-token'

process.env.GAMES_NO_LISTEN = 'true'
const PORT = 25670 + Math.floor(Math.random() * 100)

const token = (p: string, n: string) => signGuestToken({ p, n, a: 'karak', e: Date.now() + 60_000 })
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
async function until<T>(f: () => T | undefined, ms = 3000): Promise<T> {
  const end = Date.now() + ms
  for (;;) {
    const v = f()
    if (v) return v
    if (Date.now() > end) throw new Error('timeout')
    await wait(20)
  }
}

let server: { listen(p: number): Promise<unknown>; gracefullyShutdown(exit?: boolean): Promise<void> }

beforeAll(async () => {
  server = (await import('../src/index')).server as never
  await server.listen(PORT)
})
afterAll(async () => {
  await server.gracefullyShutdown(false)
})

describe('hall and dooz', () => {
  it('refuses a guest without a valid ticket', async () => {
    const c = new Client(`ws://localhost:${PORT}`)
    c.auth.token = 'nope.nope'
    await expect(c.joinOrCreate('hall')).rejects.toBeTruthy()
  })

  it('invites, seats both players and referees a game to the end', async () => {
    const a = new Client(`ws://localhost:${PORT}`)
    const b = new Client(`ws://localhost:${PORT}`)
    a.auth.token = token('1', 'سارا')
    b.auth.token = token('2', 'نیما')
    const ha = await a.joinOrCreate('hall')
    const hb = await b.joinOrCreate('hall')
    expect(ha.roomId).toBe(hb.roomId)
    await until(() => ((ha.state as any).guests?.size === 2 ? true : undefined))

    let invite: any
    let tableA: any
    let tableB: any
    hb.onMessage('invite', (m) => (invite = m))
    ha.onMessage('invite:sent', () => undefined)
    ha.onMessage('table', (m) => (tableA = m))
    hb.onMessage('table', (m) => (tableB = m))
    ha.send('invite', { to: '2', game: 'dooz' })
    await until(() => invite)
    expect(invite.from).toBe('1')
    hb.send('invite:answer', { id: invite.id, accept: true })
    await until(() => tableA && tableB)
    await until(() => ((ha.state as any).guests.get('1').status === 'playing' ? true : undefined))

    const ra = await a.consumeSeatReservation(tableA.seat)
    const rb = await b.consumeSeatReservation(tableB.seat)
    const s = () => ra.state as any
    await until(() => (s().players?.size === 2 ? true : undefined))
    expect(s().turn).toBe('1')

    // out of turn: ignored
    rb.send('play', { cell: 0 })
    await wait(80)
    expect(s().board[0]).toBe('')

    for (const [room, cell] of [[ra, 0], [rb, 3], [ra, 1], [rb, 4], [ra, 2]] as const) {
      room.send('play', { cell })
      await until(() => (s().board[cell] !== '' ? true : undefined))
    }
    await until(() => (s().winner ? true : undefined))
    expect(s().winner).toBe('1')
    expect([...s().line]).toEqual([0, 1, 2])
    expect(s().players.get('1').score).toBe(1)

    ra.send('again')
    rb.send('again')
    await until(() => (s().round === 2 ? true : undefined))
    expect(s().turn).toBe('2')
    expect([...s().board].every((c: string) => c === '')).toBe(true)

    await rb.leave()
    await until(() => (s().winner === '1' ? true : undefined))
    await until(() => ((ha.state as any).guests.get('2')?.status === 'free' ? true : undefined))
    await ra.leave()
    await until(() => ((ha.state as any).guests.get('1')?.status === 'free' ? true : undefined))
    await ha.leave()
    await hb.leave()
  })
})
