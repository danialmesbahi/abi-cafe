import { describe, expect, it } from 'vitest'
import { isMissing, parseThousands, roundTo, showThousands } from '@/modules/counter/rooms/prices/ledger'

describe('the price ledger: prices in thousands of tomans', () => {
  it('reads what staff type, Persian digits included', () => {
    expect(parseThousands('85')).toBe(85_000)
    expect(parseThousands('۸۵')).toBe(85_000)
    expect(parseThousands('۸۷٫۵')).toBe(87_500)
    expect(parseThousands('87.5')).toBe(87_500)
    expect(parseThousands('1٬250')).toBe(1_250_000)
  })
  it('takes a full number as tomans', () => {
    expect(parseThousands('85000')).toBe(85_000)
    expect(parseThousands('۸۵٬۰۰۰')).toBe(85_000)
  })
  it('empty is no price; nonsense keeps the old one', () => {
    expect(parseThousands('')).toBeNull()
    expect(parseThousands('  ')).toBeNull()
    expect(parseThousands('abc')).toBeUndefined()
    expect(parseThousands('-10')).toBeUndefined()
  })
  it('a choice can take money off', () => {
    expect(parseThousands('−۱۰', true)).toBe(-10_000)
    expect(parseThousands('+20', true)).toBe(20_000)
    expect(parseThousands('0', true)).toBeNull()
  })
  it('shows thousands the Persian way', () => {
    expect(showThousands(85_000)).toBe('۸۵')
    expect(showThousands(87_500)).toBe('۸۷٫۵')
    expect(showThousands(-10_000, true)).toBe('−۱۰')
    expect(showThousands(20_000, true)).toBe('+۲۰')
    expect(showThousands(null)).toBe('')
    // what is shown reads back the same
    for (const n of [85_000, 87_500, 1_250_000, 120_250]) expect(parseThousands(showThousands(n))).toBe(n)
  })
  it('rounds a raise to a friendly step, and knows what has no price', () => {
    expect(roundTo(85_000, 10, 5000)).toBe(95_000)
    expect(roundTo(null, 10, 5000)).toBeNull()
    expect(isMissing({ price: null, variants: { a: null } })).toBe(true)
    expect(isMissing({ price: null, variants: { a: 90_000 } })).toBe(false)
  })
})
