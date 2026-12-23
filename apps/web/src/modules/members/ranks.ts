import { addMonths, daysBetween, fromJalali, toJalali } from '@/lib/jalali'

/**
 * The ranks of «کارت آبی», worked out from the ledger and the date alone: nothing is stored and
 * no job runs at midnight, so a rank can never drift from the points behind it. Pure and
 * client-safe; every number comes from «قواعد کارت آبی» (the proposed defaults are below).
 *
 *  - up: the moment the points of the last `windowDays` reach a rank's line;
 *  - down: on the 1st of a Jalali month, by one step at most, only for a card not stamped for
 *    `absenceDays` whose points in the window are under its own rank's keep line (`keepPercent`
 *    of the line it entered by: 100 means the same line);
 *  - نهنگ: the first `nahangSeats` cards by points in the window, at or over the line of عمق.
 *    The seats are dealt on the 1st of each month, from the month that just closed.
 */
export const RANKS = [
  { slug: 'mowj', name: 'موج', art: '/brand/cards/v5/mowj.webp' },
  { slug: 'madd', name: 'مد', art: '/brand/cards/v5/madd.webp' },
  { slug: 'toofan', name: 'توفان', art: '/brand/cards/v5/toofan.webp' },
  { slug: 'omgh', name: 'عمق', art: '/brand/cards/v5/omgh.webp' },
  { slug: 'nahang', name: 'نهنگ', art: '/brand/cards/v5/nahang.webp' },
] as const
export const NAHANG = RANKS.length - 1
const OMGH = NAHANG - 1

export interface CardRules {
  tomansPerPoint: number
  dailyStamps: number
  windowDays: number
  maddAt: number
  toofanAt: number
  omghAt: number
  nahangSeats: number
  absenceDays: number
  /** the line that keeps a rank, as a percent of the line that opens it (100 = the same line) */
  keepPercent: number
}

/** Proposals only, until the manager writes the real ones in the counter. */
export const DEFAULT_RULES: CardRules = {
  tomansPerPoint: 10_000,
  dailyStamps: 3,
  windowDays: 90,
  maddAt: 200,
  toofanAt: 500,
  omghAt: 1_200,
  nahangSeats: 40,
  absenceDays: 30,
  keepPercent: 100,
}

/** Whatever is stored, as whole positive numbers (anything missing or broken falls back to its default). */
export function cleanRules(raw: Partial<Record<keyof CardRules, unknown>> | null | undefined): CardRules {
  const out = { ...DEFAULT_RULES }
  for (const k of Object.keys(DEFAULT_RULES) as (keyof CardRules)[]) {
    const n = Number(raw?.[k])
    if (raw?.[k] != null && Number.isInteger(n) && n > 0) out[k] = n
  }
  return out
}

/** Why these numbers can't stand together, in the manager's words (null when they can). */
export function rulesProblem(r: CardRules): string | null {
  if (!(r.maddAt < r.toofanAt && r.toofanAt < r.omghAt)) return 'خط هر لیگ باید از لیگ پیش از خودش بالاتر باشد.'
  if (r.windowDays < r.absenceDays) return 'بازه شمردن صدف نباید از مهلت غیبت کوتاه‌تر باشد.'
  if (r.keepPercent > 100) return 'خط ماندن نمی‌تواند از خط ورود بالاتر باشد (حداکثر ۱۰۰ درصد).'
  return null
}

/** The points an order earns: whole points only, the remainder is the guest's loss. */
export const pointsFor = (amount: number, rules: Pick<CardRules, 'tomansPerPoint'>) => Math.floor(amount / rules.tomansPerPoint)

/** One live line of the ledger (a stamp undone and its undoing are left out before this). */
export interface Line {
  /** the Tehran day, `YYYY-MM-DD` */
  day: string
  points: number
}

export const lineOf = (r: Pick<CardRules, 'maddAt' | 'toofanAt' | 'omghAt'>, tier: number) => [0, r.maddAt, r.toofanAt, r.omghAt][tier] ?? 0

/** The points in the window that keep a rank once it is reached (never above the line that opened it). */
export const keepLineOf = (r: Pick<CardRules, 'maddAt' | 'toofanAt' | 'omghAt' | 'keepPercent'>, tier: number) =>
  Math.ceil((lineOf(r, tier) * Math.min(100, r.keepPercent)) / 100)

