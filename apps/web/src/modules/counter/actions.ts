'use server'

import { randomInt } from 'node:crypto'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { getPayloadClient } from '@/lib/payload'
import { cleanFa } from '@/lib/persian'
import { clientIp, forgetRate, rateLimit } from '@/lib/security'
import { grantedKeys, KEY_NAMES, TAG_INKS, type KeyName, type TagInk } from '@/modules/identity/keys'
import { isTaskShift, type TaskShift } from '@/modules/team/limits'
import { offKeys } from '@/modules/engine/state'
import { waitingVoices } from './doors'
import { cookieName, currentSessionId, getStaff, onThisSite, setSessionCookie } from './session'

export type ActionResult<T = object> = ({ ok: true } & T) | { ok: false; error: string }

/* ------------------------------------------------------------------ helpers */

const ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789' // no 0/o, 1/l/i: readable aloud and on a phone
/** A one-time password, readable over a counter: three groups of four. */
function tempPassword(): string {
  const pick = () => Array.from({ length: 4 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('')
  return `${pick()}-${pick()}-${pick()}`
}

const USERNAME = /^[a-z0-9][a-z0-9._-]{2,23}$/
const normUsername = (s: string) => s.trim().toLowerCase()

/** Payload errors → a calm Persian sentence (our own APIErrors already speak Persian). */
function say(e: unknown, fallback = 'کار انجام نشد. دوباره امتحان کنید.'): string {
  const err = e as { message?: string; data?: { errors?: { path?: string; message?: string }[] }; isPublic?: boolean }
  const fieldErr = err?.data?.errors?.[0]
  if (fieldErr?.path === 'username') return 'این نام کاربری را کس دیگری دارد.'
  if (fieldErr?.path === 'email') return 'این ایمیل را کس دیگری دارد.'
  const msg = err?.message ?? ''
  if (/[؀-ۿ]/.test(msg)) return msg
  return fallback
}

async function keeper() {
  const staff = await getStaff()
  if (!staff) redirect('/counter/login')
  return staff
}

async function audit(action: string, summary: string, actor: { id: number | string; name?: string | null }) {
  const payload = await getPayloadClient()
  await payload.create({
    collection: 'audit-log',
    overrideAccess: true,
    data: { action, collectionSlug: 'counter', summary: summary.slice(0, 480), actorId: String(actor.id), actorName: actor.name ?? '' },
  })
}

/* ------------------------------------------------------------------ door */

/**
 * What a sign-in answers: in, or why not. `field` points at the one field to fix (it is shown
 * under that field); without it the answer is about the whole try, shown above the fields with
 * its own `title`.
 */
export type LoginResult = { ok: true } | { ok: false; error: string; title?: string; field?: 'id' | 'password' }

const WRONG: LoginResult = {
  ok: false,
  title: 'نام کاربری یا رمز درست نیست',
  error: 'با دقت دوباره بنویس. پنج رمز اشتباه پشت سر هم، حساب را پانزده دقیقه قفل می‌کند.',
}

export async function loginAction(_prev: LoginResult | null, form: FormData): Promise<LoginResult> {
  const id = String(form.get('id') ?? '').trim()
  const password = String(form.get('password') ?? '')
  if (!id) return { ok: false, field: 'id', error: 'نام کاربری را بنویس.' }
  if (!password) return { ok: false, field: 'password', error: 'رمز را بنویس.' }

  const h = await headers()
  const limit = rateLimit(`counter-login:${clientIp(h)}`, 12, 10 * 60_000)
  if (!limit.ok) return { ok: false, title: 'کمی صبر کن', error: 'چند بار پشت سر هم اشتباه شد. چند دقیقه دیگر دوباره امتحان کن.' }

  const payload = await getPayloadClient()
  let firstVisit = false
  try {
    const data = id.includes('@') ? { email: id.toLowerCase(), password } : { username: normUsername(id), password }
    const res = await payload.login({ collection: 'users', data: data as { email: string; password: string } })
    if (!res.token) return WRONG
    await setSessionCookie(res.token, res.exp)
    // the whole café shares one Wi-Fi address: only wrong keys should count against it
    forgetRate(`counter-login:${clientIp(h)}`)
    await audit('login', `ورود به پشت پیشخوان`, res.user as { id: number; name?: string })
    if (res.user && (res.user as { mustChangePassword?: boolean }).mustChangePassword) firstVisit = true
  } catch (e) {
    const err = e as { name?: string; status?: number; message?: string }
    if (err.name === 'LockedAuth' || err.status === 423)
      return { ok: false, title: 'این حساب فعلاً قفل است', error: 'بعد از چند رمز اشتباه، حساب پانزده دقیقه بسته می‌ماند. کمی بعد دوباره امتحان کن.' }
    // 403 comes from our own beforeLogin hook (someone taken off the staff list) and already speaks Persian.
    if (err.status === 403 && err.message) {
      const [title, rest] = err.message.split('؛').map((t) => t.trim())
      return { ok: false, title, error: rest || err.message }
    }
    return WRONG
  }
  // Without JavaScript (or before the page has woken up) the form arrives as a plain POST:
  // go straight in. With JavaScript the sign-in card lifts away and the page goes in by itself.
  const next = String(form.get('next') ?? '')
  const safe = /^\/counter(\/|$|\?)/.test(next) && !next.startsWith('//') ? next : '/counter'
  if (form.get('js') !== '1') redirect(firstVisit ? '/counter/me?first=1' : safe)
  return { ok: true }
}

export async function logoutAction(): Promise<void> {
  const staff = await getStaff()
  const sid = await currentSessionId()
  if (staff && sid) {
    const payload = await getPayloadClient()
    const sessions = ((staff as { sessions?: { id: string }[] }).sessions ?? []).filter((s) => s.id !== sid)
    await payload.update({ collection: 'users', id: staff.id, data: { sessions } as never, overrideAccess: true })
  }
  ;(await cookies()).delete(await cookieName())
  redirect('/counter/login')
}

/* ------------------------------------------------------------------ me */

/** A new password: done, or what is wrong and (when it is one field's fault) which field. */
export type PasswordResult = { ok: true } | { ok: false; error: string; field?: 'current' | 'next' | 'again' }

export async function changePasswordAction(_prev: PasswordResult | null, form: FormData): Promise<PasswordResult> {
  const me = await keeper()
  const current = String(form.get('current') ?? '')
  const next = String(form.get('next') ?? '')
  const again = String(form.get('again') ?? '')
  if (!me.mustChangePassword && !current) return { ok: false, field: 'current', error: 'رمز فعلی را بنویس.' }
  if (next.length < 8) return { ok: false, field: 'next', error: 'رمز تازه دست‌کم هشت حرف باشد.' }
  if (next !== again) return { ok: false, field: 'again', error: 'با رمز تازه یکی نیست.' }
  const payload = await getPayloadClient()
  if (!me.mustChangePassword) {
    try {
      const login = me.username ? { username: me.username, password: current } : { email: me.email!, password: current }
      await payload.login({ collection: 'users', data: login as { email: string; password: string } })
    } catch {
      return { ok: false, field: 'current', error: 'رمز فعلی درست نیست.' }
    }
  }
  await payload.update({ collection: 'users', id: me.id, data: { password: next, mustChangePassword: false }, overrideAccess: true })
  // A new password ends every session (other phones included); this device opens a fresh one.
  const fresh = me.username ? { username: me.username, password: next } : { email: me.email!, password: next }
  const res = await payload.login({ collection: 'users', data: fresh as { email: string; password: string } })
  if (res.token) await setSessionCookie(res.token, res.exp)
  await audit('password', 'رمز خودش را عوض کرد', me)
  revalidatePath('/counter', 'layout')
  if (form.get('js') !== '1' && me.mustChangePassword) redirect('/counter')
  return { ok: true }
}

/** The red dots of the panels, read again as you move between pages (they live in the layout). */
export async function badgesAction(): Promise<Partial<Record<KeyName, number>>> {
  const staff = await getStaff()
  if (!staff) return {}
  const voices = await waitingVoices(staff)
  return voices ? { voices } : {}
}

/** My own name, as it shows behind the counter (my title and my access stay with the manager). */
export async function setNameAction(name: string): Promise<ActionResult<{ name: string }>> {
  const me = await keeper()
  const clean = cleanFa(String(name ?? '')).replace(/\s+/g, ' ').trim()
  if (clean.length < 2) return { ok: false, error: 'نام دست‌کم دو حرف باشد.' }
  if (clean.length > 40) return { ok: false, error: 'نام حداکثر ۴۰ حرف باشد.' }
  const payload = await getPayloadClient()
  try {
    await payload.update({ collection: 'users', id: me.id, data: { name: clean }, user: me, overrideAccess: false })
    revalidatePath('/counter', 'layout')
    return { ok: true, name: clean }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** My face on the counter: one small square photo, shown only behind the counter. */
const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const PHOTO_MAX = 6 * 1024 * 1024

const photoIdOf = (me: { photo?: unknown }) => {
  const p = me.photo as number | { id?: number } | null | undefined
  return typeof p === 'object' && p ? (p.id ?? null) : (p ?? null)
}

export async function setPhotoAction(form: FormData): Promise<ActionResult<{ url: string }>> {
  const me = await keeper()
  const file = form.get('photo')
  if (!(file instanceof File) || !file.size) return { ok: false, error: 'عکسی انتخاب نشده.' }
  if (!PHOTO_TYPES.includes(file.type)) return { ok: false, error: 'فقط عکس (JPG، PNG یا WebP).' }
  if (file.size > PHOTO_MAX) return { ok: false, error: 'این عکس خیلی بزرگ است.' }
  const payload = await getPayloadClient()
  const before = photoIdOf(me)
  try {
    const doc = await payload.create({
      collection: 'staff-photos',
      data: {},
      file: { data: Buffer.from(await file.arrayBuffer()), mimetype: file.type, name: `face-${me.id}.${file.type.split('/')[1]}`, size: file.size },
      user: me,
      overrideAccess: false,
    })
    await payload.update({ collection: 'users', id: me.id, data: { photo: doc.id }, user: me, overrideAccess: false })
    if (before) await payload.delete({ collection: 'staff-photos', id: before, user: me, overrideAccess: false }).catch(() => undefined)
    revalidatePath('/counter', 'layout')
    return { ok: true, url: onThisSite(doc.sizes?.face?.url ?? doc.url) ?? '' }
  } catch (e) {
    return { ok: false, error: say(e, 'عکس گذاشته نشد. دوباره امتحان کن.') }
  }
}

export async function removePhotoAction(): Promise<ActionResult> {
  const me = await keeper()
  const before = photoIdOf(me)
  if (!before) return { ok: true }
  const payload = await getPayloadClient()
  try {
    await payload.update({ collection: 'users', id: me.id, data: { photo: null }, user: me, overrideAccess: false })
    await payload.delete({ collection: 'staff-photos', id: before, user: me, overrideAccess: false }).catch(() => undefined)
    revalidatePath('/counter', 'layout')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/* ------------------------------------------------------------------ the key board */

export async function createPersonAction(input: {
  name: string
  username: string
  title?: string
  keys: string[]
  tagInk?: string
  taskShifts?: TaskShift[]
}): Promise<ActionResult<{ id: number; username: string; tempPassword: string }>> {
  const me = await keeper()
  const name = input.name.trim()
  const username = normUsername(input.username)
  if (name.length < 2) return { ok: false, error: 'نام را بنویسید.' }
  if (!USERNAME.test(username)) return { ok: false, error: 'نام کاربری: ۳ تا ۲۴ حرف انگلیسی کوچک، عدد، نقطه یا خط تیره.' }
  const taskShifts = input.taskShifts ?? []
  if (!Array.isArray(taskShifts) || !taskShifts.every(isTaskShift)) {
    return { ok: false, error: 'برچسب شیفت درست نیست.' }
  }
  const keys = input.keys.filter((k): k is KeyName => KEY_NAMES.includes(k as KeyName))
  const tagInk = (TAG_INKS as readonly string[]).includes(input.tagInk ?? '') ? (input.tagInk as TagInk) : 'sky'
  const password = tempPassword()
  const payload = await getPayloadClient()
  try {
    const doc = await payload.create({
      collection: 'users',
      data: {
        name, username, title: input.title?.trim() || undefined, keys, tagInk,
        taskShifts: [...new Set(taskShifts)], active: true, mustChangePassword: true, password,
      },
      user: me,
      overrideAccess: false,
    })
    revalidatePath('/counter/keys')
    return { ok: true, id: doc.id, username, tempPassword: password }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

export async function setKeysAction(id: number, keys: string[]): Promise<ActionResult<{ keys: KeyName[] }>> {
  const me = await keeper()
  const off = offKeys()
  const payload = await getPayloadClient()
  try {
    // keys of rooms switched off in «موتورخانه» are not on the board: whoever had one keeps it for when it comes back
    const before = await payload.findByID({ collection: 'users', id, depth: 0, user: me, overrideAccess: false })
    const kept = [...grantedKeys(before)].filter((k) => off.has(k))
    const clean = [...new Set([...keys.filter((k): k is KeyName => KEY_NAMES.includes(k as KeyName) && !off.has(k as KeyName)), ...kept])]
    const doc = await payload.update({ collection: 'users', id, data: { keys: clean }, user: me, overrideAccess: false })
    revalidatePath('/counter/keys')
    return { ok: true, keys: ((doc.keys ?? []) as KeyName[]).filter((k) => !off.has(k)) }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

export async function updateTagAction(id: number, input: { name?: string; title?: string; tagInk?: string }): Promise<ActionResult> {
  const me = await keeper()
  const data: Record<string, unknown> = {}
  if (input.name !== undefined) {
    if (input.name.trim().length < 2) return { ok: false, error: 'نام را بنویسید.' }
    data.name = input.name.trim()
  }
  if (input.title !== undefined) data.title = input.title.trim()
  if (input.tagInk !== undefined && (TAG_INKS as readonly string[]).includes(input.tagInk)) data.tagInk = input.tagInk
  const payload = await getPayloadClient()
  try {
    await payload.update({ collection: 'users', id, data, user: me, overrideAccess: false })
    revalidatePath('/counter/keys')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** Take a tag off the board (they can no longer sign in, history stays) or hang it back. */
export async function setActiveAction(id: number, active: boolean): Promise<ActionResult> {
  const me = await keeper()
  const payload = await getPayloadClient()
  try {
    await payload.update({ collection: 'users', id, data: { active }, user: me, overrideAccess: false })
    // Taking someone off the board also ends their open sessions on every device.
    if (!active) await payload.update({ collection: 'users', id, data: { sessions: [] } as never, overrideAccess: true })
    revalidatePath('/counter/keys')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** Forgot their password: a fresh one-time password, every device signed out. */
export async function resetPasswordAction(id: number): Promise<ActionResult<{ tempPassword: string }>> {
  const me = await keeper()
  const password = tempPassword()
  const payload = await getPayloadClient()
  try {
    // The access check runs with the keeper's own permissions first …
    await payload.update({ collection: 'users', id, data: { mustChangePassword: true }, user: me, overrideAccess: false })
    // … then the password and sessions, which are not ordinary fields.
    await payload.update({ collection: 'users', id, data: { password, sessions: [] } as never, overrideAccess: true })
    await audit('reset-password', `رمز یک‌بارمصرف تازه برای شماره ${id}`, me)
    return { ok: true, tempPassword: password }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}
