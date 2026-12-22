import { toLatinDigits, cleanFa, searchKey } from '@/lib/persian'
import { daysBetween } from '@/lib/jalali'
import { RANKS, addDays, weekOf } from './ranks'

/**
 * «دفتر مهمان‌ها»: how the café reads its guests. Pure and client-safe: the server hands over one
 * row per card (./book.ts) and everything here only sorts them. A visit is a Tehran day with at
 * least one stamped bill, so two bills in one evening are one visit.
 */
export const TILL_LINE_MAX = 120
export const NOTE_MAX = 600
export const TAGS_MAX = 8
export const TAG_LEN = 24

/** Whatever was typed, as up to eight short labels, each once. */
export function cleanTags(raw: unknown): string[] {
  if (!Array.isArray(raw)) return []
  const out: string[] = []
  for (const t of raw) {
    const tag = typeof t === 'string' ? cleanFa(t).replace(/[«»#،,]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, TAG_LEN).trim() : ''
    if (tag && !out.some((x) => searchKey(x) === searchKey(tag))) out.push(tag)
  }
  return out.slice(0, TAGS_MAX)
}

/* ------------------------------------------------------------------ states */

/** Where a guest stands with the café, one word each. */
export const STATES = [
  { key: 'regular', label: 'همیشگی', hint: 'در ۶۰ روز گذشته دست‌کم ۴ بار آمده' },
  { key: 'new', label: 'تازه', hint: 'کارتش را در ۳۰ روز گذشته ساخته' },
  { key: 'some', label: 'گاهی', hint: 'گاهی سر می‌زند' },
  { key: 'fading', label: 'کم‌پیدا', hint: 'از فاصله همیشگی خودش خیلی گذشته؛ وقت یک سلام است' },
  { key: 'gone', label: 'رفته', hint: 'بیش از ۹۰ روز است نیامده' },
  { key: 'never', label: 'بی‌مهر', hint: 'کارت ساخته ولی هنوز فاکتوری مهر نکرده' },
  { key: 'blocked', label: 'بسته', hint: 'کارتش را کافه بسته است' },
] as const
export type GuestState = (typeof STATES)[number]['key']
export const STATE_BY_KEY = Object.fromEntries(STATES.map((s) => [s.key, s])) as Record<GuestState, (typeof STATES)[number]>

const NEW_DAYS = 30
const REGULAR_VISITS = 4
const REGULAR_DAYS = 60
const FADE_FLOOR = 14
const GONE_DAYS = 90

/** A guest's own usual gap between visits, in days (the middle of their last dozen); null before the third visit. */
export function usualGap(days: readonly string[]): number | null {
  if (days.length < 3) return null
  const last = days.slice(-13)
  const gaps = last.slice(1).map((d, i) => daysBetween(last[i]!, d)).sort((a, b) => a - b)
  return gaps[Math.floor(gaps.length / 2)]!
}

/** `days`: the guest's visits, oldest first, each day once. */
export function stateOf(g: { blocked: boolean; joined: string; days: readonly string[] }, today: string): GuestState {
  if (g.blocked) return 'blocked'
  const last = g.days.at(-1)
  if (!last) return 'never'
  const since = daysBetween(last, today)
  if (since > GONE_DAYS) return 'gone'
  const gap = usualGap(g.days)
  if (gap !== null && since > Math.max(FADE_FLOOR, gap * 2)) return 'fading'
  const after = addDays(today, -REGULAR_DAYS)
  if (g.days.filter((d) => d > after).length >= REGULAR_VISITS) return 'regular'
  return daysBetween(g.joined, today) <= NEW_DAYS ? 'new' : 'some'
}

/** Visits in each of the last `n` café weeks (Saturday first), oldest first; the last one is the week that is running. */
export function weeksOf(days: readonly string[], today: string, n: number): number[] {
  const now = weekOf(today)
  const out = Array<number>(n).fill(0)
  for (const d of days) {
    const i = n - 1 - (now - weekOf(d))
    if (i >= 0 && i < n) out[i]!++
  }
  return out
}

/** The first day of each of those weeks. */
export function weekStarts(today: string, n: number): string[] {
  const start = addDays('1970-01-03', weekOf(today) * 7)
  return Array.from({ length: n }, (_, i) => addDays(start, (i - n + 1) * 7))
}

/** «بیشتر پنجشنبه‌ها»: the weekday that holds at least a third of six visits or more (0 is Saturday). */
export function usualWeekday(days: readonly string[]): number | null {
  if (days.length < 6) return null
  const n = Array<number>(7).fill(0)
  for (const d of days) n[(new Date(`${d}T00:00:00Z`).getUTCDay() + 1) % 7]!++
  const top = Math.max(...n)
  return top * 3 >= days.length && n.filter((x) => x === top).length === 1 ? n.indexOf(top) : null
}

/* --------------------------------------------------------------- the rows */

export interface GuestRow {
  id: number
  name: string
  no: number | null
  /** the last four digits of the phone: all the book ever shows or searches of it */
  last4: string
  joined: string
  state: GuestState
  tier: number
  seat: number | null
  /** the صدف that count now */
  held: number
  visits: number
  spend: number
  bills: number
  last: string | null
  weeks: number[]
  tags: string[]
  /** the one line for the till */
  line: string
  optIn: boolean
  gift: boolean
}

export const SORTS = [
  { key: 'last', label: 'آخرین خرید' },
  { key: 'spend', label: 'بیشترین خرید' },
  { key: 'visits', label: 'بیشترین آمدن' },
  { key: 'held', label: 'بیشترین صدف' },
  { key: 'joined', label: 'تازه‌ترین کارت' },
  { key: 'name', label: 'اسم' },
] as const
export type SortKey = (typeof SORTS)[number]['key']

export const MARKS = [
  { key: 'gift', label: 'هدیه منتظر دارد' },
  { key: 'line', label: 'خط صندوق دارد' },
  { key: 'optin', label: 'پیامک خبری می‌خواهد' },
] as const
export type MarkKey = (typeof MARKS)[number]['key']

export interface BookQuery {
  q: string
  state: GuestState | null
  league: number | null
  tag: string | null
  mark: MarkKey | null
  sort: SortKey
  page: number
}

export const PAGE_SIZE = 40

type Params = Record<string, string | string[] | undefined>
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? ''

/** The book's address (`?state=fading&sort=spend`) → what it asks for; anything unknown is ignored. */
export function readQuery(p: Params): BookQuery {
  const league = RANKS.findIndex((r) => r.slug === one(p.league))
  const page = Number(one(p.page))
  return {
    q: one(p.q).slice(0, 60).trim(),
    state: STATES.find((s) => s.key === one(p.state))?.key ?? null,
    league: league >= 0 ? league : null,
    tag: one(p.tag).slice(0, TAG_LEN).trim() || null,
    mark: MARKS.find((m) => m.key === one(p.mark))?.key ?? null,
    sort: SORTS.find((s) => s.key === one(p.sort))?.key ?? 'last',
    page: Number.isInteger(page) && page > 0 ? page : 1,
  }
}

/** The same, back into an address; a change of anything but the page starts again from page one. */
export function writeQuery(q: BookQuery, change: Partial<BookQuery> = {}): string {
  const n = { ...q, ...('page' in change ? {} : { page: 1 }), ...change }
  const p = new URLSearchParams()
  if (n.q) p.set('q', n.q)
  if (n.state) p.set('state', n.state)
  if (n.league !== null) p.set('league', RANKS[n.league]!.slug)
  if (n.tag) p.set('tag', n.tag)
  if (n.mark) p.set('mark', n.mark)
  if (n.sort !== 'last') p.set('sort', n.sort)
  if (n.page > 1) p.set('page', String(n.page))
  const s = p.toString()
  return s ? `?${s}` : ''
}

const hit = (r: GuestRow, q: string) => {
  const digits = toLatinDigits(q).replace(/عضو|[\s\-#]/g, '')
  // «۷» or «عضو ۰۰۷» is a membership number; four digits may be the phone's last four too
  if (/^\d+$/.test(digits)) return r.no === Number(digits) || (digits.length === 4 && r.last4 === digits)
  const key = searchKey(q)
  return searchKey(r.name).includes(key) || r.tags.some((t) => searchKey(t).includes(key))
}

const BY: Record<SortKey, (a: GuestRow, b: GuestRow) => number> = {
  last: (a, b) => (b.last ?? '').localeCompare(a.last ?? '') || b.joined.localeCompare(a.joined),
  spend: (a, b) => b.spend - a.spend,
  visits: (a, b) => b.visits - a.visits,
  held: (a, b) => b.held - a.held,
  joined: (a, b) => b.joined.localeCompare(a.joined) || b.id - a.id,
  name: (a, b) => a.name.localeCompare(b.name, 'fa'),
}

export interface Found {
  rows: GuestRow[]
  /** how many of each state match everything else asked for */
  counts: Record<GuestState | 'all', number>
}

/** `exact`: a card found by its full code or phone number (only the server can tell whose it is). */
export function findGuests(all: readonly GuestRow[], q: BookQuery, exact: number | null = null): Found {
  const base = all.filter(
    (r) =>
      (exact !== null ? r.id === exact : !q.q || hit(r, q.q)) &&
      (q.league === null || r.tier === q.league) &&
      (!q.tag || r.tags.some((t) => searchKey(t) === searchKey(q.tag!))) &&
      (!q.mark || (q.mark === 'gift' ? r.gift : q.mark === 'line' ? Boolean(r.line) : r.optIn)),
  )
  const counts = Object.fromEntries([['all', base.length], ...STATES.map((s) => [s.key, 0])]) as Found['counts']
  for (const r of base) counts[r.state]++
  return { rows: base.filter((r) => !q.state || r.state === q.state).sort((a, b) => BY[q.sort](a, b) || a.id - b.id), counts }
}

/** Every label in use, the most used first. */
export function tagsOf(rows: readonly GuestRow[]): { tag: string; count: number }[] {
  const n = new Map<string, number>()
  for (const r of rows) for (const t of r.tags) n.set(t, (n.get(t) ?? 0) + 1)
  return [...n].map(([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, 'fa'))
}
