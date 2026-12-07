import { toFaDigits } from '@/lib/persian'
import { tehranDayLine } from '@/lib/tehran'
import type { Absence, Shift, Span } from '@/modules/shifts/contract'
import { minutesIn, moveDay } from '@/modules/shifts/time'

export type Kind = 'shift' | 'absence'
export type Draft = {
  kind: Kind
  memberIds?: number[]
  personId?: number
  segments: Span[]
  reason: string
  source?: Shift | Absence
  /** A copy always creates a record. Null selection means the complete source shift. */
  copy?: { from: Shift; day: string; selection: Span[] | null }
}
export type Part = { draft: Draft; index: number; locked?: boolean }
export const shiftDraft = (s: Shift): Draft => ({ kind: 'shift', personId: s.personId, source: s, segments: s.segments, reason: '' })
export const absenceDraft = (a: Absence): Draft => ({ kind: 'absence', personId: a.personId, source: a, segments: [{ start: a.start, end: a.end }], reason: a.reason })
export const dateLabel = (day: string) => tehranDayLine(new Date(day + 'T12:00Z'))
export const dayWindow = (day: string) => ({ start: day + 'T00:00', end: moveDay(day, 1) + 'T00:00' })
export const clamp = (n: number, low: number, high: number) => Math.max(low, Math.min(n, high))
const epoch = (s: string) => Date.parse(s + 'Z')
export const offset = (day: string, value: string) => (epoch(value) - epoch(day + 'T00:00')) / 60_000
export const stamp = (day: string, minute: number) => new Date(epoch(day + 'T00:00') + minute * 60_000).toISOString().slice(0, 16)
export const clock = (stamp: string) => toFaDigits(stamp.slice(11))
export const duration = (n: number) => {
  const h = Math.floor(n / 60), m = n % 60
  return [h ? toFaDigits(h) + ' ساعت' : '', m || !h ? toFaDigits(m) + ' دقیقه' : ''].filter(Boolean).join(' و ')
}
export const spanLabel = (s: Span) => clock(s.start) + ' تا ' + clock(s.end) +
  (s.start.slice(0, 10) !== s.end.slice(0, 10) ? ' • ' + dateLabel(s.end.slice(0, 10)) : '')
export function isAllDaySpan(span: Span) {
  return span.start.endsWith('T00:00') && span.end.endsWith('T00:00') && span.end > span.start
}

export function absencePeriod(span: Span) {
  const first = span.start.slice(0, 10)
  if (!isAllDaySpan(span)) return dateLabel(first) + ' • ' + spanLabel(span)
  const last = moveDay(span.end.slice(0, 10), -1)
  return first === last ? 'تمام روزِ ' + dateLabel(first) : dateLabel(first) + ' تا ' + dateLabel(last) + ' • تمام روز'
}

export const spanDuration = (s: Span) => minutesIn(s, s)
export function replacePart(draft: Draft, index: number, span: Span): Draft {
  return { ...draft, segments: draft.segments.map((s, i) => i === index ? span : s) }
}

export type DragMode = 'new' | 'move' | 'start' | 'end'
/** Pointer positions are snapped, deltas preserve an existing part's exact minutes. */
export function draggedSpan(day: string, mode: DragMode, anchor: number, cursor: number, original: Span): Span {
  const start = offset(day, original.start), end = offset(day, original.end)
  const delta = cursor - anchor
  if (mode === 'move') return { start: stamp(day, start + delta), end: stamp(day, end + delta) }
  if (mode === 'start') return { start: stamp(day, Math.min(end - 1, start + delta)), end: original.end }
  if (mode === 'end') return { start: original.start, end: stamp(day, Math.max(start + 1, end + delta)) }
  const a = Math.min(anchor, cursor, 1439)
  return { start: stamp(day, a), end: stamp(day, Math.max(a + 1, anchor, cursor)) }
}


/** Move civil dates together, keeping the clocks and every break, including after midnight. */
export function copyDraft(draft: Draft, day: string, parts = draft.segments): Draft {
  const source = draft.source
  if (!source || !('segments' in source)) throw Error('شیفت مبدأ در دسترس نیست.')
  const base = parts.map(s => s.start.slice(0, 10)).sort()[0]
  const shifted = (value: string) => stamp(day, offset(base, value))
  const whole = parts === draft.segments && parts.length === source.segments.length
  return { kind: 'shift', personId: source.personId, reason: '',
    copy: { from: source, day, selection: whole ? null : parts },
    segments: parts.map(s => ({start: shifted(s.start), end: shifted(s.end)})) }
}

export function removeDraftPart(draft: Draft, index: number): Draft {
  const segments = draft.segments.filter((_, i) => i !== index)
  if (!draft.copy) return { ...draft, segments }
  const original = draft.copy.selection ?? draft.copy.from.segments
  // Splitting or adding parts can invalidate their correspondence to the source.
  const selection = original.length === draft.segments.length ? original.filter((_, i) => i !== index) : []
  return { ...draft, segments, copy: { ...draft.copy, selection } }
}

export function splitSegment(draft: Draft, index: number, at: string): Draft {
  const part = draft.segments[index]
  if (!part || !at || at <= part.start || at >= part.end) throw Error('ساعت تقسیم باید بین آغاز و پایان پاره باشد.')
  const segments = [...draft.segments]
  segments.splice(index, 1, {start: part.start, end: at}, {start: at, end: part.end})
  return { ...draft, segments }
}
