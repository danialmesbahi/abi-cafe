import { afterEach, describe, expect, it, vi } from 'vitest'
import { bumpLive, liveVersion, newTehranDay } from '@/lib/live'
import { addToTray, clearTray, syncTray, trayLines, type TrayStock } from '@/modules/menu/components/trayStore'

describe('the live version open pages follow', () => {
  afterEach(() => vi.useRealTimers())

  it('always moves forward when something changes, even twice in one millisecond', () => {
    const a = liveVersion()
    bumpLive()
    const b = liveVersion()
    bumpLive()
    expect(b).toBeGreaterThan(a)
    expect(liveVersion()).toBeGreaterThan(b)
  })

  it('says a new Tehran day began once per day, by the Tehran clock', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-10-14T20:00:00Z')) // 23:30 in Tehran
    newTehranDay()
    expect(newTehranDay()).toBe(false)
    vi.setSystemTime(new Date('2026-10-14T20:31:00Z')) // 00:01 the next day in Tehran
    expect(newTehranDay()).toBe(true)
    expect(newTehranDay()).toBe(false)
  })
})

describe('the tray follows the menu the page holds now', () => {
  const stock = (entries: [string, TrayStock][]) => new Map(entries)

  it('strikes a line whose item sold out or left the menu, and brings it back when it returns', () => {
    clearTray()
    addToTray({ slug: 'latte', title: 'لاته', price: 120000 })
    addToTray({ slug: 'cake', title: 'کیک', price: 90000 })
    syncTray(stock([['latte', { soldOut: true, prices: { '': 120000 } }]]))
    expect(trayLines().map((l) => [l.slug, Boolean(l.out)])).toEqual([
      ['latte', true],
      ['cake', true],
    ])
    syncTray(stock([['latte', { soldOut: false, prices: { '': 120000 } }], ['cake', { soldOut: false, prices: { '': 90000 } }]]))
    expect(trayLines().every((l) => !l.out)).toBe(true)
  })

  it('takes the new plain or size price, and keeps a price made of picked options', () => {
    clearTray()
    addToTray({ slug: 'tea', title: 'چای', price: 50000 })
    addToTray({ slug: 'juice', title: 'آب‌میوه', variant: 'بزرگ', price: 100000 })
    addToTray({ slug: 'latte', title: 'لاته', variant: 'شیر بادام', price: 140000 })
    syncTray(
      stock([
        ['tea', { soldOut: false, prices: { '': 60000 } }],
        ['juice', { soldOut: false, prices: { '': null, کوچک: 80000, بزرگ: 110000 } }],
        ['latte', { soldOut: false, prices: { '': 130000 } }],
      ]),
    )
    expect(trayLines().map((l) => l.price)).toEqual([60000, 110000, 140000])
  })

  it('does nothing with an empty menu (a page that failed to read it)', () => {
    clearTray()
    addToTray({ slug: 'tea', title: 'چای', price: 50000 })
    syncTray(new Map())
    expect(trayLines()[0].out).toBeUndefined()
  })
})
