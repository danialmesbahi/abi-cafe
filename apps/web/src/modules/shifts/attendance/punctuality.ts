import type { Span } from '../contract'
import { instant } from '../time'
import type { Entry } from './contract'

/** A completed attendance interval can cross a break. Associate its actual arrival only
 * with the first overlapping scheduled segment, and its departure only with the last. */
export function compareShifts(segments: Span[], records: Entry[], asOf: number) {
  const sessions = records.filter(r => r.status === 'approved' && r.end)
    .map(r => ({ start: Date.parse(r.start), end: Date.parse(r.end!) }))
  const planned = segments.map(span => ({ span, start: instant(span.start), end: instant(span.end) }))
    .sort((a, b) => a.start - b.start)
  const result = planned.map(({ span }) => ({ ...span, arrivalMs: null as number | null,
    departureMs: null as number | null, attended: false, ended: instant(span.end) <= asOf }))
  for (const session of sessions) {
    const matching = planned.flatMap((s, i) => s.start < session.end && session.start < s.end ? [i] : [])
    if (!matching.length) continue
    for (const i of matching) result[i].attended = true
    const first = matching[0], last = matching[matching.length - 1]
    const arrival = session.start - planned[first].start
    const departure = session.end - planned[last].end
    result[first].arrivalMs = Math.min(result[first].arrivalMs ?? arrival, arrival)
    result[last].departureMs = Math.max(result[last].departureMs ?? departure, departure)
  }
  return result
}

export function punctualityTotals(rows: ReturnType<typeof compareShifts>) {
  return rows.reduce((sum, row) => ({
    earlyIn: sum.earlyIn + Math.max(0, -(row.arrivalMs ?? 0)),
    lateIn: sum.lateIn + Math.max(0, row.arrivalMs ?? 0),
    earlyOut: sum.earlyOut + Math.max(0, -(row.departureMs ?? 0)),
    lateOut: sum.lateOut + Math.max(0, row.departureMs ?? 0),
    withoutRecord: sum.withoutRecord + Number(row.ended && !row.attended),
  }), { earlyIn: 0, lateIn: 0, earlyOut: 0, lateOut: 0, withoutRecord: 0 })
}
