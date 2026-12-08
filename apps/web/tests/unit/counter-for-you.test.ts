import { describe, expect, it } from 'vitest'
import {
  employeeDeadline,
  isActionableForMe,
  itemKey,
  itemModeOf,
  itemPointsOf,
  partitionForMe,
  raceStateOf,
  retireConfirmedMarks,
  withConfirmedMarks,
} from '@/modules/counter/components/forYouLogic'
import { formatCurrentMonthLabel } from '@/modules/counter/components/MeTaskScore'
import {
  formatStaffShiftsSummary,
  normalizeStaffShifts,
  toggleStaffShift,
} from '@/modules/counter/components/StaffTaskShifts'
import type { ForMeItem } from '@/modules/team/notes'

function makeItem(overrides: Partial<ForMeItem> = {}): ForMeItem {
  return {
    id: 1,
    kind: 'task',
    text: 'تمیز کردن آسیاب',
    detail: '',
    everyone: false,
    people: [10, 11],
    daily: false,
    author: 'مدیر',
    authorId: 1,
    createdAt: '2026-12-02T08:00:00.000Z',
    seenAt: null,
    doneAt: null,
    ...overrides,
  }
}

describe('«برای تو» competitive & scored task logic', () => {
  it('resolves mode and points safely across legacy, scored, zero-point, and note items', () => {
    expect(itemModeOf(makeItem())).toBe('individual')
    expect(itemModeOf(makeItem({ mode: 'race' }))).toBe('race')
    expect(itemModeOf(makeItem({ kind: 'note', mode: 'race' }))).toBe('individual')

    // legacy task without points -> 0
    expect(itemPointsOf(makeItem({ points: undefined }))).toBe(0)
    expect(itemPointsOf(makeItem({ points: 0 }))).toBe(0)
    expect(itemPointsOf(makeItem({ points: 1 }))).toBe(1)
    expect(itemPointsOf(makeItem({ points: 1000 }))).toBe(1000)
    // invalid points rejected to 0
    expect(itemPointsOf(makeItem({ points: -3 }))).toBe(0)
    expect(itemPointsOf(makeItem({ points: 1001 }))).toBe(0)
    expect(itemPointsOf(makeItem({ points: 2.5 }))).toBe(0)
    // notes never carry points
    expect(itemPointsOf(makeItem({ kind: 'note', points: 5 }))).toBe(0)
  })

  it('computes open, won, and closed states for competitive tasks', () => {
    const openRace = makeItem({ mode: 'race', points: 5, winnerId: null, winnerName: null, doneAt: null })
    expect(raceStateOf(openRace, 10)).toBe('open')
    expect(isActionableForMe(openRace, 10)).toBe(true)

    const wonByMe = makeItem({
      mode: 'race',
      points: 5,
      winnerId: 10,
      winnerName: 'سارا',
      doneAt: '2026-12-02T08:05:00.000Z',
    })
    expect(raceStateOf(wonByMe, 10)).toBe('won')
    expect(isActionableForMe(wonByMe, 10)).toBe(false)

    const closedByTeammate = makeItem({
      mode: 'race',
      points: 5,
      winnerId: 11,
      winnerName: 'باران',
      doneAt: null,
    })
    expect(raceStateOf(closedByTeammate, 10)).toBe('closed')
    expect(isActionableForMe(closedByTeammate, 10)).toBe(false)
  })

  it('separates open work, unread notes, results, and recorded activity', () => {
    const raceWonOther = makeItem({ id: 1, mode: 'race', winnerId: 11, winnerName: 'باران', doneAt: null })
    const openIndividual = makeItem({ id: 2, mode: 'individual', points: 2, doneAt: null })
    const openRace = makeItem({ id: 3, mode: 'race', points: 4, winnerId: null, doneAt: null })
    const doneIndividual = makeItem({ id: 4, mode: 'individual', points: 1, doneAt: '2026-12-02T07:30:00.000Z' })
    const readNote = makeItem({ id: 5, kind: 'note', doneAt: '2026-12-02T07:45:00.000Z' })
    const unread = makeItem({ id: 6, kind: 'note' })

    const partitioned = partitionForMe([raceWonOther, openIndividual, openRace, doneIndividual, readNote, unread], 10)
    expect(partitioned.hasOpenRace).toBe(true)
    expect(partitioned.tasks.map((i) => i.id)).toEqual([2, 3])
    expect(partitioned.unread.map((i) => i.id)).toEqual([6])
    expect(partitioned.outcomes.map((i) => i.id)).toEqual([1])
    expect(partitioned.activity.map((i) => i.id)).toEqual([5, 4])
  })

  it('puts dated open tasks in deadline order while retaining late and undated work', () => {
    const today = '2026-12-02'
    const work = [
      makeItem({ id: 1 }),
      makeItem({ id: 2, dueDay: today, dueTime: '19:00', deadlineAt: Date.parse('2026-12-02T15:30Z') }),
      makeItem({ id: 3, dueDay: today, dueTime: '07:00', deadlineAt: Date.parse('2026-12-02T03:30Z') }),
      makeItem({ id: 4, daily: true, occurrence: '2026-12-01', dueTime: '10:00', deadlineAt: Date.parse('2026-12-01T06:30Z') }),
      makeItem({ id: 5, dueDay: today, dueTime: '11:30', deadlineAt: Date.parse('2026-12-02T08:00Z') }),
    ]
    expect(partitionForMe(work, 10, today).tasks.map((item) => item.id)).toEqual([3, 5, 2, 1, 4])
    expect(isActionableForMe(work[2], 10)).toBe(true)
  })

  it('classifies settled work only from a saved timestamp, with an exclusive cutoff', () => {
    const today = '2026-12-02'
    const cutoff = Date.parse('2026-12-02T08:00Z')
    const item = makeItem({ dueDay: today, dueTime: '11:30', deadlineAt: cutoff })
    expect(employeeDeadline(item, cutoff - 1, today, null, false)).toMatchObject({
      label: expect.stringContaining('۱۱:۳۰'), state: 'upcoming',
    })
    expect(employeeDeadline(item, cutoff, today, null, false)?.state).toBe('overdue')
    expect(employeeDeadline(item, cutoff, today, null, true)?.state).toBe('none')
    expect(employeeDeadline(item, cutoff, today, 'unknown', true)?.state).toBe('none')
    expect(employeeDeadline(item, cutoff + 60_000, today, '2026-12-02T07:59:59Z', true)?.state).toBe('on-time')
    expect(employeeDeadline(item, cutoff - 1, today, '2026-12-02T08:00:00Z', true)?.state).toBe('late')
    expect(employeeDeadline({ ...item, kind: 'note' }, cutoff, today, null, false)).toBeNull()
  })

  it('distinguishes a stale daily label from the next eligible Tehran occurrence', () => {
    const today = '2026-12-02'
    const stale = makeItem({
      daily: true, occurrence: '2026-12-01', dueTime: '07:00',
      deadlineAt: Date.parse('2026-12-01T03:30Z'),
    })
    const hourAfterMidnight = Date.parse('2026-12-01T21:30Z')
    expect(employeeDeadline(stale, hourAfterMidnight, today, null, false)).toEqual({
      label: 'از نوبت بعد، تا ساعت ۰۷:۰۰', state: 'none',
    })
    const fresh = { ...stale, occurrence: today, deadlineAt: Date.parse('2026-12-02T03:30Z') }
    expect(employeeDeadline(fresh, hourAfterMidnight, today, null, false)).toEqual({
      label: 'هر روز تا ساعت ۰۷:۰۰', state: 'upcoming',
    })
  })

  it('keeps a confirmed win until the server catches up, scoped to a single occurrence', () => {
    const first = makeItem({ id: 10, mode: 'race', occurrence: '2026-12-02', winnerId: null, doneAt: null })
    const doneAt = '2026-12-02T09:00:00.000Z'
    const won = { winnerId: 10, winnerName: 'سارا', doneAt, seenAt: doneAt }
    const marks = new Map([[itemKey(first), won]])
    const next = { ...first, occurrence: '2026-12-03' }
    const latest = { ...first, ...won }

    expect(withConfirmedMarks([first], new Map())).toEqual([first])
    expect(withConfirmedMarks([first], marks)).toEqual([latest])
    expect(retireConfirmedMarks([first], marks)).toBe(marks)
    expect(retireConfirmedMarks([latest], marks).size).toBe(0)
    expect(withConfirmedMarks([next], marks)).toEqual([next])
    expect(retireConfirmedMarks([next], marks).size).toBe(0)
  })
})

describe('staff task shifts & profile month helpers', () => {
  it('normalizes explicit shifts in morning → evening → night order and ignores unknown values', () => {
    expect(normalizeStaffShifts(['night', 'morning', 'noon', 'morning'])).toEqual(['morning', 'night'])
    expect(normalizeStaffShifts(null)).toEqual([])
    expect(toggleStaffShift(['morning'], 'evening')).toEqual(['morning', 'evening'])
    expect(toggleStaffShift(['morning', 'evening'], 'morning')).toEqual(['evening'])
    expect(formatStaffShiftsSummary(['evening', 'morning'])).toBe('شیفت صبح، عصر')
    expect(formatStaffShiftsSummary([])).toBe('')
  })

  it('formats current Tehran Jalali month with Persian digits', () => {
    // 2026-12-02 is 11 Azar 1405 in Tehran
    const label = formatCurrentMonthLabel(new Date('2026-12-02T12:00:00+03:30'))
    expect(label).toBe('آذر ۱۴۰۵')
  })
})
