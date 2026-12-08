import { JALALI_MONTHS, toJalali } from '@/lib/jalali'
import { toFaDigits } from '@/lib/persian'
import { tehranDate } from '@/lib/tehran'
import { taskDeadlineState } from '@/modules/team/deadline'
import { isTaskShift, TASK_POINTS_MAX, TASK_SHIFTS, validTaskPoints, type TaskShift } from '@/modules/team/limits'
import type { MarkVM, NoteKind, NoteVM, PersonVM, TasksBoard } from '@/modules/team/notes'
import { VOLUNTEER_TASK_LABEL } from '@/modules/team/taskLabels'
import type { NoteInput } from './actions'

export type TaskMode = 'individual' | 'race'
export type BoardTypeFilter = 'all' | 'individual' | 'race' | 'note'
export type BoardStatusFilter = 'all' | 'open' | 'done' | 'overdue' | 'archived'
export type BoardSort = 'recent' | 'deadline'

export interface MonthlyRankEntry {
  personId: number
  points: number
  completed: number
}

export type TaskNoteVM = NoteVM & {
  mode?: TaskMode
  points?: number
}

export type TaskPersonVM = PersonVM & {
  shifts?: string[]
}

export type TaskBoardVM = Omit<TasksBoard, 'notes' | 'people'> & {
  notes: TaskNoteVM[]
  people: TaskPersonVM[]
  monthlyRanking?: MonthlyRankEntry[]
}

export type TaskNoteInput = NoteInput & {
  mode?: TaskMode
  points?: number
}

export const SHIFT_LABELS: Record<TaskShift, string> = {
  morning: 'صبح',
  evening: 'عصر',
  night: 'شب',
}

export const DEFAULT_TASK_POINTS = 1
export const POINT_PRESETS = [0, 1, 2, 5, 10] as const

export const ALL_SHIFTS: readonly TaskShift[] = TASK_SHIFTS

/** Keep only valid shift IDs from the contract; never guess shift from job title. */
export function normalizeShifts(shifts?: readonly string[] | null): TaskShift[] {
  if (!Array.isArray(shifts)) return []
  const seen = new Set<TaskShift>()
  for (const s of shifts) {
    if (isTaskShift(s)) seen.add(s)
  }
  return TASK_SHIFTS.filter((s) => seen.has(s))
}

/** Unique non-empty real job titles across staff, sorted in Persian order. */
export function uniqueRoles(people: readonly TaskPersonVM[]): string[] {
  const roles = new Set<string>()
  for (const p of people) {
    const title = p.title?.trim() ?? ''
    if (title) roles.add(title)
  }
  return [...roles].sort((a, b) => a.localeCompare(b, 'fa'))
}

export function duplicateNameLabels(people: readonly TaskPersonVM[]) {
  const counts = new Map<string, number>()
  for (const person of people) {
    const name = normalizeSearch(person.name)
    counts.set(name, (counts.get(name) ?? 0) + 1)
  }
  return new Map(people.flatMap((person) => {
    if ((counts.get(normalizeSearch(person.name)) ?? 0) < 2) return []
    return [[person.id, person.username ? `@${person.username}` : `حساب ${toFaDigits(person.id)}`] as const]
  }))
}

/** Normalize Arabic/Persian characters, alef variants, ZWNJ and digits for tolerant search & matching. */
export function normalizeSearch(value: string): string {
  return value
    .replace(/[\u064A\u06CC]/g, 'ی')
    .replace(/[\u0643\u06A9]/g, 'ک')
    .replace(/[آأإ]/g, 'ا')
    .replace(/\u200c/g, ' ')
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/\s+/g, ' ')
    .trim()
    .toLocaleLowerCase('fa')
}

/** Parse a user-entered points string (Persian or Latin digits) into an integer 0..1000, or null. */
export function parsePointsInput(raw: string): number | null {
  const ascii = raw
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .trim()
  if (!ascii || !/^\d+$/.test(ascii)) return null
  const value = Number(ascii)
  return validTaskPoints(value) ? value : null
}

export function noteModeOf(note: Pick<TaskNoteVM, 'kind' | 'mode'>): TaskMode {
  return note.kind === 'task' && note.mode === 'race' ? 'race' : 'individual'
}

/** Legacy tasks without points default to 0; notes are always 0. */
export function notePointsOf(note: Pick<TaskNoteVM, 'kind' | 'points'>): number {
  if (note.kind !== 'task') return 0
  return validTaskPoints(note.points) ? note.points : 0
}

export function clampPoints(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_TASK_POINTS
  return Math.max(0, Math.min(TASK_POINTS_MAX, Math.round(value)))
}

export interface AudienceSelection {
  everyone: boolean
  roles: readonly string[]
  shifts: readonly TaskShift[]
  manualIds: readonly number[]
  excludedIds: readonly number[]
}

