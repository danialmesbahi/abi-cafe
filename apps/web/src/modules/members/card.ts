import 'server-only'
import { createHmac, timingSafeEqual } from 'crypto'
import { sql } from '@payloadcms/db-postgres'
import QRCode from 'qrcode'
import { cardQrPayload, isCharacter } from '@abi/contracts/members'
import { JALALI_MONTHS, toJalali } from '@/lib/jalali'
import { getPayloadClient } from '@/lib/payload'
import { formatNumber } from '@/lib/persian'
import { SITE_URL } from '@/lib/site'
import { tehranDate } from '@/lib/tehran'
import { offSections } from '@/modules/engine/server'
import { cardCodeKey, issueCardCode, openCardCode } from './cardCode'
import { unsealPhone } from './phoneSeal'
import type { ClubRules } from './club'
import { NAHANG, RANKS, anyMission, blockingMissions, cleanGiven, hasAnyPerk, cleanMissions, cleanPerks, cleanRules, giftsWaiting, dealSeats, downOf, earnedTier, keepOf, monthStatus, paceOf, pathOf, rankEvents, riskOf, seatWindow, standingOf, unlockedNow, visitsOf, type CardRules, type Down, type Keep, type Line, type MissionFacts, type MissionsByRank, type PerksByRank, type RankGift, type RankPath, type Standing } from './ranks'

/**
 * The card's life after sign-up: its number, the code the cashier reads, and where it stands
 * in the ledger. Used by the guest's own card and by «مهر فاکتور» behind the counter.
 */
const SECRET = process.env.PAYLOAD_SECRET || 'dev-only-secret-change-me-dev-only-secret'

type Row = Record<string, unknown>
export type Drizzle = { execute: (q: unknown) => Promise<{ rows: Row[] }> }
export type LedgerDoc = { id: number; points: number; orderAmount?: number | null; billNo?: string | null; staff?: unknown; reason: string; note?: string | null; day: string; createdAt: string; reverses?: unknown; reversedBy?: unknown }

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
export const isLive = (d: LedgerDoc) => !d.reverses && !d.reversedBy
export const linesOf = (docs: LedgerDoc[]): Line[] => docs.filter(isLive).map((d) => ({ day: d.day, points: d.points }))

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

/** What the guest has done towards a rank's missions, from what is already on record. */
async function factsOf(memberId: number, docs: LedgerDoc[]): Promise<{ facts: MissionFacts; stored: number | null }> {
  const payload = await getPayloadClient()
  const orders = linesOf(docs.filter((d) => isLive(d) && d.reason === 'order'))
  const [member, voices, games] = await Promise.all([
    payload.findByID({ collection: 'members', id: memberId, depth: 0, overrideAccess: true }) as unknown as Promise<{ avatar?: string | null; photo?: unknown; unlockedTier?: number | null }>,
    payload.count({ collection: 'voices', where: { and: [{ member: { equals: memberId } }, { status: { not_equals: 'rejected' } }] }, overrideAccess: true }),
    payload.count({ collection: 'game-passes', where: { member: { equals: memberId } }, overrideAccess: true }),
  ])
  return {
    facts: { weeks: visitsOf(orders, tehranDate()).streak, voice: voices.totalDocs, games: games.totalDocs, profile: member.photo || isCharacter(member.avatar) ? 1 : 0 },
    stored: member.unlockedTier ?? null,
  }
}

export interface Gate {
  /** the highest rank whose missions are done */
  unlocked: number
  facts: MissionFacts
  missions: MissionsByRank
}

export async function standingFor(memberId: number, rules?: CardRules): Promise<{ standing: Standing; rules: CardRules; docs: LedgerDoc[]; gate: Gate }> {
  const r = rules ?? (await loadRules())
  const today = tehranDate()
  const [docs, seats, missions] = await Promise.all([ledgerOf(memberId), seatsNow(r, today), loadMissions()])
  const lines = linesOf(docs)
  const seat = seats.get(memberId) ?? null
  const { facts, stored } = await factsOf(memberId, docs)
  // a card from before missions existed keeps whatever it had already earned
  const from = stored ?? (seat ? NAHANG : earnedTier(lines, r, today))
  const unlocked = unlockedNow(from, missions, facts)
  if (unlocked !== stored) {
    const payload = await getPayloadClient()
    await payload.update({ collection: 'members', id: memberId, data: { unlockedTier: unlocked }, depth: 0, overrideAccess: true })
  }
  return { standing: standingOf(lines, r, today, seat, unlocked), rules: r, docs, gate: { unlocked, facts, missions } }
}

