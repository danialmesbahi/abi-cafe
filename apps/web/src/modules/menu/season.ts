/**
 * Seasonal items («فقط تیرماه»): a drink or plate served only between two Tehran days, and
 * never again after. Before its first day it is not on the menu; during its days it is shown
 * everywhere with a countdown; after its last day it simply stops matching (dates, no cron).
 *
 * Plain module (no zod, no server-only): the server filters with it, the browser counts down.
 */
import { JALALI_MONTHS, jalaliDayMonth, jalaliMonthLength, toJalali } from '@/lib/jalali'
import { toFaDigits } from '@/lib/persian'

export interface SeasonFields {
  seasonal?: boolean | null
  seasonStart?: string | null
  seasonEnd?: string | null
}

export type SeasonPhase = 'none' | 'soon' | 'live' | 'over'

/** Where an item stands today (`today` = `tehranDate()`). */
export function seasonPhase(i: SeasonFields, today: string): SeasonPhase {
  if (!i.seasonal || !i.seasonStart || !i.seasonEnd) return 'none'
  if (today < i.seasonStart) return 'soon'
  if (today > i.seasonEnd) return 'over'
  return 'live'
}

/** Off the menu: not here yet, or gone for good. */
export const offSeason = (i: SeasonFields, today: string) => {
  const p = seasonPhase(i, today)
  return p === 'soon' || p === 'over'
}

/** The moment the season closes: midnight after its last Tehran day (Iran keeps +03:30 all year). */
export const seasonClosesAt = (end: string) => new Date(Date.parse(`${end}T00:00:00+03:30`) + 864e5).toISOString()

const SEASONS = ['بهار', 'تابستان', 'پاییز', 'زمستان'] as const

/** «فقط تیرماه», «فقط تابستان», «فقط از تیر تا شهریور», «فقط تا ۱۵ مرداد» */
export function seasonAutoLabel(start: string, end: string): string {
  const s = toJalali(start)
  const e = toJalali(end)
  const whole = s.jd === 1 && e.jd === jalaliMonthLength(e.jy, e.jm)
  const span = e.jy * 12 + e.jm - (s.jy * 12 + s.jm) + 1
  if (whole && span === 1) return `فقط ${JALALI_MONTHS[s.jm - 1]}‌ماه`
  if (whole && span === 3 && (s.jm - 1) % 3 === 0) return `فقط ${SEASONS[(s.jm - 1) / 3]}`
  if (whole) return `فقط از ${JALALI_MONTHS[s.jm - 1]} تا ${JALALI_MONTHS[e.jm - 1]}`
  return `فقط تا ${toFaDigits(jalaliDayMonth(end))}`
}

/**
 * Every seasonal card wears a design of its own time: twelve months and four seasons, each its
 * own layered pieces (public/brand/seasons/layers/<theme>/, see SeasonLayer.tsx; colours in
 * seasonThemes.module.css).
 * - inside one Jalali month («فقط تیرماه», «فقط تا ۱۵ مرداد» from the 1st): that month;
 * - inside one season but longer than a month («فقط پاییز», «از مهر تا آبان»): that season;
 * - across seasons: whatever its middle day falls in (a month, or its season if it runs 3+ months),
 *   so «۲۵ آذر تا ۵ دی» (Yalda) wears Azar's pomegranates.
 */
export const MONTH_THEMES = ['farvardin', 'ordibehesht', 'khordad', 'tir', 'mordad', 'shahrivar', 'mehr', 'aban', 'azar', 'dey', 'bahman', 'esfand'] as const
export const SEASON_THEMES = ['spring', 'summer', 'autumn', 'winter'] as const
export type SeasonTheme = (typeof MONTH_THEMES)[number] | (typeof SEASON_THEMES)[number]

const quarter = (jm: number) => Math.floor((jm - 1) / 3)

export function seasonTheme(start: string, end: string): SeasonTheme {
  const s = toJalali(start)
  const e = toJalali(end)
  const span = e.jy * 12 + e.jm - (s.jy * 12 + s.jm) + 1
  if (span <= 1) return MONTH_THEMES[s.jm - 1]!
  if (span <= 3 && quarter(s.jm) === quarter(e.jm)) return SEASON_THEMES[quarter(s.jm)]!
  const mid = toJalali(new Date((Date.parse(start) + Date.parse(end)) / 2).toISOString().slice(0, 10))
  return span >= 3 ? SEASON_THEMES[quarter(mid.jm)]! : MONTH_THEMES[mid.jm - 1]!
}

/** «تیرماه», «پاییز»: the design's name, for the staff room. */
export const seasonThemeName = (t: SeasonTheme) => {
  const m = (MONTH_THEMES as readonly string[]).indexOf(t)
  return m >= 0 ? `${JALALI_MONTHS[m]}‌ماه` : SEASONS[(SEASON_THEMES as readonly string[]).indexOf(t)]!
}

/** What guests read about an item's season. */
export interface SeasonVM {
  label: string
  note?: string
  start: string
  end: string
  /** ISO instant the season opened / closes (for the countdown and its progress line) */
  opensAt: string
  closesAt: string
  /** «۱ تیر» */
  firstDay: string
  /** «۳۱ تیر» */
  lastDay: string
  /** the month's or season's design the card wears */
  theme: SeasonTheme
}

export function toSeasonVM(i: SeasonFields & { seasonLabel?: string | null; seasonNote?: string | null }): SeasonVM | undefined {
  if (!i.seasonal || !i.seasonStart || !i.seasonEnd) return undefined
  return {
    label: i.seasonLabel?.trim() || seasonAutoLabel(i.seasonStart, i.seasonEnd),
    note: i.seasonNote?.trim() || undefined,
    start: i.seasonStart,
    end: i.seasonEnd,
    opensAt: new Date(Date.parse(`${i.seasonStart}T00:00:00+03:30`)).toISOString(),
    closesAt: seasonClosesAt(i.seasonEnd),
    firstDay: toFaDigits(jalaliDayMonth(i.seasonStart)),
    lastDay: toFaDigits(jalaliDayMonth(i.seasonEnd)),
    theme: seasonTheme(i.seasonStart, i.seasonEnd),
  }
}

/** Time left until `closesAt`, split for a countdown; null once it has closed. */
export function timeLeft(closesAt: string, now = Date.now()): { days: number; hours: number; minutes: number; seconds: number } | null {
  const ms = Date.parse(closesAt) - now
  if (ms <= 0) return null
  const s = Math.floor(ms / 1000)
  return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 }
}
