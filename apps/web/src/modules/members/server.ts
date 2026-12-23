import 'server-only'
import { createCipheriv, createDecipheriv, createHash, createHmac, randomBytes, randomInt, randomUUID, timingSafeEqual } from 'crypto'
import { cookies } from 'next/headers'
import {
  MEMBER_HINT_COOKIE,
  MEMBER_SESSION_DAYS,
  OTP_LENGTH,
  OTP_PER_DAY,
  OTP_RESEND_S,
  OTP_TRIES,
  OTP_TTL_S,
  faceOf,
  maskMobile,
  type MemberView,
} from '@abi/contracts/members'
import { getPayloadClient } from '@/lib/payload'
import { SECURE_COOKIES } from '@/lib/site'
import { renewCode, withCardCode, withNumber } from './card'
import { SmsError, showsCodeOnScreen, smsDriver } from './sms'

/**
 * «کارت آبی» on the server: codes by SMS, the phone's sign-in (an httpOnly cookie holding a
 * session id and a random device secret, stored hashed), and the card itself. The phone number
 * is looked up only by its HMAC and kept sealed; it never reaches a page, a URL or a log.
 */

const SECRET = process.env.PAYLOAD_SECRET || 'dev-only-secret-change-me-dev-only-secret'
export const MEMBER_COOKIE = 'abi_member'
/** The privacy text a guest accepts by asking for a code (bump it when /privacy changes). */
export const CONSENT_VERSION = '1405-09'
const SESSION_MS = MEMBER_SESSION_DAYS * 86_400_000
const DAY = 86_400_000

const hmac = (s: string) => createHmac('sha256', SECRET).update(s).digest('hex')
const sha = (s: string) => createHash('sha256').update(s).digest('hex')
export const phoneKeyOf = (mobile: string) => hmac(`member-phone|${mobile}`)
const codeHashOf = (phoneKey: string, code: string) => hmac(`member-code|${phoneKey}|${code}`)
const sealKey = createHash('sha256').update(`member-seal|${SECRET}`).digest()

function seal(text: string): string {
  const iv = randomBytes(12)
  const c = createCipheriv('aes-256-gcm', sealKey, iv)
  const body = Buffer.concat([c.update(text, 'utf8'), c.final()])
  return [iv, c.getAuthTag(), body].map((b) => b.toString('base64url')).join('.')
}
/** Only the staff's book opens the number (step 3, logged). */
export function unsealPhone(sealed: string | null | undefined): string | null {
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

const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b))

/* ------------------------------------------------------------------- codes */

export type CodeResult = { ok: true; devCode?: string; resendIn: number } | { ok: false; error: 'off' | 'wait' | 'daily' | 'sms'; retryAfter?: number }

/** Send a code to this number, within its limits (one a minute, five a day). */
export async function requestCode(mobile: string): Promise<CodeResult> {
  const sms = smsDriver()
  if (!sms) return { ok: false, error: 'off' }
  const payload = await getPayloadClient()
  const phoneKey = phoneKeyOf(mobile)
  const since = new Date(Date.now() - DAY).toISOString()
  const recent = await payload.find({
    collection: 'member-codes',
    where: { and: [{ phoneKey: { equals: phoneKey } }, { createdAt: { greater_than: since } }] },
    sort: '-createdAt',
    limit: OTP_PER_DAY,
    overrideAccess: true,
    depth: 0,
  })
  const last = recent.docs[0]
  if (last) {
    const wait = Math.ceil((new Date(last.createdAt).getTime() + OTP_RESEND_S * 1000 - Date.now()) / 1000)
    if (wait > 0) return { ok: false, error: 'wait', retryAfter: wait }
  }
  if (recent.totalDocs >= OTP_PER_DAY) return { ok: false, error: 'daily' }

  const code = Array.from({ length: OTP_LENGTH }, () => randomInt(10)).join('')
  const sent = await payload.create({
    collection: 'member-codes',
    data: { phoneKey, codeHash: codeHashOf(phoneKey, code), expiresAt: new Date(Date.now() + OTP_TTL_S * 1000).toISOString() },
    overrideAccess: true,
    depth: 0,
  })
  try {
    await sms.sendCode(mobile, code)
  } catch (e) {
    // nothing reached the phone: the code goes, so it costs the guest neither the minute's wait nor one of the day's five
    await payload.delete({ collection: 'member-codes', id: sent.id, overrideAccess: true }).catch(() => undefined)
    console.error(`[کارت آبی] SMS not sent: ${e instanceof SmsError ? e.message : 'unexpected error'}`)
    return { ok: false, error: 'sms' }
  }
  // yesterday's codes are no longer needed for the daily limit
  void payload.delete({ collection: 'member-codes', where: { createdAt: { less_than: since } }, overrideAccess: true }).catch(() => undefined)
  return { ok: true, resendIn: OTP_RESEND_S, ...(showsCodeOnScreen() ? { devCode: code } : {}) }
}

