import { compareShifts, punctualityTotals } from './punctuality'
import { instant, moveDay, overlaps, validDay } from '../time'
import 'server-only'
import type { Where } from 'payload'
import { tehranDate } from '@/lib/tehran'
import type { Staff } from '@/modules/counter/session'
import { counterModeNow } from '@/modules/engine/state'
import { checkedId, inSchedule, inWindow, liveShifts, shiftView, type ScheduleStore } from '../store'
import type { AttendanceQueueScope, MonthInput, ReceiptPointer } from './contract'
import { entryView, getSite, lastEntry, managesAttendance, planView } from './records'
import { MAX_APPROVED_ATTENDANCE_MS, OVERDUE_MS, overdue, type AttendanceQueue } from './recordState'
import { monthWindow, summarize } from './report'

async function attendanceRoster({ payload, options }: ScheduleStore, personId?: number) {
  const ids = managesAttendance(options.user) ? personId : options.user.id
  const { docs } = await payload.find({
    ...options, collection: 'users', pagination: false, sort: ['name', 'id'],
    where: ids === undefined ? undefined : { id: { equals: ids } }, select: { name: true, active: true },
  })
  return docs.map(({ id, name, active }) => ({ id, name, active: active !== false }))
}

export function attendancePeople(staff: Staff) {
  return inSchedule(staff, false, null, store => attendanceRoster(store))
}

function attendanceWindowWhere(first: string, last: string, carryFrom?: string): Where {
  // Closed work is attributed to each day it overlaps; an unresolved arrival has only its arrival day.
  return { and: [{ start: { less_than: last } }, { or: [
    { end: { greater_than: first } }, { and: [{ end: { exists: false } }, { start: { greater_than_equal: first } }] },
    // Reports can flag days a carry-in correction might affect without counting it as a new receipt.
    ...(carryFrom ? [{ and: [{ end: { exists: false } }, { status: { in: ['open', 'pending'] } },
      { start: { greater_than: carryFrom } }, { start: { less_than: first } }] }] : []),
  ] }] }
}

export async function clockState(staff: Staff) {
  return inSchedule(staff, false, null, async store => {
    const latest = await lastEntry(store)
    const site = await getSite(store)
    const canManage = managesAttendance(store.options.user)
    return { meId: staff.id, canManage, readOnly: counterModeNow('shifts') === 'readonly',
      expected: latest ? { id: latest.id, revision: latest.revision } : null,
      open: latest?.status === 'open' ? latest : null, canRestart: latest?.status === 'open',
      overdue: latest?.status === 'open' && overdue(latest, Date.now()),
      configured: !!site?.fence, site: canManage ? site ?? null : null }
  })
}

export async function clockDay(staff: Staff, day: string) {
  if (!validDay(day)) throw Error('تاریخ برنامه معتبر نیست.')
  const window = { start: day + 'T00:00', end: moveDay(day, 1) + 'T00:00' }
  const first = new Date(instant(window.start)).toISOString()
  const last = new Date(instant(window.end)).toISOString()
  return inSchedule(staff, false, null, async ({ payload, options }) => {
    const self = { person: { equals: options.user.id } }
    const schedule = await payload.find({ ...options, collection: 'staff-shifts', pagination: false,
      select: { segments: true }, where: { and: [self, liveShifts, inWindow(window)] } })
    const parts = schedule.docs.flatMap(({ id, segments }) => segments
      .map(({ start, end }) => ({ shiftId: id, start, end })))
      .sort((a, b) => a.start.localeCompare(b.start) || a.shiftId - b.shiftId)
    const shifts = parts.filter(part => overlaps(part, window))
    // One shift envelope can end the next day and include a part after midnight.
    const carryPart = parts.find(part => part.start >= window.end)
    const { docs: [laterShift] } = await payload.find({ ...options, collection: 'staff-shifts', limit: 1, pagination: false,
      sort: ['start', 'id'], select: { segments: true },
      where: { and: [self, liveShifts, { start: { greater_than_equal: window.end } }] } })
    const firstPart = laterShift?.segments[0]
    const laterPart = laterShift && firstPart ? { shiftId: laterShift.id, start: firstPart.start, end: firstPart.end } : null
    const afterToday = carryPart && (!laterPart || carryPart.start <= laterPart.start) ? carryPart : laterPart
    const entries = await payload.find({ ...options, collection: 'attendance-entries', pagination: false, sort: ['-start', '-id'],
      where: { and: [self, { or: [
        { start: { greater_than_equal: first, less_than: last } },
        { end: { greater_than_equal: first, less_than: last } },
      ] }] } })
    const { docs: [pending] } = await payload.find({ ...options, collection: 'attendance-entries', limit: 1,
      sort: ['-start', '-id'], select: { start: true, end: true },
      where: { and: [
        self, { status: { equals: 'pending' } }, { start: { less_than: first } },
        { or: [{ end: { exists: false } }, { end: { less_than: first } }] },
      ] } })
    const priorPending: ReceiptPointer | null = pending
      ? { id: pending.id, personId: options.user.id, start: pending.start, end: pending.end ?? null }
      : null
    return { shifts, afterToday, receipts: entries.docs.map(entryView), priorPending }
  })
}

export function findAttendanceReceipt(staff: Staff, personId: number, id: number): Promise<ReceiptPointer | null> {
  checkedId(personId)
  checkedId(id)
  return inSchedule(staff, false, null, async ({ payload, options }) => {
    if (personId !== options.user.id && !managesAttendance(options.user)) return null
    const { docs: [receipt] } = await payload.find({ ...options, collection: 'attendance-entries', limit: 1,
      select: { start: true, end: true },
      where: { and: [{ person: { equals: personId } }, { id: { equals: id } }] } })
    return receipt ? { id: receipt.id, personId, start: receipt.start, end: receipt.end ?? null } : null
  })
}

