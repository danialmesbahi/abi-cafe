import 'server-only'
import { sql } from '@payloadcms/db-postgres'
import { cache } from 'react'
import { characterSrc, normalizeCardCode, normalizeMobile } from '@abi/contracts/members'
import { daysBetween } from '@/lib/jalali'
import { getPayloadClient } from '@/lib/payload'
import { toFaDigits } from '@/lib/persian'
import { tehranDate, tehranHour } from '@/lib/tehran'
import { CALL_REASON } from '@/modules/tables/limits'
import { findByCode, isLive, linesOf, loadPerks, loadRules, seatsNow, standingFor, stillBlocking, activityOf, VOICE_NOTE, type Drizzle } from './card'
import { cleanTags, stateOf, tagsOf, usualGap, usualWeekday, weekStarts, weeksOf, type GuestRow, type GuestState } from './crm'
import { NAHANG, RANKS, addDays, cleanGiven, earnedTier, giftsWaiting, keepOf, rankEvents, standingOf, type Keep, type Line } from './ranks'
import { phoneKeyOf, photoUrl, type PhotoDoc } from './server'

/**
 * «دفتر مهمان‌ها» on the server: every card with what its ledger says about it, read in two plain
 * queries and worked out in memory (nothing is stored, so nothing can go stale). The caller has
 * already checked the «دفتر مهمان‌ها» key; a phone number never leaves here, only its last four.
 */
export const ROW_WEEKS = 12

type Entry = { day: string; points: number; amount: number | null; order: boolean }

const last4Of = (masked: string | null) => /(\d{4})$/.exec(masked ?? '')?.[1] ?? ''

export interface Book {
  rows: GuestRow[]
  tags: { tag: string; count: number }[]
  pulse: Pulse
}

/** The café's own pulse, over everyone: this month against the one before, and twelve weeks of guests. */
export interface Pulse {
  cards: number
  /** guests who came in the last 30 days, and in the 30 before */
  came: [number, number]
  spend: [number, number]
  bill: [number, number]
  fresh: [number, number]
  /** per café week: guests on their first visit ever, and guests who had been before */
  weeks: { start: string; first: number; back: number }[]
}