export function addDays(day: string, n: number): string {
  return new Date(Date.parse(`${day}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10)
}

/** Points earned in the `windowDays` that end with `end`. */
export function pointsInWindow(lines: readonly Line[], rules: Pick<CardRules, 'windowDays'>, end: string): number {
  const after = addDays(end, -rules.windowDays)
  return lines.reduce((sum, l) => (l.day > after && l.day <= end ? sum + l.points : sum), 0)
}

const firstOfNextMonth = (day: string) => {
  const j = toJalali(day)
  const n = addMonths(j.jy, j.jm, 1)
  return fromJalali({ jy: n.jy, jm: n.jm, jd: 1 })
}

const lastVisitBefore = (lines: readonly Line[], day: string) => {
  let last: string | null = null
  for (const l of lines) if (l.points > 0 && l.day < day && (!last || l.day > last)) last = l.day
  return last
}

/** Would this card lose a step on the 1st of the month that starts on `first`? */
function fallsOn(lines: readonly Line[], rules: CardRules, tier: number, first: string): boolean {
  if (tier <= 0) return false
  const last = lastVisitBefore(lines, first)
  if (!last || daysBetween(last, first) < rules.absenceDays) return false
  return pointsInWindow(lines, rules, addDays(first, -1)) < keepLineOf(rules, tier)
}

/** The rank the ledger has earned by `today`, نهنگ aside (موج … عمق, as 0 … 3). */
export function earnedTier(all: readonly Line[], rules: CardRules, today: string): number {
  const lines = all.filter((l) => l.day <= today).sort((a, b) => a.day.localeCompare(b.day))
  if (!lines.length) return 0
  let tier = 0
  const days = [...new Set(lines.map((l) => l.day))]
  let d = 0
  let first = firstOfNextMonth(lines[0]!.day)
  for (;;) {
    // the days up to the next 1st: each may lift the card
    while (d < days.length && days[d]! < first) {
      const held = pointsInWindow(lines, rules, days[d]!)
      for (let t = OMGH; t > tier; t--) {
        if (held >= lineOf(rules, t)) {
          tier = t
          break
        }
      }
      d++
    }
    if (first > today) return tier
    if (fallsOn(lines, rules, tier, first)) tier--
    first = firstOfNextMonth(first)
  }
}

export interface SeatRow {
  member: number
  points: number
  /** ties go to the older card */
  no: number
}

/** Who sits at the table of نهنگ, in order: member → seat (1 is the head of the table). */
export function dealSeats(rows: readonly SeatRow[], rules: CardRules): Map<number, number> {
  const seated = rows
    .filter((r) => r.points >= rules.omghAt)
    .sort((a, b) => b.points - a.points || a.no - b.no)
    .slice(0, rules.nahangSeats)
  return new Map(seated.map((r, i) => [r.member, i + 1]))
}

/** The window the month's seats are dealt from: it closes on the last day of the month before `today`'s. */
export function seatWindow(rules: Pick<CardRules, 'windowDays'>, today: string): { after: string; end: string } {
  const j = toJalali(today)
  const end = addDays(fromJalali({ jy: j.jy, jm: j.jm, jd: 1 }), -1)
  return { after: addDays(end, -rules.windowDays), end }
}

export interface Standing {
  tier: number
  /** every point the card has ever held */
  total: number
  /** the points of the window: what ranks are measured by */
  held: number
  /** of نهنگ's table, when the card sits at it */
  seat: number | null
  /** the next rank by points; absent on نهنگ and on عمق (نهنگ has seats, not a line) */
  next: { tier: number; left: number; fraction: number } | null
  /** when the card will lose a step unless it is stamped first */
  drop: { on: string; inDays: number } | null
}

/** How close «you will drop» has to be before it is worth saying. */
export const WARN_DAYS = 14

/** `unlocked`: the highest rank whose missions are done; points beyond it wait. */
export function standingOf(all: readonly Line[], rules: CardRules, today: string, dealt: number | null = null, unlocked: number = NAHANG): Standing {
  const lines = all.filter((l) => l.day <= today)
  const tier = Math.min(earnedTier(lines, rules, today), unlocked)
  const seat = unlocked >= NAHANG ? dealt : null
  const held = pointsInWindow(lines, rules, today)
  const total = lines.reduce((s, l) => s + l.points, 0)
  const first = firstOfNextMonth(today)
  const inDays = daysBetween(today, first)
  // a seat is dealt anew each month: while it lasts, the ladder under it says nothing
  const drop = !seat && inDays <= WARN_DAYS && fallsOn(lines, rules, tier, first) ? { on: first, inDays } : null
  let next: Standing['next'] = null
  if (!seat && tier < OMGH) {
    const at = lineOf(rules, tier + 1)
    const from = lineOf(rules, tier)
    next = { tier: tier + 1, left: Math.max(0, at - held), fraction: Math.min(1, Math.max(0, (held - from) / (at - from))) }
  }
  return { tier: seat ? NAHANG : tier, total, held, seat, next, drop }
}

/**
 * How many more visits the next rank is, at this guest's own pace: the points of their visits in
 * the window, per visit. Null until there are two visits to average (a guess from one bill is noise).
 */
export function paceOf(orders: readonly Line[], rules: Pick<CardRules, 'windowDays'>, today: string, left: number): { perVisit: number; visits: number } | null {
  const after = addDays(today, -rules.windowDays)
  const byDay = new Map<string, number>()
  for (const l of orders) if (l.points > 0 && l.day > after && l.day <= today) byDay.set(l.day, (byDay.get(l.day) ?? 0) + l.points)
  if (byDay.size < 2) return null
  const perVisit = Math.round([...byDay.values()].reduce((a, b) => a + b, 0) / byDay.size)
  if (perVisit <= 0) return null
  return { perVisit, visits: Math.max(1, Math.ceil(left / perVisit)) }
}

/** What holds the card's rank through the month that is running, in one fact the page can say. */
export type Keep =
  | { kind: 'floor' }
  | { kind: 'seat'; until: string }
  | { kind: 'safe'; over: number }
  | { kind: 'seen'; until: string }
  | { kind: 'come'; by: string }

export function keepOf(all: readonly Line[], rules: CardRules, standing: Pick<Standing, 'tier' | 'seat'>, today: string): Keep {
  const first = firstOfNextMonth(today)
  const lastDay = addDays(first, -1)
  if (standing.seat) return { kind: 'seat', until: lastDay }
  if (standing.tier <= 0) return { kind: 'floor' }
  const lines = all.filter((l) => l.day <= today)
  if (fallsOn(lines, rules, standing.tier, first)) return { kind: 'come', by: lastDay }
  const atClose = pointsInWindow(lines, rules, lastDay)
  const line = keepLineOf(rules, standing.tier)
  return atClose >= line ? { kind: 'safe', over: atClose - line } : { kind: 'seen', until: lastDay }
}

/**
 * A rank asks for more than points: both its line and its own missions (written per rank in
 * «قواعد کارت آبی»). A rank whose missions are done stays open for good, even if a streak later
 * lapses, so a card never loses a rank for this; what is open is kept on the member
 * (`unlockedTier`), raised the next time the card is read. Surveys are not a mission: an answer
 * given for a reward says little. `invite` cannot be counted yet: it shows as «به‌زودی» and never blocks.
 */
export const MISSION_KINDS = ['weeks', 'voice', 'games', 'profile', 'invite'] as const
export type MissionKind = (typeof MISSION_KINDS)[number]
export interface Mission {
  kind: MissionKind
  label: string
  target: number
  reward: string
  on: boolean
}
/** rank (1 مد … 4 نهنگ) → its missions */
export type MissionsByRank = Record<number, Mission[]>
export type MissionFacts = Record<'weeks' | 'voice' | 'games' | 'profile', number>

const MISSION_LABEL: Record<MissionKind, string> = { weeks: 'چند هفته پشت‌سرهم سر بزن', voice: 'یک صدا بگذار', games: 'با کارتت بازی کن', profile: 'چهره کارتت را انتخاب کن', invite: 'یک دوست بیاور' }
const MEASURED: readonly MissionKind[] = ['weeks', 'voice', 'games', 'profile']
const row = (kind: MissionKind, target: number): Mission => ({ kind, label: MISSION_LABEL[kind], target: Math.max(1, target), reward: 'جایزه', on: target > 0 })
/** Proposals only, until the manager writes the real ones; 0 is off. */
const plan = (weeks: number, voice: number, games: number, profile: number, invite: number) => [row('weeks', weeks), row('voice', voice), row('games', games), row('profile', profile), row('invite', invite)]
export const DEFAULT_MISSIONS: MissionsByRank = { 1: plan(0, 0, 0, 1, 0), 2: plan(2, 1, 0, 1, 1), 3: plan(4, 1, 3, 1, 1), 4: plan(8, 2, 5, 1, 1) }

/** Whatever is stored, as the five known missions of each rank (anything broken takes its default). */
export function cleanMissions(raw: unknown): MissionsByRank {
  const stored = raw && typeof raw === 'object' && !Array.isArray(raw) ? (raw as Record<string, Partial<Mission>[]>) : {}
  const out: MissionsByRank = {}
  for (const tier of [1, 2, 3, 4]) {
    const list = Array.isArray(stored[tier]) ? stored[tier] : []
    out[tier] = DEFAULT_MISSIONS[tier]!.map((d) => {
      const m = list.find((x) => x?.kind === d.kind)
      if (!m) return d
      const target = Number(m.target)
      return {
        kind: d.kind,
        label: typeof m.label === 'string' && m.label.trim() ? m.label.trim().slice(0, 60) : d.label,
        target: Number.isInteger(target) && target >= 1 && target <= 99 ? target : d.target,
        reward: typeof m.reward === 'string' && m.reward.trim() ? m.reward.trim().slice(0, 40) : d.reward,
        on: typeof m.on === 'boolean' ? m.on : d.on,
      }
    })
  }
  return out
}

const counted = (m: Mission) => m.on && MEASURED.includes(m.kind)
/** Does any league ask for more than points? */
export const anyMission = (all: MissionsByRank) => Object.values(all).some((list) => list.some(counted))
/** The missions that still stand between a card and this rank. «به‌زودی» never does. */
export const blockingMissions = (list: readonly Mission[] | undefined, facts: MissionFacts) => (list ?? []).filter((m) => counted(m) && facts[m.kind as keyof MissionFacts] < m.target)

/** The highest rank whose missions are done, climbing one rank at a time from what is already open. */
export function unlockedNow(stored: number, missions: MissionsByRank, facts: MissionFacts): number {
  let tier = stored
  while (tier < NAHANG && !blockingMissions(missions[tier + 1], facts).length) tier++
  return tier
}

export interface PathStep {
  kind: 'points' | MissionKind
  value: number
  target: number
  done: boolean
  /** written by the manager, only for missions */
  label: string | null
  reward: string | null
  /** cannot be counted yet: shown, not needed */
  soon: boolean
}

export interface RankPath {
  /** the next rank, when there is one */
  to: number | null
  /** how far along: points and missions together, each step weighing the same */
  percent: number
  /** what to do now comes first, what is done comes last */
  steps: PathStep[]
}

/** The road to rank `to`: its points (when it has a line) and its missions. `open`: its missions were done earlier. */
export function pathOf(st: Pick<Standing, 'next' | 'held'>, rules: CardRules, to: number | null, missions: readonly Mission[], facts: MissionFacts, open = false): RankPath {
  if (to === null) return { to: null, percent: 100, steps: [] }
  const line = st.next ? lineOf(rules, st.next.tier) : 0
  const points: PathStep | null = st.next ? { kind: 'points', value: st.held, target: line, done: st.held >= line, label: null, reward: null, soon: false } : null
  const tasks = missions
    .filter((m) => m.on)
    .map((m): PathStep => {
      const soon = !MEASURED.includes(m.kind)
      const value = soon ? 0 : open ? m.target : Math.min(facts[m.kind as keyof MissionFacts], m.target)
      return { kind: m.kind, value, target: m.target, done: !soon && value >= m.target, label: m.label, reward: m.reward, soon }
    })
  const needed = [...(points ? [points] : []), ...tasks.filter((t) => !t.soon)]
  const percent = needed.length ? Math.round((needed.reduce((sum, t) => sum + Math.min(1, t.value / t.target), 0) / needed.length) * 100) : 100
  // something the guest can do right now goes first; a visit-bound step after it
  const now = (t: PathStep) => (t.kind === 'voice' || t.kind === 'games' || t.kind === 'profile' ? 0 : 1)
  const waiting = tasks.filter((t) => !t.done && !t.soon).sort((a, b) => now(a) - now(b))
  return {
    to,
    percent,
    steps: [...waiting.slice(0, 1), ...(points && !points.done ? [points] : []), ...waiting.slice(1), ...tasks.filter((t) => t.soon), ...(points?.done ? [points] : []), ...tasks.filter((t) => t.done)],
  }
}

/** How close the card is to losing a step: a word and, when it is a real risk, the last day to come. */
export function riskOf(keep: Keep, today: string): { level: 'low' | 'medium' | 'high'; by: string | null } | null {
  if (keep.kind === 'floor' || keep.kind === 'seat') return null
  if (keep.kind === 'safe') return { level: 'low', by: null }
  if (keep.kind === 'seen') return { level: 'medium', by: null }
  return { level: daysBetween(today, keep.by) <= 14 ? 'high' : 'medium', by: keep.by }
}

/**
 * How the card's numbers go down, for this guest in plain facts (the page explains, nothing
 * changes): when the next صدف leaves the window, and what the 1st of next month will check, the
 * only day a league can drop. A card stays if either check passes; it falls one step if both fail.
 */
export interface Down {
  /** the next صدف to leave the window (the day it no longer counts, and how many) */
  fade: { on: string; points: number } | null
  /** the 1st of next month; null on موج (it never drops) and on a seat of نهنگ (dealt anew) */
  check: {
    on: string
    /** the points the window will hold on the month's last day if nothing new comes, and the line */
    atClose: number
    line: number
    /** the last day the card was stamped with points, and whether that is within `absenceDays` of the 1st */
    last: string | null
    seen: boolean
    /** a stamp from this day to the month's end counts as seen for the 1st */
    comeFrom: string
    comeBy: string
    falls: boolean
  } | null
}

export function downOf(all: readonly Line[], rules: CardRules, standing: Pick<Standing, 'tier' | 'seat'>, today: string): Down {
  const lines = all.filter((l) => l.day <= today)
  const after = addDays(today, -rules.windowDays)
  const byDay = new Map<string, number>()
  for (const l of lines) if (l.day > after) byDay.set(l.day, (byDay.get(l.day) ?? 0) + l.points)
  const oldest = [...byDay.entries()].filter(([, p]) => p > 0).sort(([a], [b]) => a.localeCompare(b))[0]
  const fade = oldest ? { on: addDays(oldest[0], rules.windowDays), points: oldest[1] } : null
  if (standing.seat || standing.tier <= 0) return { fade, check: null }
  const first = firstOfNextMonth(today)
  const comeBy = addDays(first, -1)
  const last = lastVisitBefore(lines, addDays(today, 1))
  const seen = Boolean(last) && daysBetween(last!, first) < rules.absenceDays
  const from = addDays(first, 1 - rules.absenceDays)
  const atClose = pointsInWindow(lines, rules, comeBy)
  const line = keepLineOf(rules, standing.tier)
  return { fade, check: { on: first, atClose, line, last, seen, comeFrom: from > today ? from : today, comeBy, falls: fallsOn(lines, rules, standing.tier, first) } }
}

/** Every day the card changed rank, for the guest's timeline. */
export function rankEvents(all: readonly Line[], rules: CardRules, today: string, unlocked: number = NAHANG): { day: string; tier: number; was: number }[] {
  const lines = all.filter((l) => l.day <= today)
  if (!lines.length) return []
  const days = new Set(lines.map((l) => l.day))
  for (let first = firstOfNextMonth([...days].sort()[0]!); first <= today; first = firstOfNextMonth(first)) days.add(first)
  const out: { day: string; tier: number; was: number }[] = []
  let was = 0
  for (const day of [...days].sort()) {
    const tier = Math.min(earnedTier(lines, rules, day), unlocked)
    if (tier !== was) out.push({ day, tier, was })
    was = tier
  }
  return out
}

/** This Jalali month so far: `orders` are the stamps of real bills, `lines` every live line. */
export function monthStatus(lines: readonly Line[], orders: readonly Line[], today: string): { jm: number; stamps: number; points: number } {
  const j = toJalali(today)
  const start = fromJalali({ jy: j.jy, jm: j.jm, jd: 1 })
  const here = (l: Line) => l.day >= start && l.day <= today
  return { jm: j.jm, stamps: orders.filter(here).length, points: lines.filter(here).reduce((s, l) => s + l.points, 0) }
}

/** Iran's weeks start on Saturday; 1970-01-03 was one. */
export const weekOf = (day: string) => Math.floor((Date.parse(`${day}T00:00:00Z`) / 864e5 - 2) / 7)

/**
 * How often the guest comes, counted in days with a bill: this month, this Jalali year, and the
 * weeks in a row (this week counts if it has one, and an empty week so far doesn't break the run).
 */
export function visitsOf(orders: readonly Line[], today: string): { month: number; year: number; streak: number } {
  const days = new Set(orders.filter((l) => l.points > 0 && l.day <= today).map((l) => l.day))
  const j = toJalali(today)
  const monthStart = fromJalali({ jy: j.jy, jm: j.jm, jd: 1 })
  const yearStart = fromJalali({ jy: j.jy, jm: 1, jd: 1 })
  const weeks = new Set([...days].map(weekOf))
  let w = weekOf(today)
  if (!weeks.has(w)) w--
  let streak = 0
  while (weeks.has(w)) {
    streak++
    w--
  }
  return { month: [...days].filter((d) => d >= monthStart).length, year: [...days].filter((d) => d >= yearStart).length, streak }
}

/** «۷» → «عضو ۰۰۷» (Latin digits; callers turn them Persian). */
export const memberNoLabel = (no: number) => String(no).padStart(3, '0')

/**
 * What each rank gives (the manager's choice, 2026-12-16): standing perks while the card holds the
 * rank, and one gift the first time it gets there, handed over at the till. Every word comes from
 * «قواعد کارت آبی»; nothing is written here, so an empty rank simply shows nothing. Rank 0 (موج)
 * is every new card: its gift is a welcome.
 */
export interface RankPerks {
  /** one-time, at the till, the first time the card reaches this rank */
  gift: string
  /** for as long as the card holds this rank */
  perks: string[]
}
export type PerksByRank = Record<number, RankPerks>
export const PERKS_PER_RANK = 4
export const PERK_LEN = 60

const perkText = (v: unknown) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, PERK_LEN) : '')

/** Whatever is stored, as each rank's gift and up to four perks (empty where nothing is written). */
export function cleanPerks(raw: unknown): PerksByRank {
  const stored = raw && typeof raw === 'object' && !Array.isArray(raw) ? (raw as Record<string, Partial<RankPerks>>) : {}
  const out: PerksByRank = {}
  RANKS.forEach((_, tier) => {
    const r = stored[tier] ?? {}
    out[tier] = { gift: perkText(r.gift), perks: (Array.isArray(r.perks) ? r.perks : []).map(perkText).filter(Boolean).slice(0, PERKS_PER_RANK) }
  })
  return out
}

export const hasAnyPerk = (p: PerksByRank) => Object.values(p).some((r) => r.gift || r.perks.length)

/** One rank's gift, handed over (kept on the card, so it is given once however often the card climbs back). */
export interface RankGift {
  tier: number
  /** ISO time it was handed over */
  at: string
  /** staff id */
  by: number | null
}

export function cleanGiven(raw: unknown): RankGift[] {
  if (!Array.isArray(raw)) return []
  return raw.flatMap((g) => {
    const tier = Number((g as RankGift)?.tier)
    return Number.isInteger(tier) && tier >= 0 && tier < RANKS.length ? [{ tier, at: String((g as RankGift).at ?? ''), by: Number((g as RankGift).by) || null }] : []
  })
}

/** The gifts waiting at the till: every rank reached so far whose gift is written and not yet handed over. */
export function giftsWaiting(tier: number, perks: PerksByRank, given: readonly RankGift[]): { tier: number; rank: string; gift: string }[] {
  const done = new Set(given.map((g) => g.tier))
  const out: { tier: number; rank: string; gift: string }[] = []
  for (let t = 0; t <= Math.min(tier, NAHANG); t++) {
    const gift = perks[t]?.gift
    if (gift && !done.has(t)) out.push({ tier: t, rank: RANKS[t]!.name, gift })
  }
  return out
}
