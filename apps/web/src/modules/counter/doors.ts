import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import { toFaDigits } from '@/lib/persian'
import { tehranDate } from '@/lib/tehran'
import { holds, type KeyName } from '@/modules/identity/keys'
import type { Staff } from './session'

/**
 * The doors on «امروز»: one per area this person holds a key to, each with a live line.
 * `href` points to the staff space when that room is built, otherwise to the advanced panel
 * (marked `advanced`), so nothing is ever a dead end.
 */
export interface Door {
  key: KeyName
  title: string
  line: string
  href: string
  advanced?: boolean
  soon?: boolean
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

  const [soldOut, items, pending, responses, views, people, posts, tracks] = await Promise.all([
    has('today') ? count('menu-items', { or: [{ status: { equals: 'soldOut' } }, { soldOutOn: { equals: tehranDate() } }] }) : 0,
    has('menu') || has('prices') ? count('menu-items', { status: { not_equals: 'hidden' } }) : 0,
    has('voices') ? count('voices', { status: { equals: 'pending' } }) : 0,
    has('surveys') ? count('survey-responses', { createdAt: { greater_than: since(7) } }) : 0,
    has('reports') ? count('analytics-events', { name: { equals: 'page_view' }, createdAt: { greater_than: startOfDay.toISOString() } }) : 0,
    has('staff') ? count('users', { active: { not_equals: false } }) : 0,
    has('journal') ? count('posts', { _status: { equals: 'draft' } }) : 0,
    has('music') ? count('tracks', { published: { equals: true } }) : 0,
  ])

  const doors: Door[] = []
  if (has('today'))
    doors.push({
      key: 'today',
      title: 'امروز پشت پیشخوان',
      line: soldOut ? `${fa(soldOut)} آیتم «تموم شد» خورده` : 'همه‌چیز امروز هست',
      href: '/counter/today',
    })
  if (has('prices')) doors.push({ key: 'prices', title: 'قیمت‌ها', line: `${fa(items)} آیتم روی منو`, href: '/admin/collections/menu-items', advanced: true })
  if (has('menu')) doors.push({ key: 'menu', title: 'منو', line: `${fa(items)} آیتم، در دسته‌ها`, href: '/admin/collections/menu-items', advanced: true })
  if (has('voices'))
    doors.push({ key: 'voices', title: 'صداها', line: pending ? `${fa(pending)} صدا منتظر شنیدن` : 'صدای تازه‌ای منتظر نیست', href: '/admin/collections/voices', advanced: true, urgent: pending > 0 })
  if (has('surveys')) doors.push({ key: 'surveys', title: 'نظرسنجی‌ها', line: `${fa(responses)} پاسخ در هفتهٔ گذشته`, href: '/admin/collections/surveys', advanced: true })
  if (has('journal')) doors.push({ key: 'journal', title: 'مجله', line: posts ? `${fa(posts)} پیش‌نویس منتظر` : 'پیش‌نویسی نمانده', href: '/admin/collections/posts', advanced: true })
  if (has('music')) doors.push({ key: 'music', title: 'گرامافون', line: `${fa(tracks)} صفحه روی گرامافون`, href: '/admin/collections/tracks', advanced: true })
  if (has('art')) doors.push({ key: 'art', title: 'هنر و نمایشگاه‌ها', line: 'به‌زودی همین‌جا', href: '#', soon: true })
  if (has('events')) doors.push({ key: 'events', title: 'رویدادها', line: 'به‌زودی همین‌جا', href: '#', soon: true })
  if (has('home')) doors.push({ key: 'home', title: 'صفحهٔ اول', line: 'ترکیب و متن‌ها', href: '/admin/globals/home-page', advanced: true })
  if (has('reports')) doors.push({ key: 'reports', title: 'آمار', line: `${fa(views)} بازدید از نیمه‌شب`, href: '/admin', advanced: true })
  if (has('settings')) doors.push({ key: 'settings', title: 'تنظیمات کافه', line: 'ساعت، آدرس، تعطیلی‌ها', href: '/admin/globals/site-settings', advanced: true })
  if (has('staff')) doors.push({ key: 'staff', title: 'تابلوی کلیدها', line: `${fa(people)} نفر روی تابلو`, href: '/counter/keys' })
  return doors
}
