import { offKeys } from '@/modules/engine/state'

/**
 * «تابلوی کلیدها»: access is a set of keys per person, granted by whoever holds the
 * "staff" key. Role presets are only starting points. Client-safe (no server imports).
 */
export const KEYS = [
  { key: 'today', label: 'امروز', hint: '«تموم شد / دوباره هست»، ویژه‌ها، کیک روز و اعلان روز', ring: 'counter', ink: 'sky' },
  { key: 'prices', label: 'قیمت‌ها', hint: 'تغییر قیمت آیتم‌ها و نسخه‌ها', ring: 'counter', ink: 'saffron' },
  { key: 'menu', label: 'منو', hint: 'ساختن و ویرایش آیتم‌ها و دسته‌ها', ring: 'counter', ink: 'tile' },
  { key: 'journal', label: 'مجله', hint: 'نوشته‌ها، بخش‌ها، برچسب‌ها و نویسنده‌ها', ring: 'stories', ink: 'ink' },
  { key: 'art', label: 'هنر', hint: 'هنرمندان، نمایشگاه‌ها و آثار', ring: 'stories', ink: 'clay' },
  { key: 'events', label: 'رویدادها', hint: 'شب موسیقی، کارگاه، کتاب‌خوانی و …', ring: 'stories', ink: 'palm' },
  { key: 'music', label: 'گرامافون', hint: 'آهنگ‌های آبی و جلدهایشان', ring: 'stories', ink: 'ink' },
  { key: 'home', label: 'صفحه‌ی اول', hint: 'ترکیب و متن‌های صفحه‌ی اول', ring: 'stories', ink: 'sky' },
  { key: 'voices', label: 'صداها', hint: 'شنیدن، تأیید و انتشار صداهای مهمان‌ها', ring: 'guests', ink: 'red' },
  { key: 'surveys', label: 'نظرسنجی‌ها', hint: 'ساختن نظرسنجی و دیدن نتایج', ring: 'guests', ink: 'saffron' },
  { key: 'tables', label: 'میزها و QR', hint: 'ساختن میز، چاپ QR روی میز و دیدن بازدید منو از هر میز', ring: 'guests', ink: 'sky' },
  { key: 'guests', label: 'دفتر مهمان‌ها', hint: 'فهرست مهمان‌های کارت آبی، پرونده، برچسب و یادداشت هر مهمان', ring: 'guests', ink: 'tile' },
  { key: 'points', label: 'مهر فاکتور', hint: 'مهر زدن فاکتور مهمان با کد کارتش و دادن صدف', ring: 'guests', ink: 'saffron' },
  { key: 'games', label: 'بلیت بازی', hint: 'دادن بلیت بخش بازی به مهمان‌ها و دیدن بلیت‌های امروز', ring: 'guests', ink: 'palm' },
  { key: 'reports', label: 'آمار', hint: 'بازدیدها، پرطرفدارها و گزارش‌ها', ring: 'house', ink: 'tile' },
  { key: 'settings', label: 'تنظیمات کافه', hint: 'ساعت کاری، آدرس و تعطیلی‌ها', ring: 'house', ink: 'palm' },
  { key: 'shifts', label: 'مدیریت شیفت‌ها', hint: 'تنظیم برنامه کاری اعضا و بررسی عدم حضور', ring: 'house', ink: 'sky' },
  { key: 'tasks', label: 'کارها و یادداشت‌ها', hint: 'گذاشتن کار و یادداشت برای هر نفر، و دیدن اینکه دیده یا انجام شده', ring: 'house', ink: 'saffron' },
  { key: 'staff', label: 'کارکنان', hint: 'تابلوی کلیدها: آدم‌ها و دسترسی‌هایشان', ring: 'house', ink: 'ink' },
] as const

export type KeyName = (typeof KEYS)[number]['key']
export const KEY_NAMES = KEYS.map((k) => k.key) as KeyName[]
export const KEY_BY_NAME = Object.fromEntries(KEYS.map((k) => [k.key, k])) as Record<KeyName, (typeof KEYS)[number]>

export const RINGS = [
  { ring: 'counter', label: 'پیشخوان' },
  { ring: 'stories', label: 'قصه‌ها و هنر' },
  { ring: 'guests', label: 'مهمان‌ها' },
  { ring: 'house', label: 'خانه' },
] as const

/** Ready-made key rings: a starting point the manager adjusts per person. */
export const PRESETS = [
  { preset: 'owner', label: 'مدیر', keys: KEY_NAMES },
  { preset: 'barista', label: 'باریستا', keys: ['today'] as KeyName[] },
  { preset: 'cashier', label: 'صندوق‌دار', keys: ['today', 'prices', 'games', 'points'] as KeyName[] },
  { preset: 'content', label: 'محتوا و هنر', keys: ['journal', 'art', 'events', 'music', 'home', 'voices', 'surveys'] as KeyName[] },
] as const
export type PresetName = (typeof PRESETS)[number]['preset']

/** v1 roles, kept only to migrate old accounts. */
export const LEGACY_ROLE_KEYS: Record<string, KeyName[]> = {
  admin: KEY_NAMES,
  editor: ['today', 'prices', 'menu', 'journal', 'art', 'events', 'music', 'home', 'surveys'],
  moderator: ['voices', 'surveys'],
}

/** Tag colours a person's key tag can wear on the board. */
export const TAG_INKS = ['sky', 'cream', 'vermilion', 'tile', 'saffron', 'palm'] as const
export type TagInk = (typeof TAG_INKS)[number]

export interface KeyHolder {
  keys?: (string | null)[] | null
  roles?: (string | null)[] | null
  active?: boolean | null
}

/** The keys a person has been given (explicit keys, or migrated from v1 roles). Inactive people hold none. */
export function grantedKeys(user: KeyHolder | null | undefined): Set<KeyName> {
  if (!user || user.active === false) return new Set()
  const explicit = (user.keys ?? []).filter((k): k is KeyName => KEY_NAMES.includes(k as KeyName))
  if (explicit.length) return new Set(explicit)
  return new Set((user.roles ?? []).flatMap((r) => (r ? LEGACY_ROLE_KEYS[r] ?? [] : [])))
}

/** The keys a person actually holds: those given, less any whose rooms «موتورخانه» has switched off. */
export function keysOf(user: KeyHolder | null | undefined): Set<KeyName> {
  const own = grantedKeys(user)
  for (const k of offKeys()) own.delete(k)
  return own
}

/** Does this person hold any of these keys? */
export function holds(user: KeyHolder | null | undefined, ...wanted: KeyName[]): boolean {
  const own = keysOf(user)
  return wanted.some((k) => own.has(k))
}

/** Which preset (if any) exactly matches a set of keys. */
export function presetOf(keys: Iterable<KeyName>): PresetName | null {
  const set = new Set(keys)
  const match = PRESETS.find((p) => p.keys.length === set.size && p.keys.every((k) => set.has(k)))
  return match?.preset ?? null
}
