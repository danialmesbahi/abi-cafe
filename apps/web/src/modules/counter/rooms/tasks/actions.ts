'use server'

import { revalidatePath } from 'next/cache'
import { getPayloadClient } from '@/lib/payload'
import { cleanFa } from '@/lib/persian'
import { tehranDate } from '@/lib/tehran'
import { validDay } from '@/modules/shifts/time'
import { taskDeadlineCutoff, validateNewTaskDeadline } from '@/modules/team/deadline'
import { NOTE_DETAIL_MAX, NOTE_TEXT_MAX, STAFF_SEEN_BATCH, validTaskPoints } from '@/modules/team/limits'
import { markStaffNote } from '@/modules/team/mark'
import { PRIORITIES, type Priority } from '@/modules/team/priority'
import { readTaskSchedule } from '@/modules/team/readTaskSchedule'
import { ALL_SCHEDULED, parseRange, type TaskShiftRoster } from '@/modules/team/taskSchedule'
import { actor, logRoom, say, type Done } from '../server'
import { resolveAudience, type AudienceSelection } from './taskBoardLogic'

type ShiftSelection = Omit<AudienceSelection, 'everyone'> & { day: string }

export interface NoteInput {
  kind: 'task' | 'note'
  text: string
  detail: string
  everyone: boolean
  people: number[]
  daily: boolean
  mode?: 'individual' | 'race'
  priority?: Priority
  points?: number
  dueDay?: string | null
  dueTime?: string | null
  schedule?: ShiftSelection
}

type CreatedNote = Done<{ id: number; createdAt: string; deadlineAt: number | null }>
  | { ok: false; error: string; schedule: TaskShiftRoster }

const validIds = (ids: unknown): ids is number[] => Array.isArray(ids) && ids.every((id) => Number.isSafeInteger(id) && id > 0)

async function activeRecipients(payload: Awaited<ReturnType<typeof getPayloadClient>>, author: number) {
  const { docs } = await payload.find({
    collection: 'users', overrideAccess: true, depth: 0, pagination: false,
    where: { and: [{ active: { not_equals: false } }, { id: { not_equals: author } }] },
    select: { title: true },
  })
  return docs.map(({ id, title }) => ({ id, title: title ?? '' }))
}

