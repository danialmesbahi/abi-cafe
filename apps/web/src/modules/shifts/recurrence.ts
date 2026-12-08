import type { Span } from './contract'
import { checkedSpan, moveDay, overlaps, periodDays, shiftSegments, validDay } from './time'

export type Recurrence = {
  unit: 'day' | 'week'
  interval: number
  until: string
  weekdays: number[]
}

export type Occurrence = { day: string; segments: Span[] }
export type RepeatInput = { people: number[]; segments: Span[]; recurrence: Recurrence }
export type RepeatAssignment = { day: string; personId: number }
export type RepeatIssue = { personId: number; kind: 'shift' | 'absence' }
export type RepeatPreview = { day: string; issues: RepeatIssue[] }[]

export const REPEAT_LIMIT = 200
export const REPEAT_HORIZON = 366

function recurrenceDays(first: string, rule: Recurrence) {
  if (!rule || (rule.unit !== 'day' && rule.unit !== 'week') ||
      !Number.isSafeInteger(rule.interval) || rule.interval < 1 || rule.interval > 30 ||
      !validDay(rule.until) || rule.until < first || rule.until > moveDay(first, REPEAT_HORIZON))
    throw Error('فاصله تکرار را بین ۱ تا ۳۰ و روز پایان را حداکثر یک سال بعد انتخاب کن.')

  const days = new Set(Array.isArray(rule.weekdays) ? rule.weekdays : [])
  if (rule.unit === 'week' && (!days.size || [...days].some(day => !Number.isInteger(day) || day < 0 || day > 6)))
    throw Error('حداقل یک روز هفته را برای تکرار انتخاب کن.')

  const result: { day: string; offset: number }[] = []
  const firstWeekday = periodDays(first, 'week').indexOf(first)
  for (let offset = 0, day = first; day <= rule.until; offset++, day = moveDay(first, offset)) {
    const weekDay = firstWeekday + offset
    const matches = rule.unit === 'day' ? offset % rule.interval === 0
      : Math.floor(weekDay / 7) % rule.interval === 0 && days.has(weekDay % 7)
    if (matches) {
      result.push({ day, offset })
      if (result.length > REPEAT_LIMIT) throw Error('برای بیش از ۲۰۰ روز، بازه کوتاه‌تری انتخاب کن.')
    }
  }
  if (!result.length) throw Error('در این بازه روزی با الگوی انتخاب‌شده وجود ندارد.')
  return result
}

export function moveSpanDays(span: Span, days: number): Span {
  const move = (value: string) => moveDay(value.slice(0, 10), days) + value.slice(10)
  return { start: move(span.start), end: move(span.end) }
}

export function shiftOccurrences(parts: Span[], rule: Recurrence): Occurrence[] {
  const segments = shiftSegments(parts)
  return recurrenceDays(segments[0].start.slice(0, 10), rule).map(({ day, offset }) => ({
    day, segments: shiftSegments(segments.map(part => moveSpanDays(part, offset))),
  }))
}

export function checkedRepeatAbsenceSpan(input: Span) {
  const base = checkedSpan(input)
  const first = base.start.slice(0, 10)
  if (base.end > moveDay(first, REPEAT_HORIZON) + base.start.slice(10))
    throw Error('برای عدم حضور تکراری، بازه هر نوبت را کوتاه‌تر کن.')
  return base
}

export function absenceOccurrences(input: Span, rule: Recurrence) {
  const base = checkedRepeatAbsenceSpan(input)
  const first = base.start.slice(0, 10)
  const occurrences = recurrenceDays(first, rule).map(({ day, offset }) => ({
    day, span: checkedSpan(moveSpanDays(base, offset)),
  }))
  if (occurrences.some(({ span }, index) => index > 0 && overlaps(occurrences[index - 1].span, span)))
    throw Error('نوبت‌های تکرار با هم هم‌پوشانی دارند. فاصله تکرار یا طول بازه را تغییر بده.')
  return occurrences
}
