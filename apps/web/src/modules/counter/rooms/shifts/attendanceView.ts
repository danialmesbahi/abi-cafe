import { toFaDigits } from '@/lib/persian'
import { jalaliDayMonth } from '@/lib/jalali'
import { tehranMinute } from '@/modules/shifts/time'
import type { clockDay, clockState, monthlyReport, outstanding, planHistory } from '@/modules/shifts/attendance/read'
import type { Entry, LocationVerdict } from '@/modules/shifts/attendance/contract'
import { duration } from './timelineLogic'

export type Clock = Awaited<ReturnType<typeof clockState>>
export type ClockDay = Awaited<ReturnType<typeof clockDay>>
export type Person = Awaited<ReturnType<typeof monthlyReport>>['people'][number]
export type Plans = Awaited<ReturnType<typeof planHistory>>
export type Queue = Awaited<ReturnType<typeof outstanding>>
export const weekdays = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه']
export const verdict: Record<LocationVerdict, string> = {
  inside: 'داخل محدوده',
  outside: 'بیرون محدوده',
  uncertain: 'دقت مکان کافی نیست',
  unavailable: 'مکان در دسترس نبود',
  unconfigured: 'محل کافه تنظیم نشده',
}
export const status: Record<Entry['status'], string> = {
  open: 'در حال کار',
  pending: 'در انتظار بررسی',
  approved: 'تأییدشده',
  void: 'باطل‌شده',
}
export const dayLabel = (date: string) => toFaDigits(jalaliDayMonth(date, true))
export const local = (iso: string) => tehranMinute(new Date(iso))
export const at = (iso: string) => dayLabel(local(iso).slice(0, 10)) + ' • ' + toFaDigits(local(iso).slice(11))
export const elapsed = (ms: number) => (ms > 0 && ms < 60000 ? 'کمتر از یک دقیقه' : duration(Math.round(ms / 60000)))
export const balance = (ms: number | null) =>
  ms === null ? 'موظفی تعیین نشده' : ms === 0 ? 'تراز' : elapsed(Math.abs(ms)) + (ms < 0 ? ' کم‌کاری' : ' اضافه‌کاری')

export type BalanceSummary = Pick<Person, 'balanceMs' | 'missingPlanDays' | 'pendingCount' | 'incompleteCount' | 'activeCount' | 'hasProvisionalDays'>

export function monthBalance(summary: BalanceSummary, month: { through: string; end: string }, today: string) {
  const temporary =
    month.through < month.end ||
    month.end >= today ||
    summary.hasProvisionalDays ||
    summary.missingPlanDays > 0 ||
    summary.pendingCount > 0 ||
    summary.incompleteCount > 0 ||
    summary.activeCount > 0
  const period = (temporary ? 'مانده موقت تا ' : 'مانده ماه تا ') + dayLabel(month.through)
  const ms = summary.balanceMs
  if (ms === null) return { period, amount: 'موظفی تعیین نشده • مانده قابل محاسبه نیست' }
  if (!temporary) return { period, amount: balance(ms) }
  const duty = summary.missingPlanDays > 0 ? 'موظفی معلوم' : 'موظفی'
  if (ms === 0) return { period, amount: 'برابر با ' + duty }
  return { period, amount: elapsed(Math.abs(ms)) + (ms > 0 ? ' بیشتر از ' : ' کمتر از ') + duty }
}
