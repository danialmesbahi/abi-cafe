import 'server-only'
import { sql } from '@payloadcms/db-postgres'
import type { Where } from 'payload'
import type { Staff } from '@/modules/counter/session'
import { canManageShifts } from './access'
import { absenceView, inSchedule, inWindow, shiftView } from './store'
import { overlaps, tehranMinute } from './time'

export async function absenceRequests(staff: Staff, history: boolean, page: number) {
  if (typeof history !== 'boolean' || !Number.isSafeInteger(page) || page < 1) throw Error('صفحه درخواست‌ها معتبر نیست.')
  return inSchedule(staff, false, null, async ({ payload, tx, options }) => {
    const me = options.user
    const manage = canManageShifts(me)
    const now = tehranMinute(new Date())
    const audience = manage
      ? (await tx.execute<{ id: number; name: string }>(sql`SELECT id, name FROM users WHERE active IS NOT FALSE`)).rows
      : [{ id: me.id, name: me.name }]
    const names = new Map(audience.map(person => [person.id, person.name]))
    const range: Where = history ? { end: { less_than_equal: now } } : { end: { greater_than: now } }
    const result = await payload.find({
      ...options, collection: 'staff-absences', limit: 12, page,
      sort: history ? ['-end', '-id'] : ['start', 'id'],
      where: { and: [{ person: { in: audience.map(person => person.id) } }, range] },
    })
    const items = result.docs.map(absenceView)
    const conflicts = history ? [] : items.filter(item => !item.rejection)
    const shifts = conflicts.length === 0 ? [] : (await payload.find({
      ...options, collection: 'staff-shifts', pagination: false, sort: 'start',
      where: { or: conflicts.map(item => ({ and: [{ person: { equals: item.personId } }, inWindow(item)] })) },
    })).docs.map(shiftView)
    return {
      now, page, hasNextPage: result.hasNextPage,
      rows: items.map(item => ({
        item, name: names.get(item.personId) ?? '',
        shifts: shifts.filter(shift => !item.rejection && shift.personId === item.personId &&
          shift.segments.some(part => overlaps(part, item))),
      })),
    }
  })
}
