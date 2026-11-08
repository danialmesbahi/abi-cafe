import 'server-only'
import { createCipheriv, createDecipheriv, createHash, createHmac, randomBytes, randomInt } from 'crypto'
import { cookies } from 'next/headers'
import { PASS_CODE_LENGTH, PASS_HOURS, avatarSrc } from '@abi/contracts/games'
import { signGuestToken } from '@abi/contracts/game-token'
import { getPayloadClient } from '@/lib/payload'
import { SECURE_COOKIES } from '@/lib/site'

/**
 * Passes on the server: codes, the phone's claim (a cookie), and the ticket for the game server.
 * The cookie holds the pass id and a random device secret; only the secret's hash is stored, so
 * the pass works on the phone that first opened it and nowhere else.
 */

const SECRET = process.env.PAYLOAD_SECRET || 'dev-only-secret-change-me-dev-only-secret'
export const PASS_COOKIE = 'abi_pass'
export const PASS_MS = PASS_HOURS * 3600_000
/** the game server's ticket is short; the page asks for a fresh one before every (re)connect */
const TICKET_MS = 30 * 60_000

export const makeCode = () => Array.from({ length: PASS_CODE_LENGTH }, () => randomInt(10)).join('')
export const hashCode = (code: string) => createHmac('sha256', SECRET).update(`pass|${code}`).digest('hex')
const sha = (s: string) => createHash('sha256').update(s).digest('hex')
const sealKey = createHash('sha256').update(`seal|${SECRET}`).digest()

/** Kept only until the pass is used, so the counter can show an unused ticket again. */
export function sealCode(code: string): string {
  const iv = randomBytes(12)
  const c = createCipheriv('aes-256-gcm', sealKey, iv)
  const body = Buffer.concat([c.update(code, 'utf8'), c.final()])
  return [iv, c.getAuthTag(), body].map((b) => b.toString('base64url')).join('.')
}
export function unsealCode(sealed: string | null | undefined): string | null {
  if (!sealed) return null
  try {
    const [iv, tag, body] = sealed.split('.').map((s) => Buffer.from(s, 'base64url'))
    const d = createDecipheriv('aes-256-gcm', sealKey, iv!)
    d.setAuthTag(tag!)
    return Buffer.concat([d.update(body!), d.final()]).toString('utf8')
  } catch {
    return null
  }
}

export interface GuestPass {
  id: number
  name: string
  avatar: string
  expiresAt: string
}

type PassDoc = { id: number; status?: string | null; expiresAt: string; deviceHash?: string | null; guestName?: string | null; avatar?: string | null }

const view = (p: PassDoc): GuestPass => ({ id: p.id, name: p.guestName ?? '', avatar: p.avatar ?? '', expiresAt: p.expiresAt })

/** The pass this phone holds, if it is still good. */
export async function currentPass(): Promise<GuestPass | null> {
  const raw = (await cookies()).get(PASS_COOKIE)?.value
  const [id, secret] = (raw ?? '').split('.')
  if (!id || !secret || !/^\d+$/.test(id)) return null
  const payload = await getPayloadClient()
  const pass = (await payload.findByID({ collection: 'game-passes', id: Number(id), overrideAccess: true, depth: 0 }).catch(() => null)) as PassDoc | null
  if (!pass || pass.status !== 'active' || !pass.deviceHash || pass.deviceHash !== sha(secret)) return null
  if (new Date(pass.expiresAt).getTime() <= Date.now()) return null
  return view(pass)
}

export type Claim = { ok: true; pass: GuestPass } | { ok: false; error: 'unknown' | 'used' | 'expired' | 'revoked' }

/**
 * A phone claims a pass with its code. The first phone wins; the same phone may claim again
 * (a second scan) and simply comes back in.
 */
export async function claimPass(code: string, memberId?: number): Promise<Claim> {
  const payload = await getPayloadClient()
  const found = await payload.find({ collection: 'game-passes', where: { codeHash: { equals: hashCode(code) } }, limit: 1, overrideAccess: true, depth: 0 })
  const pass = found.docs[0] as PassDoc | undefined
  if (!pass) return { ok: false, error: 'unknown' }
  if (pass.status === 'revoked') return { ok: false, error: 'revoked' }
  if (new Date(pass.expiresAt).getTime() <= Date.now()) return { ok: false, error: 'expired' }
  const jar = await cookies()
  if (pass.status === 'active') {
    const [id, secret] = (jar.get(PASS_COOKIE)?.value ?? '').split('.')
    if (id === String(pass.id) && secret && pass.deviceHash === sha(secret)) return { ok: true, pass: view(pass) }
    return { ok: false, error: 'used' }
  }
  const secret = randomBytes(24).toString('base64url')
  const expiresAt = new Date(Date.now() + PASS_MS).toISOString()
  const updated = await payload.update({
    collection: 'game-passes',
    // claim it only if nobody claimed it in the meantime
    where: { and: [{ id: { equals: pass.id } }, { status: { equals: 'new' } }] },
    data: { status: 'active', activatedAt: new Date().toISOString(), expiresAt, deviceHash: sha(secret), codeSealed: null, ...(memberId ? { member: memberId } : {}) },
    overrideAccess: true,
    depth: 0,
  })
  const doc = updated.docs[0] as PassDoc | undefined
  if (!doc || doc.status !== 'active') return { ok: false, error: 'used' }
  jar.set(PASS_COOKIE, `${pass.id}.${secret}`, {
    httpOnly: true,
    secure: SECURE_COOKIES,
    sameSite: 'lax',
    path: '/',
    expires: new Date(expiresAt),
  })
  return { ok: true, pass: view(doc) }
}

/** The guest's name and drink, set once they are in. */
export async function nameGuest(passId: number, name: string, avatar: string): Promise<GuestPass> {
  const payload = await getPayloadClient()
  const doc = await payload.update({ collection: 'game-passes', id: passId, data: { guestName: name, avatar }, overrideAccess: true, depth: 0 })
  return view(doc as PassDoc)
}

/** The short-lived ticket the game server reads. */
export function guestTicket(pass: GuestPass): string {
  const e = Math.min(new Date(pass.expiresAt).getTime(), Date.now() + TICKET_MS)
  return signGuestToken({ p: String(pass.id), n: pass.name, a: pass.avatar, e })
}

export const avatarOf = (pass: GuestPass) => avatarSrc(pass.avatar)
