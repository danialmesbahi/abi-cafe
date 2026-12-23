'use client'

import { announceCard, readCardHint } from './components/cardHint'
import { MEMBER_HINT_COOKIE, type MemberView } from '@abi/contracts/members'

/**
 * «اول وارد شو، بعد ادامه بده»: reading the site is open to everyone; anything a guest does on it
 * (a voice, a survey, calling the waiter, a game, a comment…) asks for their card first.
 *
 *   if (!(await needGuest('voice'))) return   // they closed the sheet
 *   …carry on with the very thing they pressed
 *
 * It answers at once for a guest who is signed in, and when cards are switched off on this server
 * (nobody could sign in then, so nobody is asked). Otherwise the one sign-in sheet
 * (components/SignInSheet.tsx, mounted once in the site's layout) rises over the page, which keeps
 * everything the guest has written. The server decides for itself (guard.ts); when it still answers
 * 401 `signed_out`, ask once more with `again` and send the same thing again.
 */
export type GuestReason = 'voice' | 'survey' | 'call' | 'game' | 'comment' | 'like' | 'save' | 'write'
/** `member`: already signed in, only the name is missing */
export type Ask = { reason: GuestReason; member: MemberView | null; done: (ok: boolean) => void }

/** The sheet's way in: a function while it is mounted, null when cards are off, undefined until the page is alive. */
let sheet: ((ask: Ask) => void) | null | undefined
const waiting: (() => void)[] = []
const MOUNT_WAIT_MS = 2500

export function mountGate(open: ((ask: Ask) => void) | null) {
  sheet = open
  waiting.splice(0).forEach((go) => go())
  return () => {
    sheet = undefined
  }
}

/** The name on the card this phone holds ('' when none): to greet, or to fill a name field. */
export const guestName = () => readCardHint()?.n ?? ''

/** Would `needGuest` answer without asking anything? */
export const isGuest = () => sheet === null || Boolean(guestName())

export async function needGuest(reason: GuestReason, { again = false }: { again?: boolean } = {}): Promise<boolean> {
  if (!again && guestName()) return true
  if (sheet === undefined) await Promise.race([new Promise<void>((go) => waiting.push(go)), new Promise((go) => setTimeout(go, MOUNT_WAIT_MS))])
  // no sheet here: go on, and let the server decide (but never ask it the same thing twice)
  if (!sheet) return !again
  const now = again || readCardHint() ? await standing() : null
  if (now === 'in') return true
  const open = sheet
  return new Promise((done) => open({ reason, member: now, done }))
}

/** What the server says of this phone: signed in, signed in without a name yet, or nobody it knows. */
async function standing(): Promise<'in' | MemberView | null> {
  try {
    const res = await fetch('/api/public/members/me', { cache: 'no-store' })
    // closed meanwhile: nobody can sign in, so nobody is asked
    if (res.status === 404 || res.status === 503) return 'in'
    if (res.ok) {
      const { member } = (await res.json()) as { member: MemberView }
      return member.name ? 'in' : member
    }
    if (res.status === 401) forgetHint()
  } catch {
    // offline: the sheet's own form says so
  }
  return null
}

/** The server no longer knows this phone: the readable twin of its sign-in goes too. */
function forgetHint() {
  document.cookie = `${MEMBER_HINT_COOKIE}=; path=/; max-age=0`
  announceCard()
}
