/**
 * The games section («بازی‌های آبی»): what guests holding a pass from the counter may do.
 * Zod-free and client-safe; shared by the site, the counter's ticket room and the game server.
 */

/** A pass lets one person in for this many hours from its first use. An unused pass dies as long after it was made. */
export const PASS_HOURS = 24
/** The most passes one tap at the counter makes (a table of friends). */
export const PASS_BATCH_MAX = 8
/** Codes are 8 digits, typed or read from the QR (the QR carries it after `#`, never to the server's logs). */
export const PASS_CODE_LENGTH = 8
export const NAME_MAX = 18

/** Every game, in the order the hall offers them. `ready: false` shows «به‌زودی». */
export const GAMES = [
  { game: 'dooz', label: 'دوز', players: 2, ready: true },
  { game: 'mench', label: 'منچ', players: 4, ready: false },
  { game: 'takhte', label: 'تخته‌نرد', players: 2, ready: false },
] as const
export type GameName = (typeof GAMES)[number]['game']
export const READY_GAMES = GAMES.filter((g) => g.ready).map((g) => g.game) as GameName[]
export const isReadyGame = (g: unknown): g is GameName => (READY_GAMES as readonly unknown[]).includes(g)

/** A guest is a drink of the café: the menu's own drawings (`/brand/items/<slug>.webp`). */
export const AVATARS = [
  { slug: 'cappuccino', label: 'کاپوچینو' },
  { slug: 'karak', label: 'کرک' },
  { slug: 'hot-chocolate', label: 'هات چاکلت' },
  { slug: 'iced-latte', label: 'آیس لاته' },
  { slug: 'saffron-tea', label: 'چای زعفران' },
  { slug: 'espresso', label: 'اسپرسو' },
  { slug: 'mocha', label: 'موکا' },
  { slug: 'affogato', label: 'آفوگاتو' },
  { slug: 'sour-tea', label: 'چای ترش' },
  { slug: 'rose-saffron', label: 'گل‌سرخ و زعفران' },
  { slug: 'vimto', label: 'ویمتو' },
  { slug: 'cookie', label: 'کوکی' },
] as const
export type AvatarSlug = (typeof AVATARS)[number]['slug']
export const isAvatar = (a: unknown): a is AvatarSlug => AVATARS.some((x) => x.slug === a)
export const avatarSrc = (slug: string) => `/brand/items/${isAvatar(slug) ? slug : 'cappuccino'}.webp`

/** Persian or Latin digits in, the 8 Latin digits out (or null when it is not a code). */
export function normalizePassCode(raw: string): string | null {
  const digits = raw
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/[\s\-_.•]/g, '')
  return new RegExp(`^\\d{${PASS_CODE_LENGTH}}$`).test(digits) ? digits : null
}

/** What the hall knows about each guest. */
export interface HallGuest {
  id: string
  name: string
  avatar: string
  status: 'free' | 'playing'
}
