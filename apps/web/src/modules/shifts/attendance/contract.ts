import type { Revision } from '../contract'

/** Only the one-shot browser reading travels to the server. All persisted evidence is a verdict. */
export type PositionSample = { latitude: number; longitude: number; accuracy: number } | null
export type Fence = { latitude: number; longitude: number; radius: number }
export type LocationVerdict = 'inside' | 'outside' | 'uncertain' | 'unavailable' | 'unconfigured'
export type EntryStatus = 'open' | 'pending' | 'approved' | 'void'
export type Times = { start: string; end: string | null } // UTC ISO instants
export type Decision = {
  at: string; byId: number; byName: string; reason: string
  before: Times & { status: EntryStatus }; after: Times & { status: EntryStatus }
}
export type Entry = Revision & Times & {
  personId: number; status: EntryStatus; arrival: LocationVerdict; departure: LocationVerdict | null
  history: Decision[]
}
export type ReceiptPointer = Pick<Entry, 'id' | 'personId' | 'start' | 'end'>
export type ClockInput = {
  kind: 'in' | 'out' | 'restart'
  /** Last record shown by the clock, or null for the first arrival. Never synthesize this. */
  expected: Revision | null
  code?: string
  position: PositionSample
}
export type ReviewInput = Revision & {
  personId: number; decision: 'approve' | 'void'; reason: string
  /** Explicit UTC instants, ISO with milliseconds and Z. Omit to keep stored times. */
  start?: string; end?: string
}
export type DutyPlan = {
  personId: number; effective: string; dailyMinutes: number
  weekdays: number[] // Saturday = 0, Friday = 6
}
export type PlanInput = DutyPlan & { expected: Revision | null }
export type FenceInput = { fence: Fence | null; expected: Revision | null }
export type MonthInput = {
  jy: number; jm: number; through?: string // inclusive Gregorian Tehran day, defaults to earlier of today / month's end
  personId?: number // manager may select one person; ordinary staff always see themselves
}
/** Inclusive Gregorian Tehran dates for opening the queue from a personal report. */
export type AttendanceQueueScope = { personId: number; from: string; through: string }
export type AttendanceResult<T> = { ok: true; data: T } | { ok: false; error: string; issue?: 'cashier-code' }
