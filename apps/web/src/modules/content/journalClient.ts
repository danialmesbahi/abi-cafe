'use client'

import { fetchToken } from '@/lib/fetchToken'
import { needGuest, type GuestReason } from '@/modules/members/gate'

/** Browser side of the journal's public routes: asks for the guest's card when it is needed, carries the form token, and says what went wrong in the café's words. */

const WORDS: Record<string, string> = {
  rate_limited: 'امروز زیاد نوشتی. کمی بعد دوباره بفرست.',
  closed: 'دفتر یادبود این نوشته بسته است.',
  invalid: 'چیزی در نوشته‌ات جا نیفتاد. یک بار نگاهش کن و دوباره بفرست.',
  not_found: 'این نوشته دیگر اینجا نیست.',
  off: 'ورود مهمان‌ها فعلاً بسته است.',
}
const NET = 'وصل نشد. اینترنتت را نگاه کن و دوباره بزن.'

let token: Promise<string | null> | null = null
/** Ask for a form token as soon as the guest starts to write, so it is old enough by the time they send. */
export function warmToken() {
  token ??= fetchToken('journal')
}

export type Answer<T> = { ok: true; data: T } | { ok: false; words: string | null }

/** `words: null` means the guest closed the sign-in sheet: nothing went wrong, nothing to say. */
export async function journalCall<T>(path: string, o: { method: 'GET' | 'POST' | 'DELETE'; reason: GuestReason; body?: object; signed?: boolean }): Promise<Answer<T>> {
  if (!(await needGuest(o.reason))) return { ok: false, words: null }
  let asked = false
  let retoken = false
  for (;;) {
    if (o.signed) warmToken()
    try {
      const res = await fetch(`/api/public/journal/${path}`, {
        method: o.method,
        cache: 'no-store',
        ...(o.body ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...o.body, ...(o.signed ? { formToken: await token, website: '' } : {}) }) } : {}),
      })
      const data = (await res.json().catch(() => ({}))) as T & { error?: string }
      if (res.ok) {
        if (o.signed) token = null
        return { ok: true, data }
      }
      if (res.status === 401 && !asked) {
        asked = true
        if (await needGuest(o.reason, { again: true })) continue
        return { ok: false, words: null }
      }
      if (data.error === 'token' && !retoken) {
        retoken = true
        token = fetchToken('journal')
        await token
        await new Promise((go) => setTimeout(go, 1700))
        continue
      }
      // the switchboard answers in whole sentences («این بخش فعلاً فقط خواندنی است.»)
      return { ok: false, words: WORDS[data.error ?? ''] ?? (/[آ-ی]/.test(data.error ?? '') ? data.error! : NET) }
    } catch {
      return { ok: false, words: NET }
    }
  }
}
