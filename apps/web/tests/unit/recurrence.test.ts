import { expect, it } from 'vitest'
import { shiftOccurrences } from '@/modules/shifts/recurrence'

const first = '2026-12-07'
const shift = [
  { start: first + 'T18:00', end: first + 'T20:00' },
  { start: first + 'T23:30', end: '2026-12-08T00:30' },
]

it('keeps overnight ends and gaps when repeating every other day', () => {
  const dates = shiftOccurrences(shift, { unit: 'day', interval: 2, weekdays: [], until: '2026-12-12' })
  expect(dates.map(row => row.day)).toEqual(['2026-12-07', '2026-12-09', '2026-12-11'])
  expect(dates[1].segments).toEqual([
    { start: '2026-12-09T18:00', end: '2026-12-09T20:00' },
    { start: '2026-12-09T23:30', end: '2026-12-10T00:30' },
  ])
})

it('anchors alternate weeks to Saturday and includes the end date', () => {
  const dates = shiftOccurrences(shift, { unit: 'week', interval: 2, weekdays: [0, 2], until: '2026-12-21' })
  expect(dates.map(row => row.day)).toEqual(['2026-12-07', '2026-12-19', '2026-12-21'])
})

it('rejects empty or overlong recurrence selections', () => {
  expect(() => shiftOccurrences(shift, { unit: 'week', interval: 1, weekdays: [0], until: first })).toThrow()
  expect(() => shiftOccurrences(shift, { unit: 'day', interval: 0, weekdays: [], until: first })).toThrow()
  expect(() => shiftOccurrences(shift, { unit: 'day', interval: 1, weekdays: [], until: '2027-12-07' })).toThrow()
})
