'use server'

import { revalidatePath } from 'next/cache'
import { getPayloadClient } from '@/lib/payload'
import { cleanFa } from '@/lib/persian'
import { tehranDate } from '@/lib/tehran'
import { validDay } from '@/modules/shifts/time'
import { activeRecipients, auditSchedule, validIds } from '@/modules/team/audience'
import { NOTE_DETAIL_MAX, NOTE_TEXT_MAX } from '@/modules/team/limits'
import { peerNotesOpen } from '@/modules/team/peerAccess'
import { PRIORITIES, type Priority } from '@/modules/team/priority'
import { readRoster } from '@/modules/team/readTaskSchedule'
import type { TaskShiftRoster } from '@/modules/team/taskSchedule'
import { actor, logRoom, say, type Done } from '../server'
import type { AudienceSelection } from './taskBoardLogic'

/** «یادداشت برای همکار»: what any colleague may send. Never a task, never points or a deadline. */
export interface PeerNoteInput {
  text: string
  detail: string
  priority?: Priority
  everyone: boolean
  people: number[]
  schedule?: Omit<AudienceSelection, 'everyone'> & { day: string }
}

const closed = 'یادداشت گذاشتن فعلاً بسته است.'
const fresh = () => {
  revalidatePath('/counter')
  revalidatePath('/counter/notes')
  revalidatePath('/counter/tasks')
}

/** The one-day roster for the role and shift filters, for any active colleague. */
export async function getPeerScheduleAction(day: string): Promise<Done<{ schedule: TaskShiftRoster }>> {
  try {
    const me = await actor()
    if (!peerNotesOpen()) return { ok: false, error: closed }
    if (!validDay(day) || day < tehranDate()) return { ok: false, error: 'روز برنامه شیفت‌ها را دوباره انتخاب کن.' }
    const payload = await getPayloadClient()
    const people = await activeRecipients(payload, me.id)
    return { ok: true, schedule: await readRoster(payload, day, people.map(({ id }) => id)) }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

export async function createPeerNoteAction(input: PeerNoteInput): Promise<
  Done<{ id: number; createdAt: string }> | { ok: false; error: string; schedule?: TaskShiftRoster }
> {
  try {
    const me = await actor()
    if (!peerNotesOpen()) return { ok: false, error: closed }
    if (!input || typeof input.text !== 'string' || typeof input.detail !== 'string' || typeof input.everyone !== 'boolean' ||
        !validIds(input.people) || (input.priority !== undefined && !PRIORITIES.includes(input.priority))) {
      return { ok: false, error: 'مشخصات یادداشت درست نیست.' }
    }
    const text = cleanFa(input.text).replace(/\s+/g, ' ').trim().slice(0, NOTE_TEXT_MAX)
    const detail = cleanFa(input.detail).trim().slice(0, NOTE_DETAIL_MAX)
    const people = [...new Set(input.people)]
    if (!text) return { ok: false, error: 'یک جمله بنویس.' }
    if (!input.everyone && !people.length) return { ok: false, error: 'بگو برای چه کسی است.' }
    const payload = await getPayloadClient()
    const audit = await auditSchedule(payload, me, me.id, input, people, (p, _me, day, ids) => readRoster(p, day, ids))
    if (audit) return audit
    const doc = await payload.create({
      collection: 'staff-notes',
      data: {
        kind: 'note', mode: 'individual', points: 0, repeat: 'once', active: true,
        priority: input.priority ?? 'normal', text, detail,
        everyone: input.everyone, people: input.everyone ? [] : people,
      },
      user: me,
      overrideAccess: false,
    })
    await logRoom('tasks', `یادداشت همکار: «${text}»`, me)
    fresh()
    return { ok: true, id: doc.id, createdAt: doc.createdAt }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** «پس گرفتن» a note this person sent (or putting it back). The collection allows it only for their own notes. */
export async function setPeerNoteActiveAction(id: number, active: boolean): Promise<Done> {
  try {
    const me = await actor()
    if (!Number.isSafeInteger(id) || id < 1 || typeof active !== 'boolean') return { ok: false, error: 'این یادداشت پیدا نشد.' }
    const payload = await getPayloadClient()
    const result = await payload.update({
      collection: 'staff-notes', depth: 0, user: me, overrideAccess: false, data: { active },
      where: { and: [{ id: { equals: id } }, { author: { equals: me.id } }, { kind: { equals: 'note' } }] },
    })
    if (result.errors.length || !result.docs.length) return { ok: false, error: 'این یادداشت در دسترس نیست.' }
    await logRoom('tasks', `یادداشت «${result.docs[0]!.text}»: ${active ? 'دوباره فرستاده شد' : 'پس گرفته شد'}`, me)
    fresh()
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}