export const loadBook = cache(async (): Promise<Book> => {
  const payload = await getPayloadClient()
  const db = (payload.db as unknown as { drizzle: Drizzle }).drizzle
  const today = tehranDate()
  const rules = await loadRules()
  const [members, ledger, perks, seats] = await Promise.all([
    db.execute(sql`select id, name, member_no, phone_masked, status, created_at, marketing_opt_in, staff_note, tags, unlocked_tier, rank_gifts from members`),
    db.execute(sql`select member_id, day, points, order_amount, reason from member_points where reverses_id is null and reversed_by_id is null order by day, id`),
    loadPerks(),
    seatsNow(rules, today),
  ])

  const byMember = new Map<number, Entry[]>()
  for (const r of ledger.rows) {
    const id = Number(r.member_id)
    const entry: Entry = { day: String(r.day), points: Number(r.points), amount: r.order_amount == null ? null : Number(r.order_amount), order: r.reason === 'order' }
    const list = byMember.get(id)
    if (list) list.push(entry)
    else byMember.set(id, [entry])
  }

  const month = addDays(today, -30)
  const before = addDays(today, -60)
  const pulse: Pulse = { cards: 0, came: [0, 0], spend: [0, 0], bill: [0, 0], fresh: [0, 0], weeks: weekStarts(today, ROW_WEEKS).map((start) => ({ start, first: 0, back: 0 })) }
  const bills: [number, number] = [0, 0]

  const rows = members.rows.map((m): GuestRow => {
    const id = Number(m.id)
    const entries = byMember.get(id) ?? []
    const orders = entries.filter((e) => e.order)
    const days = [...new Set(orders.map((e) => e.day))]
    const joined = tehranDate(new Date(m.created_at as string))
    const blocked = m.status === 'blocked'
    const lines: Line[] = entries
    const seat = seats.get(id) ?? null
    const unlocked = m.unlocked_tier == null ? (seat ? NAHANG : earnedTier(lines, rules, today)) : Number(m.unlocked_tier)
    const standing = standingOf(lines, rules, today, seat, unlocked)
    const weeks = weeksOf(days, today, ROW_WEEKS)

    if (!blocked) {
      pulse.cards++
      if (joined > month) pulse.fresh[0]++
      else if (joined > before) pulse.fresh[1]++
      if (days.some((d) => d > month)) pulse.came[0]++
      if (days.some((d) => d > before && d <= month)) pulse.came[1]++
      const firstWeek = weeksOf(days.slice(0, 1), today, ROW_WEEKS)
      weeks.forEach((n, i) => n && pulse.weeks[i]![firstWeek[i] ? 'first' : 'back']++)
    }
    let spend = 0
    for (const o of orders) {
      const amount = o.amount ?? 0
      spend += amount
      const at = o.day > month ? 0 : o.day > before ? 1 : null
      if (at !== null) {
        pulse.spend[at] += amount
        bills[at]++
      }
    }
    return {
      id,
      name: (m.name as string | null) || 'بی‌نام',
      no: m.member_no == null ? null : Number(m.member_no),
      last4: last4Of(m.phone_masked as string | null),
      joined,
      state: stateOf({ blocked, joined, days }, today),
      tier: standing.tier,
      seat: standing.seat,
      held: standing.held,
      visits: days.length,
      spend,
      bills: orders.length,
      last: days.at(-1) ?? null,
      weeks,
      tags: cleanTags(m.tags),
      line: (m.staff_note as string | null) ?? '',
      optIn: Boolean(m.marketing_opt_in),
      gift: giftsWaiting(standing.tier, perks, cleanGiven(m.rank_gifts)).length > 0,
    }
  })
  pulse.bill = [bills[0] ? Math.round(pulse.spend[0] / bills[0]) : 0, bills[1] ? Math.round(pulse.spend[1] / bills[1]) : 0]
  return { rows, tags: tagsOf(rows), pulse }
})

/** A full card code or phone number names one card: which? (`undefined`: it is neither, so search by words.) */
export async function exactGuest(q: string): Promise<number | null | undefined> {
  const code = normalizeCardCode(q)
  if (code) return findByCode(code)
  const mobile = normalizeMobile(q)
  if (!mobile) return undefined
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'members', where: { phoneKey: { equals: phoneKeyOf(mobile) } }, limit: 1, pagination: false, depth: 0, overrideAccess: true })
  return (docs[0]?.id as number | undefined) ?? null
}

/** The faces of the cards on one page of the list (their photo, or their character). */
export async function facesOf(ids: number[]): Promise<Record<number, string>> {
  if (!ids.length) return {}
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'members', where: { id: { in: ids } }, limit: ids.length, pagination: false, depth: 1, overrideAccess: true })
  return Object.fromEntries(docs.map((d) => [d.id, faceSrc(d as unknown as FaceDoc)]))
}

type FaceDoc = { photo?: PhotoDoc; avatar?: string | null }
const faceSrc = (d: FaceDoc) => photoUrl(d.photo) ?? characterSrc(d.avatar)

/* --------------------------------------------------------------- one guest */

export const FILE_WEEKS = 26

export type EventKind = 'bill' | 'gift' | 'fix' | 'voice' | 'game' | 'survey' | 'call' | 'rank' | 'note' | 'handed' | 'joined'

/** One line of the guest's story, newest first. */
export interface GuestEvent {
  id: string
  kind: EventKind
  title: string
  note: string
  /** who at the café did it */
  by: string
  at: string
  day: string
  /** صدف given or taken */
  points?: number
  amount?: number
  /** a staff note's own id, so it can be taken away */
  noteId?: number
}

