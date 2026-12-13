import 'server-only'
import type { Staff } from '@/modules/counter/session'
import type { NoteInput } from '@/modules/counter/rooms/tasks/actions'
import { resolveAudience } from '@/modules/counter/rooms/tasks/taskBoardLogic'
import type { getPayloadClient } from '@/lib/payload'
import { tehranDate } from '@/lib/tehran'
import { validDay } from '@/modules/shifts/time'
import { readTaskSchedule } from './readTaskSchedule'
import { ALL_SCHEDULED, parseRange, type TaskShiftRoster } from './taskSchedule'

type Payload = Awaited<ReturnType<typeof getPayloadClient>>

export const validIds = (ids: unknown): ids is number[] => Array.isArray(ids) && ids.every((id) => Number.isSafeInteger(id) && id > 0)

/** Everyone active except the author, with the job title the role filters read. */
export async function activeRecipients(payload: Payload, author: number) {
  const { docs } = await payload.find({
    collection: 'users', overrideAccess: true, depth: 0, pagination: false,
    where: { and: [{ active: { not_equals: false } }, { id: { not_equals: author } }] },
    select: { title: true },
  })
  return docs.map(({ id, title }) => ({ id, title: title ?? '' }))
}

type ScheduleProblem = { ok: false; error: string; schedule?: TaskShiftRoster }

/**
 * A send or an edit addressed «از برنامه شیفت‌ها» is checked against the roster as it is now, so the people
 * saved are exactly the ones the composer showed. `author` is who the item belongs to (never a recipient).
 */
export async function auditSchedule(
  payload: Payload, me: Staff, author: number,
  input: Pick<NoteInput, 'schedule' | 'everyone'>, people: number[],
  readRosterFor: (payload: Payload, me: Staff, day: string, people: readonly number[]) => Promise<TaskShiftRoster> = readTaskSchedule,
): Promise<ScheduleProblem | null> {
  if (input.schedule === undefined) return null
  const selection = input.schedule
  if (!selection || input.everyone || !validDay(selection.day) ||
      !Array.isArray(selection.shifts) || !selection.shifts.length || !selection.shifts.every((key) => typeof key === 'string') ||
      !Array.isArray(selection.roles) || !selection.roles.every((role) => typeof role === 'string') ||
      !validIds(selection.manualIds) || !validIds(selection.excludedIds)) return { ok: false, error: 'انتخاب شیفت را بررسی کن.' }
  if (selection.day < tehranDate()) return { ok: false, error: 'روز برنامه شیفت‌ها را دوباره انتخاب کن.' }
  const active = await activeRecipients(payload, author)
  const schedule = await readRosterFor(payload, me, selection.day, active.map(({ id }) => id))
  const keys = new Set(schedule.shifts.map(({ key }) => key))
  const expected = resolveAudience(active, { ...selection, everyone: false }, schedule).recipientIds
  if (!schedule.available || !keys.size || selection.shifts.some((key) => key !== ALL_SCHEDULED && !keys.has(key) && !parseRange(key)) ||
      expected.length !== people.length || expected.some((id) => !people.includes(id))) {
    return { ok: false, error: 'برنامه شیفت‌ها تغییر کرده است. گیرنده‌ها را دوباره بررسی کن.', schedule }
  }
  return null
}

