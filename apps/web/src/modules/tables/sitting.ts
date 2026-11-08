import 'server-only'
import { cookies } from 'next/headers'
import { getPayloadClient } from '@/lib/payload'
import { openSeal, sealValue } from '@/lib/security'
import { SECURE_COOKIES } from '@/lib/site'
import { TABLE_SESSION_MS } from './limits'

/**
 * A guest's sitting at a table: a signed cookie, started by scanning the table's QR and good for
 * an hour. It is sent only to /api/public/table, so the pages the CDN keeps never carry it.
 */
const COOKIE = 'abi-table'
const PATH = '/api/public/table'

export interface Sitting {
  id: number
  name: string
  sid: string
  until: number
}

export async function activeTable(code: string): Promise<{ id: number; name: string } | null> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'cafe-tables', where: { code: { equals: code } }, limit: 1, depth: 0, overrideAccess: true })
  const d = docs[0]
  return d && d.status === 'active' ? { id: d.id as number, name: String(d.name) } : null
}

export async function startSitting(code: string): Promise<number> {
  const until = Date.now() + TABLE_SESSION_MS
  const sid = Math.random().toString(36).slice(2, 10)
  ;(await cookies()).set(COOKIE, sealValue(`${code}|${until}|${sid}`), { httpOnly: true, sameSite: 'lax', secure: SECURE_COOKIES, path: PATH, maxAge: TABLE_SESSION_MS / 1000 })
  return until
}

/** Whose table is this? null: no sitting, or it is over, or the table was switched off. */
export async function currentSitting(): Promise<Sitting | null> {
  const value = openSeal((await cookies()).get(COOKIE)?.value)
  if (!value) return null
  const [code, until, sid] = value.split('|')
  if (!code || !sid || !(Number(until) > Date.now())) return null
  const table = await activeTable(code)
  return table ? { ...table, sid, until: Number(until) } : null
}
