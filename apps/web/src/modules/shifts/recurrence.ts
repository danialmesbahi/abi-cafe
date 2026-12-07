import type { Span } from './contract'
import { moveDay, periodDays, shiftSegments, validDay } from './time'

export type Recurrence = {
  unit: 'day' | 'week'
  interval: number
  until: string
  weekdays: number[]
}

export type Occurrence = { day: string; segments: Span[] }
export type RepeatInput = { people: number[]; segments: Span[]; recurrence: Recurrence }
export type RepeatIssue = { personId: number; kind: 'shift' | 'absence' }
export type RepeatPreview = { day: string; issues: RepeatIssue[] }[]

export const REPEAT_LIMIT = 200
export const REPEAT_HORIZON = 366

export function shiftOccurrences(parts: Span[], rule: Recurrence): Occurrence[] {
  const segments = shiftSegments(parts)
  const first = segments[0].start.slice(0, 10)
  if (!rule || (rule.unit !== 'day' && rule.unit !== 'week') ||
      !Number.isSafeInteger(rule.interval) || rule.interval < 1 || rule.interval > 30 ||
      !validDay(rule.until) || rule.until < first || rule.until > moveDay(first, REPEAT_HORIZON))
    throw Error('فاصله تکرار را بین ۱ تا ۳۰ و روز پایان را حداکثر یک سال بعد انتخاب کن.')

  const days = new Set(Array.isArray(rule.weekdays) ? rule.weekdays : [])
  if (rule.unit === 'week' && (!days.size || [...days].some(day => !Number.isInteger(day) || day < 0 || day > 6)))
    throw Error('حداقل یک روز هفته را برای تکرار انتخاب کن.')

  const result: Occurrence[] = []
  const firstWeekday = periodDays(first, 'week').indexOf(first)
  for (let offset = 0, day = first; day <= rule.until; offset++, day = moveDay(first, offset)) {
    const weekDay = firstWeekday + offset
    const matches = rule.unit === 'day' ? offset % rule.interval === 0
      : Math.floor(weekDay / 7) % rule.interval === 0 && days.has(weekDay % 7)
    if (matches) {
      const shift = (time: string) => moveDay(time.slice(0, 10), offset) + time.slice(10)
      result.push({ day, segments: shiftSegments(segments.map(part => ({ start: shift(part.start), end: shift(part.end) }))) })
      if (result.length > REPEAT_LIMIT) throw Error('برای بیش از ۲۰۰ روز، بازه کوتاه‌تری انتخاب کن.')
    }
  }
  if (!result.length) throw Error('در این بازه روزی با الگوی انتخاب‌شده وجود ندارد.')
  return result
}