export interface GuestFile {
  id: number
  name: string
  no: number | null
  phone: string
  face: string
  hasPhoto: boolean
  blocked: boolean
  state: GuestState
  tier: number
  seat: number | null
  seats: number
  held: number
  total: number
  windowDays: number
  next: { rank: string; left: number; fraction: number } | null
  missing: string[]
  keep: Keep
  gifts: { rank: string; gift: string }[]
  joined: string
  seen: string | null
  optIn: boolean
  tags: string[]
  line: string
  visits: number
  bills: number
  spend: number
  first: string | null
  last: string | null
  /** days since the last visit, and this guest's usual gap */
  since: number | null
  gap: number | null
  weekday: number | null
  /** the hour most of their bills are stamped, when one stands out */
  hour: number | null
  weeks: { start: string; visits: number }[]
  events: GuestEvent[]
  today: string
}

const nameOf = (staff: unknown) => (staff && typeof staff === 'object' ? ((staff as { name?: string | null }).name ?? '').trim().split(/\s+/)[0] || '' : '')
const dayOf = (iso: string) => tehranDate(new Date(iso))

/** The hour (Tehran) that, with the one after it, holds at least half of six bills or more. */
function usualHour(stamps: string[]): number | null {
  if (stamps.length < 6) return null
  const n = Array<number>(24).fill(0)
  for (const at of stamps) n[tehranHour(new Date(at))]!++
  let best = 0
  for (let h = 1; h < 24; h++) if (n[h]! + n[(h + 1) % 24]! > n[best]! + n[(best + 1) % 24]!) best = h
  return (n[best]! + n[(best + 1) % 24]!) * 2 >= stamps.length ? best : null
}

