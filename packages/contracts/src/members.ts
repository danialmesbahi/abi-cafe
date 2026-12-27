/**
 * «کارت آبی»: a guest's own card (phone, a code by SMS, a name, a drink or a photo).
 * Zod-free and client-safe; shared by the sign-in sheet, the routes and the tests.
 */

/** The code sent by SMS: this many digits, good for this long, and a new one only after the wait. */
export const OTP_LENGTH = 5
export const OTP_TTL_S = 120
export const OTP_RESEND_S = 60
/** Wrong tries one code survives before it is spent. */
export const OTP_TRIES = 5
/** Codes one number may receive in a day (each one costs an SMS). */
export const OTP_PER_DAY = 5
/** A card stays signed in on a phone this long after its last visit. */
export const MEMBER_SESSION_DAYS = 180

/**
 * The faces a guest can choose for their card: the café's own cast (`/brand/avatars/<slug>.svg`),
 * besides a photo of their own. Each has three drawings: at rest, breathing and blinking (`-idle`),
 * and with its own move every few seconds (`-full`).
 */
export const CHARACTERS = [
  { slug: 'humpback', label: 'نهنگ' },
  { slug: 'whale-shark', label: 'کوسه نهنگی' },
  { slug: 'fish', label: 'ماهی' },
  { slug: 'gull', label: 'مرغ دریایی' },
  { slug: 'crab', label: 'خرچنگ' },
  { slug: 'turtle', label: 'لاک‌پشت' },
  { slug: 'diver', label: 'غواص' },
  { slug: 'sailor', label: 'ملوان' },
  { slug: 'hermit', label: 'فنجان‌نشین' },
  { slug: 'cat', label: 'گربه' },
  { slug: 'phone', label: 'تلفن قرمز' },
  { slug: 'palm', label: 'نخل' },
] as const
export type CharacterSlug = (typeof CHARACTERS)[number]['slug']
export const DEFAULT_CHARACTER: CharacterSlug = 'humpback'
export const isCharacter = (a: unknown): a is CharacterSlug => CHARACTERS.some((c) => c.slug === a)
/** Anything else, such as a drink chosen before the cast existed, shows the default character. */
export const faceOf = (slug: unknown): CharacterSlug => (isCharacter(slug) ? slug : DEFAULT_CHARACTER)
export const characterSrc = (slug: unknown, motion: 'rest' | 'idle' | 'full' = 'rest') => `/brand/avatars/${faceOf(slug)}${motion === 'rest' ? '' : `-${motion}`}.svg`

/** The face on a card: the browser crops it square and shrinks it before upload. */
export const MEMBER_PHOTO = { maxBytes: 4 * 1024 * 1024, side: 640 } as const

const latinDigits = (raw: string) =>
  raw.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))

/**
 * An Iranian mobile number in any usual spelling (۰۹۱۲…، 0912…، +98912…، 0098912…، with spaces or
 * dashes) → its 10 digits without the leading zero (`912…`), or null when it is not one.
 */
export function normalizeMobile(raw: string): string | null {
  let d = latinDigits(raw).replace(/[\s\-().]/g, '')
  if (d.startsWith('+')) d = d.slice(1)
  if (d.startsWith('0098')) d = d.slice(4)
  else if (d.startsWith('98') && d.length === 12) d = d.slice(2)
  else if (d.startsWith('0')) d = d.slice(1)
  return /^9\d{9}$/.test(d) ? d : null
}

/** `912…` → `0912…` (how people write it). */
export const localMobile = (m: string) => `0${m}`

/** `912…` → `۰۹۱۲ ••• ۴۵۶۷`-shaped (Latin digits here; the UI turns them Persian). */
export const maskMobile = (m: string) => `0${m.slice(0, 3)} ••• ${m.slice(-4)}`

/** The code the cashier reads off a card: eight digits that stay with it, so it can be printed on the card's back. */
export const CARD_CODE_LENGTH = 8

/**
 * What the QR holds: the site's sign-in page, with the code after `#` (a fragment never reaches a
 * server or a log), so a phone that scans a card opens the café, not a string of digits. No phone, no name.
 */
export const cardQrPayload = (site: string, code: string) => `${site}/me#c=${code}`

/** Typed digits (Persian or Latin, spaced or not) or a scanned QR in, the card's Latin digits out (or null). */
export function normalizeCardCode(raw: string): string | null {
  const text = latinDigits(raw)
  const scanned = new RegExp(`#c=(\\d{${CARD_CODE_LENGTH}})$`).exec(text.trim())
  if (scanned) return scanned[1]!
  const d = text.replace(/[\s\-]/g, '')
  return new RegExp(`^\\d{${CARD_CODE_LENGTH}}$`).test(d) ? d : null
}

/** An order's amount as typed (۳۲۰٬۰۰۰، 320,000، ۳۲۰ ۰۰۰) → tomans, or null when it is not a whole number. */
export function parseToman(raw: string): number | null {
  const d = latinDigits(raw).replace(/[\s,٬،._]/g, '')
  if (!/^\d{1,12}$/.test(d)) return null
  return Number(d)
}

/** The number printed on a bill («فاکتور ۱۲۳۴»), as the till's own system writes it. */
export const BILL_NO_MAX = 20

/** A bill's number as typed (۱۲۳۴، #1234، A-۱۲) → Latin, upper case, no spaces; null when it is not one. */
export function normalizeBillNo(raw: string): string | null {
  const d = latinDigits(raw).replace(/[\s#]/g, '').toUpperCase()
  return d.length <= BILL_NO_MAX && /^[0-9A-Z][0-9A-Z\-/]*$/.test(d) ? d : null
}

/** «هدیه و اصلاح دستی»: the most one line may give or take, and its note for the guest. */
export const MANUAL_POINTS_MAX = 1_000
export const POINTS_NOTE_MAX = 60

/** A membership number as staff type it («۷»، «عضو ۰۰۷»، 7): the number, or null. Never eight digits, which is a card's code. */
export function parseMemberNo(raw: string): number | null {
  const d = latinDigits(raw).replace(/عضو|[\s#]/g, '')
  if (!/^\d{1,7}$/.test(d)) return null
  const n = Number(d)
  return n > 0 ? n : null
}

/** Persian or Latin digits in, the code's Latin digits out (or null). */
export function normalizeOtp(raw: string): string | null {
  const d = latinDigits(raw).replace(/\s/g, '')
  return new RegExp(`^\\d{${OTP_LENGTH}}$`).test(d) ? d : null
}

/** What the site's pages may know about the signed-in guest (also kept in a readable hint cookie). */
export interface MemberView {
  name: string
  avatar: string
  photo: string | null
  since: string
  /** «شب»: this guest's choice for the site's look (lib/theme.ts); 'system' follows the device */
  theme: 'system' | 'light' | 'dark'
}
export const MEMBER_HINT_COOKIE = 'abi_card'