/* ------------------------------------------------------------------- cards */

export type PhotoDoc = { url?: string | null; sizes?: { face?: { url?: string | null } } } | number | null | undefined
type MemberDoc = { id: number; name?: string | null; avatar?: string | null; photo?: PhotoDoc; status?: string | null; createdAt: string; theme?: MemberView['theme'] | null }

export const photoUrl = (p: PhotoDoc) => (p && typeof p === 'object' ? (p.sizes?.face?.url ?? p.url ?? null) : null)
const viewOf = (m: MemberDoc): MemberView => ({
  name: m.name ?? '',
  avatar: faceOf(m.avatar),
  photo: photoUrl(m.photo),
  since: m.createdAt,
  theme: m.theme ?? 'system',
})

export interface Signed {
  id: number
  view: MemberView
}

async function setCookies(sessionId: number, secret: string, view: MemberView, expires: Date) {
  const jar = await cookies()
  jar.set(MEMBER_COOKIE, `${sessionId}.${secret}`, { httpOnly: true, secure: SECURE_COOKIES, sameSite: 'lax', path: '/', expires })
  writeHint(jar, view, expires)
}

type Jar = Awaited<ReturnType<typeof cookies>>
/** A readable twin of the sign-in, so a static page can show the guest's face without asking the server. */
function writeHint(jar: Jar, view: MemberView, expires: Date) {
  const hint = JSON.stringify({ n: view.name, a: view.avatar, p: view.photo })
  jar.set(MEMBER_HINT_COOKIE, hint, { httpOnly: false, secure: SECURE_COOKIES, sameSite: 'lax', path: '/', expires })
}

const deviceOf = (ua: string | null) => {
  if (!ua) return ''
  if (/iPhone|iPad/i.test(ua)) return 'iPhone'
  if (/Android/i.test(ua)) return 'Android'
  return /Mobile/i.test(ua) ? 'Phone' : 'Computer'
}

export type VerifyResult = { ok: true; member: MemberView; fresh: boolean } | { ok: false; error: 'expired' | 'wrong' | 'spent' | 'blocked'; triesLeft?: number }

/** Check the code; the first right one makes the card (if there is none yet) and signs this phone in. */
export async function verifyCode(mobile: string, code: string, userAgent: string | null): Promise<VerifyResult> {
  const payload = await getPayloadClient()
  const phoneKey = phoneKeyOf(mobile)
  const found = await payload.find({
    collection: 'member-codes',
    where: { and: [{ phoneKey: { equals: phoneKey } }, { used: { equals: false } }, { expiresAt: { greater_than: new Date().toISOString() } }] },
    sort: '-createdAt',
    limit: 1,
    overrideAccess: true,
    depth: 0,
  })
  const sent = found.docs[0]
  if (!sent) return { ok: false, error: 'expired' }
  const tries = sent.tries ?? 0
  if (tries >= OTP_TRIES) return { ok: false, error: 'spent' }
  if (!same(sent.codeHash, codeHashOf(phoneKey, code))) {
    await payload.update({ collection: 'member-codes', id: sent.id, data: { tries: tries + 1 }, overrideAccess: true, depth: 0 })
    const left = OTP_TRIES - tries - 1
    return left > 0 ? { ok: false, error: 'wrong', triesLeft: left } : { ok: false, error: 'spent' }
  }
  await payload.update({ collection: 'member-codes', id: sent.id, data: { used: true }, overrideAccess: true, depth: 0 })

  const now = new Date().toISOString()
  const existing = await payload.find({ collection: 'members', where: { phoneKey: { equals: phoneKey } }, limit: 1, overrideAccess: true, depth: 1 })
  let member = existing.docs[0] as MemberDoc | undefined
  if (member?.status === 'blocked') return { ok: false, error: 'blocked' }
  if (!member) {
    member = await withNumber(
      (memberNo) =>
        withCardCode(
          async ({ codeKey, codeSecret }) =>
            (await payload.create({
              collection: 'members',
              data: { phoneKey, phoneSealed: seal(mobile), phoneMasked: maskMobile(mobile), status: 'active', consentAt: now, consentVersion: CONSENT_VERSION, lastSeenAt: now, memberNo, codeKey, codeSecret, unlockedTier: 0 },
              overrideAccess: true,
              depth: 1,
            })) as MemberDoc,
        ),
    )
  } else {
    await payload.update({ collection: 'members', id: member.id, data: { lastSeenAt: now }, overrideAccess: true, depth: 0 })
  }

  const secret = randomBytes(24).toString('base64url')
  const expires = new Date(Date.now() + SESSION_MS)
  const session = await payload.create({
    collection: 'member-sessions',
    data: { member: member.id, secretHash: sha(secret), expiresAt: expires.toISOString(), lastSeenAt: now, device: deviceOf(userAgent) },
    overrideAccess: true,
    depth: 0,
  })
  const view = viewOf(member)
  await setCookies(session.id, secret, view, expires)
  return { ok: true, member: view, fresh: !member.name }
}

