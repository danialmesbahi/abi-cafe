import { describe, expect, it } from 'vitest'
import { normalizeBillNo } from '@abi/contracts/members'
import { cleanTags, findGuests, readQuery, stateOf, tagsOf, usualGap, usualWeekday, weekStarts, weeksOf, writeQuery, type GuestRow } from '@/modules/members/crm'
import { csvCell, guestsCsv } from '@/modules/members/csv'
import { addDays } from '@/modules/members/ranks'

/** «دفتر مهمان‌ها»: where a guest stands, how the book is searched, and what leaves it as a file. */
const today = '2026-12-23' // a Wednesday
const ago = (n: number) => addDays(today, -n)
const row = (p: Partial<GuestRow>): GuestRow => ({
  id: 1, name: 'نگار', no: 1, last4: '6789', joined: ago(200), state: 'some', tier: 0, seat: null, held: 0, visits: 0, spend: 0, bills: 0,
  last: null, weeks: [], tags: [], line: '', optIn: false, gift: false, ...p,
})

describe('where a guest stands', () => {
  const at = (days: number[], more: { blocked?: boolean; joined?: string } = {}) => stateOf({ blocked: false, joined: ago(300), ...more, days: days.map(ago) }, today)
  it('reads the visits, not the card', () => {
    expect(at([])).toBe('never')
    expect(at([40, 30, 12, 3])).toBe('regular')
    expect(at([3])).toBe('some')
    expect(at([3], { joined: ago(5) })).toBe('new')
    expect(at([91])).toBe('gone')
    expect(at([90])).toBe('some')
    expect(at([3], { blocked: true })).toBe('blocked')
  })
  it('measures «کم‌پیدا» against the guest’s own habit', () => {
    expect(usualGap([ago(30), ago(23)])).toBeNull()
    expect(usualGap([ago(37), ago(30), ago(23)])).toBe(7)
    expect(at([51, 44, 37, 30, 23])).toBe('fading') // came weekly, silent for three weeks
    expect(at([110, 80, 50, 23])).toBe('some') // comes monthly: three weeks is nothing
    expect(at([17, 15, 13, 12])).toBe('regular') // never before two weeks have gone by
  })
  it('counts visits by café weeks, Saturday first', () => {
    expect(weekStarts(today, 2)).toEqual(['2026-12-12', '2026-12-19'])
    expect(weeksOf(['2026-12-01', '2026-12-12', '2026-12-18', '2026-12-19'], today, 2)).toEqual([2, 1])
  })
  it('names a weekday only when one really stands out', () => {
    const thursdays = [0, 7, 14, 21, 28, 35].map((n) => addDays('2026-11-05', n))
    expect(usualWeekday(thursdays)).toBe(5)
    expect(usualWeekday(thursdays.slice(1))).toBeNull()
    expect(usualWeekday([0, 1, 2, 3, 4, 5].map(ago))).toBeNull()
  })
})

describe('labels', () => {
  it('are short, clean and there once', () => {
    expect(cleanTags(['  اهل   بازی ', '«اهل بازي»', '#گیاهی', '', 7, 'الف،ب'])).toEqual(['اهل بازی', 'گیاهی', 'الف ب'])
    expect(cleanTags(Array.from({ length: 12 }, (_, i) => `برچسب ${i}`))).toHaveLength(8)
    expect(cleanTags(['ا'.repeat(80)])[0]).toHaveLength(24)
    expect(cleanTags('x')).toEqual([])
  })
  it('are listed with the most used first', () => {
    expect(tagsOf([row({ tags: ['ب', 'الف'] }), row({ tags: ['ب'] })])).toEqual([{ tag: 'ب', count: 2 }, { tag: 'الف', count: 1 }])
  })
})

describe('finding in the book', () => {
  const rows = [
    row({ id: 1, no: 7, name: 'نگار کریمی', tags: ['اهل بازی'], state: 'regular', spend: 5, last: ago(1) }),
    row({ id: 2, no: 1405, name: 'علی', last4: '1111', state: 'fading', spend: 9, last: ago(30), gift: true }),
    row({ id: 3, no: 30, name: 'آرش', last4: '1405', tier: 2, state: 'regular', spend: 1, last: ago(2), line: 'شیر بادام' }),
  ]
  const ids = (p: Record<string, string>, exact: number | null = null) => findGuests(rows, readQuery(p), exact).rows.map((r) => r.id)
  it('hears a name however it is typed, a label, a membership number and the last four digits', () => {
    expect(ids({ q: 'كريمي' })).toEqual([1])
    expect(ids({ q: 'بازی' })).toEqual([1])
    expect(ids({ q: 'عضو ۰۰۷' })).toEqual([1])
    expect(ids({ q: '۱۴۰۵' })).toEqual([3, 2])
    expect(ids({ q: '۱۲۳۴۵۶۷۸' })).toEqual([])
  })
  it('shows only the card a full code or phone number belongs to', () => {
    expect(ids({ q: '12345678' }, 2)).toEqual([2])
    expect(ids({ q: '12345678' }, -1)).toEqual([])
  })
  it('filters, sorts, and counts each state inside the other filters', () => {
    expect(ids({ state: 'regular' })).toEqual([1, 3])
    expect(ids({ sort: 'spend' })).toEqual([2, 1, 3])
    expect(ids({ mark: 'gift' })).toEqual([2])
    expect(ids({ mark: 'line' })).toEqual([3])
    expect(findGuests(rows, readQuery({ state: 'fading' })).counts).toMatchObject({ all: 3, regular: 2, fading: 1, gone: 0 })
  })
  it('keeps the address and the question the same thing, and drops what it does not know', () => {
    const q = readQuery({ q: 'نگار', state: 'fading', league: 'toofan', tag: 'اهل بازی', mark: 'gift', sort: 'spend', page: '3' })
    expect(readQuery(Object.fromEntries(new URLSearchParams(writeQuery(q, { page: q.page }))))).toEqual(q)
    expect(readQuery(Object.fromEntries(new URLSearchParams(writeQuery(q, { state: null }))))).toEqual({ ...q, state: null, page: 1 })
    expect(writeQuery(readQuery({ state: 'x', league: 'x', mark: 'x', sort: 'x', page: '-2' }))).toBe('')
  })
})

describe('the book as a file', () => {
  it('never hands a spreadsheet a formula', () => {
    expect(csvCell('=HYPERLINK("x")')).toBe(`"'=HYPERLINK(""x"")"`)
    expect(csvCell('+98')).toBe("'+98")
    expect(csvCell('@a')).toBe("'@a")
    expect(csvCell('علی، «دوست»')).toBe('علی، «دوست»')
    expect(csvCell('a,b')).toBe('"a,b"')
    expect(csvCell(-5)).toBe('-5')
  })
  it('writes Jalali days, plain numbers, and no trace of the phone', () => {
    const csv = guestsCsv([row({ no: 7, last: today, joined: '2026-03-21', spend: 1_250_000, tags: ['الف', 'ب'] })])
    expect(csv.startsWith('\uFEFF')).toBe(true)
    expect(csv).toContain('1250000,1405/10/02,1405/01/01,الف، ب')
    expect(csv).not.toContain('6789')
  })
})

describe('a bill’s number', () => {
  it('is one thing however it is typed', () => {
    expect(normalizeBillNo('۱۲۳۴')).toBe('1234')
    expect(normalizeBillNo(' #a-۱۲ ')).toBe('A-12')
    for (const bad of ['', '-1', 'فاکتور', '1'.repeat(21), '1;2']) expect(normalizeBillNo(bad)).toBeNull()
  })
})