export async function loadGuest(id: number): Promise<GuestFile | null> {
  const payload = await getPayloadClient()
  const doc = (await payload.findByID({ collection: 'members', id, depth: 1, overrideAccess: true }).catch(() => null)) as
    | (FaceDoc & { id: number; name?: string | null; memberNo?: number | null; phoneMasked?: string | null; status?: string | null; createdAt: string; lastSeenAt?: string | null; marketingOptIn?: boolean | null; tags?: unknown; staffNote?: string | null; rankGifts?: unknown })
    | null
  if (!doc) return null
  const today = tehranDate()
  const theirs = { where: { member: { equals: id } }, sort: '-createdAt', limit: 40, overrideAccess: true } as const
  const [{ standing, rules, docs, gate }, perks, activity, notes, people, surveys, calls] = await Promise.all([
    standingFor(id),
    loadPerks(),
    activityOf(id),
    payload.find({ collection: 'member-notes', where: { member: { equals: id } }, sort: '-createdAt', limit: 200, depth: 1, overrideAccess: true }),
    payload.find({ collection: 'users', pagination: false, limit: 500, depth: 0, select: { name: true }, overrideAccess: true }),
    // only that they answered, and which one: what they answered stays with the survey
    payload.find({ collection: 'survey-responses', ...theirs, depth: 1, select: { survey: true, createdAt: true } }),
    payload.find({ collection: 'table-calls', ...theirs, depth: 0, select: { tableName: true, reason: true, createdAt: true } }),
  ])
  const staff = new Map(people.docs.map((u) => [u.id, nameOf(u)]))
  const live = docs.filter(isLive)
  const orders = live.filter((d) => d.reason === 'order')
  const days = [...new Set(orders.map((d) => d.day))].sort()
  const given = cleanGiven(doc.rankGifts)
  const blocked = doc.status === 'blocked'
  const joined = dayOf(doc.createdAt)
  const last = days.at(-1) ?? null
  const perWeek = weeksOf(days, today, FILE_WEEKS)

  const events: GuestEvent[] = [
    ...live.map((d): GuestEvent => {
      const by = staff.get(d.staff as number) ?? ''
      const base = { id: `p${d.id}`, by, at: d.createdAt, day: d.day, points: d.points }
      if (d.reason === 'order') return { ...base, kind: 'bill', title: d.billNo ? `فاکتور ${toFaDigits(d.billNo)}` : 'فاکتور', note: '', amount: d.orderAmount ?? 0 }
      return { ...base, kind: d.reason === 'gift' ? 'gift' : 'fix', title: d.reason === 'gift' ? 'صدف هدیه' : 'اصلاح دستی', note: d.note ?? '' }
    }),
    ...activity.voices.map((v): GuestEvent => ({ id: `v${v.id}`, kind: 'voice', title: v.title ? `صدا: ${v.title}` : 'یک صدا گذاشت', note: VOICE_NOTE[v.status] ?? '', by: '', at: v.createdAt, day: dayOf(v.createdAt) })),
    ...activity.games.map((g): GuestEvent => {
      const at = g.activatedAt ?? g.createdAt
      return { id: `g${g.id}`, kind: 'game', title: 'بازی‌های آبی', note: 'با بلیت خودش بازی کرد', by: '', at, day: dayOf(at) }
    }),
    ...surveys.docs.map((r): GuestEvent => ({ id: `s${r.id}`, kind: 'survey', title: `جواب نظرسنجی${r.survey && typeof r.survey === 'object' ? ` «${r.survey.title}»` : ''}`, note: '', by: '', at: r.createdAt, day: dayOf(r.createdAt) })),
    ...calls.docs.map((c): GuestEvent => ({ id: `c${c.id}`, kind: 'call', title: `صدا زدن از ${c.tableName}`, note: CALL_REASON[c.reason]?.label ?? '', by: '', at: c.createdAt, day: dayOf(c.createdAt) })),
    ...rankEvents(linesOf(live), rules, today, gate.unlocked).map((e): GuestEvent => ({ id: `r${e.day}`, kind: 'rank', title: `لیگ ${RANKS[e.tier]!.name}`, note: e.tier > e.was ? 'یک پله بالا رفت' : 'یک پله پایین آمد', by: '', at: `${e.day}T20:29:00Z`, day: e.day })),
    ...given.filter((g) => g.at).map((g): GuestEvent => ({ id: `h${g.tier}`, kind: 'handed', title: `هدیه لیگ ${RANKS[g.tier]!.name} تحویل شد`, note: '', by: staff.get(g.by ?? -1) ?? '', at: g.at, day: dayOf(g.at) })),
    ...notes.docs.map((n): GuestEvent => ({ id: `n${n.id}`, kind: 'note', title: n.text, note: '', by: nameOf(n.staff), at: n.createdAt, day: dayOf(n.createdAt), noteId: n.id })),
    { id: 'joined', kind: 'joined' as const, title: 'کارت آبی‌اش را ساخت', note: '', by: '', at: doc.createdAt, day: joined },
  ].sort((a, b) => b.at.localeCompare(a.at))

  return {
    id,
    name: doc.name || 'بی‌نام',
    no: doc.memberNo ?? null,
    phone: doc.phoneMasked ?? '',
    face: faceSrc(doc),
    hasPhoto: Boolean(photoUrl(doc.photo)),
    blocked,
    state: stateOf({ blocked, joined, days }, today),
    tier: standing.tier,
    seat: standing.seat,
    seats: rules.nahangSeats,
    held: standing.held,
    total: standing.total,
    windowDays: rules.windowDays,
    next: standing.next ? { rank: RANKS[standing.next.tier]!.name, left: standing.next.left, fraction: standing.next.fraction } : null,
    missing: stillBlocking(standing, gate)?.missions ?? [],
    keep: keepOf(linesOf(live), rules, standing, today),
    gifts: giftsWaiting(standing.tier, perks, given).map((g) => ({ rank: g.rank, gift: g.gift })),
    joined,
    seen: doc.lastSeenAt ? dayOf(doc.lastSeenAt) : null,
    optIn: Boolean(doc.marketingOptIn),
    tags: cleanTags(doc.tags),
    line: doc.staffNote ?? '',
    visits: days.length,
    bills: orders.length,
    spend: orders.reduce((n, d) => n + (d.orderAmount ?? 0), 0),
    first: days[0] ?? null,
    last,
    since: last ? daysBetween(last, today) : null,
    gap: usualGap(days),
    weekday: usualWeekday(days),
    hour: usualHour(orders.map((d) => d.createdAt)),
    weeks: weekStarts(today, FILE_WEEKS).map((start, i) => ({ start, visits: perWeek[i]! })),
    events,
    today,
  }
}
