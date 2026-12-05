import type { ShiftBoard, Span } from './contract'
import { moveDay, overlaps } from './time'

export type Need = { id: number; role: string; from: string; until: string; weekdays: number; count: number }
export type Assignment = Span & { personId: number; role: string }
export type Shortage = Span & { role: string; count: number }

export function coveragePlan(board: ShiftBoard, since: string) {
  const proposals: Assignment[] = [], gaps: Shortage[] = []
  const staffed = board.shifts.flatMap(s => s.segments.map(span => ({ ...span, id: s.personId })))
  const unavailable = board.absences.filter(a => !a.rejection)
  const loads = new Map<number, number>()
  for (const m of board.minutes) loads.set(m.personId, (loads.get(m.personId) ?? 0) + m.minutes)
  const first = board.days[0], last = moveDay(board.days[board.days.length - 1], 1) + 'T00:00'
  const windows = []
  for (const day of [moveDay(first, -1), ...board.days]) {
    const weekday = (new Date(day + 'T12:00Z').getUTCDay() + 1) % 7
    for (const need of board.needs ?? []) {
      if (!(need.weekdays & (1 << weekday))) continue
      const start = [day + 'T' + need.from, first + 'T00:00', since].sort().at(-1)!
      const end = [(need.until <= need.from ? moveDay(day, 1) : day) + 'T' + need.until, last].sort()[0]
      if (start < end) windows.push({ ...need, start, end })
    }
  }
  for (const role of new Set(windows.map(w => w.role))) {
    const rules = windows.filter(w => w.role === role)
    const people = board.people.filter(p => p.title?.trim() === role)
    const ids = new Set(people.map(p => p.id))
    const boundaries = [...new Set([...rules, ...staffed.filter(s => ids.has(s.id)),
      ...unavailable.filter(a => ids.has(a.personId))].flatMap(w => [w.start, w.end]))].sort()
    const previous = new Map<number, Assignment>()
    for (let i = 1; i < boundaries.length; i++) {
      const span = { start: boundaries[i - 1], end: boundaries[i] }
      const required = Math.max(0, ...rules.filter(r => overlaps(r, span)).map(r => r.count))
      if (!required) continue
      const busy = new Set(unavailable.filter(a => overlaps(a, span)).map(a => a.personId))
      const scheduled = new Set(staffed.filter(s => overlaps(s, span) && ids.has(s.id) && !busy.has(s.id)).map(s => s.id))
      const needed = Math.max(0, required - scheduled.size)
      const available = people.filter(p => !scheduled.has(p.id) && !busy.has(p.id)).sort((a, b) =>
        Number(previous.get(b.id)?.end === span.start) - Number(previous.get(a.id)?.end === span.start) ||
        (loads.get(a.id) ?? 0) - (loads.get(b.id) ?? 0) || a.id - b.id)
      for (const person of available.slice(0, needed)) {
        const prior = previous.get(person.id)
        if (prior && prior.end === span.start && prior.start.slice(0, 10) === span.start.slice(0, 10) &&
            span.end <= moveDay(prior.start.slice(0, 10), 1) + prior.start.slice(10)) prior.end = span.end
        else {
          const assignment = { personId: person.id, role, ...span }
          proposals.push(assignment); previous.set(person.id, assignment)
        }
        loads.set(person.id, (loads.get(person.id) ?? 0) + (Date.parse(span.end + 'Z') - Date.parse(span.start + 'Z')) / 60000)
      }
      if (available.length < needed) gaps.push({ ...span, role, count: needed - available.length })
    }
  }
  return { proposals, gaps }
}
