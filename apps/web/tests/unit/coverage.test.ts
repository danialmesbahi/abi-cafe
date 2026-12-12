import { expect, test } from 'vitest'
import { coveragePlan, selectedCoverage, type Need } from '../../src/modules/shifts/coverage'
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

test('suggests one colleague across a full window when a shorter assignment would cause a handoff', () => {
  const board = boardWith([{ id: 1, role: barista, from: '08:00', until: '12:00', weekdays: 1, count: 1 }])
  board.absences = [{ id: 1, personId: 1, revision: 1, ...span('10:00', '12:00'), reason: 'دانشگاه', rejection: null }]
  board.minutes = [{ personId: 2, day: saturday, minutes: 60 }]

  const plan = coveragePlan(board, at('00:00'))
  expect(plan.proposals).toEqual([{ ...span('08:00', '12:00'), personId: 2, role: barista }])
  expect(plan.gaps).toEqual([])
})

test('counts equivalent role spellings together while keeping different job titles separate', () => {
  const board = boardWith([
    { id: 1, role: 'سالن دار', from: '08:00', until: '12:00', weekdays: 1, count: 1 },
    { id: 2, role: 'سالن‌دار', from: '08:00', until: '12:00', weekdays: 1, count: 2 },
    { id: 3, role: 'barista', from: '09:00', until: '10:00', weekdays: 1, count: 2 },
    { id: 4, role: 'باریستا', from: '09:00', until: '10:00', weekdays: 1, count: 1 },
  ])
  board.people = [
    { id: 1, name: 'آوا', title: 'سالن‌دار' },
    { id: 2, name: 'نوید', title: 'سالن   دار' },
    { id: 3, name: 'باران', title: ' BARISTA ' },
    { id: 4, name: 'علی', title: 'Barista صبح' },
    { id: 5, name: 'آرش', title: 'باريستا' },
  ]
  board.shifts = [{ id: 1, personId: 1, revision: 1, segments: [span('08:00', '12:00')] }]

  const plan = coveragePlan(board, at('00:00'))
  expect(plan.proposals).toEqual([
    { ...span('08:00', '12:00'), role: 'سالن دار', personId: 2 },
    { ...span('09:00', '10:00'), role: 'barista', personId: 3 },
    { ...span('09:00', '10:00'), role: 'باریستا', personId: 5 },
  ])
  expect(plan.bands).toMatchObject([
    { role: 'سالن دار', required: 2, scheduled: 1, suggested: 1, missing: 0 },
    { role: 'barista', required: 2, scheduled: 0, suggested: 1, missing: 1 },
    { role: 'باریستا', required: 1, scheduled: 0, suggested: 1, missing: 0 },
  ])
  expect(plan.gaps).toEqual([{ ...span('09:00', '10:00'), role: 'barista', count: 1 }])
})

test('keeps scheduled coverage and splits a merged band at the selected proposal boundary', () => {
  const board = boardWith([{ id: 1, role: barista, from: '08:00', until: '12:00', weekdays: 1, count: 2 }])
  board.shifts = [
    { id: 1, personId: 1, revision: 1, segments: [span('08:00', '10:00')] },
    { id: 2, personId: 2, revision: 1, segments: [span('10:00', '12:00')] },
  ]
  const plan = coveragePlan(board, at('00:00'))
  const covered = { ...span('08:00', '12:00'), role: barista, required: 2, scheduled: 1, suggested: 1, missing: 0, unavailable: [] }
  expect(plan.bands).toEqual([covered])
  expect(selectedCoverage(plan.bands, plan.proposals.slice(0, 1))).toEqual([
    { ...covered, ...span('08:00', '10:00') },
    { ...covered, ...span('10:00', '12:00'), suggested: 0, missing: 1 },
  ])
  expect(selectedCoverage(plan.bands, [])).toEqual([{ ...covered, suggested: 0, missing: 1 }])
  expect(plan.bands).toEqual([covered])
})

test('keeps the longest available continuing colleague when staffing demand falls', () => {
  const board = boardWith([
    { id: 1, role: barista, from: '08:00', until: '10:00', weekdays: 1, count: 2 },
    { id: 2, role: barista, from: '10:00', until: '12:00', weekdays: 1, count: 1 },
  ])
  board.absences = [{ id: 1, personId: 1, revision: 1, ...span('11:00', '12:00'), reason: 'دانشگاه', rejection: null }]

  const plan = coveragePlan(board, at('00:00'))
  expect(plan.proposals).toEqual([
    { ...span('08:00', '12:00'), personId: 2, role: barista },
    { ...span('08:00', '10:00'), personId: 1, role: barista },
  ])
  expect(plan.gaps).toEqual([])
})

test('keeps an eligible proposal underway when another colleague later becomes available', () => {
  const board = boardWith([{ id: 1, role: barista, from: '08:00', until: '12:00', weekdays: 1, count: 1 }])
  board.absences = [
    { id: 1, personId: 1, revision: 1, ...span('10:00', '12:00'), reason: 'دانشگاه', rejection: null },
    { id: 2, personId: 2, revision: 1, ...span('08:00', '09:00'), reason: 'قول قبلی', rejection: null },
  ]

  const plan = coveragePlan(board, at('00:00'))
  expect(plan.proposals).toEqual([
    { ...span('08:00', '10:00'), personId: 1, role: barista },
    { ...span('10:00', '12:00'), personId: 2, role: barista },
  ])
  expect(plan.gaps).toEqual([])
})

test('compares separately staffed windows using load when continuous availability ties', () => {
  const board = boardWith([
    { id: 1, role: barista, from: '08:00', until: '11:00', weekdays: 1, count: 1 },
    { id: 2, role: barista, from: '12:00', until: '13:00', weekdays: 1, count: 1 },
  ])
  board.people.push({ id: 5, name: 'آرش', title: barista })
  board.shifts = [{ id: 1, personId: 5, revision: 1, segments: [span('09:00', '10:00')] }]
  board.absences = [{ id: 1, personId: 1, revision: 1, ...span('09:00', '09:30'), reason: 'دانشگاه', rejection: null }]
  board.minutes = [{ personId: 5, day: saturday, minutes: 60 }]

  const plan = coveragePlan(board, at('00:00'))
  expect(plan.proposals).toEqual([
    { ...span('08:00', '09:00'), personId: 1, role: barista },
    { ...span('10:00', '11:00'), personId: 2, role: barista },
    { ...span('12:00', '13:00'), personId: 1, role: barista },
  ])
  expect(plan.gaps).toEqual([])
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

test('ends an overnight suggestion at midnight and evaluates the next day separately', () => {
  const board = boardWith([{ id: 1, role: barista, from: '22:00', until: '02:00', weekdays: 1, count: 1 }])
  board.period = 'week'
  board.days.push(sunday)
  board.absences = [{ id: 1, personId: 1, revision: 1, start: sunday + 'T00:00', end: sunday + 'T02:00',
    reason: 'قول قبلی', rejection: null }]

  const plan = coveragePlan(board, at('00:00'))
  expect(plan.proposals).toEqual([
    { start: at('22:00'), end: sunday + 'T00:00', personId: 1, role: barista },
    { start: sunday + 'T00:00', end: sunday + 'T02:00', personId: 2, role: barista },
  ])
  expect(coveragePlan({ ...board, absences: [] }, at('00:00')).proposals).toEqual(plan.proposals)
})
