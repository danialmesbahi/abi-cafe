import type { Entry } from './contract'

export const OVERDUE_MS = 16 * 3_600_000
export const MAX_APPROVED_ATTENDANCE_MS = 24 * 3_600_000

export function overdue(entry: Pick<Entry, 'start' | 'end'>, now: number) {
  return !entry.end && now - Date.parse(entry.start) > OVERDUE_MS
}

export function attendanceRecordState(entry: Pick<Entry, 'start' | 'end' | 'status'>, now: number) {
  if (entry.status === 'pending') return entry.end ? 'pending' : 'missing-exit'
  if (entry.status === 'open') return overdue(entry, now) ? 'missing-exit' : 'active'
  return 'resolved'
}

export type AttendanceQueue = 'review' | 'active'
