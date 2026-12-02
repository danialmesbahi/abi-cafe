'use server'

import { revalidatePath } from 'next/cache'
import { getPayloadClient } from '@/lib/payload'
import { NOTE_DETAIL_MAX, NOTE_TEXT_MAX } from '@/modules/team/limits'
import { dayFor } from '@/modules/team/notes'
import { actor, logRoom, say, type Done } from '../server'

export interface NoteInput {
  kind: 'task' | 'note'
  text: string
  detail: string
  everyone: boolean
  people: number[]
  daily: boolean
}

const fresh = () => {
  revalidatePath('/counter/tasks')
  revalidatePath('/counter')
}

/** A task or a note for everyone, or for the people chosen. */
export async function createNoteAction(input: NoteInput): Promise<Done<{ id: number; createdAt: string }>> {
  try {
    const me = await actor('tasks')
    const text = input.text.replace(/\s+/g, ' ').trim().slice(0, NOTE_TEXT_MAX)
    const detail = input.detail.trim().slice(0, NOTE_DETAIL_MAX)
    const people = [...new Set(input.people.filter((n) => Number.isInteger(n) && n > 0))]
    if (!text) return { ok: false, error: 'یک جمله بنویس.' }
    if (!input.everyone && !people.length) return { ok: false, error: 'بگو برای چه کسی است.' }
    const payload = await getPayloadClient()
    const doc = await payload.create({
      collection: 'staff-notes',
      data: {
        kind: input.kind === 'note' ? 'note' : 'task',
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
    const payload = await getPayloadClient()
    const doc = await payload.update({ collection: 'staff-notes', id, data: { active }, user: me, overrideAccess: false })
    await logRoom('tasks', `«${doc.text}»: ${active ? 'دوباره روی صفحه‌ها' : 'برداشته شد'}`, me)
    fresh()
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** One person's mark on a note addressed to them: seen, and (when `done` is given) done or not. */
async function mark(noteId: number, done?: boolean) {
  const me = await actor()
  const payload = await getPayloadClient()
  // read as this person: a note not addressed to them is simply not found
  const note = await payload.findByID({ collection: 'staff-notes', id: noteId, depth: 0, user: me, overrideAccess: false })
  const day = dayFor(note.repeat === 'daily')
  const now = new Date().toISOString()
  const found = await payload.find({
    collection: 'staff-note-marks',
    where: { and: [{ note: { equals: noteId } }, { person: { equals: me.id } }, { day: { equals: day } }] },
    depth: 0,
    limit: 1,
    user: me,
    overrideAccess: false,
  })
  const was = found.docs[0]
  const data = { seenAt: was?.seenAt ?? now, ...(done === undefined ? {} : { doneAt: done ? now : null }) }
  if (was) {
    if (done === undefined && was.seenAt) return
    await payload.update({ collection: 'staff-note-marks', id: was.id, data, user: me, overrideAccess: false })
  } else {
    await payload.create({ collection: 'staff-note-marks', data: { note: noteId, person: me.id, day, ...data }, user: me, overrideAccess: false })
  }
}

/** «انجام شد» / «خواندم», or taken back. */
export async function markNoteAction(id: number, done: boolean): Promise<Done> {
  try {
    await mark(id, done)
    revalidatePath('/counter/tasks')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** The person's page showed these: the manager now sees «دید». */
export async function seenNotesAction(ids: number[]): Promise<Done> {
  try {
    for (const id of ids.slice(0, 50)) await mark(id)
    revalidatePath('/counter/tasks')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}
