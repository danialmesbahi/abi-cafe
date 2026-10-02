'use server'

import { randomInt } from 'node:crypto'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { getPayloadClient } from '@/lib/payload'
import { clientIp, forgetRate, rateLimit } from '@/lib/security'
import { KEY_NAMES, TAG_INKS, type KeyName, type TagInk } from '@/modules/identity/keys'
import { cookieName, currentSessionId, getStaff, setSessionCookie } from './session'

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

export async function loginAction(_prev: ActionResult | null, form: FormData): Promise<ActionResult> {
  const id = String(form.get('id') ?? '').trim()
  const password = String(form.get('password') ?? '')
  if (!id || !password) return { ok: false, error: 'نام کاربری و رمز را بنویسید.' }

  const h = await headers()
  const limit = rateLimit(`counter-login:${clientIp(h)}`, 12, 10 * 60_000)
  if (!limit.ok) return { ok: false, error: 'چند بار پشت سر هم اشتباه شد. چند دقیقهٔ دیگر امتحان کنید.' }

  const payload = await getPayloadClient()
  let firstVisit = false
  try {
    const data = id.includes('@') ? { email: id.toLowerCase(), password } : { username: normUsername(id), password }
    const res = await payload.login({ collection: 'users', data: data as { email: string; password: string } })
    if (!res.token) return { ok: false, error: 'این کلید در را باز نکرد.' }
    await setSessionCookie(res.token, res.exp)
    // the whole café shares one Wi-Fi address: only wrong keys should count against it
    forgetRate(`counter-login:${clientIp(h)}`)
    await audit('login', `ورود به پشت پیشخوان`, res.user as { id: number; name?: string })
    if (res.user && (res.user as { mustChangePassword?: boolean }).mustChangePassword) firstVisit = true
  } catch (e) {
    const err = e as { name?: string; status?: number; message?: string }
    if (err.name === 'LockedAuth' || err.status === 423) return { ok: false, error: 'این حساب برای چند دقیقه قفل شد. کمی بعد دوباره امتحان کنید.' }
    // 403 comes from our own beforeLogin hook (a tag taken off the board) and already speaks Persian.
    if (err.status === 403 && err.message) return { ok: false, error: err.message }
    return { ok: false, error: 'این کلید در را باز نکرد. نام کاربری یا رمز را دوباره نگاه کنید.' }
  }
  // Without JavaScript (or before the page has woken up) the form arrives as a plain POST:
  // go straight in. With JavaScript the door plays its opening, then goes in by itself.
  const next = String(form.get('next') ?? '')
  const safe = /^\/(counter|admin)(\/|$|\?)/.test(next) && !next.startsWith('//') ? next : '/counter'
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

export async function changePasswordAction(_prev: ActionResult | null, form: FormData): Promise<ActionResult> {
  const me = await keeper()
  const current = String(form.get('current') ?? '')
  const next = String(form.get('next') ?? '')
  const again = String(form.get('again') ?? '')
  if (next.length < 8) return { ok: false, error: 'رمز تازه دست‌کم هشت حرف باشد.' }
  if (next !== again) return { ok: false, error: 'دو رمز تازه یکی نیستند.' }
  const payload = await getPayloadClient()
  if (!me.mustChangePassword) {
    try {
      const login = me.username ? { username: me.username, password: current } : { email: me.email!, password: current }
      await payload.login({ collection: 'users', data: login as { email: string; password: string } })
    } catch {
      return { ok: false, error: 'رمز فعلی درست نیست.' }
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

/* ------------------------------------------------------------------ the key board */

export async function createPersonAction(input: {
  name: string
  username: string
  title?: string
  keys: string[]
  tagInk?: string
}): Promise<ActionResult<{ id: number; username: string; tempPassword: string }>> {
  const me = await keeper()
  const name = input.name.trim()
  const username = normUsername(input.username)
  if (name.length < 2) return { ok: false, error: 'نام را بنویسید.' }
  if (!USERNAME.test(username)) return { ok: false, error: 'نام کاربری: ۳ تا ۲۴ حرف انگلیسی کوچک، عدد، نقطه یا خط تیره.' }
  const keys = input.keys.filter((k): k is KeyName => KEY_NAMES.includes(k as KeyName))
  const tagInk = (TAG_INKS as readonly string[]).includes(input.tagInk ?? '') ? (input.tagInk as TagInk) : 'sky'
  const password = tempPassword()
  const payload = await getPayloadClient()
  try {
    const doc = await payload.create({
      collection: 'users',
      data: { name, username, title: input.title?.trim() || undefined, keys, tagInk, active: true, mustChangePassword: true, password },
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
  const clean = keys.filter((k): k is KeyName => KEY_NAMES.includes(k as KeyName))
  const payload = await getPayloadClient()
  try {
    const doc = await payload.update({ collection: 'users', id, data: { keys: clean }, user: me, overrideAccess: false })
    revalidatePath('/counter/keys')
    return { ok: true, keys: (doc.keys ?? []) as KeyName[] }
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
    await audit('reset-password', `رمز یک‌بارمصرف تازه برای شمارهٔ ${id}`, me)
    return { ok: true, tempPassword: password }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}
