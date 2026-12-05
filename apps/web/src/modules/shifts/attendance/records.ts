import 'server-only'
import type { AttendanceEntry, AttendancePlan, User } from '@/payload-types'
import { holds } from '@/modules/identity/keys'
import type { Staff } from '@/modules/counter/session'
import { inSchedule, type ScheduleStore } from '../store'
import type { Revision } from '../contract'
import type { Decision, DutyPlan, Entry, Fence } from './contract'

export const managesAttendance = (user: User) => holds(user, 'staff')
export function requireManager(user: User) {
  if (!managesAttendance(user)) throw Error('تنها دارنده کلید کارکنان به این کار دسترسی دارد.')
}
export function managerChange<T>(staff: Staff, personId: number, work: (store: ScheduleStore) => Promise<T>, allowInactive = false) {
  return inSchedule(staff, true, { personId, allowInactive }, async store => {
    requireManager(store.options.user)
    return work(store)
  })
}
export function matchExpected(doc: Revision | undefined, expected: Revision | null) {
  if (doc ? !expected || doc.id !== expected.id || doc.revision !== expected.revision : expected !== null)
    throw Error('وضعیت تغییر کرده است. اطلاعات را تازه کن.')
}
export function entryView(row: AttendanceEntry): Entry {
  return { id: row.id, revision: row.revision, personId: Number(row.person), status: row.status,
    start: row.start, end: row.end ?? null, arrival: row.arrival, departure: row.departure ?? null,
    history: Array.isArray(row.history) ? row.history as Decision[] : [] }
}
export function planView(row: AttendancePlan): DutyPlan & Revision {
  return { id: row.id, revision: row.revision, personId: Number(row.person), effective: row.effective,
    dailyMinutes: row.dailyMinutes, weekdays: Array.from({ length: 7 }, (_, i) => i).filter(i => row.weekMask & (1 << i)) }
}
export async function getSite({ payload, options }: ScheduleStore) {
  const row = (await payload.find({ ...options, collection: 'attendance-sites', limit: 1,
    where: { code: { equals: 'cafe' } } })).docs[0]
  return row && { id: row.id, revision: row.revision, fence: (row.fence ?? null) as Fence | null }
}
export async function lastEntry({ payload, options }: ScheduleStore) {
  const row = (await payload.find({ ...options, collection: 'attendance-entries', limit: 1, sort: '-id',
    where: { person: { equals: options.user.id } } })).docs[0]
  return row && entryView(row)
}
export const OVERDUE_MS = 16 * 3_600_000
export const overdue = (entry: Entry, now: number) => !entry.end && now - Date.parse(entry.start) > OVERDUE_MS
