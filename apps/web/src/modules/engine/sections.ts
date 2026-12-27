import type { KeyName } from '@/modules/identity/keys'

/**
 * «موتورخانه»: the sections of the site the developer can switch, and their modes. Client-safe
 * (no server imports): the panel, the proxy and every gate read this one list.
 *
 * A section has up to two sides:
 *  - guest: the public pages (internal paths, without the locale) and their public API;
 *  - counter: the keys whose rooms «پشت پیشخوان» opens for it.
 * Each side has its own mode, so a section can be ready behind the counter before guests see it.
 */
export const GUEST_MODES = ['on', 'readonly', 'maintenance', 'off'] as const
export type GuestMode = (typeof GUEST_MODES)[number]
export const COUNTER_MODES = ['on', 'readonly', 'maintenance', 'off'] as const
export type CounterMode = (typeof COUNTER_MODES)[number]

export const MODE_LABEL: Record<GuestMode, { label: string; hint: string }> = {
  on: { label: 'روشن', hint: 'همه‌چیز عادی' },
  readonly: { label: 'فقط خواندنی', hint: 'دیده می‌شود، ولی فرستادن بسته است' },
  maintenance: { label: 'در دست تعمیر', hint: 'به جایش کارت «در دست تعمیر» می‌آید' },
  off: { label: 'خاموش', hint: 'انگار نیست: نه لینکی، نه صفحه‌ای، نه در گوگل' },
}

export interface Section {
  id: string
  label: string
  hint: string
  guest?: {
    /** page paths (prefixes) on the site, without the locale */
    paths: string[]
    /** the public API folder under /api/public that writes for it */
    api?: string
    /** does the guest side send anything (so «فقط خواندنی» means something)? */
    writes?: boolean
  }
  counterReadOnly?: boolean
  counter?: KeyName[]
}

export const SECTIONS = [
  { id: 'journal', label: 'مجله', hint: 'نوشته‌ها، دفتر یادبود و نوشته‌های مهمان‌ها', guest: { paths: ['/journal'], api: 'journal', writes: true }, counter: ['journal'] },
  { id: 'menu', label: 'منو', hint: 'منوی QR، سینی و نقشه‌ی طعم', guest: { paths: ['/menu', '/m'] }, counter: ['menu'] },
  { id: 'voices', label: 'صداها', hint: 'شنیدن و گذاشتن صدا', guest: { paths: ['/voices'], api: 'voices', writes: true }, counter: ['voices'] },
  { id: 'surveys', label: 'نظرسنجی‌ها', hint: 'نظر بده و پاسخ‌ها', guest: { paths: ['/surveys', '/s'], api: 'surveys', writes: true }, counter: ['surveys'] },
  { id: 'games', label: 'بازی‌ها', hint: 'بازی‌های آبی و بلیت‌هایشان', guest: { paths: ['/games'], api: 'games', writes: true }, counter: ['games'] },
  { id: 'music', label: 'گرامافون', hint: 'آهنگ‌های صفحه اول و پخش‌کننده', guest: { paths: [] }, counter: ['music'] },
  { id: 'instagram', label: 'اینستاگرام', hint: 'تازه‌های اینستاگرام در صفحه اول', guest: { paths: [] } },
  { id: 'members', label: 'کارت آبی', hint: 'پروفایل مهمان‌ها و ورودِ پیش از هر کار؛ تا روشن نباشد از کسی ورود خواسته نمی‌شود', guest: { paths: ['/me'], api: 'members', writes: true }, counter: ['points', 'guests'] },
  { id: 'calls', label: 'صدا زدن از میز', hint: 'دکمه صدا زدن مهمان پشت میز و هشدار پیشخوان', guest: { paths: [], api: 'table', writes: true } },
  { id: 'about', label: 'درباره آبی', hint: 'صفحه‌ی درباره', guest: { paths: ['/about'] } },
  { id: 'today', label: 'امروز', hint: 'اتاق «امروز» پیشخوان', counter: ['today'] },
  { id: 'prices', label: 'قیمت‌ها', hint: 'اتاق قیمت‌ها', counter: ['prices'] },
  { id: 'home', label: 'صفحه اول', hint: 'اتاق ویترین صفحه اول', counter: ['home'] },
  { id: 'tables', label: 'میزها و QR', hint: 'اتاق میزها و QRهای روی میز', counter: ['tables'] },
  { id: 'reports', label: 'آمار', hint: 'اتاق آمار مدیر', counter: ['reports'] },
  { id: 'settings', label: 'تنظیمات کافه', hint: 'ساعت، آدرس و تعطیلی‌ها', counter: ['settings'] },
  { id: 'shifts', label: 'شیفت‌ها و حضور', hint: 'برنامه کاری، عدم حضور و ورود و خروج اعضا', counterReadOnly: true, counter: ['shifts'] },
  { id: 'tasks', label: 'کارها و یادداشت‌ها', hint: 'کار و یادداشت برای هر نفر', counter: ['tasks'] },
] as const satisfies readonly Section[]

export type SectionId = (typeof SECTIONS)[number]['id']
export const SECTION_BY_ID = Object.fromEntries(SECTIONS.map((s) => [s.id, s])) as unknown as Record<SectionId, Section>

export interface Modes {
  guest: Partial<Record<SectionId, GuestMode>>
  counter: Partial<Record<SectionId, CounterMode>>
}

/** Where the site starts before the panel was ever touched: every section on. */
export const DEFAULT_MODES: Modes = { guest: {}, counter: {} }

export const counterModesFor = (s: Section) => COUNTER_MODES.filter(m => m !== 'readonly' || s.counterReadOnly)
export const guestModesFor = (s: Section): readonly GuestMode[] => GUEST_MODES.filter((m) => m !== 'readonly' || s.guest?.writes)

/** Keep only known sections and allowed modes (anything else stored is ignored). */
export function cleanModes(raw: unknown): Modes {
  const out: Modes = { guest: {}, counter: {} }
  const r = (raw && typeof raw === 'object' ? raw : {}) as { guest?: Record<string, unknown>; counter?: Record<string, unknown> }
  for (const s of SECTIONS as readonly Section[]) {
    const id = s.id as SectionId
    const g = r.guest?.[id]
    if (s.guest && typeof g === 'string' && guestModesFor(s).includes(g as GuestMode)) out.guest[id] = g as GuestMode
    const c = r.counter?.[id]
    if (s.counter && typeof c === 'string' && (counterModesFor(s) as readonly string[]).includes(c)) out.counter[id] = c as CounterMode
  }
  return out
}

/** The section a site path (without the locale) belongs to, if any. */
export function sectionOfPath(path: string): SectionId | null {
  for (const s of SECTIONS as readonly Section[]) {
    if (s.guest?.paths.some((p) => path === p || path.startsWith(`${p}/`))) return s.id as SectionId
  }
  return null
}
