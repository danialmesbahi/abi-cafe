import { Room, type Client } from '@colyseus/core'
import { ArraySchema, MapSchema, schema, t } from '@colyseus/schema'
import type { GuestClaims } from '@abi/contracts/game-token'
import { HALL_CHANNEL, type HallNotice } from './Hall'
import { canPlay, isFull, winningLine, type Mark } from './doozRules'

/** A table of دوز for two guests the hall seated. The room is the referee: every move is checked here. */

export const DoozPlayer = schema(
  { id: t.string(), name: t.string(), avatar: t.string(), mark: t.string(), score: t.uint16(), here: t.boolean(), again: t.boolean(), gone: t.boolean() },
  'DoozPlayer',
)
export const DoozState = schema(
  {
    players: t.map(DoozPlayer),
    board: t.array('string'),
    turn: t.string(),
    /** '' while playing; a player's id, or 'draw' */
    winner: t.string(),
    line: t.array('uint8'),
    round: t.uint16(),
    draws: t.uint16(),
  },
  'DoozState',
)
type PlayerT = InstanceType<typeof DoozPlayer>
type Seat = { id: string; name: string; avatar: string }

export class Dooz extends Room {
  maxClients = 2
  maxMessagesPerSecond = 10
  autoDispose = true
  state = new DoozState()
  private order: string[] = []

  onCreate(options: { players: Seat[] }) {
    void this.setPrivate(true)
    const seats = (options?.players ?? []).slice(0, 2)
    this.order = seats.map((s) => s.id)
    this.state.players = new MapSchema<PlayerT>()
    seats.forEach((s, i) => {
      const p = new DoozPlayer()
      Object.assign(p, { id: s.id, name: s.name, avatar: s.avatar, mark: i === 0 ? 'x' : 'o', score: 0, here: false, again: false, gone: false })
      this.state.players.set(s.id, p)
    })
    this.state.round = 1
    this.state.draws = 0
    this.newBoard(this.order[0] ?? '')

    // nobody sat down: free them both
    this.clock.setTimeout(() => {
      if (this.clients.length === 0) void this.disconnect()
    }, 40_000)

    this.onMessage('play', (client, msg: { cell?: unknown }) => {
      const me = this.mine(client)
      const cell = msg?.cell
      const board = this.state.board as unknown as Mark[]
      if (!me || this.state.winner || this.state.turn !== me.id || !canPlay([...board], cell)) return
      this.state.board[cell] = me.mark
      const after = [...(this.state.board as unknown as Mark[])]
      const line = winningLine(after)
      if (line) {
        this.state.winner = me.id
        this.state.line = new ArraySchema<number>(...line)
        me.score += 1
      } else if (isFull(after)) {
        this.state.winner = 'draw'
        this.state.draws += 1
      } else {
        this.state.turn = this.other(me.id)
      }
    })

    this.onMessage('again', (client) => {
      const me = this.mine(client)
      if (!me || !this.state.winner) return
      me.again = true
      const all = [...this.state.players.values()]
      if (all.every((p) => p.again && !p.gone)) {
        all.forEach((p) => (p.again = false))
        this.state.round += 1
        // the other one starts the next round
        this.newBoard(this.order[(this.state.round - 1) % 2] ?? '')
      }
    })
  }

  onJoin(client: Client) {
    const me = this.mine(client)
    if (!me) throw new Error('seat')
    me.here = true
  }

  async onDrop(client: Client) {
    const me = this.mine(client)
    if (me) me.here = false
    await this.allowReconnection(client, 30).catch(() => undefined)
  }

  onReconnect(client: Client) {
    const me = this.mine(client)
    if (me) me.here = true
  }

  onLeave(client: Client) {
    const me = this.mine(client)
    if (!me) return
    me.here = false
    me.gone = true
    me.again = false
    // leaving in the middle of a round gives it to the one who stayed
    if (!this.state.winner) {
      const other = this.state.players.get(this.other(me.id))
      if (other && !other.gone) {
        this.state.winner = other.id
        other.score += 1
      }
    }
    void this.presence.publish(HALL_CHANNEL, { type: 'free', ids: [me.id] } satisfies HallNotice)
  }

  onDispose() {
    const ids = [...this.state.players.values()].filter((p) => !p.gone).map((p) => p.id)
    if (ids.length) void this.presence.publish(HALL_CHANNEL, { type: 'free', ids } satisfies HallNotice)
  }

  private mine(client: Client): PlayerT | undefined {
    const auth = client.auth as GuestClaims | undefined
    return auth ? this.state.players.get(auth.p) : undefined
  }

  private other(id: string) {
    return this.order.find((o) => o !== id) ?? ''
  }

  private newBoard(starter: string) {
    this.state.board = new ArraySchema<string>('', '', '', '', '', '', '', '', '')
    this.state.line = new ArraySchema<number>()
    this.state.winner = ''
    this.state.turn = starter
  }
}
