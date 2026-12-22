import { counterModeNow } from '@/modules/engine/state'
import { KEYS, keysOf, type KeyHolder, type KeyName } from '@/modules/identity/keys'

/**
 * Every section of «پشت پیشخوان», one per access, in the order of their groups. Client-safe:
 * the cards on the home page, the side panel and the «بخش‌ها» sheet all read this one list.
 */
/** A room is opened by a key, or (like «ورود و خروج» and «یادداشت برای همکار») by every active member without one. */
export type RoomKey = KeyName | 'attendance' | 'notes'

export interface Room {
  key: RoomKey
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
  guests: { title: 'دفتر مهمان‌ها', short: 'مهمان‌ها', href: '/counter/guests' },
  points: { title: 'مهر فاکتور', href: '/counter/points' },
  games: { title: 'بلیت بازی', short: 'بلیت بازی', href: '/counter/games' },
  reports: { title: 'آمار', href: '/counter/reports' },
  settings: { title: 'تنظیمات کافه', short: 'تنظیمات', href: '/counter/settings' },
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

/** Rooms every active member opens, with no key on the board: their own punches, their own shifts, a note for a colleague. */
const OPEN_ROOMS: Room[] = [
  { key: 'attendance', title: 'ورود و خروج', short: 'ورود و خروج', href: '/counter/attendance', ink: 'palm', ring: 'counter' },
  { key: 'notes', title: 'یادداشت برای همکار', short: 'یادداشت همکار', href: '/counter/notes', ink: 'saffron', ring: 'counter' },
]
const openToAll = (key: RoomKey) => key === 'attendance' || key === 'shifts'

export const ROOMS: Room[] = [
  ...OPEN_ROOMS,
  ...KEYS.map((k): Room => {
    const r = ROOM[k.key]
    return { key: k.key, title: r.title, short: r.short ?? r.title, href: r.href, soon: r.soon, ink: k.ink, ring: k.ring }
  }),
].sort((a, b) => rank(a.ring) - rank(b.ring))

/** The sections this person may open, in group order. */
export const roomsOf = (user: KeyHolder | null | undefined): Room[] => {
  const own = keysOf(user)
  const active = Boolean(user && user.active !== false)
  return ROOMS.filter((r) => {
    // «ورود و خروج» and «شیفت‌ها» ride on the shifts section of «موتورخانه».
    if (openToAll(r.key)) return active && counterModeNow('shifts') !== 'off'
    // «یادداشت برای همکار» rides on the tasks section, fully on only; whoever holds «کارها» writes notes there instead.
    if (r.key === 'notes') return active && !own.has('tasks') && counterModeNow('tasks') === 'on'
    return own.has(r.key as KeyName)
  })
}
