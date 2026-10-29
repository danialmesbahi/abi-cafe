import { describe, expect, it } from 'vitest'
import { REAL_MENU, RETIRED } from '@/modules/menu/realMenu.data'
import { cleanFa } from '@/lib/persian'
import { HOUR_RE } from '@/modules/menu/constants'

const items = REAL_MENU.flatMap((c) => c.items)

describe('the café’s real menu', () => {
  it('has one slug per category and per item, none of them retired', () => {
    const slugs = [...REAL_MENU.map((c) => `c:${c.slug}`), ...items.map((i) => i.slug)]
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const s of RETIRED) expect(items.some((i) => i.slug === s)).toBe(false)
  })

  it('prices are whole tomans; the default version costs the item’s own price', () => {
    for (const i of items) {
      for (const p of [i.price, ...(i.variants ?? []).map(([, v]) => v)]) if (p !== null) expect(Number.isInteger(p) && p > 0).toBe(true)
      if (i.variants?.length) expect(i.variants[0][1]).toBeNull()
    }
  })

  it('text is already clean Persian (saving it changes nothing)', () => {
    for (const t of [...REAL_MENU.map((c) => c.title), ...items.flatMap((i) => [i.title, i.description ?? '', ...(i.variants ?? []).map(([l]) => l)])]) expect(cleanFa(t)).toBe(t)
  })

  it('a meal has its hours', () => {
    for (const c of REAL_MENU.filter((c) => c.meal && c.meal !== 'always')) expect(HOUR_RE.test(c.servedFrom ?? '') && HOUR_RE.test(c.servedTo ?? '')).toBe(true)
  })
})
