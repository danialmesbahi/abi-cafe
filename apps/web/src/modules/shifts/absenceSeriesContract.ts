import type { Revision, Span } from './contract'
import type { Recurrence } from './recurrence'

export type AbsenceRepeatInput = { span: Span; reason: string; recurrence: Recurrence }
export type AbsenceRepeatRow = {
  day: string
  span: Span
  issue?: 'absence' | 'started'
  hasShift: boolean
}
export type AbsenceRepeatResult =
  | { kind: 'saved'; refs: Revision[]; firstDay: string }
  | { kind: 'changed'; rows: AbsenceRepeatRow[] }

export type AbsenceSeriesChange = { operation: 'stop' } | { operation: 'move'; span: Span; reason: string }
export type AbsenceSeriesCommand = { source: Revision; change: AbsenceSeriesChange }
export type AbsenceSeriesPreview = {
  rows: { ref: Revision; current: Span; next?: Span; issue?: 'absence' | 'started'; hasShift: boolean }[]
  excluded: number
}
export type AbsenceSeriesResult =
  | { kind: 'saved'; count: number; undo: string }
  | { kind: 'changed'; data: AbsenceSeriesPreview }
