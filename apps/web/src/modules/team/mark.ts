import 'server-only'
import { sql, type PostgresAdapter } from '@payloadcms/db-postgres'
import { commitTransaction, createLocalReq, initTransaction, killTransaction } from 'payload'
import { getPayloadClient } from '@/lib/payload'
import { tehranDate } from '@/lib/tehran'
import type { Staff } from '@/modules/counter/session'
import { markContext } from './markAccess'

const unavailable = 'این کار در دسترس تو نیست.'

/** Serialize on the note row, including concurrent archiving. Only this operation writes marks. */
export async function markStaffNote(staff: Staff, id: number, done?: boolean, expectedDay?: string) {
  if (!Number.isSafeInteger(id) || id < 1 || staff.active === false) throw new Error(unavailable)
  const payload = await getPayloadClient()
  const req = await createLocalReq({ user: staff, context: markContext }, payload)
  try {
    await initTransaction(req)
    const tx = req.transactionID && (payload.db as Pick<PostgresAdapter, 'sessions'>).sessions[await req.transactionID]?.db
    if (!tx) throw new Error('ثبت کار در دسترس نیست.')
    // Hold the authenticated person's active status until commit. This and the note lock
    // also cover a manager with read-all access who is not actually on the recipient list.
    const person = await tx.execute(sql`SELECT id FROM users WHERE id = ${staff.id} AND active IS NOT FALSE FOR SHARE`)
    if (!person.rows.length) throw new Error(unavailable)
    const note = await tx.execute<{
      kind: 'task' | 'note'; mode: 'individual' | 'race'; points: string | number; repeat: 'once' | 'daily'
    }>(sql`SELECT kind, mode, points, repeat FROM staff_notes n
      WHERE id = ${id} AND active AND author_id IS DISTINCT FROM ${staff.id}
        AND (everyone OR EXISTS (SELECT 1 FROM staff_notes_rels r
          WHERE r.parent_id = n.id AND r.path = 'people' AND r.users_id = ${staff.id}))
      FOR UPDATE`)
    const task = note.rows[0]
    if (!task) throw new Error(unavailable)
    const now = new Date()
    const day = task.repeat === 'daily' ? tehranDate(now) : 'once'
    if (expectedDay !== undefined && expectedDay !== day) throw new Error('نوبت این کار عوض شده است. صفحه را تازه کن.')
    const race = task.kind === 'task' && task.mode === 'race'
    if (race && done === false) throw new Error('نتیجه رقابت ثبت شده و قابل بازگشت نیست.')

    const options = { req, user: staff, overrideAccess: false, depth: 0 } as const
    const mine = await payload.find({
      ...options, collection: 'staff-note-marks', limit: 1,
      where: { and: [{ note: { equals: id } }, { person: { equals: staff.id } }, { day: { equals: day } }] },
    })
    const mark = mine.docs[0]
    const raceSlot = race && done ? `${id}:${day}` : null
    if (raceSlot && !mark?.doneAt) {
      // Read only existence here. The unique index also enforces one winner across processes.
      const winner = await tx.execute(sql`SELECT id FROM staff_note_marks WHERE race_slot = ${raceSlot}`)
      if (winner.rows.length) throw new Error('این رقابت را همکار دیگری انجام داده است.')
    }
    if (!mark?.seenAt || (done !== undefined && Boolean(mark.doneAt) !== done)) {
      const timestamp = now.toISOString()
      const data = {
        seenAt: mark?.seenAt ?? timestamp,
        ...(done === undefined ? {} : {
          doneAt: done ? (mark?.doneAt ?? timestamp) : null,
          awardedPoints: done && task.kind === 'task' ? Number(task.points) : null,
          raceSlot,
        }),
      }
      if (mark) await payload.update({ ...options, collection: 'staff-note-marks', id: mark.id, data })
      else await payload.create({ ...options, collection: 'staff-note-marks', data: { ...data, day, note: id, person: staff.id } })
    }
    await commitTransaction(req)
  } catch (error) {
    await killTransaction(req)
    throw error
  }
}
