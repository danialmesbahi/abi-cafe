import 'server-only'
import type { Payload } from 'payload'
import type { Staff } from '@/modules/counter/session'
import { counterModeNow, pausedKeys } from '@/modules/engine/state'
import { holds } from '@/modules/identity/keys'
import { inWindow, liveShifts } from '@/modules/shifts/store'
import { moveDay, overlaps, validDay } from '@/modules/shifts/time'
import type { TaskShiftRoster } from './taskSchedule'

/** The tasks key grants this one-day roster for assigning work. Full calendars and reasons keep their own access rules. */
export async function readTaskSchedule(payload: Payload, staff: Staff, day: string, people: readonly number[]): Promise<TaskShiftRoster> {
  if (!validDay(day) || !holds(staff, 'tasks') || pausedKeys().has('tasks')) throw new Error('برنامه این روز در دسترس نیست.')
  return readRoster(payload, day, people)
}

/**
 * The same one-day roster for a note between colleagues: who is on shift at which hours, nothing more (no
 * reasons, no other days). Every active staff member may address a note this way; the caller checks that.
 */
export async function readRoster(payload: Payload, day: string, people: readonly number[]): Promise<TaskShiftRoster> {
  if (!validDay(day)) throw new Error('برنامه این روز در دسترس نیست.')
  const mode = counterModeNow('shifts')
  const available = mode === 'on' || mode === 'readonly'
  if (!available || !people.length) return { day, available, shifts: [] }

  const window = { start: day + 'T00:00', end: moveDay(day, 1) + 'T00:00' }
  const { docs } = await payload.find({
    collection: 'staff-shifts', depth: 0, pagination: false, overrideAccess: true,
    where: { and: [liveShifts, inWindow(window), { person: { in: [...people] } }] },
    select: { person: true, segments: true },
  })
  const byTime = new Map<string, Set<number>>()
  for (const shift of docs) {
    const personId = typeof shift.person === 'number' ? shift.person : shift.person?.id
    if (personId == null) continue
    for (const segment of shift.segments) {
      if (!overlaps(segment, window)) continue
      const start = segment.start >= window.start ? segment.start.slice(11) : '00:00'
      const end = segment.end < window.end ? segment.end.slice(11) : '24:00'
      const key = `${start}-${end}`
      const ids = byTime.get(key) ?? new Set<number>()
      ids.add(personId)
      byTime.set(key, ids)
    }
  }
  return { day, available, shifts: [...byTime.keys()].sort().map((key) => ({ key, people: [...byTime.get(key)!] })) }
}
