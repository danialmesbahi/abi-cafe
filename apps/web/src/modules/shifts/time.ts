import { SHIFT_SEGMENTS_MAX, type ShiftPeriod, type Span } from './contract'

const DAY = 86_400_000
const wallClock = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Tehran', year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
})
export const tehranMinute = (at: Date) => wallClock.format(at).replace(' ', 'T')
export function validDay(day: unknown): day is string {
  if (typeof day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return false
  const at = new Date(day + 'T00:00Z')
  return Number.isFinite(at.valueOf()) && at.toISOString().slice(0, 10) === day
}
export function moveDay(day: string, delta: number) {
  return new Date(Date.parse(day + 'T00:00Z') + delta * DAY).toISOString().slice(0, 10)
}
export function periodDays(day: string, period: ShiftPeriod) {
  if (!validDay(day) || (period !== 'day' && period !== 'week')) throw Error('روز یا دوره درست نیست.')
  if (period === 'day') return [day]
  const sinceSaturday = (new Date(day + 'T00:00Z').getUTCDay() + 1) % 7
  return Array.from({ length: 7 }, (_, i) => moveDay(day, i - sinceSaturday))
}

/** Convert a local minute using IANA rules, including older Tehran summers. At a repeated
 * minute choose the first occurrence. A skipped midnight advances to the first valid hour. */
export function instant(local: string) {
  const wall = Date.parse(local + 'Z')
  const offsetAt = (t: number) => Date.parse(tehranMinute(new Date(t)) + 'Z') - t
  const first = wall - offsetAt(wall - DAY)
  if (tehranMinute(new Date(first)) === local) return first
  const second = wall - offsetAt(wall + DAY)
  return tehranMinute(new Date(second)) === local ? second : first
}
export function validMinute(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d\d-\d\dT(?:[01]\d|2[0-3]):[0-5]\d$/.test(value) ||
      !validDay(value.slice(0, 10))) return false
  return tehranMinute(new Date(instant(value))) === value
}
export const overlaps = (a: Span, b: Span) => a.start < b.end && b.start < a.end
export function checkedSpan(span: Span): Span {
  if (!span || !validMinute(span.start) || !validMinute(span.end) || span.start >= span.end)
    throw Error('تاریخ و ساعت آغاز و پایان بازه را بررسی کن.')
  return { start: span.start, end: span.end }
}
export function shiftSegments(input: Span[]) {
  if (!Array.isArray(input) || !input.length || input.length > SHIFT_SEGMENTS_MAX) throw Error('برای شیفت بین ۱ تا ۹۶ بازه ثبت کن.')
  const segments = input.map(checkedSpan).sort((a, b) => a.start.localeCompare(b.start))
  const first = segments[0].start
  const lastAllowed = moveDay(first.slice(0, 10), 1) + first.slice(10)
  if (segments[segments.length - 1].end > lastAllowed)
    throw Error('بازه‌های یک شیفت باید در یک شبانه‌روز جا بگیرند.')
  for (const [i, part] of segments.entries()) {
    if (i > 0 && overlaps(segments[i-1], part)) throw Error('بازه‌های این شیفت با هم تداخل دارند.')
  }
  return segments
}
export function minutesIn(span: Span, window: Span) {
  if (!overlaps(span, window)) return 0
  const start = span.start > window.start ? span.start : window.start
  const end = span.end < window.end ? span.end : window.end
  return (instant(end) - instant(start)) / 60_000
}
