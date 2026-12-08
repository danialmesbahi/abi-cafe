import type { ShiftBoard, Span } from './contract'
import { moveDay, overlaps } from './time'

export type Need = { id: number; role: string; from: string; until: string; weekdays: number; count: number }
export type Assignment = Span & { personId: number; role: string }
export type Shortage = Span & { role: string; count: number }
export type CoverageBand = Span & {
  role: string
  required: number
  scheduled: number
  suggested: number
  missing: number
  unavailable: number[]
}

export function coveragePlan(board: ShiftBoard, since: string) {
  const proposals: Assignment[] = [], gaps: Shortage[] = [], bands: CoverageBand[] = []
  const staffed = board.shifts.flatMap(s => s.segments.map(span => ({ ...span, id: s.personId })))
  const unavailable = board.absences.filter(a => !a.rejection)
  const loads = new Map<number, number>()
  for (const m of board.minutes) loads.set(m.personId, (loads.get(m.personId) ?? 0) + m.minutes)
  const first = board.days[0], last = moveDay(board.days[board.days.length - 1], 1) + 'T00:00'
  const windows = []
  let hasDayNeeds = false
  for (const day of [moveDay(first, -1), ...board.days]) {
    const weekday = (new Date(day + 'T12:00Z').getUTCDay() + 1) % 7
    for (const need of board.needs ?? []) {
      if (!(need.weekdays & (1 << weekday))) continue
      const startOfNeed = day + 'T' + need.from
      const start = [startOfNeed, first + 'T00:00'].sort().at(-1)!
      const end = [(need.until <= need.from ? moveDay(day, 1) : day) + 'T' + need.until, last].sort()[0]
      if (start >= end) continue
      hasDayNeeds = true
      const remaining = since > start ? since : start
      if (remaining < end) windows.push({ ...need, start: remaining, end })
    }
  }
  for (const role of new Set(windows.map(w => w.role))) {
    const rules = windows.filter(w => w.role === role)
    const people = board.people.filter(p => p.title?.trim() === role)
    const ids = new Set(people.map(p => p.id))
    const shifts = staffed.filter(s => ids.has(s.id))
    const absences = unavailable.filter(a => ids.has(a.personId))
    const boundaries = [...new Set([...rules, ...shifts, ...absences].flatMap(w => [w.start, w.end]))].sort()
    const previous = new Map<number, Assignment>()
    for (let i = 1; i < boundaries.length; i++) {
      const span = { start: boundaries[i - 1], end: boundaries[i] }
      const required = Math.max(0, ...rules.filter(r => overlaps(r, span)).map(r => r.count))
      if (!required) continue
      const busy = new Set(absences.filter(a => overlaps(a, span)).map(a => a.personId))
      const scheduled = new Set(shifts.filter(s => overlaps(s, span) && !busy.has(s.id)).map(s => s.id))
      const needed = Math.max(0, required - scheduled.size)
      const available = people.filter(p => !scheduled.has(p.id) && !busy.has(p.id)).sort((a, b) =>
        Number(previous.get(b.id)?.end === span.start) - Number(previous.get(a.id)?.end === span.start) ||
        (loads.get(a.id) ?? 0) - (loads.get(b.id) ?? 0) || a.id - b.id)
      const suggested = available.slice(0, needed)
      for (const person of suggested) {
        const prior = previous.get(person.id)
        if (prior && prior.end === span.start && prior.start.slice(0, 10) === span.start.slice(0, 10) &&
            span.end <= moveDay(prior.start.slice(0, 10), 1) + prior.start.slice(10)) prior.end = span.end
        else {
          const assignment = { personId: person.id, role, ...span }
          proposals.push(assignment); previous.set(person.id, assignment)
        }
        loads.set(person.id, (loads.get(person.id) ?? 0) + (Date.parse(span.end + 'Z') - Date.parse(span.start + 'Z')) / 60000)
      }
      const missing = needed - suggested.length
      if (missing) gaps.push({ ...span, role, count: missing })
      const absent = [...busy].sort((a, b) => a - b)
      const prior = bands.at(-1)
      if (prior && prior.role === role && prior.end === span.start && prior.required === required &&
          prior.scheduled === scheduled.size && prior.suggested === suggested.length && prior.missing === missing &&
          prior.unavailable.length === absent.length && prior.unavailable.every((id, index) => id === absent[index])) {
        prior.end = span.end
      } else {
        bands.push({ ...span, role, required, scheduled: scheduled.size, suggested: suggested.length, missing, unavailable: absent })
      }
    }
  }
  return { proposals, gaps, bands, hasDayNeeds }
}
