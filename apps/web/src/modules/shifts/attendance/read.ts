import { compareShifts, punctualityTotals } from './punctuality'
import { moveDay } from '../time'
import 'server-only'
import type { Where } from 'payload'
import { tehranDate } from '@/lib/tehran'
import type { Staff } from '@/modules/counter/session'
import { counterModeNow } from '@/modules/engine/state'
import { checkedId, inSchedule, inWindow, liveShifts, shiftView } from '../store'
import type { MonthInput } from './contract'
import { entryView, getSite, lastEntry, managesAttendance, planView } from './records'
import { OVERDUE_MS, overdue, type AttendanceQueue } from './recordState'
import { monthWindow, summarize } from './report'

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

export async function monthlyReport(staff: Staff, input: MonthInput) {
  const window = monthWindow(input, tehranDate())
  const asOf = Date.now()
  return inSchedule(staff, false, null, async ({ payload, options }) => {
    const canManage = managesAttendance(options.user)
    const personId = input.personId === undefined ? undefined : checkedId(input.personId)
    if (!canManage && personId !== undefined && personId !== staff.id) throw Error('گزارش این عضو در دسترسی تو نیست.')
    const ids = canManage ? personId : staff.id
    const people = (await payload.find({ ...options, collection: 'users', pagination: false, sort: 'name',
      where: ids === undefined ? undefined : { id: { equals: ids } }, select: { name: true, active: true } })).docs
    const first = new Date(window.days[0].start).toISOString()
    const last = new Date(window.days[window.days.length - 1].end + 86_400_000).toISOString()
    const audience: Where = { person: { in: people.map(p => p.id) } }
    const entries = (await payload.find({ ...options, collection: 'attendance-entries', pagination: false, sort: 'start',
      where: { and: [audience, { start: { less_than: last } }, { or: [
        { end: { greater_than: first } }, { and: [{ end: { exists: false } }, { start: { greater_than_equal: first } }] },
      ] }] } })).docs.map(entryView)
    const schedules = (await payload.find({ ...options, collection: 'staff-shifts', pagination: false,
      where: { and: [liveShifts, audience, inWindow({ start: moveDay(window.start, -1) + 'T00:00',
        end: moveDay(window.through, 2) + 'T00:00' })] } })).docs.map(shiftView)
    const plans = (await payload.find({ ...options, collection: 'attendance-plans', pagination: false,
      where: { and: [audience, { effective: { less_than_equal: window.through } }] }, sort: 'effective' })).docs.map(planView)
    return { jy: input.jy, jm: input.jm, start: window.start, end: window.end, through: window.through, asOf,
      people: people.map(({ id, name, active }) => {
        const records = entries.filter(e => e.personId === id)
        const month = summarize(window.days, records, plans.filter(p => p.personId === id), asOf)
        const comparisons = compareShifts(schedules.filter(s => s.personId === id).flatMap(s => s.segments), records, asOf)
          .filter(s => s.start.slice(0, 10) >= window.start && s.start.slice(0, 10) <= window.through)
        const daily = month.daily.map(day => ({ ...day, shifts: comparisons.filter(s => s.start.startsWith(day.day)) }))
        const balances = daily.flatMap(d => d.targetMinutes === null ? [] : [d.workedMs - d.targetMinutes * 60_000])
        return { id, name, active: active !== false, ...month, daily, deviations: punctualityTotals(comparisons),
          overtimeMs: balances.reduce((sum, v) => sum + Math.max(v, 0), 0),
          shortageMs: balances.reduce((sum, v) => sum + Math.max(-v, 0), 0), entries: records.filter(e => Date.parse(e.start) < window.days[window.days.length - 1].end) }
      }) }
  })
}

/** Outstanding records survive month navigation and a restarted open shift. */
export async function outstanding(staff: Staff, page = 1, queue: AttendanceQueue = 'review') {
  checkedId(page)
  const asOf = Date.now()
  const cutoff = new Date(asOf - OVERDUE_MS).toISOString()
  return inSchedule(staff, false, null, async ({ payload, options }) => {
    const open: Where = { and: [
      { status: { equals: 'open' } },
      { start: queue === 'active' ? { greater_than_equal: cutoff } : { less_than: cutoff } },
    ] }
    const clauses: Where[] = [queue === 'active' ? open : { or: [{ status: { equals: 'pending' } }, open] }]
    if (!managesAttendance(options.user)) clauses.push({ person: { equals: staff.id } })
    const result = await payload.find({ ...options, collection: 'attendance-entries', where: { and: clauses },
      sort: ['start', 'id'], page, limit: 50 })
    return { entries: result.docs.map(entryView), nextPage: result.nextPage ?? null, asOf }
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
