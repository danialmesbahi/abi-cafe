import { toJalali } from '@/lib/jalali'
import { STATE_BY_KEY, type GuestRow } from './crm'
import { RANKS, memberNoLabel } from './ranks'

/** One cell: quoted when it must be, and never read by a spreadsheet as a formula (a name can start with «=»). */
export function csvCell(v: string | number): string {
  if (typeof v === 'number') return String(v)
  const safe = /^[\s]*[=+\-@\t\r]/.test(v) ? `'${v}` : v
  return /[",\r\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe
}

/** A Tehran day as ۱۴۰۵/۱۰/۰۲, in Latin digits so a spreadsheet can sort it. */
const jalaliDay = (iso: string) => {
  const { jy, jm, jd } = toJalali(iso)
  return `${jy}/${String(jm).padStart(2, '0')}/${String(jd).padStart(2, '0')}`
}

/** The book's rows for a spreadsheet: plain Latin numbers, so they add up. No phone number. */
export function guestsCsv(rows: readonly GuestRow[]): string {
  const head = ['شماره عضویت', 'اسم', 'وضع', 'لیگ', 'صدف', 'بارها', 'فاکتورها', 'خرید (تومان)', 'آخرین بار', 'تاریخ کارت', 'برچسب‌ها', 'خط صندوق', 'پیامک خبری']
  const lines = rows.map((r) => [r.no == null ? '' : memberNoLabel(r.no), r.name, STATE_BY_KEY[r.state].label, RANKS[r.tier]!.name, r.held, r.visits, r.bills, r.spend, r.last ? jalaliDay(r.last) : '', jalaliDay(r.joined), r.tags.join('، '), r.line, r.optIn ? 'بله' : 'نه'])
  // the mark at the start tells Excel these are UTF-8 (Persian) letters
  return `\uFEFF${[head, ...lines].map((l) => l.map(csvCell).join(',')).join('\r\n')}\r\n`
}
