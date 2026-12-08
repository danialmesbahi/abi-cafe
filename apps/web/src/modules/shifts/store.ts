import 'server-only'
import { sql, type PostgresAdapter } from '@payloadcms/db-postgres'
import { commitTransaction, createLocalReq, initTransaction, killTransaction, type Payload, type PayloadRequest, type Where } from 'payload'
import { getPayloadClient } from '@/lib/payload'
import { tehranDate } from '@/lib/tehran'
import type { Staff } from '@/modules/counter/session'
import { counterModeNow } from '@/modules/engine/state'
import type { StaffAbsence, StaffShift, User } from '@/payload-types'
import { absenceSeriesMutation, canManageShifts, shiftContext } from './access'
import type { Absence, Rejection, Revision, Shift, ShiftBoard, ShiftPeriod, Span } from './contract'
import { minutesIn, moveDay, overlaps, periodDays } from './time'

const denied = 'این کار در دسترسی تو نیست.'
const stale = 'این برنامه تغییر کرده است. صفحه را تازه کن و دوباره بررسی کن.'
export function checkedId(id: number) {
  if (!Number.isSafeInteger(id) || id <= 0) throw Error('شناسه درست نیست.')
  return id
}
export function checkRevision(ref: Revision) {
  if (!ref) throw Error(stale)
  checkedId(ref.id)
  checkedId(ref.revision)
}
export function current(doc: Revision | undefined, ref: Revision) {
  if (!doc || doc.id !== ref.id || doc.revision !== ref.revision) throw Error(stale)
}
type Tx = PostgresAdapter['sessions'][string]['db']
type Options = { req: PayloadRequest; user: User; overrideAccess: false; depth: 0 }
export type ScheduleStore = { payload: Payload; tx: Tx; options: Options }
type Locks = { personId: number; additionalPeople?: number[]; shiftId?: number; allowInactive?: boolean; roster?: boolean }

export async function inSchedule<T>(staff: Staff, manage: boolean, lock: Locks | null,
  work: (store: ScheduleStore) => Promise<T>): Promise<T> {
  const open = () => counterModeNow('shifts') === 'on' || (!lock && counterModeNow('shifts') === 'readonly')
  if (!staff || staff.active === false || staff.mustChangePassword || !open() ||
      (manage && !canManageShifts(staff))) throw Error(denied)
  const payload = await getPayloadClient()
  const req = await createLocalReq({ user: staff, context: shiftContext }, payload)
  try {
    await initTransaction(req)
    const tx = req.transactionID && (payload.db as Pick<PostgresAdapter, 'sessions'>).sessions[await req.transactionID]?.db
    if (!tx) throw Error('ثبت برنامه در دسترس نیست.')
    if (lock) {
      const ids = new Set([checkedId(staff.id), checkedId(lock.personId), ...(lock.additionalPeople ?? []).map(checkedId)])
      if (lock.shiftId !== undefined) {
        // A reassignment must also lock the previous person's calendar. Re-read the
        // revision after the locks in case another planner moved it in the meantime.
        const old = await tx.execute<{ person_id: number | null }>(sql`SELECT person_id FROM staff_shifts WHERE id = ${checkedId(lock.shiftId)}`)
        if (!old.rows[0]?.person_id) throw Error(stale)
        ids.add(old.rows[0].person_id)
      }
      const people = await tx.execute<{ id: number }>(sql`SELECT id FROM users
        WHERE (${lock.roster === true} OR id IN (${sql.join([...ids].map(id => sql`${id}`), sql`, `)}))
        AND (active IS NOT FALSE OR (${lock.allowInactive === true} AND id = ${lock.personId} AND id <> ${staff.id}))
        ORDER BY id FOR UPDATE`)
      const locked = new Set(people.rows.map(row => row.id))
      if ([...ids].some(id => !locked.has(id))) throw Error('عضو انتخاب‌شده در دسترس نیست.')
    } else {
      await tx.execute(sql`SET TRANSACTION ISOLATION LEVEL REPEATABLE READ, READ ONLY`)
    }
    // Reload access after acquiring the row lock (keys may have changed since authentication).
    const user = await payload.findByID({ collection: 'users', id: staff.id, user: staff, req, overrideAccess: false, depth: 0 })
    if (user.active === false || user.mustChangePassword || (manage && !canManageShifts(user)) ||
        !open()) throw Error(denied)
    const options: Options = { user, req, depth: 0, overrideAccess: false }
    const result = await work({ payload, tx, options })
    await commitTransaction(req)
    return result
  } catch (error) {
    await killTransaction(req)
    throw error
  }
}

