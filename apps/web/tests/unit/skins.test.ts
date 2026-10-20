import { describe, expect, it } from 'vitest'
import { INKS } from '@/modules/menu/constants'
import { INK_SKIN, SKINS, categorySkin, itemSkin, skinVars } from '@/modules/menu/skins'

const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}

describe('card skins', () => {
  it('a category follows its ink until it picks a dress, an item its category until it has its own', () => {
    expect(categorySkin({ cardSkin: 'auto', ink: 'palm' })).toBe('siniz')
    expect(categorySkin({ cardSkin: null, ink: 'vermilion' })).toBe('walnut')
    expect(categorySkin({ cardSkin: 'night', ink: 'clay' })).toBe('night')
    expect(itemSkin({ cardSkin: '' }, 'rose')).toBe('rose')
    expect(itemSkin({ cardSkin: null }, 'rose')).toBe('rose')
    expect(itemSkin({ cardSkin: 'tv' }, 'rose')).toBe('tv')
  })

  it('every ink has its dress, and the house card needs no variables', () => {
    for (const i of INKS) expect(SKINS.some((s) => s.value === INK_SKIN[i.value])).toBe(true)
    expect(skinVars('house')).toBeUndefined()
    expect(skinVars('clay')).toMatchObject({ '--sk-key': '#aa4a3a' })
  })

  it('keeps its words readable: the flag AA on the panel, the + clear on the key', () => {
    for (const s of SKINS) {
      const accent = 'accent' in s && s.accent ? s.accent : s.key
      expect(contrast(accent, s.panel), `${s.value} flag`).toBeGreaterThanOrEqual(4.5)
      const go = 'goInk' in s && s.goInk ? s.goInk : '#ffffff'
      expect(contrast(go, s.key), `${s.value} key`).toBeGreaterThanOrEqual(3)
      // the words are navy on a light panel, cream on the dark one
      const words = 'dark' in s && s.dark ? '#fbf3dc' : '#1b2563'
      expect(contrast(words, s.panel), `${s.value} words`).toBeGreaterThanOrEqual(7)
    }
  })
})
