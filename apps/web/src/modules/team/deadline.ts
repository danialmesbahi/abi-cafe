import { toFaDigits } from '@/lib/persian'
import { instant, moveDay, tehranMinute, validDay } from '@/modules/shifts/time'

type Repeat = 'once' | 'daily'

export type TaskDeadlineFields = {
  dueDay: string | null
  dueTime: string | null
}

type Occurrence = { day?: string; createdAt?: string | null }

export type TaskDeadlineState = 'none' | 'upcoming' | 'overdue' | 'on-time' | 'late'

const clock = /^(?:[01]\d|2[0-3]):[0-5]\d$/
const deadlineDay = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  timeZone: 'Asia/Tehran', year: 'numeric', month: 'long', day: 'numeric',
})

function optionalField(value: unknown) {
  return value === undefined || value === '' ? null : value
}

function tehranCutoff(local: string, exact = false): number | null {
  try {
    const cutoff = instant(local)
    if (!Number.isFinite(cutoff) || (exact && tehranMinute(new Date(cutoff)) !== local)) return null
    return cutoff
  } catch (error) {
    if (error instanceof RangeError) return null
    throw error
  }
}

function oneOffCutoff(day: string, time: string | null) {
  if (time !== null) return tehranCutoff(`${day}T${time}`, true)
  const next = moveDay(day, 1)
  return validDay(next) ? tehranCutoff(`${next}T00:00`) : null
}

/** Null means invalid input. Empty or legacy fields give a valid task with no deadline. */
export function parseTaskDeadline(repeat: unknown, value?: unknown): TaskDeadlineFields | null {
  if (repeat !== 'once' && repeat !== 'daily') return null
  if (value == null) return { dueDay: null, dueTime: null }
  if (typeof value !== 'object' || Array.isArray(value)) return null
  const fields = value as Partial<Record<keyof TaskDeadlineFields, unknown>>
  const dueDay = optionalField(fields.dueDay)
  const dueTime = optionalField(fields.dueTime)
  if (dueDay !== null && !validDay(dueDay)) return null
  if (dueTime !== null && (typeof dueTime !== 'string' || !clock.test(dueTime))) return null
  if (repeat === 'daily') return dueDay === null ? { dueDay, dueTime } : null
  if (dueDay === null) return dueTime === null ? { dueDay, dueTime } : null
  if (oneOffCutoff(dueDay, dueTime) === null) return null
  return { dueDay, dueTime }
}

function timestamp(value: string | null | undefined) {
  return value && /(?:Z|[+-]\d{2}:\d{2})$/.test(value) ? Date.parse(value) : NaN
}

/** A cutoff is exclusive. A date without a clock ends at the next Tehran midnight. */
export function taskDeadlineCutoff(repeat: Repeat, value?: unknown, occurrence: Occurrence = {}): number | null {
  const fields = parseTaskDeadline(repeat, value)
  if (!fields) return null
  const { dueDay, dueTime } = fields
  if (repeat === 'once') return dueDay === null ? null : oneOffCutoff(dueDay, dueTime)
  if (!dueTime || !validDay(occurrence.day)) return null
  const cutoff = tehranCutoff(`${occurrence.day}T${dueTime}`)
  // A newly sent daily task can still be done immediately, but its first deadline cannot predate it.
  return cutoff !== null && timestamp(occurrence.createdAt) >= cutoff ? null : cutoff
}

/** Completion uses the saved server timestamp. Status never affects completion or scoring. */
export function taskDeadlineState(cutoff: number | null, now: number, doneAt?: string | null): TaskDeadlineState {
  if (cutoff === null || !Number.isFinite(cutoff)) return 'none'
  const completed = timestamp(doneAt)
  if (Number.isFinite(completed)) return completed < cutoff ? 'on-time' : 'late'
  if (!Number.isFinite(now)) return 'none'
  return now < cutoff ? 'upcoming' : 'overdue'
}

type DeadlineValidation = { ok: true; fields: TaskDeadlineFields } | { ok: false; error: string }

/** The action and collection use the same create-time constraints. */
export function validateNewTaskDeadline(kind: 'task' | 'note', repeat: Repeat, value: unknown, now: number): DeadlineValidation {
  const fields = parseTaskDeadline(repeat, value)
  if (!fields) return { ok: false, error: 'روز یا ساعت مهلت را بررسی کن.' }
  if (kind === 'note' && (fields.dueDay !== null || fields.dueTime !== null)) {
    return { ok: false, error: 'یادداشت مهلت ندارد.' }
  }
  if (repeat === 'once' && fields.dueDay !== null) {
    const cutoff = oneOffCutoff(fields.dueDay, fields.dueTime)
    if (cutoff !== null && now >= cutoff) return { ok: false, error: 'مهلت باید در آینده باشد.' }
  }
  return { ok: true, fields }
}

/** The optional cutoff distinguishes a deferred first daily occurrence from a composer preview. */
export function taskDeadlineLabel(repeat: Repeat, value: Partial<TaskDeadlineFields>, cutoff?: number | null): string | null {
  const fields = parseTaskDeadline(repeat, value)
  if (!fields) return null
  const time = fields.dueTime ? toFaDigits(fields.dueTime) : null
  if (repeat === 'daily') {
    if (!time) return null
    return cutoff === null ? `از نوبت بعد، تا ساعت ${time}` : `هر روز تا ساعت ${time}`
  }
  if (!fields.dueDay) return null
  const day = deadlineDay.format(new Date(`${fields.dueDay}T12:00Z`))
  return time ? `تا ${day}، ساعت ${time}` : `تا پایان ${day}`
}
