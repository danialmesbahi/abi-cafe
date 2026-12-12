import { describe, expect, it } from 'vitest'
import { parseClock } from '../../src/modules/counter/rooms/shifts/clockInput'

describe('shift clock entry', () => {
  it.each([
    ['۸','08:00'], ['12','12:00'], ['٠','00:00'], ['۸۳۰','08:30'], ['١٢٣٠','12:30'],
    ['0830','08:30'], ['۰۸:۰۵','08:05'], ['8:5','08:05'], [' ۸.۳۰ ','08:30'], ['۸ ۳۰','08:30'],
  ])('normalizes %s', (input, expected) => expect(parseClock(input)).toBe(expected))

  it.each(['', '۲۴', '۸۶۰', '۱۲:۷۵', 'منفی ۸', '8:', '8a', '12345'])('rejects %s', input =>
    expect(parseClock(input)).toBeNull())
})
