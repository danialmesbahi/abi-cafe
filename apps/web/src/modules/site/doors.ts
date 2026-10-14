import 'server-only'
import { createHash, randomBytes } from 'crypto'
import { MEMBER_HINT_COOKIE, MEMBER_SESSION_DAYS } from '@abi/contracts/members'
import { PASS_HOURS } from '@abi/contracts/games'
import { ALT_URLS, SECURE_COOKIES, SITE_URL } from '@/lib/site'

/**
 * «دست‌به‌دست»: one site behind two addresses. abicafe.com (through the Germany bridge) and
 * abicafe.ir (straight to the Iran server) are two origins to a browser, so each keeps its own
 * sign-in cookies and its own localStorage. Whenever a guest is moved from one to the other (the
 * bridge sending an Iranian visitor home, or the service worker escaping an address that stopped
 * answering), a ticket goes along and the other address rebuilds the same visit: signed in, the
 * same tray, the same page.
 *
 * A ticket is a random id for an entry held here, in memory: single use, bound to the browser
 * that asked (its User-Agent), short lived. Two kinds:
 *  - the spare («بلیت ذخیره»): minted by every open page while its address still answers, so the
 *    service worker has one ready when the address goes dark (a VPN switched on in Iran);
 *  - the hop: minted by the server while redirecting, valid for a minute.
 * A restart forgets them all; the worst case is a move that arrives signed out.
 * The engine room's cookie never travels.
 */

export const DOORS = [SITE_URL, ...ALT_URLS]
export const SPARE_COOKIE = 'abi_spare'
const SPARE_MS = 12 * 3600_000
const HOP_MS = 60_000
const MAX = 5000

/** Cookies that make a visit "the same visit": staff sign-in, «کارت آبی», a game pass. */
export const CARRY = ['payload-token', 'abi_member', MEMBER_HINT_COOKIE, 'abi_pass'] as const
const LIFE: Record<string, number> = {
  abi_member: MEMBER_SESSION_DAYS * 86_400_000,
  [MEMBER_HINT_COOKIE]: MEMBER_SESSION_DAYS * 86_400_000,
  abi_pass: PASS_HOURS * 3600_000,
}
const HTTP_ONLY = new Set(['payload-token', 'abi_member', 'abi_pass'])

export interface Carried {
  cookies: Record<string, string>
  state: Record<string, string>
}
interface Entry extends Carried {
  exp: number
  ua: string
}

const g = globalThis as unknown as { __abiDoors?: Map<string, Entry> }
const store = (g.__abiDoors ??= new Map())

const uaHash = (ua: string | null) => createHash('sha256').update(ua ?? '').digest('base64url').slice(0, 16)

function sweep(now: number) {
  for (const [id, e] of store) if (e.exp <= now) store.delete(id)
  while (store.size >= MAX) store.delete(store.keys().next().value as string)
}

export function mint(carried: Carried, ua: string | null, kind: 'spare' | 'hop', now = Date.now()): string {
  sweep(now)
  const id = randomBytes(24).toString('base64url')
  store.set(id, { ...carried, ua: uaHash(ua), exp: now + (kind === 'spare' ? SPARE_MS : HOP_MS) })
  return id
}

/** The entry behind a ticket, once: a second use, another browser or an expired ticket get nothing. */
export function take(id: string | null | undefined, ua: string | null, now = Date.now()): Carried | null {
  if (!id || id.length > 64) return null
  const e = store.get(id)
  if (!e) return null
  store.delete(id)
  if (e.exp <= now || e.ua !== uaHash(ua)) return null
  return { cookies: e.cookies, state: e.state }
}

export const drop = (id: string | null | undefined) => void (id && store.delete(id))

export const isEmpty = (c: Carried) => !Object.keys(c.cookies).length && !Object.keys(c.state).length

/** The carried cookies of a request. */
export function carriedCookies(get: (name: string) => string | undefined): Record<string, string> {
  const out: Record<string, string> = {}
  for (const name of CARRY) {
    const v = get(name)
    if (v && v.length <= 4000) out[name] = v
  }
  return out
}

/** A path on this site, or `/`: never another host (`//x`, `/\x`) and nothing too long. */
export function safePath(to: string | null | undefined): string {
  if (!to || to.length > 2000 || !to.startsWith('/') || to.startsWith('//') || to.startsWith('/\\')) return '/'
  return to
}

/** The address a request came in on, and the other one. */
export function doorsOf(host: string | null): { here: string; there: string } | null {
  if (DOORS.length < 2 || !host) return null
  const here = DOORS.find((d) => new URL(d).host === host)
  if (!here) return null
  return { here, there: DOORS.find((d) => d !== here)! }
}

/** The request's own host, as the proxies saw it. */
export const hostOf = (h: Headers) => h.get('x-forwarded-host') ?? h.get('host')

/** When a carried cookie ends: the staff token says so itself; the others by their known lifetimes. */
export function expiryOf(name: string, value: string, now = Date.now()): Date {
  if (name === 'payload-token') {
    try {
      const exp = JSON.parse(Buffer.from(value.split('.')[1] ?? '', 'base64url').toString()).exp
      if (typeof exp === 'number' && exp * 1000 > now) return new Date(exp * 1000)
    } catch {}
    return new Date(now + 7 * 86_400_000)
  }
  return new Date(now + (LIFE[name] ?? 7 * 86_400_000))
}

export const cookieOptions = (name: string, value: string) => ({
  httpOnly: HTTP_ONLY.has(name),
  secure: SECURE_COOKIES,
  sameSite: 'lax' as const,
  path: '/',
  expires: expiryOf(name, value),
})

/** Headers every door response carries: never cached, never indexed, the ticket never leaks as a referrer. */
export const doorHeaders = {
  'Cache-Control': 'private, no-store',
  'Referrer-Policy': 'no-referrer',
  'X-Robots-Tag': 'noindex',
}
