import 'server-only'
import { createHmac, timingSafeEqual } from 'crypto'
import { sql } from '@payloadcms/db-postgres'
import QRCode from 'qrcode'
import { cardQrPayload } from '@abi/contracts/members'
import { JALALI_MONTHS, toJalali } from '@/lib/jalali'
import { getPayloadClient } from '@/lib/payload'
import { formatNumber } from '@/lib/persian'
import { SITE_URL } from '@/lib/site'
import { tehranDate } from '@/lib/tehran'
import { cardCodeKey, issueCardCode, openCardCode } from './cardCode'
import { RANKS, addDays, cleanRules, dealSeats, keepOf, monthStatus, paceOf, seatWindow, standingOf, visitsOf, type CardRules, type Keep, type Line, type Standing } from './ranks'

/**
 * The card's life after sign-up: its number, the code the cashier reads, and where it stands
 * in the ledger. Used by the guest's own card and by «امتیاز» behind the counter.
 */
const SECRET = process.env.PAYLOAD_SECRET || 'dev-only-secret-change-me-dev-only-secret'

type Row = Record<string, unknown>
type Drizzle = { execute: (q: unknown) => Promise<{ rows: Row[] }> }
type LedgerDoc = { id: number; points: number; orderAmount?: number | null; reason: string; day: string; createdAt: string; staff?: unknown; reverses?: unknown; reversedBy?: unknown }

const isTaken = (e: unknown, field: string) => (e as { data?: { errors?: { path?: string }[] } })?.data?.errors?.some((x) => x.path === field) ?? false

/** Make something that takes a fresh card code; if another card drew the same one, draw again. */
export async function withCardCode<T>(make: (c: ReturnType<typeof issueCardCode>) => Promise<T>): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await make(issueCardCode())
    } catch (e) {
      if (attempt >= 4 || !isTaken(e, 'codeKey')) throw e
    }
  }
}

/** Make something that needs the next member number; if another phone took it first, take the one after. */
export async function withNumber<T>(make: (no: number) => Promise<T>): Promise<T> {
  const payload = await getPayloadClient()
  for (let attempt = 0; ; attempt++) {
    const { docs } = await payload.find({ collection: 'members', where: { memberNo: { exists: true } }, sort: '-memberNo', limit: 1, depth: 0, overrideAccess: true })
    try {
      return await make((docs[0]?.memberNo ?? 0) + 1)
    } catch (e) {
      if (attempt >= 4 || !isTaken(e, 'memberNo')) throw e
    }
  }
}

export async function loadRules(): Promise<CardRules> {
  const payload = await getPayloadClient()
  return cleanRules(await payload.findGlobal({ slug: 'card-rules', depth: 0, overrideAccess: true }))
}

async function ledgerOf(memberId: number): Promise<LedgerDoc[]> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'member-points', where: { member: { equals: memberId } }, sort: '-createdAt', pagination: false, limit: 20_000, depth: 0, overrideAccess: true })
  return docs as unknown as LedgerDoc[]
}

/** A stamp undone and its undoing cancel out: neither counts, neither is listed. */
const isLive = (d: LedgerDoc) => !d.reverses && !d.reversedBy
const linesOf = (docs: LedgerDoc[]): Line[] => docs.filter(isLive).map((d) => ({ day: d.day, points: d.points }))

/** This month's table of نهنگ, dealt from the ledger as it stood when last month closed. */
export async function seatsNow(rules: CardRules, today = tehranDate()): Promise<Map<number, number>> {
  const payload = await getPayloadClient()
  const db = (payload.db as unknown as { drizzle: Drizzle }).drizzle
  const { after, end } = seatWindow(rules, today)
  const { rows } = await db.execute(
    sql`select p.member_id as member, sum(p.points)::int as points, coalesce(m.member_no, 2147483647) as no
        from member_points p join members m on m.id = p.member_id
        where p.day > ${after} and p.day <= ${end} and p.reverses_id is null and p.reversed_by_id is null and m.status = 'active'
        group by p.member_id, m.member_no
        having sum(p.points) >= ${rules.omghAt}`,
  )
  return dealSeats(rows.map((r) => ({ member: Number(r.member), points: Number(r.points), no: Number(r.no) })), rules)
}

