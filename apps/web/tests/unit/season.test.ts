import { describe, expect, it } from 'vitest'
import { addMonths, fromJalali, jalaliMonthLength, monthsRange, toJalali } from '@/lib/jalali'
import { offSeason, seasonAutoLabel, seasonClosesAt, seasonPhase, seasonTheme, seasonThemeName, timeLeft, toSeasonVM } from '@/modules/menu/season'

describe('Jalali calendar', () => {
  it('knows Nowruz and today', () => {
    expect(toJalali('2024-03-20')).toEqual({ jy: 1403, jm: 1, jd: 1 })
    expect(toJalali('2025-03-21')).toEqual({ jy: 1404, jm: 1, jd: 1 })
    expect(fromJalali({ jy: 1405, jm: 7, jd: 12 })).toBe('2026-10-04')
  })

  it('agrees with the browser calendar for two whole years, both ways', () => {
    const fmt = new Intl.DateTimeFormat('en-u-ca-persian-nu-latn', { year: 'numeric', month: 'numeric', day: 'numeric', timeZone: 'UTC' })
    for (let t = Date.UTC(2025, 0, 1); t < Date.UTC(2027, 0, 1); t += 864e5) {
      const iso = new Date(t).toISOString().slice(0, 10)
      const parts = Object.fromEntries(fmt.formatToParts(new Date(t)).map((p) => [p.type, p.value]))
      const want = { jy: Number(parts.year), jm: Number(parts.month), jd: Number(parts.day) }
      expect(toJalali(iso)).toEqual(want)
      expect(fromJalali(want)).toBe(iso)
    }
  })

  it('month lengths, leap Esfand and month arithmetic', () => {
    expect(jalaliMonthLength(1405, 4)).toBe(31)
    expect(jalaliMonthLength(1405, 8)).toBe(30)
    expect(jalaliMonthLength(1403, 12)).toBe(30) // 1403 is a leap year
    expect(jalaliMonthLength(1404, 12)).toBe(29)
    expect(addMonths(1405, 11, 3)).toEqual({ jy: 1406, jm: 2 })
    expect(addMonths(1405, 1, -1)).toEqual({ jy: 1404, jm: 12 })
    expect(monthsRange(1405, 4)).toEqual({ start: '2026-06-22', end: '2026-07-22' })
  })
})

describe('seasonal items', () => {
  const tir = { seasonal: true, ...{ seasonStart: '2026-06-22', seasonEnd: '2026-07-22' } }

  it('is off the menu before its first day and after its last', () => {
    expect(seasonPhase(tir, '2026-06-21')).toBe('soon')
    expect(seasonPhase(tir, '2026-06-22')).toBe('live')
    expect(seasonPhase(tir, '2026-07-22')).toBe('live')
    expect(seasonPhase(tir, '2026-07-23')).toBe('over')
    expect(offSeason(tir, '2026-07-23')).toBe(true)
    expect(seasonPhase({ seasonal: false, seasonStart: '2026-06-22', seasonEnd: '2026-07-22' }, '2030-01-01')).toBe('none')
  })

  it('names its season the way the café says it', () => {
    expect(seasonAutoLabel('2026-06-22', '2026-07-22')).toBe('فقط تیر‌ماه')
    const summer = monthsRange(1405, 4, 3)
    expect(seasonAutoLabel(summer.start, summer.end)).toBe('فقط تابستان')
    const two = monthsRange(1405, 5, 2)
    expect(seasonAutoLabel(two.start, two.end)).toBe('فقط از مرداد تا شهریور')
    expect(seasonAutoLabel('2026-06-22', '2026-08-06')).toBe('فقط تا ۱۵ مرداد')
  })

  it('wears the design of its month or its season', () => {
    const d = (jm: number, jd: number, jy = 1405) => fromJalali({ jy, jm, jd })
    const tir = monthsRange(1405, 4)
    expect(seasonTheme(tir.start, tir.end)).toBe('tir')
    expect(seasonTheme(d(5, 1), d(5, 15))).toBe('mordad')
    const autumn = monthsRange(1405, 7, 3)
    expect(seasonTheme(autumn.start, autumn.end)).toBe('autumn')
    expect(seasonTheme(d(7, 1), d(8, 30))).toBe('autumn')
    // Yalda, across two seasons: the middle day is still in Azar
    expect(seasonTheme(d(9, 25), d(10, 3))).toBe('azar')
    // three months across seasons: the season of its middle
    expect(seasonTheme(d(11, 1), d(1, 30, 1406))).toBe('winter')
    expect(seasonThemeName('tir')).toBe('تیر‌ماه')
    expect(seasonThemeName('autumn')).toBe('پاییز')
    expect(toSeasonVM({ seasonal: true, seasonStart: tir.start, seasonEnd: tir.end })?.theme).toBe('tir')
  })
  it('closes at midnight after its last Tehran day and counts down to it', () => {
    expect(seasonClosesAt('2026-07-22')).toBe('2026-07-22T20:30:00.000Z')
    const vm = toSeasonVM({ ...tir, seasonLabel: '', seasonNote: ' فقط با انجیر تازه ' })!
    expect(vm.label).toBe('فقط تیر‌ماه')
    expect(vm.note).toBe('فقط با انجیر تازه')
    expect(vm.lastDay).toBe('۳۱ تیر')
    const t = timeLeft(vm.closesAt, Date.parse('2026-07-21T20:29:00Z'))
    expect(t).toEqual({ days: 1, hours: 0, minutes: 1, seconds: 0 })
    expect(timeLeft(vm.closesAt, Date.parse('2026-07-22T20:30:00Z'))).toBeNull()
  })
})
