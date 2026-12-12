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
