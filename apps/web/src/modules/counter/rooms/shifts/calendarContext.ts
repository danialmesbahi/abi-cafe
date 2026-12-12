import { validDay } from '@/modules/shifts/time'
import type { Span } from '@/modules/shifts/contract'
import { offset } from './timelineLogic'

export type ShiftView = 'calendar' | 'mine' | 'clock' | 'month'
/** «ورود و خروج» and «کارکرد ماه» live in their own room; the calendar and «هفته و ماه من» stay in «شیفت‌ها». */
export const ATTENDANCE_VIEWS = ['clock', 'month'] as const
export type RequestCalendarTarget = { day: string; minute?: number }

export function requestCalendarTarget(request: Span, conflicts: readonly Span[], now: string): RequestCalendarTarget {
  let first: string | undefined
  for (const span of conflicts) {
    const effective = span.start < now ? now : span.start
    if (effective < span.end && (first === undefined || effective < first)) first = effective
  }
  if (first !== undefined) {
    const day = first.slice(0, 10)
    return { day, minute: offset(day, first) }
  }
  const current = request.start <= now && now < request.end
  return { day: (current ? now : request.start).slice(0, 10) }
}

export function carryCalendarContext(
  target: URLSearchParams,
  current: Pick<URLSearchParams, 'get'>,
  from: ShiftView,
  to: ShiftView,
) {
  const day = current.get('day')
  const person = current.get(from === 'calendar' ? 'person' : 'calendarPerson')
  if (validDay(day)) target.set('day', day)
  if (person && /^[1-9]\d*$/.test(person)) target.set(to === 'calendar' ? 'person' : 'calendarPerson', person)
  return target
}

export function shiftWorkspaceHref(query: URLSearchParams) {
  const view = query.get('view')
  if (view === 'clock' || view === 'month') return attendanceHref(query)
  const search = query.toString()
  return search ? '/counter/shifts?' + search : '/counter/shifts'
}

/** «ورود و خروج»: its own room. The clock is its front page, so `view=clock` is left out of the address. */
export function attendanceHref(query: URLSearchParams) {
  const rest = new URLSearchParams(query)
  if (rest.get('view') !== 'month') rest.delete('view')
  const search = rest.toString()
  return search ? '/counter/attendance?' + search : '/counter/attendance'
}
