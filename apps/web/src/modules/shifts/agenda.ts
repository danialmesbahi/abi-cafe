import 'server-only'

import type { Staff } from '@/modules/counter/session'
import type { Span } from './contract'
import { inSchedule, inWindow, liveShifts } from './store'
import { moveDay, overlaps, tehranMinute } from './time'

type AgendaEntry = { key: string; start: string; end: string } &
  ({ kind: 'shift' } | { kind: 'absence'; reason: string })

export async function readOwnAgenda(staff: Staff) {
  return inSchedule(staff, false, null, async ({ payload, options }) => {
    const from = tehranMinute(new Date())
    const firstDay = from.slice(0, 10)
    const until = moveDay(firstDay, 14)
    const window: Span = { start: from, end: until + 'T00:00' }
    const self = { person: { equals: options.user.id } }
    const [shifts, absences] = await Promise.all([
      payload.find({ ...options, collection: 'staff-shifts', pagination: false, select: { segments: true },
        where: { and: [self, liveShifts, inWindow(window)] } }),
      payload.find({ ...options, collection: 'staff-absences', pagination: false,
        select: { start: true, end: true, reason: true },
        where: { and: [self, { rejected: { equals: false } }, { cancelled: { equals: false } }, inWindow(window)] } }),
    ])
    const entries: AgendaEntry[] = [
      ...shifts.docs.flatMap(({ id, segments }) => segments.filter(part => overlaps(part, window)).map(({ start, end }) =>
        ({ key: 'shift-' + id + '/' + start, kind: 'shift' as const, start, end }))),
      ...absences.docs.map(({ id, start, end, reason }) => ({ key: 'absence-' + id, kind: 'absence' as const, start, end, reason })),
    ]
    entries.sort((a, b) => a.start.localeCompare(b.start) || a.end.localeCompare(b.end) || a.key.localeCompare(b.key))
    return { from, through: moveDay(until, -1), entries }
  })
}
