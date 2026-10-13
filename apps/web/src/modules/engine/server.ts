import 'server-only'
import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import { cookies, headers } from 'next/headers'
import { getPayloadClient } from '@/lib/payload'
import { clientIp } from '@/lib/security'
import { SECURE_COOKIES } from '@/lib/site'
import { currentSessionId, getStaff, type Staff } from '@/modules/counter/session'
import { storedModes, withCeiling } from './boot'
import { cleanModes, DEFAULT_MODES, SECTIONS, type Modes, type Section, type SectionId } from './sections'
import { guestModeNow, setSnapshot, snapshot } from './state'
import { base32, totpAt } from './totp'

/**
 * «موتورخانه» on the server: loading the switches, the gates every page and public route asks,
 * and the panel's own lock (the owner, a second code, a short session of its own).
 */

/* ------------------------------------------------------------------ the switches */

export async function readStoredModes(): Promise<Modes> {
  return storedModes(await getPayloadClient())
}

/** Read the switches from the database into this process. */
export async function loadEngine(): Promise<Modes> {
  try {
    const modes = withCeiling(await readStoredModes())
    setSnapshot(modes)
    return modes
  } catch {
    // no database (a build without one, a hiccup): keep what we had, else the defaults
    const modes = snapshot()?.modes ?? withCeiling(DEFAULT_MODES)
    setSnapshot(modes)
    return modes
  }
}

/** The switches, loaded if this process has none yet (or they are older than a minute). */
export async function ensureEngine(): Promise<void> {
  const s = snapshot()
  if (!s || Date.now() - s.at > 60_000) await loadEngine()
}

/** For a page or layout of a guest section: its mode now. */
export async function guestMode(id: SectionId) {
  await ensureEngine()
  return guestModeNow(id)
}

/**
 * For a public route: null when it may go on, else the answer to send. Reads (GET) pass in
 * «فقط خواندنی»; under repair answers 503 with Retry-After; off answers 404 as if it never was.
 */
export async function apiGate(id: SectionId, method = 'POST'): Promise<Response | null> {
  const mode = await guestMode(id)
  if (mode === 'on') return null
  if (mode === 'off') return Response.json({ ok: false, error: 'not found' }, { status: 404 })
  if (mode === 'readonly' && (method === 'GET' || method === 'HEAD')) return null
  return Response.json(
    { ok: false, error: mode === 'readonly' ? 'این بخش فعلاً فقط خواندنی است.' : 'این بخش فعلاً در دست تعمیر است.' },
    { status: 503, headers: { 'Retry-After': '3600', 'Cache-Control': 'no-store' } },
  )
}

/** Guest sections switched off now: their links leave the header, footer, home page and sitemap. */
export async function offSections(): Promise<SectionId[]> {
  await ensureEngine()
  return (SECTIONS as readonly Section[]).filter((s) => s.guest && guestModeNow(s.id as SectionId) === 'off').map((s) => s.id as SectionId)
}

/* ------------------------------------------------------------------ the panel's lock */

const OWNER = () => (process.env.ENGINE_OWNER ?? '').trim().toLowerCase()
const TOTP_SECRET = () => (process.env.ENGINE_TOTP_SECRET ?? '').replace(/\s+/g, '').toUpperCase()
export const SESSION_MINUTES = 30
const COOKIE = 'abi-engine'
export const ENGINE_PATH = '/counter/engine'
const MAX_FAILS = 5
const LOCK_MINUTES = 15

/** Is the panel set up on this server at all (an owner and a second-code secret)? */
export const engineConfigured = () => Boolean(OWNER() && TOTP_SECRET().length >= 16)

/**
 * The owner, signed in to the counter as themself: the one account named on the server
 * (ENGINE_OWNER: their username or email), never a key anyone can hand out.
 */
export async function engineOwner(): Promise<Staff | null> {
  if (!engineConfigured()) return null
  const staff = await getStaff()
  if (!staff || staff.mustChangePassword) return null
  const owner = OWNER()
  const names = [staff.username, staff.email].filter(Boolean).map((v) => String(v).toLowerCase())
  return names.includes(owner) ? staff : null
}

const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b))
const sessionKey = () => createHash('sha256').update(`engine|${process.env.PAYLOAD_SECRET ?? ''}|${TOTP_SECRET()}`).digest()
const sign = (body: string) => createHmac('sha256', sessionKey()).update(body).digest('base64url')

async function device(): Promise<string> {
  const h = await headers()
  return `${clientIp(h)} • ${(h.get('user-agent') ?? '').slice(0, 140)}`
}

async function log(entry: { event: 'enter' | 'fail' | 'locked' | 'switch' | 'leave'; who?: string; section?: string; side?: string; before?: string; after?: string }) {
  const payload = await getPayloadClient()
  await payload.create({ collection: 'engine-log', data: { ...entry, device: await device() }, overrideAccess: true })
}

