import { normalizeFa } from '@/lib/persian'
import type { ShiftBoard, Span } from './contract'
import { moveDay, overlaps } from './time'

export type Need = { id: number; role: string; from: string; until: string; weekdays: number; count: number }
type CoverageRule = Pick<Need, 'role' | 'from' | 'until' | 'weekdays'>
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

type StaffingSlot = {
  span: Span
  required: number
  scheduled: number
  absent: number[]
  availableUntil: Map<number, string>
}

/** Compare job titles without changing their stored or displayed spelling. */
export function coverageRoleKey(title?: string | null) {
  return normalizeFa((title ?? '').normalize().replace(/\u200c/g, ' '))
}

export function sameCoverageRule(a: CoverageRule, b: CoverageRule) {
  return a.from === b.from && a.until === b.until && a.weekdays === b.weekdays &&
    coverageRoleKey(a.role) === coverageRoleKey(b.role)
}

function continues(prior: Assignment | undefined, span: Span): prior is Assignment {
  return prior?.end === span.start && prior.start.slice(0, 10) === span.start.slice(0, 10)
}

function appendBand(bands: CoverageBand[], band: CoverageBand) {
  const prior = bands.at(-1)
  if (prior && prior.role === band.role && prior.end === band.start && prior.required === band.required &&
      prior.scheduled === band.scheduled && prior.suggested === band.suggested && prior.missing === band.missing &&
      prior.unavailable.length === band.unavailable.length && prior.unavailable.every((id, index) => id === band.unavailable[index])) {
    prior.end = band.end
  } else {
    bands.push(band)
  }
}

export function selectedCoverage(bands: CoverageBand[], assignments: Assignment[]) {
  const result: CoverageBand[] = []
  for (const band of bands) {
    const roleKey = coverageRoleKey(band.role)
    const selected = assignments.filter(item => coverageRoleKey(item.role) === roleKey && overlaps(item, band))
    const boundaries = [...new Set([band.start, band.end, ...selected.flatMap(item => [
      item.start > band.start ? item.start : band.start,
      item.end < band.end ? item.end : band.end,
    ])])].sort()
    for (let index = 1; index < boundaries.length; index++) {
      const span = { start: boundaries[index - 1], end: boundaries[index] }
      const suggested = selected.filter(item => overlaps(item, span)).length
      appendBand(result, { ...band, ...span, suggested, missing: Math.max(0, band.required - band.scheduled - suggested) })
    }
  }
  return result
}

export function coveragePlan(board: ShiftBoard, since: string) {
  const proposals: Assignment[] = [], gaps: Shortage[] = [], bands: CoverageBand[] = []
  const staffed = board.shifts.flatMap(s => s.segments.map(span => ({ ...span, id: s.personId })))
  const unavailable = board.absences.filter(a => !a.rejection)
  const loads = new Map<number, number>()
  for (const m of board.minutes) loads.set(m.personId, (loads.get(m.personId) ?? 0) + m.minutes)
  const first = board.days[0], last = moveDay(board.days[board.days.length - 1], 1) + 'T00:00'
  const midnights = board.days.slice(1).map(day => day + 'T00:00')
  const rulesByRole = new Map<string, (Need & Span)[]>()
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
      if (remaining < end) {
        const roleKey = coverageRoleKey(need.role) || need.role
        const rules = rulesByRole.get(roleKey) ?? []
        rules.push({ ...need, start: remaining, end })
        rulesByRole.set(roleKey, rules)
      }
    }
  }
  for (const [roleKey, rules] of rulesByRole) {
    const role = rules[0].role
    const people = board.people.filter(p => coverageRoleKey(p.title) === roleKey)
    const ids = new Set(people.map(p => p.id))
    const shifts = staffed.filter(s => ids.has(s.id))
    const absences = unavailable.filter(a => ids.has(a.personId))
    const boundaries = [...new Set([...midnights, ...[...rules, ...shifts, ...absences].flatMap(w => [w.start, w.end])])].sort()
    // Read backward to find how long each person can cover an uninterrupted staffing need.
    const slots: StaffingSlot[] = []
    for (let i = boundaries.length - 1; i > 0; i--) {
      const span = { start: boundaries[i - 1], end: boundaries[i] }
      const required = Math.max(0, ...rules.filter(r => overlaps(r, span)).map(r => r.count))
      if (!required) continue
      const busy = new Set(absences.filter(a => overlaps(a, span)).map(a => a.personId))
      const scheduled = new Set(shifts.filter(s => overlaps(s, span) && !busy.has(s.id)).map(s => s.id))
      const next = slots.at(-1)
      const nextAvailable = next?.span.start === span.end && next.span.start.slice(0, 10) === span.start.slice(0, 10)
        ? next.availableUntil : undefined
      const availableUntil = new Map<number, string>()
      if (required > scheduled.size) for (const { id } of people) {
        if (!scheduled.has(id) && !busy.has(id)) availableUntil.set(id, nextAvailable?.get(id) ?? span.end)
      }
      slots.push({ span, required, scheduled: scheduled.size, absent: [...busy].sort((a, b) => a - b), availableUntil })
    }

    const previous = new Map<number, Assignment>()
    for (const { span, required, scheduled, absent, availableUntil } of slots.reverse()) {
      const needed = Math.max(0, required - scheduled)
      const suggested = [...availableUntil].sort(([a, aUntil], [b, bUntil]) =>
        Number(continues(previous.get(b), span)) - Number(continues(previous.get(a), span)) ||
        bUntil.localeCompare(aUntil) ||
        (loads.get(a) ?? 0) - (loads.get(b) ?? 0) || a - b).slice(0, needed)
      for (const [personId] of suggested) {
        const prior = previous.get(personId)
        if (continues(prior, span)) prior.end = span.end
        else {
          const assignment = { personId, role, ...span }
          proposals.push(assignment); previous.set(personId, assignment)
        }
        loads.set(personId, (loads.get(personId) ?? 0) + (Date.parse(span.end + 'Z') - Date.parse(span.start + 'Z')) / 60000)
      }
      const missing = needed - suggested.length
      if (missing) gaps.push({ ...span, role, count: missing })
      appendBand(bands, { ...span, role, required, scheduled, suggested: suggested.length, missing, unavailable: absent })
    }
  }
  return { proposals, gaps, bands, hasDayNeeds }
}