export async function standingFor(memberId: number, rules?: CardRules): Promise<{ standing: Standing; rules: CardRules; docs: LedgerDoc[] }> {
  const r = rules ?? (await loadRules())
  const today = tehranDate()
  const [docs, seats] = await Promise.all([ledgerOf(memberId), seatsNow(r, today)])
  return { standing: standingOf(linesOf(docs), r, today, seats.get(memberId) ?? null), rules: r, docs }
}

export interface LedgerLine {
  id: number
  points: number
  reason: string
  amount: number | null
  at: string
  /** the Tehran day it counts for */
  day: string
  /** who stamped it: a first name only */
  staff: string | null
}

/** One Jalali month of the whole ledger, for the head of its part of the history. */
export interface MonthTotal {
  key: string
  name: string
  year: number
  points: number
  stamps: number
}

export const LEDGER_PAGE = 20

export interface RungView {
  name: string
  art: string
  line: string
  state: 'done' | 'now' | 'next'
}

export interface ActivityLine {
  id: number
  title: string
  note: string
  at: string
}

/** Everything the guest's own page shows, beyond their name and face. */
export interface MemberCard {
  no: number | null
  phone: string
  marketing: boolean
  printAsked: boolean
  standing: Standing
  seats: number
  windowDays: number
  month: { name: string; stamps: number; points: number }
  visits: { month: number; year: number; streak: number }
  ladder: RungView[]
  ledger: { lines: LedgerLine[]; more: boolean }
  voices: ActivityLine[]
  games: ActivityLine[]
  /** the Tehran day this was read, so relative dates agree between server and browser */
  today: string
  rules: Pick<CardRules, 'tomansPerPoint' | 'dailyStamps' | 'windowDays' | 'absenceDays'>
  /** the next rank at this guest's own pace, once there are two visits to go by */
  pace: { perVisit: number; visits: number } | null
  keep: Keep
  months: MonthTotal[]
  /** the Tehran days with a bill in the last 13 weeks */
  rhythm: string[]
  /** the rank the guest was last shown (a higher or lower one now gets its moment) */
  seen: number
  /** the card's own code, ready before anything else is on the page */
  pass: Pass
}

type CardFields = { id: number; memberNo?: number | null; codeSecret?: string | null; codeKey?: string | null; phoneMasked?: string | null; marketingOptIn?: boolean | null; seenTier?: number | null }

async function cardFields(memberId: number): Promise<CardFields> {
  const payload = await getPayloadClient()
  const doc = (await payload.findByID({ collection: 'members', id: memberId, depth: 0, overrideAccess: true })) as unknown as CardFields
  if (doc.memberNo && doc.codeKey && openCardCode(doc.codeSecret)) return doc
  // a card made before numbers and codes existed (the migrations fill these on the server; a dev database has pushed schema)
  return (await withNumber((no) =>
    withCardCode(({ codeKey, codeSecret }) => payload.update({ collection: 'members', id: memberId, data: { memberNo: doc.memberNo ?? no, codeKey, codeSecret }, depth: 0, overrideAccess: true })),
  )) as unknown as CardFields
}

const lineView = (d: LedgerDoc, staff: Map<number, string>): LedgerLine => ({ id: d.id, points: d.points, reason: d.reason, amount: d.orderAmount ?? null, at: d.createdAt, day: d.day, staff: typeof d.staff === 'number' ? (staff.get(d.staff) ?? null) : null })

