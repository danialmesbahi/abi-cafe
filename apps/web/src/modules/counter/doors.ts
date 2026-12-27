import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import { toFaDigits } from '@/lib/persian'
import { tehranDate } from '@/lib/tehran'
import { holds, type KeyName } from '@/modules/identity/keys'
import { tableStates } from '@/modules/tables/codes'
import { roomsOf, type Room, type RoomKey } from './roomList'
import type { Staff } from './session'

/**
 * The cards on the home page: one per section this person may open, each with a live number and
 * line. Every card opens a page of «پشت پیشخوان»; the raw panel is never one of them.
 */
export interface Door extends Room {
  /** the live number, big on the door (Persian digits); absent when there is nothing to count */
  stat?: string
  line: string
  urgent?: boolean
}

const fa = (n: number) => toFaDigits(n)

export async function doorsFor(staff: Staff): Promise<Door[]> {
  const payload = await getPayloadClient()
  const since = (days: number) => new Date(Date.now() - days * 864e5).toISOString()
  const startOfDay = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Tehran' }))
  startOfDay.setHours(0, 0, 0, 0)

  const has = (k: KeyName) => holds(staff, k)
  const count = (collection: Parameters<typeof payload.count>[0]['collection'], where?: object) =>
    payload.count({ collection, where: where as never, overrideAccess: true }).then((r) => r.totalDocs).catch(() => 0)

  const [soldOut, items, pending, responses, views, people, posts, tracks, playing, notes, tableScans, stamps, cards, guestWords, guestStories] = await Promise.all([
    has('today') ? count('menu-items', { or: [{ status: { equals: 'soldOut' } }, { soldOutOn: { equals: tehranDate() } }] }) : 0,
    has('menu') || has('prices') ? count('menu-items', { status: { not_equals: 'hidden' } }) : 0,
    has('voices') ? count('voices', { status: { equals: 'pending' } }) : 0,
    has('surveys') ? count('survey-responses', { createdAt: { greater_than: since(7) } }) : 0,
    has('reports') ? count('analytics-events', { name: { equals: 'page_view' }, createdAt: { greater_than: startOfDay.toISOString() } }) : 0,
    has('staff') ? count('users', { active: { not_equals: false } }) : 0,
    has('journal') ? count('posts', { and: [{ _status: { equals: 'draft' } }, { member: { exists: false } }] }) : 0,
    has('music') ? count('tracks', { published: { equals: true } }) : 0,
    has('games') ? count('game-passes', { and: [{ status: { equals: 'active' } }, { expiresAt: { greater_than: new Date().toISOString() } }] }) : 0,
    has('tasks') ? count('staff-notes', { active: { equals: true } }) : 0,
    has('tables') ? tableScansSince(startOfDay) : 0,
    has('points') ? count('member-points', { and: [{ day: { equals: tehranDate() } }, { reason: { equals: 'order' } }, { reversedBy: { exists: false } }] }) : 0,
    has('guests') ? count('members', { status: { equals: 'active' } }) : 0,
    has('journal') ? count('journal-notes', { status: { equals: 'pending' } }) : 0,
    has('journal') ? count('posts', { and: [{ guestState: { equals: 'waiting' } }, { _status: { equals: 'draft' } }] }) : 0,
  ])

  const live: Record<RoomKey, Pick<Door, 'stat' | 'line' | 'urgent'>> = {
    attendance: { line: 'ورود و خروجت را با گوشی، در کافه ثبت کن' },
    notes: { line: 'برای یک نفر، چند نفر یا یک شیفت؛ فوری هم می‌شود' },
    today: soldOut ? { stat: fa(soldOut), line: 'آیتم «تموم شد» خورده' } : { line: 'همه‌چیز امروز هست' },
    prices: { stat: fa(items), line: 'آیتم روی منو' },
    menu: { stat: fa(items), line: 'آیتم، در دسته‌ها' },
    voices: pending ? { stat: fa(pending), line: 'صدا منتظر شنیدن', urgent: true } : { line: 'صدای تازه‌ای منتظر نیست' },
    surveys: { stat: fa(responses), line: 'پاسخ در هفته گذشته' },
    tables: tableScans ? { stat: fa(tableScans), line: 'اسکن QR میز از نیمه‌شب' } : { line: 'میز بساز، QR چاپ کن' },
    guests: cards ? { stat: fa(cards), line: 'کارت آبی در دفتر' } : { line: 'هنوز کسی کارت نساخته' },
    points: stamps ? { stat: fa(stamps), line: 'فاکتور امروز مهر خورده' } : { line: 'کد مهمان را بزن، فاکتور را مهر کن' },
    games: playing ? { stat: fa(playing), line: 'بلیت بازی فعال' } : { line: 'بلیت بده، بازی شروع شود' },
    journal: guestWords + guestStories
      ? { stat: fa(guestWords + guestStories), line: guestStories ? 'نوشته و یادداشت مهمان منتظر خواندن' : 'یادداشت مهمان منتظر خواندن', urgent: true }
      : posts ? { stat: fa(posts), line: 'پیش‌نویس منتظر' } : { line: 'پیش‌نویسی نمانده' },
    music: { stat: fa(tracks), line: 'صفحه روی گرامافون' },
    art: { line: 'به‌زودی همین‌جا' },
    events: { line: 'به‌زودی همین‌جا' },
    home: { line: 'ترکیب و متن‌ها' },
    reports: { stat: fa(views), line: 'بازدید از نیمه‌شب' },
    settings: { line: 'ساعت، آدرس، تعطیلی‌ها' },
    shifts: { line: has('shifts') || has('staff') ? 'تنظیم برنامه و بررسی عدم حضور اعضا' : 'برنامه هفته و ماه من، و عدم حضور' },
    tasks: notes ? { stat: fa(notes), line: 'کار و یادداشت روی صفحه‌ی افراد' } : { line: 'برای کسی کاری بگذار' },
    staff: { stat: fa(people), line: 'نفر در کافه' },
  }
  return roomsOf(staff).map((r) => ({ ...r, ...live[r.key] }))
}

/** Scans of the tables' QRs since a moment (a table that is off no longer carries its code, so it is not counted). */
async function tableScansSince(at: Date): Promise<number> {
  const codes = [...(await tableStates()).keys()]
  if (!codes.length) return 0
  const payload = await getPayloadClient()
  return payload
    .count({ collection: 'analytics-events', where: { and: [{ name: { equals: 'qr_open' } }, { source: { in: codes.map((c) => `qr:${c}`) } }, { createdAt: { greater_than: at.toISOString() } }] }, overrideAccess: true })
    .then((r) => r.totalDocs)
    .catch(() => 0)
}

/** The one thing worth a red dot in the side panel of every room: voices waiting to be heard. */
export async function waitingVoices(staff: Staff): Promise<number> {
  if (!holds(staff, 'voices')) return 0
  const payload = await getPayloadClient()
  return payload
    .count({ collection: 'voices', where: { status: { equals: 'pending' } }, overrideAccess: true })
    .then((r) => r.totalDocs)
    .catch(() => 0)
}
