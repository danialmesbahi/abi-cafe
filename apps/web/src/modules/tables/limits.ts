/** «میزها و QR»: client-safe limits and words, shared by the room, the collection and the actions. */
export const TABLE_NAME_MAX = 24

export const TABLE_STATES = ['active', 'paused', 'blocked'] as const
export type TableState = (typeof TABLE_STATES)[number]

export const STATE_LABEL: Record<TableState, string> = {
  active: 'روشن',
  paused: 'موقتاً خاموش',
  blocked: 'مسدود برای همیشه',
}

/** A table's code: short (fewer modules, scans from further), random, no look-alike letters. */
export const CODE_RE = /^[a-z0-9-]{1,40}$/

/* ------------------------------------------------- «صدا زدن»: a guest calls from their table */

/** Scanning a table's QR opens this long a sitting at that table. */
export const TABLE_SESSION_MS = 3600_000

/** The reasons a guest can call for. `line` is what the counter sees and hears after the table's name. */
export const CALL_REASONS = [
  { key: 'order', label: 'سفارش می‌دم', line: 'سفارش داره' },
  { key: 'bill', label: 'حساب می‌خوام', line: 'حساب می‌خواد' },
  { key: 'water', label: 'آب یا دستمال', line: 'آب یا دستمال می‌خواد' },
  { key: 'other', label: 'یه کاری داشتم', line: 'کارتون داره' },
  { key: 'urgent', label: 'کار خیلی فوری', line: 'کار خیلی فوری داره' },
] as const
/** The one call that never asks the guest to sign in first. */
export const OPEN_REASON = 'urgent' satisfies CallReason
export type CallReason = (typeof CALL_REASONS)[number]['key']
export const CALL_REASON_KEYS = CALL_REASONS.map((r) => r.key) as CallReason[]
export const CALL_REASON = Object.fromEntries(CALL_REASONS.map((r) => [r.key, r])) as Record<CallReason, (typeof CALL_REASONS)[number]>

/** where a call stands for the guest who made it */
export type CallState = 'ringing' | 'unreached' | 'unanswered' | 'coming'

export interface GuestCall {
  id: number
  reason: CallReason
  state: CallState
  /** the first name of whoever is on the way */
  who: string | null
}
export interface GuestTable {
  v: number
  table: string
  until: number
  calls: GuestCall[]
  /** how long (ms) each reason's key still rests after its last press */
  wait: Partial<Record<CallReason, number>>
}

export interface StaffCall {
  id: number
  table: string
  /** the number in the table's name, for the spoken line (none: «یه میز») */
  no: number | null
  reason: CallReason
  at: number
  /** the caller's name on their card (an urgent call can come without one) */
  guest: string | null
}
export interface StaffCalls {
  v: number
  /** the reasons this person answers; empty: no alerts for them at all */
  duty: CallReason[]
  calls: StaffCall[]
}
