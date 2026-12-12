import 'server-only'
import { sql } from '@payloadcms/db-postgres'
import type { Where } from 'payload'
import type { Staff } from '@/modules/counter/session'
import type { StaffAbsence } from '@/payload-types'
import { SHIFT_REASON_MAX, type AbsenceInput, type Revision, type ShiftInput, type ShiftResult } from './contract'
import { absenceImpact } from './absenceImpact'
import { absenceRemainder } from './access'
import { issueAbsenceUndo } from './absenceSeriesUndo'
import { ownShiftOverlap } from './requestReview'
import { checkedSpan, overlaps, shiftSegments, tehranMinute } from './time'
import { absenceView, checkedId, checkRevision, current, inAbsenceSeriesMutation, inSchedule, inWindow, liveShifts, type ScheduleStore } from './store'

export function checkedScheduleReason(value: string) {
  const text = typeof value === 'string' && value.trim()
  if (!text || text.length > SHIFT_REASON_MAX) throw Error('دلیل را در ۱ تا ۵۰۰ نویسه بنویس.')
  return text
}

export async function saveShift(staff: Staff, input: ShiftInput): Promise<ShiftResult> {
  const personId = checkedId(input.personId)
  const ref = input.existing
  if (ref !== undefined) checkRevision(ref)
  if (input.copyFrom !== undefined) {
    checkRevision(input.copyFrom)
    if (ref) throw Error('رونوشت باید به عنوان شیفت تازه ثبت شود.')
  }
  const segments = shiftSegments(input.segments)
  return inSchedule(staff, true, { personId, shiftId: ref?.id ?? input.copyFrom?.id }, store =>
    writeShift(store, input, segments))
}

async function writeShift({ payload, options }: ScheduleStore, input: ShiftInput, segments: ShiftInput['segments'], restoring = false): Promise<ShiftResult> {
    const { personId, existing: ref } = input
    const envelope = { start: segments[0].start, end: segments[segments.length-1].end }
    if (ref) {
      const old = await payload.findByID({ ...options, collection: 'staff-shifts', id: ref.id })
      current(old.cancelled === restoring ? old : undefined, ref)
    }
    if (input.copyFrom) {
      const source = await payload.findByID({ ...options, collection: 'staff-shifts', id: input.copyFrom.id, disableErrors: true })
      current(source && !source.cancelled ? source : undefined, input.copyFrom)
      if (source?.person !== personId) throw Error('عضو شیفت اصلی تغییر کرده است.')
    }
    const clauses: Where[] = [{ person: { equals: personId } }, inWindow(envelope)]
    const neighbors = await payload.find({ ...options, collection: 'staff-shifts', pagination: false,
      where: { and: [liveShifts, ...clauses, ...(ref ? [{ id: { not_equals: ref.id } }] : [])] } })
    if (neighbors.docs.some(s => s.segments.some(a => segments.some(b => overlaps(a, b)))))
      throw Error('این عضو در بخشی از این بازه شیفت دیگری دارد.')
    const absences = await payload.find({ ...options, collection: 'staff-absences', pagination: false, sort: 'start',
      where: { and: [...clauses, { rejected: { equals: false } }] } })
    const conflictDocs = absences.docs.filter(a => segments.some(s => overlaps(a, s)))
    const conflicts = conflictDocs.map(absenceView)
    const reject = input.reject
    if (conflicts.length || reject !== undefined) {
      // Confirm exactly the versions the planner actually saw. A newer/missing conflict
      // makes the confirmation stale even when the number of conflicts did not change.
      if (!reject || (reject.scope !== undefined && reject.scope !== 'whole' && reject.scope !== 'overlap') ||
          !Array.isArray(reject.absences) || reject.absences.length !== conflicts.length ||
          !conflicts.length || !conflicts.every(c => reject.absences.some(a => a?.id === c.id && a.revision === c.revision)))
        return { ok: false, error: 'بازه‌های عدم حضور را بررسی کن و درباره رد آن‌ها تصمیم بگیر.', conflicts }
    }
    const decisionReason = reject ? checkedScheduleReason(reject.reason) : ''
    const data = { ...envelope, person: personId, segments, cancelled: false, revision: (ref?.revision ?? 0) + 1 }
    const saved = ref
      ? await payload.update({ ...options, collection: 'staff-shifts', id: ref.id, data })
      : await payload.create({ ...options, collection: 'staff-shifts', data })
    const at = new Date().toISOString()
    for (const [index, a] of conflicts.entries()) {
      const source = conflictDocs[index]
      const { intersecting, remaining } = absenceImpact(a, segments)
      const partial = reject?.scope === 'overlap' && remaining.length > 0
        ? { overridden: intersecting, kept: remaining } : undefined
      await payload.update({ ...options, collection: 'staff-absences', id: a.id, data: {
        rejected: true, revision: a.revision + 1, decision: {
          byName: options.user.name, byId: options.user.id, at, reason: decisionReason, shiftId: saved.id, segments,
          ...(partial && { partial }),
        },
      } })
      if (!partial) continue
      // The original is the durable receipt. Each preserved range remains a
      // normal request, with the same owner and reason, in the same transaction.
      const context = options.req.context
      try {
        for (const span of partial.kept) {
          const remainder = {
            ...span, person: a.personId, reason: a.reason,
            ...(source.series && { series: source.series }), seriesException: Boolean(source.series),
          }
          const permit = Object.freeze({ ...remainder, marker: absenceRemainder })
          await payload.create({
            ...options, collection: 'staff-absences', context: { ...context, absenceRemainder: permit },
            data: { ...remainder, revision: 1, rejected: false, cancelled: false },
          })
        }
      } finally { options.req.context = context }
    }
    return { ok: true, id: saved.id }
}

