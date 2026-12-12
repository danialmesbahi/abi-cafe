import { addMonths, monthsRange, toJalali } from '@/lib/jalali'
import type { ReceiptPointer, Times } from '@/modules/shifts/attendance/contract'
import type { AttendanceQueue } from '@/modules/shifts/attendance/recordState'
import { tehranMinute } from '@/modules/shifts/time'
import { carryCalendarContext, shiftWorkspaceHref } from './calendarContext'

export type AttendanceSection = 'report' | 'queue' | 'team'
export type TeamFilter = 'all' | 'follow-up'
export type QueueScope = 'report' | 'all'
export type AttendanceWindow = { jy: number; jm: number; start: string; end: string; through: string }

export type AttendanceLinkOptions = {
  tab?: AttendanceSection
  teamFilter?: TeamFilter
  member?: number
  delta?: number
  through?: string
  page?: number
  state?: AttendanceQueue
  scope?: QueueScope
  receiptDay?: string
  receiptId?: number
}

export function attendanceMonthHref(
  current: Pick<URLSearchParams, 'get'>,
  month: AttendanceWindow,
  manager: boolean,
  { tab = 'report', teamFilter, member, delta = 0, through = month.through, page = 1, state = 'review', scope = 'all',
    receiptDay, receiptId }: AttendanceLinkOptions,
) {
  const { jy, jm } = addMonths(month.jy, month.jm, delta)
  const query = new URLSearchParams({ view: 'month', month: jy + '-' + jm })
  if (manager && member !== undefined) query.set('person', String(member))
  if (manager && (teamFilter ?? current.get('teamFilter')) === 'follow-up') query.set('teamFilter', 'follow-up')
  if (!delta) query.set('through', through)
  if (tab !== 'report') query.set('section', tab)
  if (tab === 'report' && receiptDay) {
    query.set('receiptDay', receiptDay)
    if (receiptId !== undefined) query.set('receiptId', String(receiptId))
  }
  if (tab === 'queue') {
    if (scope === 'report') query.set('queueScope', scope)
    if (state === 'active') query.set('queueState', state)
    if (page > 1) query.set('queue', String(page))
  }
  return shiftWorkspaceHref(carryCalendarContext(query, current, 'month', 'month'))
}

function attendanceReceiptDays(row: Times) {
  const firstDay = tehranMinute(new Date(row.start)).slice(0, 10)
  const lastDay = row.end ? tehranMinute(new Date(Date.parse(row.end) - 1)).slice(0, 10) : firstDay
  return { firstDay, lastDay }
}

export function receiptFallsOnDay(row: Times, day: string) {
  const { firstDay, lastDay } = attendanceReceiptDays(row)
  return firstDay <= day && day <= lastDay
}

export function attendanceReceiptHref(
  current: Pick<URLSearchParams, 'get'>,
  row: ReceiptPointer,
  today: string,
  { manager, report }: { manager: boolean; report?: AttendanceWindow },
) {
  const { firstDay, lastDay } = attendanceReceiptDays(row)
  if (report && firstDay <= report.through && lastDay >= report.start) {
    const receiptDay = firstDay < report.start ? report.start : firstDay
    return attendanceMonthHref(current, report, manager, { member: row.personId, receiptDay, receiptId: row.id })
  }
  const { jy, jm } = toJalali(firstDay)
  const { start, end } = monthsRange(jy, jm)
  const window = { jy, jm, start, end, through: end < today ? end : today }
  return attendanceMonthHref(current, window, manager, { member: row.personId, receiptDay: firstDay, receiptId: row.id })
}
