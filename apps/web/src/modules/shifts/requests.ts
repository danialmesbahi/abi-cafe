import 'server-only'
import { sql } from '@payloadcms/db-postgres'
import type { Where } from 'payload'
import type { Staff } from '@/modules/counter/session'
import { canManageShifts } from './access'
import { absenceView, inSchedule, inWindow, liveShifts, shiftView } from './store'
import { overlaps, tehranMinute } from './time'

export type AbsenceQueue = 'upcoming' | 'conflicts' | 'past'
const pageSize = 12

export async function absenceRequests(staff: Staff, queue: AbsenceQueue, page: number, mine: boolean) {
  if ((queue !== 'upcoming' && queue !== 'conflicts' && queue !== 'past') ||
      typeof mine !== 'boolean' || !Number.isSafeInteger(page) || page < 1 || page > 10_000)
    throw Error('صفحه درخواست‌ها معتبر نیست.')
  return inSchedule(staff, false, null, async ({ payload, tx, options }) => {
    const me = options.user
    const manage = canManageShifts(me)
    const now = tehranMinute(new Date())
    const audience = manage && !mine
      ? (await tx.execute<{ id: number; name: string }>(sql`SELECT id, name FROM users WHERE active IS NOT FALSE`)).rows
      : [{ id: me.id, name: me.name }]
    const names = new Map(audience.map(person => [person.id, person.name]))
    const people = audience.map(person => person.id)
    const history = queue === 'past'
    const range: Where = history ? { end: { less_than_equal: now } } : { end: { greater_than: now } }
    const where: Where[] = [{ person: { in: people } }, range]
    // Filter on the segment rather than the shift envelope so breaks don't count as conflicts.
    const matching = queue === 'conflicts' ? (await tx.execute<{ id: number }>(sql`
      SELECT a.id
      FROM staff_absences a
      WHERE a.person_id IN (${sql.join(people.map(id => sql`${id}`), sql`, `)})
        AND a.rejected IS FALSE AND a.end > ${now}
        AND EXISTS (
          SELECT 1 FROM staff_shifts s
          JOIN staff_shifts_segments p ON p._parent_id = s.id
          WHERE s.cancelled IS FALSE AND s.person_id = a.person_id AND s.start < a.end AND s.end > a.start
            AND p.start < a.end AND p.end > a.start
        )
      ORDER BY a.start, a.id
      LIMIT ${pageSize + 1} OFFSET ${(page - 1) * pageSize}`
    )).rows : null
    if (matching?.length === 0) return { now, hasNextPage: false, rows: [] }
    if (matching) where.push({ id: { in: matching.slice(0, pageSize).map(row => row.id) } })
    const result = await payload.find({
      ...options, collection: 'staff-absences', limit: pageSize, page: matching ? 1 : page,
      sort: history ? ['-end', '-id'] : ['start', 'id'],
      where: { and: where },
    })
    const items = result.docs.map(absenceView)
    const conflicts = history ? [] : items.filter(item => !item.rejection)
    const shifts = conflicts.length === 0 ? [] : (await payload.find({
      ...options, collection: 'staff-shifts', pagination: false, sort: 'start',
      where: { and: [liveShifts, { or: conflicts.map(item => ({
        and: [{ person: { equals: item.personId } }, inWindow(item)],
      })) }] },
    })).docs.map(shiftView)
    return {
      now, hasNextPage: matching ? matching.length > pageSize : result.hasNextPage,
      rows: items.map(item => ({
        item, name: names.get(item.personId) ?? '',
        shifts: shifts.filter(shift => !item.rejection && shift.personId === item.personId &&
          shift.segments.some(part => overlaps(part, item))),
      })),
    }
  })
}
