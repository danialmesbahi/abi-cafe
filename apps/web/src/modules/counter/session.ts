import 'server-only'
import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { cache } from 'react'
import { getPayloadClient } from '@/lib/payload'
import { SECURE_COOKIES } from '@/lib/site'
import { holds, keysOf, type KeyName } from '@/modules/identity/keys'
import { pausedKeys } from '@/modules/engine/state'
import { ensureEngine } from '@/modules/engine/server'
import type { User } from '@/payload-types'

/**
 * Sessions for «پشت پیشخوان». Payload issues the token (sessions on, revocable); this module
 * only reads who is behind the counter and guards pages. Every write still goes through
 * Payload's access rules with this user, so the server always has the last word.
 */
export type Staff = User & { keysHeld: KeyName[] }

export const getStaff = cache(async (): Promise<Staff | null> => {
  const payload = await getPayloadClient()
  // (plain-http LAN reads get their same-origin marker in proxy.ts)
  const h = new Headers(await headers())
  // A form or action posted from this very address: Next has already checked that a server
  // action comes from its own host. Payload's list of trusted origins is fixed when the server
  // starts, so a phone on an address that changed since (another Wi-Fi, the café's hotspot) was
  // signed out on its first save. Same host means same origin: say so plainly.
  const origin = h.get('origin')
  const host = h.get('x-forwarded-host') ?? h.get('host')
  if (origin && host) {
    try {
      if (new URL(origin).host === host) {
        h.delete('origin')
        h.set('sec-fetch-site', 'same-origin')
      }
    } catch {
      // a malformed Origin is left for Payload to refuse
    }
  }
  const { user } = await payload.auth({ headers: h })
  if (!user || user.collection !== 'users' || (user as User).active === false) return null
  const u = user as User
  await ensureEngine()
  // keys of rooms switched off in «موتورخانه» are not held at all while off (here, in the side
  // panel, on the doors and in every action), so they leave the object passed to the browser too
  const held = [...keysOf(u)]
  return { ...u, keys: held, roles: [], keysHeld: held }
})

/** Page guard: signed in (and, optionally, holding one of these keys); otherwise back to the door. */
export async function requireStaff(...keys: KeyName[]): Promise<Staff> {
  const staff = await getStaff()
  if (!staff) redirect('/counter/login')
  if (staff.mustChangePassword) {
    const path = (await headers()).get('x-counter-path') ?? ''
    if (!path.startsWith('/counter/me')) redirect('/counter/me?first=1')
  }
  if (keys.length && !holds(staff, ...keys)) redirect('/counter')
  // a room under repair in «موتورخانه»: its door stays, the room shows a closed sign
  const paused = pausedKeys()
  if (keys.length && keys.every((k) => paused.has(k))) redirect(`/counter/closed?room=${keys[0]}`)
  return staff
}

export async function cookieName() {
  const payload = await getPayloadClient()
  return `${payload.config.cookiePrefix}-token`
}

export async function setSessionCookie(token: string, exp?: number) {
  ;(await cookies()).set(await cookieName(), token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: SECURE_COOKIES,
    path: '/',
    ...(exp ? { expires: new Date(exp * 1000) } : {}),
  })
}

/** The session id inside the current token (Payload sessions), to revoke just this device. */
export async function currentSessionId(): Promise<string | null> {
  const token = (await cookies()).get(await cookieName())?.value
  const body = token?.split('.')[1]
  if (!body) return null
  try {
    const claims = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as { sid?: string }
    return claims.sid ?? null
  } catch {
    return null
  }
}

/**
 * A file URL as a path on this site. Payload writes uploads' URLs with the configured site
 * origin; a phone on the LAN (or the café's own domain) must load them from where it is.
 */
export const onThisSite = (url: string | null | undefined): string | null => {
  if (!url) return null
  try {
    const u = new URL(url, 'http://x')
    return u.pathname + u.search
  } catch {
    return url
  }
}

/** The small square of a person's own photo, when they have put one up (served to staff only). */
export async function photoOf(person: { photo?: unknown }): Promise<string | null> {
  return (await photosOf(person)).face
}

type PhotoDoc = { sizes?: { face?: { url?: string | null } }; url?: string | null }

/**
 * Both squares of a person's photo: the small face for lists and the whole stored square for
 * looking at it large (the zoom). Null, both, when they have not put one up.
 */
export async function photosOf(person: { photo?: unknown }): Promise<{ face: string | null; full: string | null }> {
  const p = person.photo as number | PhotoDoc | null | undefined
  if (!p) return { face: null, full: null }
  const doc: PhotoDoc | null =
    typeof p === 'object' ? p : await (await getPayloadClient()).findByID({ collection: 'staff-photos', id: p, depth: 0, overrideAccess: true }).catch(() => null)
  return { face: onThisSite(doc?.sizes?.face?.url ?? doc?.url), full: onThisSite(doc?.url ?? doc?.sizes?.face?.url) }
}
