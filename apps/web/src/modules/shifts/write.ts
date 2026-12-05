import 'server-only'
import type { Where } from 'payload'
import type { Staff } from '@/modules/counter/session'
import { SHIFT_REASON_MAX, type AbsenceInput, type Revision, type ShiftInput, type ShiftResult } from './contract'
import { checkedSpan, overlaps, shiftSegments, tehranMinute } from './time'
import { absenceView, checkedId, checkRevision, current, inSchedule, inWindow } from './store'

function reason(value: string) {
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
  const envelope = { start: segments[0].start, end: segments[segments.length-1].end }
  return inSchedule(staff, true, { personId, shiftId: ref?.id ?? input.copyFrom?.id }, async ({ payload, options }) => {
    if (ref) current(await payload.findByID({ ...options, collection: 'staff-shifts', id: ref.id }), ref)
    if (input.copyFrom) {
      const source = await payload.findByID({ ...options, collection: 'staff-shifts', id: input.copyFrom.id, disableErrors: true })
      current(source ?? undefined, input.copyFrom)
      if (source?.person !== personId) throw Error('عضو شیفت اصلی تغییر کرده است.')
    }
    const clauses: Where[] = [{ person: { equals: personId } }, inWindow(envelope)]
    const neighbors = await payload.find({ ...options, collection: 'staff-shifts', pagination: false,
      where: { and: ref ? [...clauses, { id: { not_equals: ref.id } }] : clauses } })
    if (neighbors.docs.some(s => s.segments.some(a => segments.some(b => overlaps(a, b)))))
      throw Error('این عضو در بخشی از این بازه شیفت دیگری دارد.')
    const absences = await payload.find({ ...options, collection: 'staff-absences', pagination: false, sort: 'start',
      where: { and: [...clauses, { rejected: { equals: false } }] } })
    const conflicts = absences.docs.filter(a => segments.some(s => overlaps(a, s))).map(absenceView)
    const reject = input.reject
    if (conflicts.length || reject !== undefined) {
      // Confirm exactly the versions the planner actually saw. A newer/missing conflict
      // makes the confirmation stale even when the number of conflicts did not change.
      if (!reject || !Array.isArray(reject.absences) || reject.absences.length !== conflicts.length ||
          !conflicts.length || !conflicts.every(c => reject.absences.some(a => a?.id === c.id && a.revision === c.revision)))
        return { ok: false, error: 'بازه‌های عدم حضور را بررسی کن و درباره رد آن‌ها تصمیم بگیر.', conflicts }
    }
    const decisionReason = reject ? reason(reject.reason) : ''
    const data = { ...envelope, person: personId, segments, revision: (ref?.revision ?? 0) + 1 }
    const saved = ref
      ? await payload.update({ ...options, collection: 'staff-shifts', id: ref.id, data })
      : await payload.create({ ...options, collection: 'staff-shifts', data })
    for (const a of conflicts) {
      await payload.update({ ...options, collection: 'staff-absences', id: a.id, data: {
        rejected: true, revision: a.revision + 1, decision: {
          byName: options.user.name, byId: options.user.id, at: new Date().toISOString(),
          reason: decisionReason, shiftId: saved.id, segments,
        },
      } })
    }
    return { ok: true, id: saved.id }
  })
}

export async function deleteShift(staff: Staff, ref: Revision): Promise<ShiftResult> {
  checkRevision(ref)
  return inSchedule(staff, true, { personId: staff.id, shiftId: ref.id }, async ({ payload, options }) => {
    current(await payload.findByID({ ...options, collection: 'staff-shifts', id: ref.id }), ref)
    await payload.delete({ ...options, collection: 'staff-shifts', id: ref.id })
    return { ok: true, id: ref.id }
  })
}

async function ownFutureAbsence(staff: Staff, ref: Revision | undefined, input?: AbsenceInput): Promise<ShiftResult> {
  if (ref !== undefined) checkRevision(ref)
  return inSchedule(staff, false, { personId: staff.id }, async ({ payload, options }) => {
    const now = tehranMinute(new Date())
    if (ref) {
      // Scope the query even for a keeper: a personal edit is always on one's own behalf.
      const found = await payload.find({ ...options, collection: 'staff-absences', limit: 1,
        where: { and: [{ id: { equals: ref.id } }, { person: { equals: staff.id } }] } })
      const old = found.docs[0]
      current(old, ref)
      if (old.rejected || old.start <= now) throw Error('فقط عدم حضور آینده و بررسی‌نشده را می‌توان تغییر داد.')
    }
    if (!input && ref) {
      await payload.delete({ ...options, collection: 'staff-absences', id: ref.id })
      return { ok: true, id: ref.id }
    }
    if (!input) throw Error('بازه را مشخص کن.')
    const span = checkedSpan(input)
    if (span.start <= now) throw Error('آغاز عدم حضور باید در آینده باشد.')
    const data = { ...span, reason: reason(input.reason), person: staff.id, revision: (ref?.revision ?? 0) + 1 }
    const clauses: Where[] = [{ person: { equals: staff.id } }, { rejected: { equals: false } }, inWindow(span)]
    if (ref) clauses.push({ id: { not_equals: ref.id } })
    const existing = await payload.count({ ...options, collection: 'staff-absences', where: { and: clauses } })
    if (existing.totalDocs) throw Error('این بازه با عدم حضور دیگری که ثبت کرده‌ای تداخل دارد.')
    // Reporting unavailability after a shift was planned keeps both visible for a human decision.
    const saved = ref
      ? await payload.update({ ...options, collection: 'staff-absences', id: ref.id, data })
      : await payload.create({ ...options, collection: 'staff-absences', data: { ...data, rejected: false } })
    return { ok: true, id: saved.id }
  })
}

export const saveAbsence = (staff: Staff, input: AbsenceInput) => ownFutureAbsence(staff, input.existing, input)
export function deleteAbsence(staff: Staff, ref: Revision) {
  checkRevision(ref)
  return ownFutureAbsence(staff, ref)
}
