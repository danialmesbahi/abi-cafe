import { describe, expect, it } from 'vitest'
import { hasCaffeine } from '@/modules/menu/mood'
import { REAL_MENU, TASTE } from '@/modules/menu/realMenu.data'
import type { Ingredient } from '@/modules/menu/constants'
import type { MenuItemVM } from '@/modules/menu/queries'

const cup = (slug: string) => ({
  tags: (REAL_MENU.flatMap((c) => c.items).find((i) => i.slug === slug)?.tags ?? []) as MenuItemVM['tags'],
  layers: (TASTE[slug]?.l ?? []).map(([ingredient, share]) => ({ ingredient: ingredient as Ingredient, share })),
})

describe('coffee beans only on a caffeinated drink', () => {
  it('reads the cup: coffee, tea and matcha have caffeine', () => {
    for (const s of ['espresso', 'latte', 'iced-americano', 'espresso-shake', 'black-tea', 'green-tea', 'masala', 'matcha-latte']) expect(hasCaffeine(cup(s)), s).toBe(true)
  })
  it('has none in an infusion, a juice, a shake, a hot chocolate or spirulina', () => {
    for (const s of ['sour-tea', 'borage', 'tohfeh', 'orange-juice', 'vanilla-shake', 'nutella-shake', 'hot-chocolate', 'spirulina-latte', 'warm-milk', 'mojito', 'kind-blue']) expect(hasCaffeine(cup(s)), s).toBe(false)
  })
  it('lets the «بدون کافئین» tag win, and an item with an empty cup keeps the old reading', () => {
    expect(hasCaffeine({ tags: ['caffeine-free'], layers: [{ ingredient: 'espresso', share: 100 }] })).toBe(false)
    expect(hasCaffeine({ tags: [], layers: [] })).toBe(true)
    expect(hasCaffeine({ tags: ['caffeine-free'], layers: [] })).toBe(false)
  })
})
