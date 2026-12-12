import { describe, expect, it } from 'vitest'
import {
  isActionableForMe,
  itemModeOf,
  itemPointsOf,
  mergeServerForMe,
  partitionForMe,
  raceStateOf,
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

  it('partitions actionable items ahead of settled races while folding completed individual items', () => {
    const raceWonOther = makeItem({ id: 1, mode: 'race', winnerId: 11, winnerName: 'باران', doneAt: null })
    const openIndividual = makeItem({ id: 2, mode: 'individual', points: 2, doneAt: null })
    const openRace = makeItem({ id: 3, mode: 'race', points: 4, winnerId: null, doneAt: null })
    const doneIndividual = makeItem({ id: 4, mode: 'individual', points: 1, doneAt: '2026-12-02T07:30:00.000Z' })
    const readNote = makeItem({ id: 5, kind: 'note', doneAt: '2026-12-02T07:45:00.000Z' })

    const partitioned = partitionForMe([raceWonOther, openIndividual, openRace, doneIndividual, readNote], 10)
    expect(partitioned.openCount).toBe(2)
    expect(partitioned.hasOpenRace).toBe(true)
    expect(partitioned.visible.map((i) => i.id)).toEqual([2, 3, 1])
    expect(partitioned.doneIndividual.map((i) => i.id)).toEqual([4, 5])
  })

  it('preserves in-flight optimistic items during background server refreshes', () => {
    const server = [
      makeItem({ id: 10, mode: 'race', winnerId: null, doneAt: null }),
      makeItem({ id: 20, mode: 'race', winnerId: 11, winnerName: 'باران', doneAt: null }),
    ]
    const local = [
      makeItem({ id: 10, mode: 'race', winnerId: 10, winnerName: 'سارا', doneAt: '2026-12-02T09:00:00.000Z' }),
      makeItem({ id: 20, mode: 'race', winnerId: null, doneAt: null }),
    ]

    const merged = mergeServerForMe(server, local, new Set([10]))
    expect(merged[0]?.winnerId).toBe(10)
    expect(merged[0]?.doneAt).toBe('2026-12-02T09:00:00.000Z')
    expect(merged[1]?.winnerId).toBe(11)
    expect(merged[1]?.winnerName).toBe('باران')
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