export interface ResolvedAudience {
  hasGroupFilter: boolean
  matchedByFilter: TaskPersonVM[]
  recipients: TaskPersonVM[]
  recipientIds: number[]
}

/**
 * Resolve actual recipients before sending.
 * - `everyone` (with no group filter): start with all active teammates (`others`).
 * - Role and/or shift filters: intersection of selected roles (real `title`) and shifts (`shifts`),
 *   adjusted by any manual exclusions/additions, always converted to explicit IDs on submit.
 * - Pure manual mode: only `manualIds` present in `others`.
 */
export function resolveAudience(others: readonly TaskPersonVM[], selection: AudienceSelection): ResolvedAudience {
  const roleSet = new Set(selection.roles.map((r) => r.trim()).filter(Boolean))
  const shiftSet = new Set(selection.shifts.filter(isTaskShift))
  const hasGroupFilter = roleSet.size > 0 || shiftSet.size > 0

  const matchedByFilter = selection.everyone && !hasGroupFilter ? [...others] : hasGroupFilter
    ? others.filter((p) => {
        const matchesRole = roleSet.size === 0 || roleSet.has(p.title.trim())
        const personShifts = normalizeShifts(p.shifts)
        const matchesShift = shiftSet.size === 0 || personShifts.some((s) => shiftSet.has(s))
        return matchesRole && matchesShift
      })
    : []

  const excluded = new Set(selection.excludedIds)
  const manual = new Set(selection.manualIds)
  const matchedIds = new Set(matchedByFilter.map((p) => p.id))

  const recipients = others.filter((p) => (matchedIds.has(p.id) && !excluded.has(p.id)) || manual.has(p.id))
  return {
    hasGroupFilter,
    matchedByFilter,
    recipients,
    recipientIds: recipients.map((p) => p.id),
  }
}

/** Keep individual choices when a role or shift changes. */
export function toggleAudienceRecipient(
  selection: AudienceSelection, id: number, selected: boolean, matched: boolean,
): AudienceSelection {
  const manualIds = selection.manualIds.filter((person) => person !== id)
  const excludedIds = selection.excludedIds.filter((person) => person !== id)
  if (selected) excludedIds.push(id)
  else if (!matched) manualIds.push(id)
  return { ...selection, manualIds, excludedIds }
}

export function recipientsOfNote(note: TaskNoteVM, allPeople: readonly TaskPersonVM[], byId: Map<number, TaskPersonVM>): TaskPersonVM[] {
  if (note.everyone) return allPeople.filter((p) => p.id !== note.authorId)
  return note.people.map((id) => byId.get(id)).filter((p): p is TaskPersonVM => Boolean(p))
}

export interface RaceWinner {
  id: number | null
  name: string
  person: TaskPersonVM | null
  doneAt: string | null
}

/**
 * Authoritative race winner for the current round:
 * prefers server-resolved `note.winnerId` / `note.winnerName` (covers deactivated winners too),
 * falling back to the earliest completed mark among recipients.
 */
export function findRaceWinner(
  note: TaskNoteVM,
  recipients: readonly TaskPersonVM[],
  markOf: Map<string, MarkVM>,
  byId?: Map<number, TaskPersonVM>,
): RaceWinner | null {
  if (noteModeOf(note) !== 'race') return null
  if (note.winnerId) {
    const person = byId?.get(note.winnerId) ?? recipients.find((p) => p.id === note.winnerId) ?? null
    const mark = markOf.get(`${note.id}:${note.winnerId}`)
    return {
      id: note.winnerId,
      name: person?.name ?? note.winnerName ?? 'همکار پیشین',
      person,
      doneAt: mark?.doneAt ?? null,
    }
  }
  if (note.winnerName) return { id: null, name: note.winnerName, person: null, doneAt: null }
  let winner: RaceWinner | null = null
  for (const person of recipients) {
    const mark = markOf.get(`${note.id}:${person.id}`)
    if (!mark?.doneAt) continue
    if (!winner || !winner.doneAt || mark.doneAt.localeCompare(winner.doneAt) < 0) {
      winner = { id: person.id, name: person.name, person, doneAt: mark.doneAt }
    }
  }
  return winner
}

export function boardStatusOf(
  note: TaskNoteVM,
  recipients: readonly TaskPersonVM[],
  markOf: Map<string, MarkVM>,
  byId?: Map<number, TaskPersonVM>,
): 'open' | 'done' {
  if (noteModeOf(note) === 'race') {
    return findRaceWinner(note, recipients, markOf, byId) ? 'done' : 'open'
  }
  if (!recipients.length) return 'open'
  const doneCount = recipients.filter((p) => Boolean(markOf.get(`${note.id}:${p.id}`)?.doneAt)).length
  return doneCount === recipients.length ? 'done' : 'open'
}

export interface BoardFilters {
  search: string
  type: BoardTypeFilter
  status: BoardStatusFilter
  role: string
  shift: 'all' | TaskShift
  person: 'all' | number
  asOf?: number
  sort?: BoardSort
}