/** The first names of whoever stamped these lines: all a guest needs to see of a colleague. */
async function staffNames(docs: LedgerDoc[]): Promise<Map<number, string>> {
  const ids = [...new Set(docs.map((d) => d.staff).filter((s): s is number => typeof s === 'number'))]
  if (!ids.length) return new Map()
  const payload = await getPayloadClient()
  const { docs: people } = await payload.find({ collection: 'users', where: { id: { in: ids } }, pagination: false, limit: ids.length, depth: 0, overrideAccess: true })
  return new Map(people.map((u) => [u.id as number, String((u as { name?: string | null }).name ?? '').trim().split(/\s+/)[0] ?? '']))
}

/** One page of the ledger, newest first (a stamp undone and its undoing are left out). */
export async function ledgerPage(memberId: number, page: number): Promise<{ lines: LedgerLine[]; more: boolean }> {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'member-points',
    where: { and: [{ member: { equals: memberId } }, { reverses: { exists: false } }, { reversedBy: { exists: false } }] },
    sort: '-createdAt',
    limit: LEDGER_PAGE,
    page,
    depth: 0,
    overrideAccess: true,
  })
  const docs = res.docs as unknown as LedgerDoc[]
  const staff = await staffNames(docs)
  return { lines: docs.map((d) => lineView(d, staff)), more: res.hasNextPage }
}

/** The newest line of the ledger, stamped or undone: all a page waiting at the till has to ask. */
export async function latestLine(memberId: number): Promise<{ id: number; points: number; undone: boolean } | null> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'member-points', where: { member: { equals: memberId } }, sort: '-createdAt', limit: 1, pagination: false, depth: 0, overrideAccess: true })
  const d = docs[0] as unknown as LedgerDoc | undefined
  return d ? { id: d.id, points: d.points, undone: Boolean(d.reverses) } : null
}

function monthsOf(live: LedgerDoc[]): MonthTotal[] {
  const out = new Map<string, MonthTotal>()
  for (const d of live) {
    const j = toJalali(d.day)
    const key = `${j.jy}-${j.jm}`
    const m = out.get(key) ?? { key, name: JALALI_MONTHS[j.jm - 1]!, year: j.jy, points: 0, stamps: 0 }
    m.points += d.points
    if (d.reason === 'order') m.stamps++
    out.set(key, m)
  }
  return [...out.values()]
}

const VOICE_NOTE: Record<string, string> = { pending: 'منتظر شنیدن کافه', approved: 'روی نوارهای آبی', featured: 'برگزیده آبی', hidden: 'پنهان شده', rejected: 'منتشر نشد' }

async function activityOf(memberId: number): Promise<{ voices: ActivityLine[]; games: ActivityLine[] }> {
  const payload = await getPayloadClient()
  const [voices, games] = await Promise.all([
    payload.find({ collection: 'voices', where: { member: { equals: memberId } }, sort: '-createdAt', limit: 20, depth: 0, overrideAccess: true }),
    payload.find({ collection: 'game-passes', where: { member: { equals: memberId } }, sort: '-activatedAt', limit: 20, depth: 0, overrideAccess: true }),
  ])
  return {
    voices: voices.docs.map((v) => ({ id: v.id as number, title: v.title || 'صدای بی‌عنوان', note: VOICE_NOTE[v.status] ?? '', at: v.createdAt })),
    games: games.docs.map((g) => ({ id: g.id as number, title: 'بازی‌های آبی', note: '', at: g.activatedAt ?? g.createdAt })),
  }
}

function ladderOf(tier: number, rules: CardRules): RungView[] {
  const lines = ['شروع هر کارت', `از ${formatNumber(rules.maddAt)} امتیاز`, `از ${formatNumber(rules.toofanAt)} امتیاز`, `از ${formatNumber(rules.omghAt)} امتیاز`, `${formatNumber(rules.nahangSeats)} صندلی، اول هر ماه`]
  return RANKS.map((r, i) => ({ name: r.name, art: r.art, line: lines[i]!, state: i < tier ? 'done' : i === tier ? 'now' : 'next' }))
}

