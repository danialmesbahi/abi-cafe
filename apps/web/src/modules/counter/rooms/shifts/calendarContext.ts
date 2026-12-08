import { validDay } from '@/modules/shifts/time'

export type ShiftView = 'calendar' | 'clock' | 'month'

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
  if (current.get('period') === 'day') target.set('period', 'day')
  return target
}

export function shiftWorkspaceHref(query: URLSearchParams) {
  const search = query.toString()
  return search ? '/counter/shifts?' + search : '/counter/shifts'
}