/** The card this phone is signed in with, if any. A visit a day later moves the expiry on. */
export async function currentMember(): Promise<Signed | null> {
  const jar = await cookies()
  const [id, secret] = (jar.get(MEMBER_COOKIE)?.value ?? '').split('.')
  if (!id || !secret || !/^\d+$/.test(id)) return null
  const payload = await getPayloadClient()
  const session = await payload.findByID({ collection: 'member-sessions', id: Number(id), overrideAccess: true, depth: 0 }).catch(() => null)
  if (!session || !same(session.secretHash, sha(secret)) || new Date(session.expiresAt).getTime() <= Date.now()) return null
  const memberId = typeof session.member === 'object' ? session.member.id : session.member
  const member = (await payload.findByID({ collection: 'members', id: memberId, overrideAccess: true, depth: 1 }).catch(() => null)) as MemberDoc | null
  if (!member || member.status !== 'active') return null
  if (Date.now() - new Date(session.lastSeenAt ?? 0).getTime() > DAY) {
    const now = new Date().toISOString()
    const expiresAt = new Date(Date.now() + SESSION_MS).toISOString()
    await payload.update({ collection: 'member-sessions', id: session.id, data: { lastSeenAt: now, expiresAt }, overrideAccess: true, depth: 0 }).catch(() => undefined)
    await payload.update({ collection: 'members', id: member.id, data: { lastSeenAt: now }, overrideAccess: true, depth: 0 }).catch(() => undefined)
  }
  return { id: member.id, view: viewOf(member) }
}

export interface ProfileChange {
  name: string
  avatar: string
  /** a new face (already checked by its bytes), or `null` to take the face off */
  photo?: { data: Buffer; kind: 'jpeg' | 'png' | 'webp' } | null
}

/** The guest writes their own card: name, drink and (if they like) a face. */
export async function updateProfile(memberId: number, change: ProfileChange): Promise<MemberView> {
  const payload = await getPayloadClient()
  const before = (await payload.findByID({ collection: 'members', id: memberId, overrideAccess: true, depth: 0 })) as MemberDoc
  const oldPhoto = typeof before.photo === 'number' ? before.photo : null
  let photo: number | null | undefined
  if (change.photo) {
    const { data, kind } = change.photo
    const pic = await payload.create({
      collection: 'member-photos',
      data: {},
      file: { data, mimetype: `image/${kind}`, name: `face-${randomUUID()}.${kind === 'jpeg' ? 'jpg' : kind}`, size: data.length },
      overrideAccess: true,
    })
    photo = pic.id
  } else if (change.photo === null) photo = null

  const doc = (await payload.update({
    collection: 'members',
    id: memberId,
    data: { name: change.name, avatar: change.avatar, ...(photo !== undefined ? { photo } : {}) },
    overrideAccess: true,
    depth: 1,
  })) as MemberDoc
  if (photo !== undefined && oldPhoto && oldPhoto !== photo) await payload.delete({ collection: 'member-photos', id: oldPhoto, overrideAccess: true }).catch(() => undefined)

  const view = viewOf(doc)
  const jar = await cookies()
  const expires = new Date(Date.now() + SESSION_MS)
  writeHint(jar, view, expires)
  return view
}

