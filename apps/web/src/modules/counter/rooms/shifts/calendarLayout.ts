import type { ShiftBoard, Span } from '@/modules/shifts/contract'
import { overlaps } from '@/modules/shifts/time'
import { absenceDraft, dayWindow, offset, shiftDraft, type Draft } from './timelineLogic'

export type CalendarEntry = {
  key: string
  name: string
  title: string
  draft: Draft
  part: number
  start: number
  end: number
  lane: number
  lanes: number
  conflict: boolean
}

export function calendarDay(board: ShiftBoard, date: string, filter: number | null) {
  const window = dayWindow(date)
  const people = new Map(board.people.map(p => [p.id, p]))
  const entries: CalendarEntry[] = []
  function add(draft: Draft, span: Span, part: number) {
    if (!overlaps(span, window) || (filter !== null && draft.personId !== filter)) return
    const person = people.get(draft.personId!)
    entries.push({
      key: [draft.kind, draft.source!.id, part].join('/'), name: person?.name ?? '', title: person?.title ?? '',
      draft, part, start: Math.max(0, offset(date,span.start)), end: Math.min(1440,offset(date,span.end)),
      lane: 0, lanes: 1, conflict: false,
    })
  }
  for (const shift of board.shifts) {
    const draft = shiftDraft(shift)
    shift.segments.forEach((span,i) => add(draft,span,i))
  }
  for (const absence of board.absences) if (!absence.rejection) add(absenceDraft(absence),absence,0)

  entries.sort((a,b) => a.start - b.start || b.end - a.end)
  let group: CalendarEntry[] = []
  let ends: number[] = []
  const finish = () => { for (const entry of group) entry.lanes = ends.length }
  for (const entry of entries) {
    if (ends.every(end => end <= entry.start)) {
      finish()
      group = []
      ends = []
    }
    const lane = ends.findIndex(end => end <= entry.start)
    entry.lane = lane === -1 ? ends.length : lane
    ends[entry.lane] = entry.end
    for (const other of group) {
      if (other.end > entry.start && other.draft.personId === entry.draft.personId && other.draft.kind !== entry.draft.kind) {
        entry.conflict = other.conflict = true
      }
    }
    group.push(entry)
  }
  finish()
  return entries
}
