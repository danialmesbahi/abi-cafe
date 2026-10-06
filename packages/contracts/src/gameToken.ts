/**
 * The ticket a guest's browser shows the game server: signed by the site (which checked the pass
 * in the database), verified by the game server without a database. Node only (crypto).
 */
import { createHash, createHmac, timingSafeEqual } from 'node:crypto'

export interface GuestClaims {
  /** the pass's id */
  p: string
  /** name and avatar slug */
  n: string
  a: string
  /** expiry, ms since epoch */
  e: number
}

const DEV_SECRET = 'dev-only-games-secret-change-me-dev-only'

/**
 * GAMES_SECRET when set; otherwise one derived from PAYLOAD_SECRET, so a single-host install
 * (site and game server reading the same .env) needs no second secret.
 */
export function gamesSecret(): string {
  const s = process.env.GAMES_SECRET || ''
  if (s.length >= 32) return s
  const payload = process.env.PAYLOAD_SECRET || ''
  if (payload.length >= 32) return createHash('sha256').update(`games|${payload}`).digest('base64url')
  if (process.env.NODE_ENV === 'production') throw new Error('GAMES_SECRET must be a random string of at least 32 characters in production.')
  return DEV_SECRET
}

const sign = (body: string, secret: string) => createHmac('sha256', secret).update(`game|${body}`).digest('base64url')

export function signGuestToken(claims: GuestClaims, secret = gamesSecret()): string {
  const body = Buffer.from(JSON.stringify(claims)).toString('base64url')
  return `${body}.${sign(body, secret)}`
}

export function verifyGuestToken(token: unknown, secret = gamesSecret(), now = Date.now()): GuestClaims | null {
  if (typeof token !== 'string' || token.length > 2048) return null
  const [body, sig] = token.split('.')
  if (!body || !sig) return null
  const want = Buffer.from(sign(body, secret))
  const got = Buffer.from(sig)
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null
  try {
    const c = JSON.parse(Buffer.from(body, 'base64url').toString()) as GuestClaims
    if (typeof c.p !== 'string' || typeof c.n !== 'string' || typeof c.a !== 'string' || typeof c.e !== 'number') return null
    return c.e > now ? c : null
  } catch {
    return null
  }
}
