import { describe, expect, it } from 'vitest'
import { faShort, openState, shiftEnd, tehranNow, toClock, toMin, weekLines } from '@/modules/counter/rooms/settings/hours'
import { WEEK, type Day, type Shift } from '@/modules/counter/rooms/settings/week'

const week = (o: Partial<Record<Day, Shift[]>>) => Object.fromEntries(WEEK.map((d) => [d, o[d] ?? []])) as Record<Day, Shift[]>
const day = { opens: '09:00', closes: '23:00' }

describe('the café week, in numbers', () => {
  it('reads and writes the clock, midnight included', () => {
    expect(toMin('09:30')).toBe(570)
    expect(toClock(570)).toBe('09:30')
    expect(toClock(1440)).toBe('00:00')
    expect(shiftEnd({ opens: '18:00', closes: '00:00' })).toBe(1440)
    expect(shiftEnd({ opens: '18:00', closes: '02:00' })).toBe(1560)
    expect(faShort('09:00')).toBe('۹')
    expect(faShort('17:30')).toBe('۱۷:۳۰')
  })

  it('writes the week the way the site reads it: equal days in one line', () => {
    const w = week({ Saturday: [day], Sunday: [day], Monday: [day], Tuesday: [day], Wednesday: [day], Thursday: [{ opens: '09:00', closes: '13:00' }, { opens: '17:00', closes: '23:00' }] })
    expect(weekLines(w)).toEqual([
      { label: 'شنبه تا چهارشنبه', text: '۰۹:۰۰ تا ۲۳:۰۰' },
      { label: 'پنجشنبه', text: '۰۹:۰۰ تا ۱۳:۰۰ و ۱۷:۰۰ تا ۲۳:۰۰' },
      { label: 'جمعه', text: 'تعطیل' },
    ])
  })

  it('knows when the café is open now, and when it opens next', () => {
    const w = week({ Wednesday: [{ opens: '09:00', closes: '13:00' }, { opens: '17:00', closes: '02:00' }] })
    expect(openState(w, 'Wednesday', 8 * 60)).toEqual({ open: false, from: '09:00' })
    expect(openState(w, 'Wednesday', 10 * 60)).toEqual({ open: true, until: '13:00' })
    expect(openState(w, 'Wednesday', 15 * 60)).toEqual({ open: false, from: '17:00' })
    expect(openState(w, 'Wednesday', 23 * 60)).toEqual({ open: true, until: '02:00' })
    // last night's shift runs past midnight into Thursday
    expect(openState(w, 'Thursday', 60)).toEqual({ open: true, until: '02:00' })
    expect(openState(w, 'Thursday', 3 * 60)).toEqual({ open: false, from: null })
  })

  it('tells the day and minute in Tehran, whatever the machine', () => {
    // 2026-10-28 05:00 UTC is a Wednesday, 08:30 in Tehran
    expect(tehranNow(new Date('2026-10-28T05:00:00Z'))).toEqual({ day: 'Wednesday', min: 8 * 60 + 30 })
  })
})