/** The one consent a guest can change after sign-up: news by SMS (off until they say otherwise). */
export async function setMarketing(memberId: number, on: boolean): Promise<void> {
  const payload = await getPayloadClient()
  await payload.update({ collection: 'members', id: memberId, data: { marketingOptIn: on }, overrideAccess: true, depth: 0 })
}

/** «شب»: how this guest wants the site to look, on every phone they sign in on. */
export async function setTheme(memberId: number, theme: MemberView['theme']): Promise<void> {
  const payload = await getPayloadClient()
  await payload.update({ collection: 'members', id: memberId, data: { theme }, overrideAccess: true, depth: 0 })
}

/** Ask for a printed card; asking again while one waits changes nothing. */
/** The guest reports their card lost: a new code at once, and a line in the log (never the code itself). */
export async function renewOwnCode(memberId: number): Promise<void> {
  await renewCode(memberId)
  const payload = await getPayloadClient()
  await payload.create({ collection: 'audit-log', overrideAccess: true, data: { action: 'points', collectionSlug: 'members', docId: String(memberId), summary: 'مهمان برای کارتش کد تازه ساخت', actorId: `member:${memberId}`, actorName: 'خود مهمان' } }).catch(() => undefined)
}

/** The guest has seen where their card stands now: its moment is not shown again. */
export async function markRankSeen(memberId: number, tier: number): Promise<void> {
  const payload = await getPayloadClient()
  await payload.update({ collection: 'members', id: memberId, data: { seenTier: tier }, depth: 0, overrideAccess: true })
}

export async function requestPrint(memberId: number): Promise<void> {
  const payload = await getPayloadClient()
  const { totalDocs } = await payload.count({ collection: 'member-print-requests', where: { and: [{ member: { equals: memberId } }, { status: { equals: 'open' } }] }, overrideAccess: true })
  if (!totalDocs) await payload.create({ collection: 'member-print-requests', data: { member: memberId, status: 'open' }, overrideAccess: true, depth: 0 })
}

/** Sign this phone out (the card stays). */
export async function signOut(): Promise<void> {
  const jar = await cookies()
  const [id] = (jar.get(MEMBER_COOKIE)?.value ?? '').split('.')
  if (id && /^\d+$/.test(id)) {
    const payload = await getPayloadClient()
    await payload.delete({ collection: 'member-sessions', id: Number(id), overrideAccess: true }).catch(() => undefined)
  }
  jar.delete(MEMBER_COOKIE)
  jar.delete(MEMBER_HINT_COOKIE)
}

/** The guest tears up their card: the number, the face and every sign-in go with it. */
export async function deleteMember(memberId: number): Promise<void> {
  const payload = await getPayloadClient()
  const doc = (await payload.findByID({ collection: 'members', id: memberId, overrideAccess: true, depth: 0 })) as MemberDoc & { phoneKey: string }
  await payload.delete({ collection: 'member-sessions', where: { member: { equals: memberId } }, overrideAccess: true })
  await payload.delete({ collection: 'member-points', where: { member: { equals: memberId } }, overrideAccess: true })
  await payload.delete({ collection: 'member-print-requests', where: { member: { equals: memberId } }, overrideAccess: true })
  // what the guest left stays, without a name on it
  await payload.update({ collection: 'voices', where: { member: { equals: memberId } }, data: { displayName: null, photoShown: false, member: null }, overrideAccess: true, depth: 0 })
  await payload.update({ collection: 'game-passes', where: { member: { equals: memberId } }, data: { guestName: null, avatar: null, member: null }, overrideAccess: true, depth: 0 })
  await payload.delete({ collection: 'member-codes', where: { phoneKey: { equals: doc.phoneKey } }, overrideAccess: true })
  await payload.delete({ collection: 'members', id: memberId, overrideAccess: true })
  if (typeof doc.photo === 'number') await payload.delete({ collection: 'member-photos', id: doc.photo, overrideAccess: true }).catch(() => undefined)
  const jar = await cookies()
  jar.delete(MEMBER_COOKIE)
  jar.delete(MEMBER_HINT_COOKIE)
}
