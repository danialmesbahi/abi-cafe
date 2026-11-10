import { describe, expect, it } from 'vitest'
import { DEFAULT_TAX_PERCENT, taxRate, withTax } from '../../src/modules/menu/tax'

describe('VAT on the guest tray', () => {
  it('reads the counter rate safely', () => {
    expect(taxRate(undefined)).toBe(DEFAULT_TAX_PERCENT)
    expect(taxRate(null)).toBe(10)
    expect(taxRate(9)).toBe(9)
    expect(taxRate(-3)).toBe(0)
    expect(taxRate(80)).toBe(30)
  })
  it('splits the bill into picked, tax and total', () => {
    expect(withTax(185_000, 10)).toEqual({ subtotal: 185_000, tax: 18_500, total: 203_500 })
    expect(withTax(99_995, 10)).toEqual({ subtotal: 99_995, tax: 10_000, total: 109_995 })
    expect(withTax(120_000, 0)).toEqual({ subtotal: 120_000, tax: 0, total: 120_000 })
  })
})