/** The owner with an open panel session on this very device and sign-in (and when it ends); otherwise null. */
export async function engineSession(): Promise<(Staff & { engineUntil: number }) | null> {
  const owner = await engineOwner()
  if (!owner) return null
  const raw = (await cookies()).get(COOKIE)?.value ?? ''
  const [exp, sig] = raw.split('.')
  if (!exp || !sig || !(Number(exp) > Date.now())) return null
  const sid = (await currentSessionId()) ?? ''
  return same(sig, sign(`${owner.id}|${sid}|${exp}`)) ? { ...owner, engineUntil: Number(exp) } : null
}

export type Unlock = { ok: true } | { ok: false; error: string }

/** The second code: good once, within a step either side, five tries before a 15-minute lock. */
export async function unlockEngine(code: string): Promise<Unlock> {
  const owner = await engineOwner()
  if (!owner) return { ok: false, error: 'not found' }
  const payload = await getPayloadClient()
  const room = (await payload.findGlobal({ slug: 'engine-room', depth: 0, overrideAccess: true })) as {
    lastStep?: number | null
    fails?: number | null
    lockedUntil?: string | null
  }
  if (room.lockedUntil && new Date(room.lockedUntil).getTime() > Date.now()) {
    return { ok: false, error: 'قفل است. پانزده دقیقه بعد دوباره امتحان کن.' }
  }
  const digits = code.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/\D/g, '')
  const now = Math.floor(Date.now() / 30_000)
  let hit = 0
  if (digits.length === 6) {
    const secret = base32(TOTP_SECRET())
    for (const step of [now - 1, now, now + 1]) if (step > (room.lastStep ?? 0) && same(totpAt(secret, step), digits)) hit = step
  }
  if (!hit) {
    const fails = (room.fails ?? 0) + 1
    const lock = fails >= MAX_FAILS
    await payload.updateGlobal({
      slug: 'engine-room',
      data: { fails: lock ? 0 : fails, lockedUntil: lock ? new Date(Date.now() + LOCK_MINUTES * 60_000).toISOString() : room.lockedUntil },
      overrideAccess: true,
    })
    await log({ event: lock ? 'locked' : 'fail', who: owner.username ?? owner.email ?? String(owner.id) })
    return { ok: false, error: lock ? 'پنج بار اشتباه: پانزده دقیقه قفل شد.' : 'کد درست نبود.' }
  }
  await payload.updateGlobal({ slug: 'engine-room', data: { lastStep: hit, fails: 0, lockedUntil: null }, overrideAccess: true })
  const exp = String(Date.now() + SESSION_MINUTES * 60_000)
  const sid = (await currentSessionId()) ?? ''
  ;(await cookies()).set(COOKIE, `${exp}.${sign(`${owner.id}|${sid}|${exp}`)}`, {
    httpOnly: true,
    sameSite: 'strict',
    secure: SECURE_COOKIES,
    path: ENGINE_PATH,
    expires: new Date(Number(exp)),
  })
  await log({ event: 'enter', who: owner.username ?? owner.email ?? String(owner.id) })
  return { ok: true }
}

export async function lockEngine() {
  const owner = await engineSession()
  ;(await cookies()).set(COOKIE, '', { httpOnly: true, sameSite: 'strict', secure: SECURE_COOKIES, path: ENGINE_PATH, maxAge: 0 })
  if (owner) await log({ event: 'leave', who: owner.username ?? owner.email ?? String(owner.id) })
}

/** Change one side of one section (the caller has checked the session). */
export async function writeMode(owner: Staff, id: SectionId, side: 'guest' | 'counter', mode: string): Promise<Modes> {
  const stored = await readStoredModes()
  const next = cleanModes({ ...stored, [side]: { ...stored[side], [id]: mode } })
  if (next[side][id] !== mode) throw new Error('حالت نامعتبر')
  const payload = await getPayloadClient()
  await payload.updateGlobal({ slug: 'engine-room', data: { modes: next as unknown as Record<string, unknown> }, overrideAccess: true })
  await log({ event: 'switch', who: owner.username ?? owner.email ?? String(owner.id), section: id, side, before: stored[side][id] ?? 'on', after: mode })
  return loadEngine()
}

export interface LogLine {
  id: number
  at: string
  event: string
  section?: string | null
  side?: string | null
  before?: string | null
  after?: string | null
  device?: string | null
}
export async function engineLog(limit = 40): Promise<LogLine[]> {
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'engine-log', sort: '-createdAt', limit, depth: 0, overrideAccess: true, pagination: false })
  return res.docs.map((d) => ({ id: d.id as number, at: d.createdAt, event: d.event, section: d.section, side: d.side, before: d.before, after: d.after, device: d.device }))
}