export type CreatedShift = Revision & { personId: number }

export async function createTeamShifts(staff: Staff, people: number[], times: ShiftInput['segments']) {
  if (!Array.isArray(people) || people.length < 2) throw Error('همکاران شیفت را انتخاب کن.')
  const ids = [...new Set(people.map(checkedId))]
  if (ids.length !== people.length) throw Error('هر همکار را یک بار انتخاب کن.')
  const segments = shiftSegments(times)
  return inSchedule(staff, true, { personId: ids[0], additionalPeople: ids.slice(1) }, async store => {
    const names = await store.tx.execute<{ id:number; name:string }>(sql`SELECT id,name FROM users WHERE id IN (${sql.join(ids.map(id => sql`${id}`),sql`, `)})`)
    const roster = new Map(names.rows.map(row => [row.id,row.name]))
    const saved: CreatedShift[] = []
    for (const personId of ids) {
      try {
        const result = await writeShift(store, { personId, segments }, segments)
        if (!result.ok) throw Error(result.conflicts?.length ? 'در این ساعت عدم حضور دارد.' : result.error)
        saved.push({ personId, id: result.id, revision: 1 })
      } catch (err) {
        // Throw so earlier inserts in the same request roll back.
        throw Error(roster.get(personId) + ' • ' + (err instanceof Error ? err.message : 'شیفت ثبت نشد.'))
      }
    }
    return saved
  })
}

export async function undoTeamShifts(staff: Staff, rows: CreatedShift[]) {
  if (!Array.isArray(rows) || !rows.length) throw Error('شیفتی برای بازگرداندن انتخاب نشده است.')
  rows.forEach(checkRevision)
  const ids = rows.map(row => checkedId(row.personId))
  await inSchedule(staff, true, { personId: ids[0], additionalPeople: ids.slice(1) }, async ({payload,options}) => {
    for (const row of rows) {
      const saved = await payload.findByID({ ...options, collection:'staff-shifts', id:row.id })
      current(saved.cancelled ? undefined : saved, row)
      if (saved.person !== row.personId) throw Error('همکار این شیفت تغییر کرده است.')
      await payload.delete({ ...options, collection:'staff-shifts', id:row.id })
    }
  })
}

export async function deleteShift(staff: Staff, ref: Revision): Promise<ShiftResult> {
  checkRevision(ref)
  return inSchedule(staff, true, { personId: staff.id, shiftId: ref.id }, async ({ payload, options }) => {
    const shift = await payload.findByID({ ...options, collection: 'staff-shifts', id: ref.id })
    current(shift.cancelled ? undefined : shift, ref)
    if (shift.series) {
      const restore = { id: ref.id, revision: ref.revision + 1 }
      await payload.update({ ...options, collection: 'staff-shifts', id: ref.id,
        data: { cancelled: true, revision: restore.revision } })
      return { ok: true, id: ref.id, restore }
    }
    await payload.delete({ ...options, collection: 'staff-shifts', id: ref.id })
    return { ok: true, id: ref.id }
  })
}

