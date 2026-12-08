import type { Shift } from '../contract'
import { instant } from '../time'
import type { Entry, ReceiptPointer } from './contract'
import { attendanceRecordState, MAX_APPROVED_ATTENDANCE_MS } from './recordState'

type Interval = { start: number; end: number }
type ReviewReceipt = { entry: Entry; start: number; end: number | null }
export type AttendanceGap = { reason: 'no-receipt' } | {
  reason: 'pending' | 'active' | 'missing-exit' | 'needs-match' | 'void'
  receipt: ReceiptPointer
}

function fullyCovers(receipt: Interval, part: Interval) {
  return receipt.start <= part.start && receipt.end >= part.end
}

function gapForPart(part: Interval, receipts: ReviewReceipt[], asOf: number): AttendanceGap {
  const matching = receipts.filter(row => row.end === null
    ? row.start >= part.start && row.start < part.end
    : row.start < part.end && row.end > part.start)
  const unresolved = matching.find(row => row.entry.status !== 'void')
  const earlier = receipts.find(row => row.end === null && row.entry.status !== 'void' &&
    row.start < part.start && row.start + MAX_APPROVED_ATTENDANCE_MS > part.start)
  const selected = unresolved ?? earlier ?? matching[0]
  if (!selected) return { reason: 'no-receipt' }

  const { id, personId, start, end } = selected.entry
  const state = attendanceRecordState(selected.entry, asOf)
  // An earlier arrival with no recorded exit might belong to this part. Its possible duration is not observed time.
  const reason = selected === earlier ? 'needs-match' : state === 'resolved' ? 'void' : state
  return { reason, receipt: { id, personId, start, end } }
}

export function compareShifts(shifts: Pick<Shift, 'id' | 'segments'>[], records: Entry[], asOf: number) {
  const sessions = records.filter(r => r.status === 'approved' && r.end)
    .map(r => ({ start: Date.parse(r.start), end: Date.parse(r.end!) }))
    .filter(s => s.start < s.end).sort((a, b) => a.start - b.start)
  const planned = shifts.flatMap(({ id, segments }) => segments.map(span => ({
    id, span, start: instant(span.start), end: instant(span.end),
  })))
    .sort((a, b) => a.start - b.start)
  const result = planned.map(({ span, start, end }) => ({
    ...span, arrivalMs: null as number | null, departureMs: null as number | null,
    arrivalAmbiguous: false, departureAmbiguous: false, attended: false, ended: end <= asOf,
    plannedMs: end - start, coveredMs: 0, gap: null as AttendanceGap | null,
  }))
  const coveredUntil = planned.map(({ start }) => start)
  for (const session of sessions) {
    const matching = planned.flatMap((s, i) => s.start < session.end && session.start < s.end ? [i] : [])
    if (!matching.length) continue
    for (const i of matching) {
      const start = Math.max(planned[i].start, session.start, coveredUntil[i])
      const end = Math.min(planned[i].end, session.end)
      // Sessions are ordered by start, so only their previously uncovered tail adds time.
      result[i].coveredMs += Math.max(0, end - start)
      result[i].attended = true
      coveredUntil[i] = Math.max(coveredUntil[i], end)
    }

    const first = matching[0], last = matching[matching.length - 1]
    const oneShift = matching.every(i => planned[i].id === planned[first].id)
    const arrival = result[first], departure = result[last]
    // For separate shifts, a partial touch alone cannot associate a punch with that shift.
    if (oneShift || fullyCovers(session, planned[first])) {
      const offset = session.start - planned[first].start
      arrival.arrivalMs = Math.min(arrival.arrivalMs ?? offset, offset)
      arrival.arrivalAmbiguous = false
    } else if (arrival.arrivalMs === null) arrival.arrivalAmbiguous = true
    if (oneShift || fullyCovers(session, planned[last])) {
      const offset = session.end - planned[last].end
      departure.departureMs = Math.max(departure.departureMs ?? offset, offset)
      departure.departureAmbiguous = false
    } else if (departure.departureMs === null) departure.departureAmbiguous = true
  }

  const reviewReceipts = records.filter(entry => entry.status !== 'approved')
    .map(entry => ({ entry, start: Date.parse(entry.start), end: entry.end ? Date.parse(entry.end) : null }))
    .filter(row => Number.isFinite(row.start) && row.start <= asOf && (row.end === null || row.end > row.start))
  for (const [index, comparison] of result.entries()) {
    if (comparison.ended && !comparison.attended) comparison.gap = gapForPart(planned[index], reviewReceipts, asOf)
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
    withoutReceipt: sum.withoutReceipt + Number(row.gap?.reason === 'no-receipt'),
    ambiguousSegments: sum.ambiguousSegments + Number(row.arrivalAmbiguous || row.departureAmbiguous),
  }), { earlyIn: 0, lateIn: 0, earlyOut: 0, lateOut: 0, withoutRecord: 0, withoutReceipt: 0, ambiguousSegments: 0 })
}