export async function monthlyReport(staff: Staff, input: MonthInput) {
  const asOf = Date.now()
  const window = monthWindow(input, tehranDate(new Date(asOf)))
  return inSchedule(staff, false, null, async store => {
    const { payload, options } = store
    const canManage = managesAttendance(options.user)
    const personId = input.personId === undefined ? undefined : checkedId(input.personId)
    if (!canManage && personId !== undefined && personId !== staff.id) throw Error('گزارش این عضو در دسترسی تو نیست.')
    const people = await attendanceRoster(store, personId)
    const start = window.days[0].start
    const end = window.days[window.days.length - 1].end
    const first = new Date(start).toISOString()
    const last = new Date(instant(moveDay(window.through, 2) + 'T00:00')).toISOString()
    const carryFrom = new Date(start - MAX_APPROVED_ATTENDANCE_MS).toISOString()
    const audience: Where = { person: { in: people.map(p => p.id) } }
    const entries = (await payload.find({ ...options, collection: 'attendance-entries', pagination: false, sort: 'start',
      where: { and: [audience, attendanceWindowWhere(first, last, carryFrom)] } })).docs.map(entryView)
    // An overnight part attributed to the last day can meet a receipt starting the next day.
    // Include the other shifts that receipt might touch, with room for historical DST boundaries.
    const schedules = (await payload.find({ ...options, collection: 'staff-shifts', pagination: false,
      where: { and: [liveShifts, audience, inWindow({ start: moveDay(window.start, -2) + 'T00:00',
        end: moveDay(window.through, 4) + 'T00:00' })] } })).docs.map(shiftView)
    const plans = (await payload.find({ ...options, collection: 'attendance-plans', pagination: false,
      where: { and: [audience, { effective: { less_than_equal: window.through } }] }, sort: 'effective' })).docs.map(planView)
    return { jy: input.jy, jm: input.jm, start: window.start, end: window.end, through: window.through, asOf,
      people: people.map(({ id, name, active }) => {
        const records = entries.filter(e => e.personId === id)
        const month = summarize(window.days, records, plans.filter(p => p.personId === id), asOf)
        const comparisons = compareShifts(schedules.filter(s => s.personId === id), records, asOf)
          .filter(s => s.start.slice(0, 10) >= window.start && s.start.slice(0, 10) <= window.through)
        const daily = month.daily.map(day => ({ ...day, shifts: comparisons.filter(s => s.start.startsWith(day.day)) }))
        return { id, name, active, ...month, daily, deviations: punctualityTotals(comparisons),
          entries: records.filter(e => Date.parse(e.start) < end && (e.end || Date.parse(e.start) >= start)) }
      }) }
  })
}

function scopeWhere(scope: AttendanceQueueScope) {
  if (!scope || !validDay(scope.from) || !validDay(scope.through) || scope.from > scope.through)
    throw Error('بازه رسیدگی معتبر نیست.')
  const after = moveDay(scope.through, 1)
  if (!validDay(after)) throw Error('بازه رسیدگی معتبر نیست.')
  const first = instant(scope.from + 'T00:00')
  const last = instant(after + 'T00:00')
  if (!Number.isFinite(first) || !Number.isFinite(last) || last <= first) throw Error('بازه رسیدگی معتبر نیست.')
  return attendanceWindowWhere(new Date(first).toISOString(), new Date(last).toISOString())
}

/** Unscoped queues span all dates; an explicit personal report scope preserves its date range. */
export async function outstanding(staff: Staff, page = 1, queue: AttendanceQueue = 'review', scope?: AttendanceQueueScope) {
  checkedId(page)
  if (queue !== 'review' && queue !== 'active') throw Error('نوع صف رسیدگی معتبر نیست.')
  const range = scope === undefined ? undefined : scopeWhere(scope)
  const personId = scope === undefined ? undefined : checkedId(scope.personId)
  const asOf = Date.now()
  const cutoff = new Date(asOf - OVERDUE_MS).toISOString()
  return inSchedule(staff, false, null, async ({ payload, options }) => {
    const manage = managesAttendance(options.user)
    if (personId !== undefined && !manage && personId !== options.user.id)
      throw Error('نوبت‌های این عضو در دسترسی تو نیست.')
    const open: Where = { and: [
      { status: { equals: 'open' } },
      { start: queue === 'active' ? { greater_than_equal: cutoff } : { less_than: cutoff } },
    ] }
    const clauses: Where[] = [queue === 'active' ? open : { or: [{ status: { equals: 'pending' } }, open] }]
    if (range) clauses.push(range)
    const selected = manage ? personId : options.user.id
    if (selected !== undefined) clauses.push({ person: { equals: selected } })
    const result = await payload.find({ ...options, collection: 'attendance-entries', where: { and: clauses },
      sort: ['start', 'id'], page, limit: 50 })
    return { entries: result.docs.map(entryView), nextPage: result.nextPage ?? null,
      lastPage: Math.max(1, result.totalPages), total: result.totalDocs, asOf }
  })
}
export async function planHistory(staff: Staff, personId: number) {
  checkedId(personId)
  return inSchedule(staff, false, null, async ({ payload, options }) => {
    if (personId !== staff.id && !managesAttendance(options.user)) throw Error('موظفی این عضو در دسترسی تو نیست.')
    return (await payload.find({ ...options, collection: 'attendance-plans', pagination: false, sort: '-effective',
      where: { person: { equals: personId } } })).docs.map(planView)
  })
}
