/**
 * Cafe Abi game server («بازی‌های آبی»). Guests come with a ticket the site signed after checking
 * their pass; the server keeps every table's truth. With REDIS_URL set, rooms and presence live
 * in Redis, so more than one process can share the café (scale out behind the same address).
 */
import { defineRoom, defineServer } from '@colyseus/core'
import { RedisDriver } from '@colyseus/redis-driver'
import { RedisPresence } from '@colyseus/redis-presence'
import { WebSocketTransport } from '@colyseus/ws-transport'
import { gamesSecret } from '@abi/contracts/game-token'
import { Dooz } from './rooms/Dooz'
import { Hall } from './rooms/Hall'

// one .env for the whole café: the site's (apps/web/.env) is read if it is there
for (const f of [new URL('../../web/.env', import.meta.url), new URL('../.env', import.meta.url)]) {
  try {
    process.loadEnvFile(f)
  } catch {
    /* not there: the environment is enough */
  }
}

gamesSecret() // refuse to start in production without a real secret

const port = Number(process.env.GAMES_PORT || 2567)
const redis = process.env.REDIS_URL

export const server = defineServer({
  transport: new WebSocketTransport({ pingInterval: 5000, pingMaxRetries: 3 }),
  ...(redis ? { presence: new RedisPresence(redis), driver: new RedisDriver(redis) } : {}),
  ...(process.env.GAMES_PUBLIC_ADDRESS ? { publicAddress: process.env.GAMES_PUBLIC_ADDRESS } : {}),
  greet: false,
  rooms: {
    hall: defineRoom(Hall),
    dooz: defineRoom(Dooz),
  },
  express: (app) => {
    app.get('/health', (_req: unknown, res: { json(b: unknown): void }) => {
      res.json({ ok: true })
    })
  },
})

if (process.env.GAMES_NO_LISTEN !== 'true') {
  await server.listen(port)
  console.log(`games: listening on :${port}${redis ? ' (redis)' : ''}`)
}
