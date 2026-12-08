import 'server-only'
import { sql } from '@payloadcms/db-postgres'
import type { Staff } from '@/modules/counter/session'
import { absenceView, checkedId, inSchedule, inWindow, liveShifts, shiftView } from './store'
import { overlaps, tehranMinute } from './time'

export async function readRequestReview(staff: Staff, requestId: number, shiftId: number | null) {
  const id = checkedId(requestId)
  const reviewShift = shiftId === null ? null : checkedId(shiftId)
  return inSchedule(staff, reviewShift !== null, null, async ({ payload, options, tx }) => {
    const now = tehranMinute(new Date())
    const { docs: [request] } = await payload.find({
      ...options, collection: 'staff-absences', limit: 1,
      where: { and: [{ id: { equals: id } }, { rejected: { equals: false } },
        { end: { greater_than: now } }, ...(reviewShift === null ? [{ person: { equals: options.user.id } }] : [])] },
    })
    if (!request) return null
    const item = absenceView(request)
    if (reviewShift === null) return item.start > now ? { kind: 'absence' as const, item } : null

    const active = await tx.execute(sql`SELECT id FROM users WHERE id = ${item.personId} AND active IS NOT FALSE`)
    if (!active.rows.length) return null
    const { docs: [row] } = await payload.find({
      ...options, collection: 'staff-shifts', limit: 1,
      where: { and: [liveShifts, { id: { equals: reviewShift } }, { person: { equals: item.personId } }, inWindow(item)] },
    })
    if (!row) return null
    const shift = shiftView(row)
    const index = shift.segments.findIndex(part => part.end > now && overlaps(part, item))
    if (index < 0) return null

    const envelope = { start: row.start, end: row.end }
    const { docs } = await payload.find({
      ...options, collection: 'staff-absences', pagination: false, sort: ['start', 'id'],
      where: { and: [{ person: { equals: item.personId } }, { rejected: { equals: false } }, inWindow(envelope)] },
    })
    const conflicts = docs.map(absenceView).filter(a => shift.segments.some(part => overlaps(part, a)))
    return { kind: 'shift' as const, shift, index, conflicts }
  })
}
