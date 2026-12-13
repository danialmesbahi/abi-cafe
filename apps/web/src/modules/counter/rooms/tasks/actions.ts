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
import { activeRecipients, auditSchedule, validIds } from '@/modules/team/audience'
import { readTaskSchedule } from '@/modules/team/readTaskSchedule'
import type { TaskShiftRoster } from '@/modules/team/taskSchedule'
import { holds } from '@/modules/identity/keys'
import type { NoteVM } from '@/modules/team/notes'
import { actor, logRoom, say, type Done } from '../server'
import type { AudienceSelection } from './taskBoardLogic'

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



/** Shape checks shared by a new send and an edit. Null when the input is well formed. */
function invalidInput(input: NoteInput): string | null {
  if (!input || !['task', 'note'].includes(input.kind) || typeof input.text !== 'string' || typeof input.detail !== 'string' ||
      typeof input.everyone !== 'boolean' || typeof input.daily !== 'boolean' || !validIds(input.people)) return 'مشخصات کار درست نیست.'
  if (input.mode !== undefined && input.mode !== 'race' && input.mode !== 'individual') return 'شیوه انجام کار درست نیست.'
  if (input.priority !== undefined && !PRIORITIES.includes(input.priority)) return 'اولویت کار درست نیست.'
  if (input.points !== undefined && !validTaskPoints(input.points)) return 'امتیاز باید عدد صحیح بین ۰ تا ۱۰۰۰ باشد.'
  return null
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
    const invalid = invalidInput(input)
    if (invalid) return { ok: false, error: invalid }
    const { text, detail } = noteText(input)
    const people = [...new Set(input.people)]
    if (!text) return { ok: false, error: 'یک جمله بنویس.' }
    if (!input.everyone && !people.length) return { ok: false, error: 'بگو برای چه کسی است.' }
    const repeat = input.kind === 'task' && input.daily ? 'daily' : 'once'
    const deadline = validateNewTaskDeadline(input.kind, repeat, input, Date.now())
    if (!deadline.ok) return deadline
    const payload = await getPayloadClient()
    const audit = await auditSchedule(payload, me, me.id, input, people)
    if (audit) return audit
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

type SavedNote = Done<{ note: Pick<NoteVM, 'text' | 'detail' | 'priority' | 'mode' | 'points' | 'people' | 'everyone' | 'daily' | 'dueDay' | 'dueTime' | 'deadlineAt'> }>
  | { ok: false; error: string; schedule?: TaskShiftRoster }

/**
 * «ویرایش»: everything about a sent item at once, as the composer shows it: wording, «فوری», points, completion
 * mode, repeat, deadline and recipients (picked by name, role or shift window). Only the kind stays: a task
 * stays a task. The collection decides what may change (see StaffNotes `editTask`), so earned points and the
 * rounds already completed are never rewritten.
 */
export async function updateNoteAction(id: number, input: NoteInput): Promise<SavedNote> {
  try {
    const me = await actor('tasks')
    if (!Number.isSafeInteger(id) || id < 1) return { ok: false, error: 'این کار پیدا نشد.' }
    const invalid = invalidInput(input)
    if (invalid) return { ok: false, error: invalid }
    const payload = await getPayloadClient()
    const before = await payload.findByID({ collection: 'staff-notes', id, depth: 0, user: me, overrideAccess: false, disableErrors: true })
    if (!before || !before.active) return { ok: false, error: 'این کار برای ویرایش در دسترس نیست.' }
    if (before.kind !== input.kind) return { ok: false, error: 'نوع کار پس از ارسال عوض نمی‌شود.' }
    const { text, detail } = noteText(input)
    const people = [...new Set(input.people)]
    if (!text) return { ok: false, error: 'عنوان را بنویس.' }
    if (!input.everyone && !people.length) return { ok: false, error: 'بگو برای چه کسی است.' }
    const author = typeof before.author === 'number' ? before.author : before.author?.id ?? me.id
    const audit = await auditSchedule(payload, me, author, input, people)
    if (audit) return audit
    const task = before.kind === 'task'
    const repeat = task && input.daily ? 'daily' : 'once'
    const doc = await payload.update({
      collection: 'staff-notes', id, depth: 0, user: me, overrideAccess: false,
      data: {
        text, detail,
        priority: input.priority ?? 'normal',
        ...(task ? {
          mode: input.mode ?? 'individual', points: input.points ?? 0, repeat,
          dueDay: repeat === 'once' ? input.dueDay ?? null : null, dueTime: input.dueTime ?? null,
        } : {}),
        everyone: input.everyone,
        people: input.everyone ? [] : people,
      },
    })
    await logRoom('tasks', `«${doc.text}» ویرایش شد.`, me)
    fresh()
    const today = tehranDate()
    return {
      ok: true,
      note: {
        text: doc.text, detail: doc.detail ?? '', priority: doc.priority === 'urgent' ? 'urgent' : 'normal',
        mode: doc.mode ?? 'individual', points: task ? doc.points ?? 0 : 0,
        people: (doc.people ?? []).map((p) => (typeof p === 'number' ? p : p.id)), everyone: false,
        daily: doc.repeat === 'daily', dueDay: task ? doc.dueDay ?? null : null, dueTime: task ? doc.dueTime ?? null : null,
        deadlineAt: task ? taskDeadlineCutoff(doc.repeat, doc, { day: today, createdAt: doc.createdAt }) : null,
      },
    }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/**
 * «حذف کامل»: the item is gone from every list for good (no undo). The room asks first. Points already earned
 * from it stay in the leaderboard and each person's history (as «کار پیشین»). A manager's call: the «کارها»
 * key together with «کارکنان», checked here and again by the collection.
 */
export async function deleteNoteAction(id: number): Promise<Done> {
  try {
    const me = await actor('tasks')
    if (!holds(me, 'staff')) return { ok: false, error: 'حذف کامل فقط از دست مدیر برمی‌آید.' }
    if (!Number.isSafeInteger(id) || id < 1) return { ok: false, error: 'این کار پیدا نشد.' }
    const payload = await getPayloadClient()
    const doc = await payload.delete({ collection: 'staff-notes', id, depth: 0, user: me, overrideAccess: false })
    await logRoom('tasks', `«${doc.text}» برای همیشه حذف شد.`, me)
    fresh()
    return { ok: true }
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