export function filterBoardNotes(
  notes: readonly TaskNoteVM[],
  allPeople: readonly TaskPersonVM[],
  byId: Map<number, TaskPersonVM>,
  markOf: Map<string, MarkVM>,
  filters: BoardFilters,
): TaskNoteVM[] {
  const query = normalizeSearch(filters.search)
  const shown = notes.filter((note) => {
    const archived = note.active === false
    if (archived !== (filters.status === 'archived')) return false
    const mode = noteModeOf(note)
    if (filters.type === 'note' && note.kind !== 'note') return false
    if (filters.type === 'individual' && !(note.kind === 'task' && mode === 'individual')) return false
    if (filters.type === 'race' && !(note.kind === 'task' && mode === 'race')) return false

    const to = recipientsOfNote(note, allPeople, byId)
    if ((filters.status === 'open' || filters.status === 'done') && boardStatusOf(note, to, markOf, byId) !== filters.status) return false
    if (filters.status === 'overdue' && (boardStatusOf(note, to, markOf, byId) !== 'open' ||
        taskDeadlineState(note.deadlineAt ?? null, filters.asOf ?? NaN) !== 'overdue')) return false
    const hasAudienceFilter = filters.person !== 'all' || filters.role !== 'all' || filters.shift !== 'all'
    if (hasAudienceFilter && !to.some((person) =>
      (filters.person === 'all' || person.id === filters.person) &&
      (filters.role === 'all' || person.title.trim() === filters.role) &&
      (filters.shift === 'all' || normalizeShifts(person.shifts).some((shift) => shift === filters.shift)),
    )) return false

    if (query) {
      const winner = findRaceWinner(note, to, markOf, byId)
      const haystack = normalizeSearch(
        [note.text, note.detail, note.author, winner?.name ?? '', ...to.map((p) => `${p.name} ${p.title}`)].join(' '),
      )
      if (!haystack.includes(query)) return false
    }

    return true
  })
  if (filters.sort !== 'deadline') return shown
  const deadlines = new Map<number, number>()
  for (const note of shown) {
    if (note.deadlineAt == null || note.active === false) continue
    const to = recipientsOfNote(note, allPeople, byId)
    if (boardStatusOf(note, to, markOf, byId) === 'open') deadlines.set(note.id, note.deadlineAt)
  }
  return shown.sort((a, b) => (deadlines.get(a.id) ?? Number.MAX_SAFE_INTEGER) - (deadlines.get(b.id) ?? Number.MAX_SAFE_INTEGER))
}

export interface RankedPerson {
  person: TaskPersonVM
  points: number
  completed: number
  rank: number
  tied: boolean
}

/**
 * Current Jalali month ranking:
 * - Sorted highest to lowest points, then completed tasks, then Persian name.
 * - Always includes zero-point active staff.
 * - Equal points receive the exact same rank (standard competition ranking: 1, 1, 3) and `tied: true`.
 */
export function buildMonthlyRanking(people: readonly TaskPersonVM[], ranking?: readonly MonthlyRankEntry[]): RankedPerson[] {
  const byPerson = new Map<number, { points: number; completed: number }>()
  for (const row of ranking ?? []) {
    byPerson.set(row.personId, {
      points: Number.isFinite(row.points) && row.points > 0 ? Math.trunc(row.points) : 0,
      completed: Number.isFinite(row.completed) && row.completed > 0 ? Math.trunc(row.completed) : 0,
    })
  }

  const merged = people.map((person) => {
    const stat = byPerson.get(person.id)
    return {
      person,
      points: stat?.points ?? 0,
      completed: stat?.completed ?? 0,
    }
  })

  merged.sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points
    if (b.completed !== a.completed) return b.completed - a.completed
    return a.person.name.localeCompare(b.person.name, 'fa')
  })

  const pointCounts = new Map<number, number>()
  for (const item of merged) {
    pointCounts.set(item.points, (pointCounts.get(item.points) ?? 0) + 1)
  }

  let currentRank = 0
  let previousPoints: number | null = null
  return merged.map((item, index) => {
    if (previousPoints === null || item.points !== previousPoints) {
      currentRank = index + 1
      previousPoints = item.points
    }
    return {
      ...item,
      rank: currentRank,
      tied: (pointCounts.get(item.points) ?? 0) > 1,
    }
  })
}

/** Current Jalali month & year in Tehran time, e.g. «آذر ۱۴۰۵». */
export function currentJalaliMonthLabel(now: Date = new Date()): string {
  const { jy, jm } = toJalali(tehranDate(now))
  return `${JALALI_MONTHS[jm - 1]} ${toFaDigits(String(jy))}`
}

export function noteKindLabel(kind: NoteKind, mode: TaskMode): string {
  if (kind === 'note') return 'یادداشت'
  return mode === 'race' ? VOLUNTEER_TASK_LABEL : 'کار فردی'
}