export async function getTaskScheduleAction(day: string): Promise<Done<{ schedule: TaskShiftRoster }>> {
  try {
    const me = await actor('tasks')
    if (!validDay(day) || day < tehranDate()) return { ok: false, error: 'روز برنامه شیفت‌ها را دوباره انتخاب کن.' }
    const payload = await getPayloadClient()
    const people = await activeRecipients(payload, me.id)
    return { ok: true, schedule: await readTaskSchedule(payload, me, day, people.map(({ id }) => id)) }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

const fresh = () => {
  revalidatePath('/counter/tasks')
  revalidatePath('/counter')
  revalidatePath('/counter/me')
}

function noteText(input: Pick<NoteInput, 'text' | 'detail'>) {
  return {
    text: cleanFa(input.text).replace(/\s+/g, ' ').trim().slice(0, NOTE_TEXT_MAX),
    detail: cleanFa(input.detail).trim().slice(0, NOTE_DETAIL_MAX),
  }
}

/** A task or a note for everyone, or for the people chosen. */
export async function createNoteAction(input: NoteInput): Promise<CreatedNote> {
  try {
    const me = await actor('tasks')
    if (!input || !['task', 'note'].includes(input.kind) || typeof input.text !== 'string' || typeof input.detail !== 'string' ||
        typeof input.everyone !== 'boolean' || typeof input.daily !== 'boolean' || !validIds(input.people)) return { ok: false, error: 'مشخصات کار درست نیست.' }
    if (input.mode !== undefined && input.mode !== 'race' && input.mode !== 'individual') return { ok: false, error: 'شیوه انجام کار درست نیست.' }
    if (input.priority !== undefined && !PRIORITIES.includes(input.priority)) return { ok: false, error: 'اولویت کار درست نیست.' }
    if (input.points !== undefined && !validTaskPoints(input.points)) return { ok: false, error: 'امتیاز باید عدد صحیح بین ۰ تا ۱۰۰۰ باشد.' }
    const { text, detail } = noteText(input)
    const people = [...new Set(input.people)]
    if (!text) return { ok: false, error: 'یک جمله بنویس.' }
    if (!input.everyone && !people.length) return { ok: false, error: 'بگو برای چه کسی است.' }
    const repeat = input.kind === 'task' && input.daily ? 'daily' : 'once'
    const deadline = validateNewTaskDeadline(input.kind, repeat, input, Date.now())
    if (!deadline.ok) return deadline
    const payload = await getPayloadClient()
    if (input.schedule !== undefined) {
      const selection = input.schedule
      if (!selection || input.everyone || !validDay(selection.day) ||
          !Array.isArray(selection.shifts) || !selection.shifts.length || !selection.shifts.every((key) => typeof key === 'string') ||
          !Array.isArray(selection.roles) || !selection.roles.every((role) => typeof role === 'string') ||
          !validIds(selection.manualIds) || !validIds(selection.excludedIds)) return { ok: false, error: 'انتخاب شیفت را بررسی کن.' }
      if (selection.day < tehranDate()) return { ok: false, error: 'روز برنامه شیفت‌ها را دوباره انتخاب کن.' }
      const active = await activeRecipients(payload, me.id)
      const schedule = await readTaskSchedule(payload, me, selection.day, active.map(({ id }) => id))
      const keys = new Set(schedule.shifts.map(({ key }) => key))
      const expected = resolveAudience(active, { ...selection, everyone: false }, schedule).recipientIds
      if (!schedule.available || !keys.size || selection.shifts.some((key) => key !== ALL_SCHEDULED && !keys.has(key) && !parseRange(key)) ||
          expected.length !== people.length || expected.some((id) => !people.includes(id))) {
        return { ok: false, error: 'برنامه شیفت‌ها تغییر کرده است. گیرنده‌ها را دوباره بررسی کن.', schedule }
      }
    }
    const doc = await payload.create({
      collection: 'staff-notes',
      data: {
        kind: input.kind,
        priority: input.priority ?? 'normal',
        mode: input.kind === 'task' ? input.mode ?? 'individual' : 'individual',
        points: input.kind === 'task' ? input.points ?? 1 : 0,
        text,
        detail,
        everyone: input.everyone,
        people: input.everyone ? [] : people,
        repeat,
        ...deadline.fields,
        active: true,
      },
      user: me,
      overrideAccess: false,
    })
    await logRoom('tasks', `${input.kind === 'note' ? 'یادداشت' : 'کار'}: «${text}»`, me)
    fresh()
    return {
      ok: true, id: doc.id, createdAt: doc.createdAt,
      deadlineAt: taskDeadlineCutoff(doc.repeat, doc, { day: tehranDate(new Date(doc.createdAt)), createdAt: doc.createdAt }),
    }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** Correct the wording of a sent item without changing its recipients or completion. */
export async function editNoteTextAction(
  id: number,
  input: Pick<NoteInput, 'text' | 'detail'>,
): Promise<Done<{ text: string; detail: string }>> {
  try {
    const me = await actor('tasks')
    if (!Number.isSafeInteger(id) || id < 1 || typeof input?.text !== 'string' || typeof input.detail !== 'string') {
      return { ok: false, error: 'متن کار درست نیست.' }
    }
    const { text, detail } = noteText(input)
    if (!text) return { ok: false, error: 'عنوان را بنویس.' }
    const payload = await getPayloadClient()
    const result = await payload.update({
      collection: 'staff-notes', where: { and: [{ id: { equals: id } }, { active: { equals: true } }] },
      data: { text, detail }, user: me, overrideAccess: false, depth: 0,
    })
    if (result.errors.length || !result.docs.length) return { ok: false, error: 'این کار برای ویرایش در دسترس نیست.' }
    await logRoom('tasks', `متن «${text}» اصلاح شد.`, me)
    fresh()
    return { ok: true, text, detail }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** «فوری» or back to «عادی»: the item rises to the top of everyone's list, or settles back. */
export async function setNotePriorityAction(id: number, priority: Priority): Promise<Done> {
  try {
    const me = await actor('tasks')
    if (!Number.isSafeInteger(id) || id < 1 || !PRIORITIES.includes(priority)) return { ok: false, error: 'این کار پیدا نشد.' }
    const payload = await getPayloadClient()
    const result = await payload.update({
      collection: 'staff-notes', where: { and: [{ id: { equals: id } }, { active: { equals: true } }] },
      data: { priority }, user: me, overrideAccess: false, depth: 0,
    })
    if (result.errors.length || !result.docs.length) return { ok: false, error: 'این کار برای تغییر در دسترس نیست.' }
    await logRoom('tasks', `«${result.docs[0]!.text}»: ${priority === 'urgent' ? 'فوری شد' : 'عادی شد'}`, me)
    fresh()
    return { ok: true }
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

/** Only record occurrences the employee's device has shown. */
export async function seenNotesAction(items: { id: number; occurrence: string }[]): Promise<Done<{ seen: number[] }>> {
  try {
    const me = await actor()
    if (!Array.isArray(items) || items.length > STAFF_SEEN_BATCH || items.some((item) =>
      !item || !Number.isSafeInteger(item.id) || item.id < 1 ||
      (item.occurrence !== 'once' && !validDay(item.occurrence)),
    )) return { ok: false, error: 'فهرست کارها درست نیست.' }
    const seen = new Set<number>()
    for (const { id, occurrence } of items) {
      if (seen.has(id)) continue
      // One archived, expired, or unavailable occurrence must not drop the rest of the batch.
      const saved = await markStaffNote(me, id, undefined, occurrence).then(() => true, () => false)
      if (saved) seen.add(id)
    }
    return { ok: true, seen: [...seen] }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}