export const inWindow = (span: Span): Where => ({ and: [
  { start: { less_than: span.end } }, { end: { greater_than: span.start } },
] })
export const liveShifts: Where = { cancelled: { equals: false } }

export async function inAbsenceSeriesMutation<T>(options: Options, run: () => Promise<T>) {
  const context = options.req.context
  options.req.context = { ...context, absenceSeriesMutation }
  try { return await run() }
  finally { options.req.context = context }
}

function owner(person: StaffShift['person']) {
  return typeof person === 'number' ? person : person?.id
}
export function seriesBaseline(personId: number, segments: Span[]) {
  return JSON.stringify([personId, segments.map(({ start, end }) => [start, end])])
}
export function shiftView(s: StaffShift): Shift {
  const personId = owner(s.person)!
  const segments = s.segments.map(({ start, end }) => ({ start, end }))
  return {
    id: s.id, revision: s.revision, personId, segments,
    ...(s.series && { series: { override: s.seriesBaseline !== seriesBaseline(personId, segments) } }),
  }
}
export function absenceView(a: StaffAbsence): Absence {
  return { id: a.id, revision: a.revision, personId: owner(a.person)!, start: a.start, end: a.end,
    reason: a.reason, rejection: a.rejected ? a.decision as Rejection : null,
    ...(a.series && { series: { exception: a.seriesException } }),
  }
}

export async function shiftBoard(staff: Staff, day = tehranDate(), period: ShiftPeriod = 'week'): Promise<ShiftBoard> {
  return inSchedule(staff, false, null, store => boardFromStore(store, day, period))
}

export async function boardFromStore({ payload, tx, options }: ScheduleStore, day: string, period: ShiftPeriod): Promise<ShiftBoard> {
  const days = periodDays(day, period)
  const window = {start: days[0] + 'T00:00', end: moveDay(days[days.length-1], 1) + 'T00:00'}
    const me = options.user
    const canManage = canManageShifts(me)
    // A delegated planner only gets names and identifiers; the staff directory itself stays private.
    const people = canManage
      ? (await tx.execute<{ id: number; name: string; title: string | null }>(sql`SELECT id, name, title FROM users WHERE active IS NOT FALSE ORDER BY name,id`)).rows
      : [{ id: me.id, name: me.name }]
    const where = { and: [inWindow(window), { person: { in: people.map(p => p.id) } }] }
    const opts = { ...options, sort: 'start', where, pagination: false } as const
    const shifts = (await payload.find({ ...opts, collection: 'staff-shifts', where: { and: [where, liveShifts] } })).docs.map(shiftView)
      .filter(s => s.segments.some(p => overlaps(p, window)))
    const absences = (await payload.find({ ...opts, collection: 'staff-absences' })).docs.map(absenceView)
    const totals = new Map<string, number>()
    for (const s of shifts) for (const day of days) {
      const dayWindow = { start: day + 'T00:00', end: moveDay(day, 1) + 'T00:00' }
      const key = s.personId + '/' + day
      const minutes = s.segments.reduce((n, segment) => n + minutesIn(segment, dayWindow), 0)
      totals.set(key, (totals.get(key) ?? 0) + minutes)
    }
    const minutes = people.flatMap(p => days.map(day => ({ personId: p.id, day, minutes: totals.get(p.id + '/' + day) ?? 0 })))
    const needs = canManage ? (await payload.find({ ...options, collection: 'shift-coverage', pagination: false, sort: 'id' })).docs
      .map(({ id, role, from, until, weekdays, count }) => ({ id, role, from, until, weekdays, count })) : []
    return { needs, meId: me.id, canManage, period, days, people, shifts, absences, minutes }
}
