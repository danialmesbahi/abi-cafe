'use server'

import { revalidatePath } from 'next/cache'
import { getPayloadClient } from '@/lib/payload'
import { isTaskShift, NOTE_DETAIL_MAX, NOTE_TEXT_MAX, validTaskPoints } from '@/modules/team/limits'
import { markStaffNote } from '@/modules/team/mark'
import { actor, logRoom, say, type Done } from '../server'

export interface NoteInput {
  kind: 'task' | 'note'
  text: string
  detail: string
  everyone: boolean
  people: number[]
  daily: boolean
  mode?: 'individual' | 'race'
  points?: number
}

const fresh = () => {
  revalidatePath('/counter/tasks')
  revalidatePath('/counter')
  revalidatePath('/counter/me')
}

/** A task or a note for everyone, or for the people chosen. */
export async function createNoteAction(input: NoteInput): Promise<Done<{ id: number; createdAt: string }>> {
  try {
    const me = await actor('tasks')
    if (!input || !['task', 'note'].includes(input.kind) || typeof input.text !== 'string' || typeof input.detail !== 'string' ||
        typeof input.everyone !== 'boolean' || typeof input.daily !== 'boolean' || !Array.isArray(input.people) ||
        input.people.some((id) => !Number.isSafeInteger(id) || id < 1)) return { ok: false, error: 'مشخصات کار درست نیست.' }
    if (input.mode !== undefined && input.mode !== 'race' && input.mode !== 'individual') return { ok: false, error: 'شیوه انجام کار درست نیست.' }
    if (input.points !== undefined && !validTaskPoints(input.points)) return { ok: false, error: 'امتیاز باید عدد صحیح بین ۰ تا ۱۰۰۰ باشد.' }
    const text = input.text.replace(/\s+/g, ' ').trim().slice(0, NOTE_TEXT_MAX)
    const detail = input.detail.trim().slice(0, NOTE_DETAIL_MAX)
    const people = [...new Set(input.people)]
    if (!text) return { ok: false, error: 'یک جمله بنویس.' }
    if (!input.everyone && !people.length) return { ok: false, error: 'بگو برای چه کسی است.' }
    const payload = await getPayloadClient()
    const doc = await payload.create({
      collection: 'staff-notes',
      data: {
        kind: input.kind,
        mode: input.kind === 'task' ? input.mode ?? 'individual' : 'individual',
        points: input.kind === 'task' ? input.points ?? 1 : 0,
        text,
        detail,
        everyone: input.everyone,
        people: input.everyone ? [] : people,
        repeat: input.kind === 'task' && input.daily ? 'daily' : 'once',
        active: true,
      },
      user: me,
      overrideAccess: false,
    })
    await logRoom('tasks', `${input.kind === 'note' ? 'یادداشت' : 'کار'}: «${text}»`, me)
    fresh()
    return { ok: true, id: doc.id, createdAt: doc.createdAt }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** Take a note off everyone's page (or put it back: «برگردون»). */
export async function setNoteActiveAction(id: number, active: boolean): Promise<Done> {
  try {
    const me = await actor('tasks')
    if (!Number.isSafeInteger(id) || id < 1 || typeof active !== 'boolean') return { ok: false, error: 'این کار پیدا نشد.' }
    const payload = await getPayloadClient()
    const doc = await payload.update({ collection: 'staff-notes', id, data: { active }, user: me, overrideAccess: false })
    await logRoom('tasks', `«${doc.text}»: ${active ? 'دوباره روی صفحه‌ها' : 'برداشته شد'}`, me)
    fresh()
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

export async function setStaffTaskShiftsAction(personId: number, shifts: string[]): Promise<Done> {
  try {
    const me = await actor('staff')
    if (!Number.isSafeInteger(personId) || personId < 1 || !Array.isArray(shifts) || !shifts.every(isTaskShift)) {
      return { ok: false, error: 'فرد یا شیفت انتخابی درست نیست.' }
    }
    const payload = await getPayloadClient()
    const result = await payload.update({
      collection: 'users', where: { and: [{ id: { equals: personId } }, { active: { not_equals: false } }] },
      data: { taskShifts: [...new Set(shifts)] }, depth: 0, user: me, overrideAccess: false,
    })
    if (result.errors.length || !result.docs.length) return { ok: false, error: 'شیفت این همکار ثبت نشد.' }
    revalidatePath('/counter/tasks')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** «انجام شد» / «خواندم», or taking an individual mark back. */
export async function markNoteAction(id: number, done: boolean, expectedDay?: string): Promise<Done> {
  try {
    const me = await actor()
    if (typeof done !== 'boolean') return { ok: false, error: 'وضعیت انجام کار درست نیست.' }
    await markStaffNote(me, id, done, expectedDay)
    fresh()
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** The person's page showed these: the manager now sees «دید». */
export async function seenNotesAction(ids: number[]): Promise<Done> {
  try {
    const me = await actor()
    if (!Array.isArray(ids)) return { ok: false, error: 'فهرست کارها درست نیست.' }
    for (const id of new Set(ids.slice(0, 50))) await markStaffNote(me, id)
    revalidatePath('/counter/tasks')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}
