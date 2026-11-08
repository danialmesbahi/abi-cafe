import { daysBetween, jalaliDayMonth, toJalali } from '@/lib/jalali'
import { toFaDigits } from '@/lib/persian'
import { tehranDate } from '@/lib/tehran'

/** A number as the page shows it: Persian digits, grouped. */
export const fa = (n: number) => n.toLocaleString('fa-IR')

/** «امروز»، «دیروز»، «۳ روز پیش»; from a week back a Jalali date, with its year only when it isn't this one. */
export function relDay(day: string, today: string): string {
  const ago = daysBetween(day, today)
  if (ago <= 0) return 'امروز'
  if (ago === 1) return 'دیروز'
  if (ago < 7) return `${toFaDigits(ago)} روز پیش`
  return toFaDigits(jalaliDayMonth(day, toJalali(day).jy !== toJalali(today).jy))
}

/** «۱۵ آبان» for the dates the page promises. */
export const onDay = (day: string) => toFaDigits(jalaliDayMonth(day))

/** The Tehran day of a moment. */
export const dayOf = (iso: string) => tehranDate(new Date(iso))

const CLOCK = new Intl.DateTimeFormat('fa-IR', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Tehran' })
export const clock = (iso: string) => CLOCK.format(new Date(iso))

/** The 13 Saturday-weeks that end with this one, oldest first: each a list of seven days. */
export function weeksOf(today: string): string[][] {
  const at = (d: string, n: number) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10)
  const sinceSaturday = (new Date(`${today}T00:00:00Z`).getUTCDay() + 1) % 7
  const start = at(today, -sinceSaturday - 12 * 7)
  return Array.from({ length: 13 }, (_, w) => Array.from({ length: 7 }, (_, d) => at(start, w * 7 + d)))
}
