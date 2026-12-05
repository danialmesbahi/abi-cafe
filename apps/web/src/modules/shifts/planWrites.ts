import 'server-only'
import { sql } from '@payloadcms/db-postgres'
import type { Staff } from '@/modules/counter/session'
import { coveragePlan, type Assignment, type Need } from './coverage'
import { boardFromStore, checkedId, inSchedule } from './store'
import { periodDays, tehranMinute, shiftSegments } from './time'
import type { ShiftPeriod } from './contract'

export function changeNeed(staff: Staff, need: Omit<Need, 'id'> | number) {
  return inSchedule(staff, true, { personId: staff.id }, async ({ payload, options }) => {
    if (typeof need === 'number') {
      await payload.delete({ ...options, collection: 'shift-coverage', id: checkedId(need) })
      return
    }
    const role = need.role?.trim()
    const time = /^(?:[01]\d|2[0-3]):[0-5]\d$/
    if (!role || role.length > 60 || !time.test(need.from) || !time.test(need.until) || need.from === need.until ||
        !Number.isInteger(need.weekdays) || need.weekdays < 1 || need.weekdays > 127 ||
        !Number.isInteger(need.count) || need.count < 1 || need.count > 99) throw Error('نقش، روزها، تعداد و ساعت بازه را بررسی کن.')
    const signature = JSON.stringify([role, need.from, need.until, need.weekdays])
    const existing = (await payload.find({ ...options, collection: 'shift-coverage', where: { signature: { equals: signature } }, limit: 1 })).docs[0]
    const data = { role, from: need.from, until: need.until, count: need.count, weekdays: need.weekdays, signature }
    if (existing) await payload.update({ ...options, collection: 'shift-coverage', id: existing.id, data })
    else await payload.create({ ...options, collection: 'shift-coverage', data })
  })
}

export function acceptPlan(staff: Staff, day: string, period: ShiftPeriod, since: string, expected: Assignment[]) {
  periodDays(day, period)
  if (!Array.isArray(expected) || !expected.length || expected.length > 2000) throw Error('پیشنهاد را تازه کن.')
  return inSchedule(staff, true, { personId: staff.id }, async store => {
    // Calendar writers lock the relevant user rows; lock the whole roster for a team-wide change.
    await store.tx.execute(sql`SELECT id FROM users WHERE active IS NOT FALSE ORDER BY id FOR UPDATE`)
    await store.tx.execute(sql`LOCK TABLE shift_coverage IN SHARE MODE`)
    const board = await boardFromStore(store, day, period)
    const now = tehranMinute(new Date())
    if (since > now || expected.some(p => p.start < now)) throw Error('زمان بخشی از پیشنهاد گذشته است. دفتر را تازه کن.')
    const { proposals } = coveragePlan(board, since)
    const same = proposals.length === expected.length && proposals.every((p, i) =>
      p.personId === expected[i].personId && p.role === expected[i].role && p.start === expected[i].start && p.end === expected[i].end)
    if (!same) throw Error('برنامه یا دسترسی همکاران تغییر کرده است. پیشنهاد تازه را بررسی کن.')
    for (const p of proposals) {
      const segments = shiftSegments([{ start: p.start, end: p.end }])
      await store.payload.create({ ...store.options, collection: 'staff-shifts',
        data: { person: p.personId, revision: 1, start: p.start, end: p.end, segments } })
    }
  })
}
