import 'server-only'
import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { cache } from 'react'
import { getPayloadClient } from '@/lib/payload'
import { SECURE_COOKIES } from '@/lib/site'
import { holds, keysOf, type KeyName } from '@/modules/identity/keys'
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
  const { user } = await payload.auth({ headers: await headers() })
  if (!user || user.collection !== 'users' || (user as User).active === false) return null
  const u = user as User
  return { ...u, keysHeld: [...keysOf(u)] }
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
