import { addMonths, daysBetween, fromJalali, toJalali } from '@/lib/jalali'

/**
 * The ranks of «کارت آبی», worked out from the ledger and the date alone: nothing is stored and
 * no job runs at midnight, so a rank can never drift from the points behind it. Pure and
 * client-safe; every number comes from «قواعد کارت آبی» (the proposed defaults are below).
 *
 *  - up: the moment the points of the last `windowDays` reach a rank's line;
 *  - down: on the 1st of a Jalali month, by one step at most, only for a card not stamped for
 *    `absenceDays` whose points in the window are under its own rank's line;
 *  - نهنگ: the first `nahangSeats` cards by points in the window, at or over the line of عمق.
 *    The seats are dealt on the 1st of each month, from the month that just closed.
 */
export const RANKS = [
  { slug: 'mowj', name: 'موج', art: '/brand/cards/mowj.webp' },
  { slug: 'madd', name: 'مد', art: '/brand/cards/madd.webp' },
  { slug: 'toofan', name: 'توفان', art: '/brand/cards/toofan.webp' },
  { slug: 'omgh', name: 'عمق', art: '/brand/cards/omgh.webp' },
  { slug: 'nahang', name: 'نهنگ', art: '/brand/cards/nahang.webp' },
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
}

/** Proposals only, until the manager writes the real ones in the counter. */
export const DEFAULT_RULES: CardRules = {
  tomansPerPoint: 10_000,
  dailyStamps: 3,
  windowDays: 90,
  maddAt: 100,
  toofanAt: 300,
  omghAt: 800,
  nahangSeats: 40,
  absenceDays: 30,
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
  if (!(r.maddAt < r.toofanAt && r.toofanAt < r.omghAt)) return 'خط هر رتبه باید از رتبه پیش از خودش بالاتر باشد.'
  if (r.windowDays < r.absenceDays) return 'بازه امتیاز نباید از مهلت غیبت کوتاه‌تر باشد.'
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

export const lineOf = (r: CardRules, tier: number) => [0, r.maddAt, r.toofanAt, r.omghAt][tier] ?? 0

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
  return pointsInWindow(lines, rules, addDays(first, -1)) < lineOf(rules, tier)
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

export function standingOf(all: readonly Line[], rules: CardRules, today: string, seat: number | null = null): Standing {
  const lines = all.filter((l) => l.day <= today)
  const tier = earnedTier(lines, rules, today)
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
  const line = lineOf(rules, standing.tier)
  return atClose >= line ? { kind: 'safe', over: atClose - line } : { kind: 'seen', until: lastDay }
}

/** This Jalali month so far: `orders` are the stamps of real bills, `lines` every live line. */
export function monthStatus(lines: readonly Line[], orders: readonly Line[], today: string): { jm: number; stamps: number; points: number } {
  const j = toJalali(today)
  const start = fromJalali({ jy: j.jy, jm: j.jm, jd: 1 })
  const here = (l: Line) => l.day >= start && l.day <= today
  return { jm: j.jm, stamps: orders.filter(here).length, points: lines.filter(here).reduce((s, l) => s + l.points, 0) }
}

/** Iran's weeks start on Saturday; 1970-01-03 was one. */
const weekOf = (day: string) => Math.floor((Date.parse(`${day}T00:00:00Z`) / 864e5 - 2) / 7)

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
