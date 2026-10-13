import 'server-only'
import { redirect } from 'next/navigation'
import { getPayloadClient } from '@/lib/payload'
import { holds, type KeyName } from '@/modules/identity/keys'
import { getStaff, type Staff } from '../session'
import { pausedKeys } from '@/modules/engine/state'

export type Done<T = object> = ({ ok: true } & T) | { ok: false; error: string }

/**
 * Who is acting, checked again on the server for every action (a page guard is not enough:
 * an action can be called on its own). Writes then go through Payload with this person, so
 * collection and field rules have the last word.
 */
export async function actor(...keys: KeyName[]): Promise<Staff> {
  const staff = await getStaff()
  if (!staff) redirect('/counter/login')
  if (keys.length && !holds(staff, ...keys)) throw new Error('این کار در دسترسی تو نیست.')
  const paused = pausedKeys()
  if (keys.length && keys.every((k) => paused.has(k))) throw new Error('این بخش فعلاً در دست تعمیر است.')
  return staff
}

/** Payload errors → one calm Persian sentence (our own errors already speak Persian). */
export function say(e: unknown, fallback = 'کار انجام نشد. دوباره امتحان کن.'): string {
  const err = e as { message?: string; status?: number; data?: { errors?: { message?: string }[] } }
  if (err?.status === 403) return 'این کار در دسترسی تو نیست.'
  const field = err?.data?.errors?.[0]?.message ?? ''
  if (/[؀-ۿ]/.test(field)) return field
  const msg = err?.message ?? ''
  if (/[؀-ۿ]/.test(msg)) return msg
  return fallback
}

/** One line in the café's log: who did what, from which room. */
export async function logRoom(room: string, summary: string, who: { id: number | string; name?: string | null }) {
  const payload = await getPayloadClient()
  await payload
    .create({
      collection: 'audit-log',
      overrideAccess: true,
      data: { action: room, collectionSlug: 'counter', summary: summary.slice(0, 480), actorId: String(who.id), actorName: who.name ?? '' },
    })
    .catch(() => undefined)
}
