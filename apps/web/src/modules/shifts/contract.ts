import type { Need } from './coverage'
/** All datetime strings on this interface are Tehran civil minutes (YYYY-MM-DDTHH:mm).
 * Days are Gregorian YYYY-MM-DD. Endpoints are exclusive. A week starts on Saturday. */
export const SHIFT_REASON_MAX = 500
export const SHIFT_SEGMENTS_MAX = 96

export type ShiftPeriod = 'day' | 'week'
export type Span = { start: string; end: string }
export type Revision = { id: number; revision: number }
export type Shift = Revision & { personId: number; segments: Span[]; series?: { override: boolean } }
export type SeriesScope = 'person' | 'team'
export type SeriesChange = { operation: 'move'; start: string } | { operation: 'stop' }
export type SeriesCommand = { source: Revision; scope: SeriesScope; change: SeriesChange }
export type SeriesVersion = Revision & { personId: number }
export type SeriesSelectionMode = 'all' | 'selected'
export type SeriesPreview = {
  rows: { ref: SeriesVersion; current: Span[]; next: Span[] | null; issue?: 'shift' | 'absence' | 'started'; blockedBy?: Span[] }[]
  overrides: number
  started: number
}
export type SeriesUndo = string
export type Rejection = {
  reason: string; byName: string; at: string // at is an ISO UTC instant
  shiftId: number; segments: Span[] // snapshot at decision time, survives later edits/deletion
  partial?: { overridden: Span[]; kept: Span[] }
}
export type AbsenceDecisionScope = 'overlap' | 'whole'
export type Absence = Revision & Span & {
  personId: number; reason: string; rejection: Rejection | null
  series?: { exception: boolean }
}
export type ShiftBoard = {
  meId: number; canManage: boolean; period: ShiftPeriod; days: string[]
  needs?: Need[]
  people: { id: number; name: string; title?: string | null }[]
  shifts: Shift[]; absences: Absence[]
  // Minutes inside each displayed Tehran day, including carry-over and excluding breaks.
  minutes: { personId: number; day: string; minutes: number }[]
}
export type ShiftInput = {
  /** One shift spans at most one civil day (including the following morning). */
  personId: number; segments: Span[]; existing?: Revision
  /** A copy verifies its source revision inside the same transaction as the new shift. */
  copyFrom?: Revision
  reject?: { absences: Revision[]; reason: string; scope?: AbsenceDecisionScope }
}
export type AbsenceInput = Span & { reason: string; existing?: Revision }
export type ShiftResult =
  | { ok: true; id: number; restore?: Revision; absenceUndo?: string; absenceHasConflict?: boolean }
  | { ok: false; error: string; conflicts?: Absence[] }
