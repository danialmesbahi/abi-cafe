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
      conflict: false,
    })
  }
  for (const shift of board.shifts) {
    const draft = shiftDraft(shift)
    shift.segments.forEach((span,i) => add(draft,span,i))
  }
  for (const absence of board.absences) if (!absence.rejection) add(absenceDraft(absence),absence,0)

  entries.sort((a,b) => a.start - b.start || b.end - a.end)
  for (const run of calendarGroups(entries)) {
    const absences = run.entries.filter(entry => entry.draft.kind === 'absence')
    for (const shift of run.entries.filter(entry => entry.draft.kind === 'shift')) {
      for (const absence of absences) {
        if (shift.draft.personId === absence.draft.personId && shift.start < absence.end && absence.start < shift.end) {
          shift.conflict = absence.conflict = true
        }
      }
    }
  }
  return entries
}

// Each connected run gets the full day width. Touching endpoints belong to separate runs.
export function calendarGroups(entries: CalendarEntry[]) {
  const groups: {start:number; end:number; entries:CalendarEntry[]}[] = []
  for (const entry of entries) {
    const group = groups.at(-1)
    if (group && entry.start < group.end) {
      group.end = Math.max(group.end,entry.end)
      group.entries.push(entry)
    } else groups.push({start:entry.start,end:entry.end,entries:[entry]})
  }
  return groups
}
