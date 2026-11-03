import { describe, expect, it } from 'vitest'
import { choiceRows, defaultPicks, needsChoice, pickOf, signedPrice } from '@/modules/menu/choices'

const latte = {
  price: 120000,
  variants: [],
  choices: [
    { name: 'لاین قهوه', options: [{ label: '۱۰۰ عربیکا', extra: null }, { label: '۵۰/۵۰', extra: null }] },
    { name: 'شیر', options: [{ label: 'شیر معمولی', extra: null, out: true }, { label: 'شیر بادام', extra: 20000 }] },
  ],
}

describe('a drink’s choices at the + key', () => {
  it('needs a choice only when a row has more than one option', () => {
    expect(needsChoice(latte)).toBe(true)
    expect(needsChoice({ price: 90000, variants: [{ label: 'کلاسیک', price: null }], choices: [] })).toBe(false)
  })

  it('starts on the first option that is not out today', () => {
    expect(defaultPicks(latte)).toEqual([0, 1])
  })

  it('names the pick for the tray and adds the extras to the price', () => {
    expect(pickOf(latte, [1, 1])).toEqual({ label: '۵۰/۵۰، شیر بادام', price: 140000 })
  })

  it('puts the versions first, each with its own price', () => {
    const iced = { price: 95000, variants: [{ label: 'کلاسیک', price: null }, { label: 'سودا', price: 105000 }], choices: [latte.choices[0]!] }
    expect(choiceRows(iced).map((r) => r.name)).toEqual(['نسخه', 'لاین قهوه'])
    expect(pickOf(iced, [1, 0])).toEqual({ label: 'سودا، ۱۰۰ عربیکا', price: 105000 })
  })

  it('takes a cheaper option off the price, never below zero', () => {
    const beans = { price: 90000, variants: [], choices: [{ name: 'لاین قهوه', options: [{ label: '۱۰۰ عربیکا', extra: null }, { label: '۳۰/۷۰', extra: -10000 }] }] }
    expect(pickOf(beans, [1]).price).toBe(80000)
    expect(pickOf({ ...beans, price: 5000 }, [1]).price).toBe(0)
    expect(signedPrice(-10000)).toBe('−۱۰٬۰۰۰')
    expect(signedPrice(25000)).toBe('+۲۵٬۰۰۰')
  })

  it('keeps an unpriced drink unpriced', () => {
    expect(pickOf({ ...latte, price: null }, [0, 1]).price).toBeNull()
  })
})
