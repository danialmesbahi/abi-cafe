import { matchMaker, Room, type Client } from '@colyseus/core'
import { MapSchema, schema, t } from '@colyseus/schema'
import { GAMES, isReadyGame, type GameName } from '@abi/contracts/games'
import { verifyGuestToken, type GuestClaims } from '@abi/contracts/game-token'

/**
 * «بازی‌های آبی»'s hall: everyone in the café holding a pass, live. From here a guest invites
 * another to a game; on «قبول» the hall opens a table (a game room) and hands both their seats.
 */

export const Guest = schema({ id: t.string(), name: t.string(), avatar: t.string(), status: t.string() }, 'Guest')
export const HallState = schema({ guests: t.map(Guest) }, 'HallState')
type GuestT = InstanceType<typeof Guest>

/** Game rooms tell the hall on this channel when their players are free again. */
export const HALL_CHANNEL = 'abi:hall'
export type HallNotice = { type: 'free'; ids: string[] }

interface Invite {
  id: string
  from: string
  to: string
  game: GameName
  timer: { clear(): void }
}

const INVITE_MS = 30_000

export class Hall extends Room {
  maxClients = 300
  maxMessagesPerSecond = 8
  state = new HallState()

  /** one live connection per pass: a second tab or phone replaces the first */
  private byPass = new Map<string, Client>()
  private invites = new Map<string, Invite>()
  private onNotice = (n: HallNotice) => {
    if (n?.type === 'free') for (const id of n.ids) this.setStatus(id, 'free')
  }

  static async onAuth(token: string): Promise<GuestClaims> {
    const claims = verifyGuestToken(token)
    if (!claims) throw new Error('pass')
    return claims
  }

  onCreate() {
    this.state.guests = new MapSchema<GuestT>()
    this.presence.subscribe(HALL_CHANNEL, this.onNotice)

    this.onMessage('invite', (client, msg: { to?: unknown; game?: unknown }) => {
      const me = this.who(client)
      const to = typeof msg?.to === 'string' ? msg.to : ''
      if (!me || !isReadyGame(msg?.game)) return
      const them = this.state.guests.get(to)
      if (!them || to === me.p) return
      if (them.status !== 'free' || this.state.guests.get(me.p)?.status !== 'free') {
        client.send('invite:failed', { to, reason: 'busy' })
        return
      }
      // one open invite per pair
      for (const inv of this.invites.values()) if (inv.from === me.p && inv.to === to) return
      const id = `${me.p}-${to}-${Date.now().toString(36)}`
      const timer = this.clock.setTimeout(() => this.dropInvite(id, 'expired'), INVITE_MS)
      this.invites.set(id, { id, from: me.p, to, game: msg.game, timer })
      this.byPass.get(to)?.send('invite', { id, from: me.p, game: msg.game, ms: INVITE_MS })
      client.send('invite:sent', { id, to, game: msg.game, ms: INVITE_MS })
    })

    this.onMessage('invite:cancel', (client, msg: { id?: unknown }) => {
      const me = this.who(client)
      const inv = typeof msg?.id === 'string' ? this.invites.get(msg.id) : undefined
      if (me && inv && inv.from === me.p) this.dropInvite(inv.id, 'cancelled')
    })

    this.onMessage('invite:answer', async (client, msg: { id?: unknown; accept?: unknown }) => {
      const me = this.who(client)
      const inv = typeof msg?.id === 'string' ? this.invites.get(msg.id) : undefined
      if (!me || !inv || inv.to !== me.p) return
      if (msg.accept !== true) return this.dropInvite(inv.id, 'declined')
      inv.timer.clear()
      this.invites.delete(inv.id)
      await this.startTable(inv)
    })
  }

  onJoin(client: Client) {
    const me = this.who(client)!
    const old = this.byPass.get(me.p)
    if (old && old !== client) old.leave(4001)
    this.byPass.set(me.p, client)
    const g = this.state.guests.get(me.p) ?? new Guest()
    g.id = me.p
    g.name = me.n
    g.avatar = me.a
    g.status ||= 'free'
    this.state.guests.set(me.p, g)
  }

  /** a dropped connection (Wi-Fi blip, phone locked) keeps its place for a little while */
  async onDrop(client: Client) {
    await this.allowReconnection(client, 25).catch(() => undefined)
  }

  onLeave(client: Client) {
    const me = this.who(client)
    if (!me || this.byPass.get(me.p) !== client) return
    this.byPass.delete(me.p)
    this.state.guests.delete(me.p)
    for (const inv of [...this.invites.values()]) if (inv.from === me.p || inv.to === me.p) this.dropInvite(inv.id, 'gone')
  }

  onDispose() {
    this.presence.unsubscribe(HALL_CHANNEL, this.onNotice)
  }

  private who(client: Client): GuestClaims | null {
    return (client.auth as GuestClaims | undefined) ?? null
  }

  private setStatus(id: string, status: 'free' | 'playing') {
    const g = this.state.guests.get(id)
    if (g) g.status = status
  }

  private dropInvite(id: string, reason: 'expired' | 'cancelled' | 'declined' | 'gone') {
    const inv = this.invites.get(id)
    if (!inv) return
    inv.timer.clear()
    this.invites.delete(id)
    this.byPass.get(inv.from)?.send('invite:closed', { id, reason })
    this.byPass.get(inv.to)?.send('invite:closed', { id, reason })
  }

  private async startTable(inv: Invite) {
    const a = this.byPass.get(inv.from)
    const b = this.byPass.get(inv.to)
    const ga = this.state.guests.get(inv.from)
    const gb = this.state.guests.get(inv.to)
    if (!a || !b || !ga || !gb || ga.status !== 'free' || gb.status !== 'free') {
      a?.send('invite:closed', { id: inv.id, reason: 'gone' })
      b?.send('invite:closed', { id: inv.id, reason: 'gone' })
      return
    }
    ga.status = 'playing'
    gb.status = 'playing'
    try {
      const players = [ga, gb].map((g) => ({ id: g.id, name: g.name, avatar: g.avatar }))
      const table = await matchMaker.createRoom(inv.game, { players })
      const [sa, sb] = await Promise.all([
        matchMaker.reserveSeatFor(table, {}, this.who(a)),
        matchMaker.reserveSeatFor(table, {}, this.who(b)),
      ])
      const label = GAMES.find((g) => g.game === inv.game)?.label ?? ''
      a.send('table', { game: inv.game, label, seat: sa })
      b.send('table', { game: inv.game, label, seat: sb })
    } catch {
      ga.status = 'free'
      gb.status = 'free'
      a.send('invite:closed', { id: inv.id, reason: 'gone' })
      b.send('invite:closed', { id: inv.id, reason: 'gone' })
    }
  }
}
