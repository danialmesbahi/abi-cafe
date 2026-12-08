import { expect, test } from 'vitest'
import { coveragePlan, type Need } from '../../src/modules/shifts/coverage'
import type { ShiftBoard } from '../../src/modules/shifts/contract'

const saturday = '2026-12-05'
const sunday = '2026-12-06'
const at = (time: string) => saturday + 'T' + time
const span = (from: string, until: string) => ({ start: at(from), end: at(until) })
const barista = 'باریستا'
const floor = 'سالن‌دار'

function boardWith(needs: Need[], day = saturday): ShiftBoard {
  return {
    meId: 1,
    canManage: true,
    period: 'day',
    days: [day],
    needs,
    people: [
      { id: 1, name: 'آوا', title: barista },
      { id: 2, name: 'نوید', title: ' ' + barista + ' ' },
      { id: 3, name: 'باران', title: floor },
      { id: 4, name: 'علی', title: 'صندوق‌دار' },
    ],
    shifts: [],
    absences: [],
    minutes: [],
  }
}

test('coverage accounts for each role independently and identifies who is unavailable during a shortage', () => {
  const board = boardWith([
    { id: 1, role: barista, from: '08:00', until: '12:00', weekdays: 1, count: 2 },
    { id: 2, role: floor, from: '09:00', until: '10:00', weekdays: 1, count: 1 },
    { id: 3, role: floor, from: '10:00', until: '12:00', weekdays: 1, count: 1 },
  ])
  board.shifts = [
    { id: 1, personId: 1, revision: 1, segments: [span('08:00', '12:00')] },
    { id: 2, personId: 3, revision: 1, segments: [span('09:00', '12:00')] },
  ]
  board.absences = [
    { id: 1, personId: 2, revision: 1, ...span('09:00', '11:00'), reason: 'دانشگاه', rejection: null },
    { id: 2, personId: 3, revision: 1, ...span('09:30', '10:30'), reason: 'قرار', rejection: {
      reason: 'هماهنگ شد', byName: 'مدیر', at: '2026-12-04T07:00:00Z', shiftId: 2, segments: [span('09:00', '12:00')],
    } },
    { id: 3, personId: 4, revision: 1, ...span('08:30', '10:00'), reason: 'مرخصی', rejection: null },
  ]

  const plan = coveragePlan(board, at('00:00'))
  expect(plan.hasDayNeeds).toBe(true)
  expect(plan.bands.filter(band => band.role === barista)).toEqual([
    { ...span('08:00', '09:00'), role: barista, required: 2, scheduled: 1, suggested: 1, missing: 0, unavailable: [] },
    { ...span('09:00', '11:00'), role: barista, required: 2, scheduled: 1, suggested: 0, missing: 1, unavailable: [2] },
    { ...span('11:00', '12:00'), role: barista, required: 2, scheduled: 1, suggested: 1, missing: 0, unavailable: [] },
  ])
  expect(plan.bands.filter(band => band.role === floor)).toEqual([
    { ...span('09:00', '12:00'), role: floor, required: 1, scheduled: 1, suggested: 0, missing: 0, unavailable: [] },
  ])
  expect(plan.proposals).toEqual([
    { ...span('08:00', '09:00'), role: barista, personId: 2 },
    { ...span('11:00', '12:00'), role: barista, personId: 2 },
  ])
  expect(plan.gaps).toEqual([{ ...span('09:00', '11:00'), role: barista, count: 1 }])
})

test('yesterday’s overnight rule carries into today, but a fully elapsed window still counts as a rule for today', () => {
  const overnight: Need = { id: 1, role: floor, from: '22:00', until: '02:00', weekdays: 1 << 6, count: 1 }
  const board = boardWith([overnight])
  const plan = coveragePlan(board, at('01:00'))
  expect(plan.hasDayNeeds).toBe(true)
  expect(plan.bands).toEqual([
    { ...span('01:00', '02:00'), role: floor, required: 1, scheduled: 0, suggested: 1, missing: 0, unavailable: [] },
  ])

  const elapsed = coveragePlan(board, at('02:00'))
  expect(elapsed.hasDayNeeds).toBe(true)
  expect(elapsed.bands).toEqual([])
  expect(elapsed.proposals).toEqual([])
  expect(elapsed.gaps).toEqual([])

  const noRule = coveragePlan(boardWith([overnight], sunday), sunday + 'T00:00')
  expect(noRule.hasDayNeeds).toBe(false)
  expect(noRule.bands).toEqual([])
})
