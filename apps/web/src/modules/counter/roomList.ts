import { counterModeNow } from '@/modules/engine/state'
import { KEYS, keysOf, type KeyHolder, type KeyName } from '@/modules/identity/keys'

/**
 * Every section of «پشت پیشخوان», one per access, in the order of their groups. Client-safe:
 * the cards on the home page, the side panel and the «بخش‌ها» sheet all read this one list.
 */
export interface Room {
  key: KeyName
  /** the card's name on the home page (and the page's h1) */
  title: string
  /** the short name in the side panel and the «بخش‌ها» sheet */
  short: string
  href: string
  ink: string
  ring: string
  soon?: boolean
}

const ROOM: Record<KeyName, { title: string; short?: string; href: string; soon?: boolean }> = {
  today: { title: 'امروز پشت پیشخوان', short: 'امروز', href: '/counter/today' },
  prices: { title: 'قیمت‌ها', href: '/counter/prices' },
  menu: { title: 'منو', href: '/counter/menu' },
  journal: { title: 'مجله', href: '/counter/journal' },
  art: { title: 'هنر و نمایشگاه‌ها', short: 'هنر', href: '#', soon: true },
  events: { title: 'رویدادها', href: '#', soon: true },
  music: { title: 'گرامافون', href: '/counter/music' },
  home: { title: 'صفحه اول', href: '/counter/home' },
  voices: { title: 'صداها', href: '/counter/voices' },
  surveys: { title: 'نظرسنجی‌ها', href: '/counter/surveys' },
  tables: { title: 'میزها و QR', short: 'میزها', href: '/counter/tables' },
  points: { title: 'امتیاز', href: '/counter/points' },
  games: { title: 'بلیت بازی', short: 'بلیت بازی', href: '/counter/games' },
  reports: { title: 'آمار', href: '/counter/reports' },
  settings: { title: 'تنظیمات کافه', short: 'تنظیمات', href: '/counter/settings' },
  'clock-code': { title: 'کد حضور صندوق', href: '/counter/shifts/cashier' },
  shifts: { title: 'برنامه شیفت‌ها', short: 'شیفت‌ها', href: '/counter/shifts' },
  tasks: { title: 'کارها و یادداشت‌ها', short: 'کارها', href: '/counter/tasks' },
  staff: { title: 'کارکنان و دسترسی‌ها', short: 'کارکنان', href: '/counter/keys' },
}

/** The groups as they stand behind the counter: the bar first, then the guests, the stories, running the café. */
export const RING_ORDER = [
  { ring: 'counter', label: 'پیشخوان' },
  { ring: 'guests', label: 'مهمان‌ها' },
  { ring: 'stories', label: 'قصه‌ها و هنر' },
  { ring: 'house', label: 'اداره کافه' },
] as const

const rank = (ring: string) => RING_ORDER.findIndex((r) => r.ring === ring)

export const ROOMS: Room[] = KEYS.map((k) => {
  const r = ROOM[k.key]
  return { key: k.key, title: r.title, short: r.short ?? r.title, href: r.href, soon: r.soon, ink: k.ink, ring: k.ring }
}).sort((a, b) => rank(a.ring) - rank(b.ring))

/** The sections this person may open, in group order. */
export const roomsOf = (user: KeyHolder | null | undefined): Room[] => {
  const own = keysOf(user)
  return ROOMS.filter((r) => r.key === 'shifts'
    ? Boolean(user && user.active !== false && counterModeNow('shifts') !== 'off')
    : own.has(r.key))
}