export async function memberCard(memberId: number): Promise<MemberCard> {
  const payload = await getPayloadClient()
  const today = tehranDate()
  const [fields, { standing, rules, docs }, ledger, activity, asked] = await Promise.all([
    cardFields(memberId),
    standingFor(memberId),
    ledgerPage(memberId, 1),
    activityOf(memberId),
    payload.count({ collection: 'member-print-requests', where: { and: [{ member: { equals: memberId } }, { status: { equals: 'open' } }] }, overrideAccess: true }),
  ])
  const live = docs.filter(isLive)
  const orders = linesOf(live.filter((d) => d.reason === 'order'))
  const month = monthStatus(linesOf(live), orders, today)
  return {
    no: fields.memberNo ?? null,
    phone: fields.phoneMasked ?? '',
    marketing: Boolean(fields.marketingOptIn),
    printAsked: asked.totalDocs > 0,
    standing,
    seats: rules.nahangSeats,
    windowDays: rules.windowDays,
    month: { name: JALALI_MONTHS[month.jm - 1]!, stamps: month.stamps, points: month.points },
    visits: visitsOf(orders, today),
    ladder: ladderOf(standing.tier, rules),
    ledger,
    ...activity,
    today,
    rules: { tomansPerPoint: rules.tomansPerPoint, dailyStamps: rules.dailyStamps, windowDays: rules.windowDays, absenceDays: rules.absenceDays },
    pace: standing.next ? paceOf(orders, rules, today, standing.next.left) : null,
    keep: keepOf(linesOf(live), rules, standing, today),
    months: monthsOf(live),
    rhythm: [...new Set(orders.filter((l) => l.points > 0 && l.day > addDays(today, -91)).map((l) => l.day))],
    seen: fields.seenTier ?? 0,
    pass: await passOf(openCardCode(fields.codeSecret)!),
  }
}

/** The code as a card shows it: the digits, and a QR of them. */
export interface Pass {
  code: string
  qr: string
}

async function passOf(code: string): Promise<Pass> {
  const qr = await QRCode.toString(cardQrPayload(SITE_URL, code), { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#1b2563', light: '#0000' } })
  return { code, qr }
}

/** The code of one card, for whoever has to print it. */
export async function passFor(memberId: number): Promise<Pass> {
  return passOf(openCardCode((await cardFields(memberId)).codeSecret)!)
}

/** Whose card carries this code? */
export async function findByCode(code: string): Promise<number | null> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'members', where: { codeKey: { equals: cardCodeKey(code) } }, limit: 1, pagination: false, depth: 0, overrideAccess: true })
  return (docs[0]?.id as number | undefined) ?? null
}

/**
 * A lost card: a fresh code, and the old one stops working at once (a printed card has to be
 * printed again). With `staff`, the collection's field rules decide; without, it is the guest's own.
 */
export async function renewCode(memberId: number, staff?: Parameters<Awaited<ReturnType<typeof getPayloadClient>>['update']>[0]['user']): Promise<void> {
  const payload = await getPayloadClient()
  await withCardCode(({ codeKey, codeSecret }) => payload.update({ collection: 'members', id: memberId, data: { codeKey, codeSecret }, depth: 0, ...(staff ? { user: staff, overrideAccess: false } : { overrideAccess: true }) }))
}

/** The cashier found the card: this says so for a few minutes, so a slow bill doesn't outlive the code. */
const GRANT_MS = 10 * 60_000
const grantSig = (id: number, exp: number) => createHmac('sha256', SECRET).update(`member-grant|${id}|${exp}`).digest('base64url')

export function signGrant(id: number): string {
  const exp = Date.now() + GRANT_MS
  return `${id}.${exp}.${grantSig(id, exp)}`
}

export function openGrant(grant: string): number | null {
  const [id, exp, sig] = String(grant).split('.')
  if (!id || !exp || !sig || !/^\d+$/.test(id) || !/^\d+$/.test(exp) || Number(exp) < Date.now()) return null
  const want = Buffer.from(grantSig(Number(id), Number(exp)))
  const got = Buffer.from(sig)
  return want.length === got.length && timingSafeEqual(want, got) ? Number(id) : null
}