export interface LedgerLine {
  id: number
  points: number
  reason: string
  amount: number | null
  /** a gift's or manual correction's line from the café */
  note: string | null
  at: string
  /** the Tehran day it counts for */
  day: string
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

/** One line of the guest's timeline. */
export interface TimelineItem {
  id: string
  kind: 'stamp' | 'voice' | 'game' | 'rank'
  title: string
  note: string
  /** the Tehran day it belongs to */
  day: string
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
  ladder: RungView[]
  ledger: { lines: LedgerLine[]; more: boolean }
  timeline: TimelineItem[]
  /** the Tehran day this was read, so relative dates agree between server and browser */
  today: string
  rules: Pick<CardRules, 'tomansPerPoint' | 'dailyStamps' | 'windowDays' | 'absenceDays'>
  /** the next rank at this guest's own pace, once there are two visits to go by */
  pace: { perVisit: number; visits: number } | null
  keep: Keep
  months: MonthTotal[]
  /** the road to the next rank */
  path: RankPath
  /** how close the card is to losing a step */
  risk: ReturnType<typeof riskOf>
  /** how its صدف and its league go down, in this card's own facts */
  down: Down
  /** the rank the guest was last shown (a higher or lower one now gets its moment) */
  seen: number
  /** the card's own code, ready before anything else is on the page */
  pass: Pass
  /** what this rank gives, and the gifts waiting at the till */
  perks: PerksView
  /** every league and its rules, for the club table */
  club: ClubView
  /** the journal is open, so the card leads to the guest's shelf in it */
  journal: boolean
}

/** What the club table needs, for a member and for someone not signed in yet alike. */
export interface ClubView {
  rules: ClubRules
  perks: PerksByRank
  /** does any league ask for more than points */
  missions: boolean
}

const clubView = (rules: CardRules, perks: PerksByRank, missions: MissionsByRank): ClubView => ({ rules, perks, missions: anyMission(missions) })

export async function loadClub(): Promise<ClubView> {
  const [rules, perks, missions] = await Promise.all([loadRules(), loadPerks(), loadMissions()])
  return clubView(rules, perks, missions)
}

type CardFields = { id: number; rankGifts?: unknown; memberNo?: number | null; codeSecret?: string | null; codeKey?: string | null; phoneMasked?: string | null; phoneSealed?: string | null; marketingOptIn?: boolean | null; seenTier?: number | null; avatar?: string | null; photo?: unknown }

/** The guest's own number in full, as they typed it (0917 123 4567): this card is only ever read by its owner. */
function phoneOf(fields: CardFields): string {
  const m = unsealPhone(fields.phoneSealed)
  if (m && /^9\d{9}$/.test(m)) return `0${m.slice(0, 3)} ${m.slice(3, 6)} ${m.slice(6)}`
  return fields.phoneMasked ?? ''
}

async function cardFields(memberId: number): Promise<CardFields> {
  const payload = await getPayloadClient()
  const doc = (await payload.findByID({ collection: 'members', id: memberId, depth: 0, overrideAccess: true })) as unknown as CardFields
  if (doc.memberNo && doc.codeKey && openCardCode(doc.codeSecret)) return doc
  // a card made before numbers and codes existed (the migrations fill these on the server; a dev database has pushed schema)
  return (await withNumber((no) =>
    withCardCode(({ codeKey, codeSecret }) => payload.update({ collection: 'members', id: memberId, data: { memberNo: doc.memberNo ?? no, codeKey, codeSecret }, depth: 0, overrideAccess: true })),
  )) as unknown as CardFields
}

const lineView = (d: LedgerDoc): LedgerLine => ({ id: d.id, points: d.points, reason: d.reason, amount: d.orderAmount ?? null, note: d.note || null, at: d.createdAt, day: d.day })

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
  return { lines: (res.docs as unknown as LedgerDoc[]).map(lineView), more: res.hasNextPage }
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

export const VOICE_NOTE: Record<string, string> = { pending: 'منتظر شنیدن کافه', approved: 'روی نوارهای آبی', featured: 'برگزیده آبی', hidden: 'پنهان شده', rejected: 'منتشر نشد' }
const REASON: Record<string, string> = { order: 'خرید', correction: 'اصلاح صندوق', gift: 'هدیه آبی' }

/** Each rank's perks and gift, as the manager wrote them (empty until then). */
export async function loadPerks(): Promise<PerksByRank> {
  const payload = await getPayloadClient()
  return cleanPerks(((await payload.findGlobal({ slug: 'card-rules', depth: 0, overrideAccess: true })) as { perks?: unknown }).perks)
}

/** The rank gifts this card was already handed. */
export async function givenOf(memberId: number): Promise<RankGift[]> {
  const payload = await getPayloadClient()
  const doc = (await payload.findByID({ collection: 'members', id: memberId, depth: 0, overrideAccess: true })) as { rankGifts?: unknown }
  return cleanGiven(doc.rankGifts)
}

/** What the card's rank gives, for the guest's own page and the till. */
export interface PerksView {
  /** the perks of the rank the card holds now */
  now: string[]
  /** gifts reached and not yet handed over: «ask at the till» */
  waiting: { tier: number; rank: string; gift: string }[]
  /** what the next rank would add, as a reason to climb */
  next: { rank: string; gift: string; perks: string[] } | null
  /** has the manager written any perk or gift at all? (until then the card says «به‌زودی») */
  any: boolean
}

export function perksView(tier: number, perks: PerksByRank, given: readonly RankGift[]): PerksView {
  const up = tier < NAHANG ? perks[tier + 1] : undefined
  return {
    now: perks[tier]?.perks ?? [],
    waiting: giftsWaiting(tier, perks, given),
    next: up && (up.gift || up.perks.length) ? { rank: RANKS[tier + 1]!.name, gift: up.gift, perks: up.perks } : null,
    any: hasAnyPerk(perks),
  }
}

/** What the manager has set for each rank (the defaults until then). */
export async function loadMissions(): Promise<MissionsByRank> {
  const payload = await getPayloadClient()
  return cleanMissions(((await payload.findGlobal({ slug: 'card-rules', depth: 0, overrideAccess: true })) as { missions?: unknown }).missions)
}

/** What the guest has done on the site while signed in, for their own card and for «دفتر مهمان‌ها». */
export async function activityOf(memberId: number) {
  const payload = await getPayloadClient()
  const [voices, games] = await Promise.all([
    payload.find({ collection: 'voices', where: { member: { equals: memberId } }, sort: '-createdAt', limit: 40, depth: 0, overrideAccess: true }),
    payload.find({ collection: 'game-passes', where: { member: { equals: memberId } }, sort: '-activatedAt', limit: 40, depth: 0, overrideAccess: true }),
  ])
  return { voices: voices.docs, games: games.docs }
}

/** What still stands between this card and its next rank, for the till. */
export function stillBlocking(standing: Standing, gate: Gate): { rank: string; missions: string[] } | null {
  const to = standing.seat != null || standing.tier >= NAHANG ? null : standing.tier + 1
  if (to === null || gate.unlocked >= to) return null
  const missions = blockingMissions(gate.missions[to], gate.facts).map((m) => (m.target > 1 ? `${m.label} (${formatNumber(Math.min(gate.facts[m.kind as keyof MissionFacts], m.target))} از ${formatNumber(m.target)})` : m.label))
  return missions.length ? { rank: RANKS[to]!.name, missions } : null
}

const faceDay = (iso: string) => tehranDate(new Date(iso))

function ladderOf(tier: number, rules: CardRules): RungView[] {
  const lines = ['شروع هر کارت', `از ${formatNumber(rules.maddAt)} صدف`, `از ${formatNumber(rules.toofanAt)} صدف`, `از ${formatNumber(rules.omghAt)} صدف`, `${formatNumber(rules.nahangSeats)} صندلی، اول هر ماه`]
  return RANKS.map((r, i) => ({ name: r.name, art: r.art, line: lines[i]!, state: i < tier ? 'done' : i === tier ? 'now' : 'next' }))
}

export async function memberCard(memberId: number): Promise<MemberCard> {
  const payload = await getPayloadClient()
  const today = tehranDate()
  const [fields, { standing, rules, docs, gate }, ledger, activity, asked, perks] = await Promise.all([
    cardFields(memberId),
    standingFor(memberId),
    ledgerPage(memberId, 1),
    activityOf(memberId),
    payload.count({ collection: 'member-print-requests', where: { and: [{ member: { equals: memberId } }, { status: { equals: 'open' } }] }, overrideAccess: true }),
    loadPerks(),
  ])
  const live = docs.filter(isLive)
  const orders = linesOf(live.filter((d) => d.reason === 'order'))
  const month = monthStatus(linesOf(live), orders, today)
  const keep = keepOf(linesOf(live), rules, standing, today)
  const to = standing.seat != null || standing.tier >= NAHANG ? null : standing.tier + 1
  const path = pathOf(standing, rules, to, to ? (gate.missions[to] ?? []) : [], gate.facts, to !== null && gate.unlocked >= to)
  const timeline: TimelineItem[] = [
    ...live.slice(0, 60).map((d): TimelineItem => ({ id: `s${d.id}`, kind: 'stamp', title: d.points > 0 ? `${formatNumber(d.points)} صدف گرفتی` : `${formatNumber(-d.points)} صدف کم شد`, note: `${REASON[d.reason] ?? ''}${d.orderAmount ? `، ${formatNumber(d.orderAmount)} تومان` : ''}${d.note ? `: «${d.note}»` : ''}`, day: d.day, at: d.createdAt })),
    ...activity.voices.map((v): TimelineItem => ({ id: `v${v.id}`, kind: 'voice', title: v.title || 'صدای بی‌عنوان', note: VOICE_NOTE[v.status] ?? '', day: faceDay(v.createdAt), at: v.createdAt })),
    ...activity.games.map((g): TimelineItem => { const at = g.activatedAt ?? g.createdAt; return { id: `g${g.id}`, kind: 'game', title: 'بازی‌های آبی', note: '', day: faceDay(at), at } }),
    ...rankEvents(linesOf(live), rules, today, gate.unlocked).map((e): TimelineItem => ({ id: `r${e.day}`, kind: 'rank', title: `کارتت ${RANKS[e.tier]!.name} شد`, note: e.tier > e.was ? 'یک پله بالا رفتی' : 'یک پله پایین آمد', day: e.day, at: `${e.day}T23:59:00Z` })),
  ].sort((a, b) => b.at.localeCompare(a.at))
  return {
    no: fields.memberNo ?? null,
    phone: phoneOf(fields),
    marketing: Boolean(fields.marketingOptIn),
    printAsked: asked.totalDocs > 0,
    standing,
    seats: rules.nahangSeats,
    windowDays: rules.windowDays,
    month: { name: JALALI_MONTHS[month.jm - 1]!, stamps: month.stamps, points: month.points },
    ladder: ladderOf(standing.tier, rules),
    ledger,
    timeline,
    today,
    rules: { tomansPerPoint: rules.tomansPerPoint, dailyStamps: rules.dailyStamps, windowDays: rules.windowDays, absenceDays: rules.absenceDays },
    pace: standing.next ? paceOf(orders, rules, today, standing.next.left) : null,
    keep,
    path,
    risk: riskOf(keep, today),
    down: downOf(linesOf(live), rules, standing, today),
    months: monthsOf(live),
    seen: fields.seenTier ?? 0,
    pass: await passOf(openCardCode(fields.codeSecret)!),
    perks: perksView(standing.tier, perks, cleanGiven(fields.rankGifts)),
    club: clubView(rules, perks, gate.missions),
    journal: !(await offSections()).includes('journal'),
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