export async function restoreShift(staff: Staff, ref: Revision): Promise<ShiftResult> {
  checkRevision(ref)
  return inSchedule(staff, true, { personId: staff.id, shiftId: ref.id }, async store => {
    const shift = await store.payload.findByID({ ...store.options, collection: 'staff-shifts', id: ref.id })
    current(shift.cancelled && shift.series ? shift : undefined, ref)
    const person = typeof shift.person === 'number' ? shift.person : shift.person?.id
    if (!person) throw Error('همکار این شیفت در دسترس نیست.')
    const segments = shiftSegments(shift.segments)
    return writeShift(store, { personId: person, existing: ref, segments }, segments, true)
  })
}

async function ownFutureAbsence(staff: Staff, ref: Revision | undefined, input?: AbsenceInput): Promise<ShiftResult> {
  if (ref !== undefined) checkRevision(ref)
  return inSchedule(staff, false, { personId: staff.id }, async store => {
    const { payload, options } = store
    const now = tehranMinute(new Date())
    let old: StaffAbsence | undefined
    if (ref) {
      // Scope the query even for a keeper: a personal edit is always on one's own behalf.
      const found = await payload.find({ ...options, collection: 'staff-absences', limit: 1,
        where: { and: [{ id: { equals: ref.id } }, { person: { equals: staff.id } }] } })
      old = found.docs[0]
      current(old, ref)
      if (old.rejected || old.start <= now) throw Error('فقط عدم حضور آینده و بررسی‌نشده را می‌توان تغییر داد.')
    }
    const undo = (series: string, row: StaffAbsence, stopped: boolean) => issueAbsenceUndo(staff.id, {
      series, rows: [{ ref: { id: row.id, revision: row.revision + 1 },
        span: { start: row.start, end: row.end }, reason: row.reason, exception: row.seriesException, stopped }],
    })
    if (!input && ref) {
      if (old?.series) {
        await inAbsenceSeriesMutation(options, () => payload.update({ ...options, collection: 'staff-absences', id: ref.id,
          data: { person: staff.id, cancelled: true, revision: ref.revision + 1 },
        }))
        return { ok: true, id: ref.id, absenceUndo: undo(old.series, old, true) }
      }
      await payload.delete({ ...options, collection: 'staff-absences', id: ref.id })
      return { ok: true, id: ref.id }
    }
    if (!input) throw Error('بازه را مشخص کن.')
    const span = checkedSpan(input)
    if (span.start <= now) throw Error('آغاز عدم حضور باید در آینده باشد.')
    const data = { ...span, reason: checkedScheduleReason(input.reason), person: staff.id, revision: (ref?.revision ?? 0) + 1 }
    const clauses: Where[] = [{ person: { equals: staff.id } }, { rejected: { equals: false } }, inWindow(span)]
    if (ref) clauses.push({ id: { not_equals: ref.id } })
    const existing = await payload.count({ ...options, collection: 'staff-absences', where: { and: clauses } })
    if (existing.totalDocs) throw Error('این بازه با عدم حضور دیگری که ثبت کرده‌ای تداخل دارد.')
    const absenceHasConflict = (await ownShiftOverlap(store, span)).length > 0
    // Reporting unavailability after a shift was planned keeps both visible for a human decision.
    if (old?.series) {
      const edited = old.start !== span.start || old.end !== span.end || old.reason !== data.reason
      await inAbsenceSeriesMutation(options, () => payload.update({ ...options, collection: 'staff-absences', id: old.id,
        data: { ...data, seriesException: old.seriesException || edited },
      }))
      return { ok: true, id: old.id, absenceUndo: undo(old.series, old, false), absenceHasConflict }
    }
    const saved = ref
      ? await payload.update({ ...options, collection: 'staff-absences', id: ref.id, data })
      : await payload.create({ ...options, collection: 'staff-absences',
        data: { ...data, rejected: false, cancelled: false, seriesException: false },
      })
    return { ok: true, id: saved.id, absenceHasConflict }
  })
}

export const saveAbsence = (staff: Staff, input: AbsenceInput) => ownFutureAbsence(staff, input.existing, input)
export function deleteAbsence(staff: Staff, ref: Revision) {
  checkRevision(ref)
  return ownFutureAbsence(staff, ref)
}
