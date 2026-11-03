import type { Ink } from './constants'

/**
 * The dresses an item's card on the menu may wear («پوسته»): the same card, the same size and
 * make, only its colours (the frame, the stitched panel, the drawing's well, the flag and the +
 * key). Every one is a thing in the café: its inks, the lamp, the turquoise cubbies, the orange TV,
 * the fig in the corner, the pink cushion, the printed menu, the blue hour over the port.
 * A category picks one (by default the one of its own ink), an item may wear another; a seasonal
 * item always wears its month. These colours are the one source: the card takes them as variables
 * (`skinVars`, read by seasonThemes.module.css «پوسته‌ها»), the menu room's swatches draw them. Red is not here: on the site it
 * means time.
 */
interface SkinDef {
  value: string
  label: string
  /** the card's frame, the stitched panel, the + key (and, unless `accent` says otherwise, the flag's word) */
  frame: string
  panel: string
  key: string
  accent?: string
  /** the + on the key (white unless said) */
  goInk?: string
  /** a dark card: cream words (seasonThemes.module.css, [data-skin='night']) */
  dark?: boolean
}

export const SKINS = [
  { value: 'house', label: 'آبی کافه', frame: '#cddff1', panel: '#e8f0f9', key: '#1b2563', accent: '#2b5690', goInk: '#f4e5bf' },
  { value: 'clay', label: 'سفالی', frame: '#ecc6bb', panel: '#fbf1ed', key: '#aa4a3a' },
  { value: 'tile', label: 'آبی کاشی', frame: '#b4cfec', panel: '#edf4fc', key: '#3a70a6' },
  { value: 'ink', label: 'جوهری', frame: '#1b2563', panel: '#f1f2f9', key: '#1b2563' },
  { value: 'siniz', label: 'سینیزی', frame: '#b5d9d6', panel: '#eef7f5', key: '#1f7074' },
  { value: 'walnut', label: 'گردویی', frame: '#dcc3ac', panel: '#f9f2eb', key: '#7a4a2a' },
  { value: 'brass', label: 'برنجی', frame: '#e3cf98', panel: '#fbf6e7', key: '#85600a' },
  { value: 'saffron', label: 'زعفرانی', frame: '#f2c85a', panel: '#fff8df', key: '#1b2563', accent: '#85600a', goInk: '#f4e5bf' },
  { value: 'turquoise', label: 'فیروزه‌ای', frame: '#8fd2de', panel: '#e9f7f9', key: '#0f7486' },
  { value: 'tv', label: 'نارنجی تلویزیون', frame: '#f4bf96', panel: '#fff3ea', key: '#b4521a' },
  { value: 'fig', label: 'برگ انجیر', frame: '#c4d9a6', panel: '#f2f7ea', key: '#4a7628' },
  { value: 'rose', label: 'گلی', frame: '#efbfce', panel: '#fdf1f5', key: '#ab3a63' },
  { value: 'paper', label: 'کاغذ منو', frame: '#e4d9c1', panel: '#fcf9f1', key: '#1b2563', goInk: '#f4e5bf' },
  { value: 'night', label: 'شب بندر', frame: '#0e1238', panel: '#24316f', key: '#e6b43f', accent: '#e6b43f', goInk: '#1b2563', dark: true },
] as const satisfies readonly SkinDef[]
export type Skin = (typeof SKINS)[number]['value']
export const SKIN_VALUES = SKINS.map((s) => s.value) as [Skin, ...Skin[]]

/** A category's «هم‌رنگ جوهر دسته»: the dress of its own ink. */
export const INK_SKIN: Record<Ink, Skin> = { clay: 'clay', tile: 'tile', ink: 'ink', palm: 'siniz', vermilion: 'walnut', saffron: 'brass' }
/** what a category stores to follow its ink, and what an item stores to follow its category */
export const FOLLOW_INK = 'auto'
export const FOLLOW_CATEGORY = ''

const isSkin = (v: unknown): v is Skin => SKINS.some((s) => s.value === v)

/** The category's own dress: the one it picked, else its ink's. */
export function categorySkin(c: { cardSkin?: string | null; ink?: string | null }): Skin {
  if (isSkin(c.cardSkin)) return c.cardSkin
  return INK_SKIN[(c.ink ?? 'clay') as Ink] ?? 'house'
}
/** The dress an item's card wears: its own if it has one, else its category's. */
export function itemSkin(item: { cardSkin?: string | null }, category: Skin): Skin {
  return isSkin(item.cardSkin) ? item.cardSkin : category
}
export const skinOf = (v: string) => SKINS.find((s) => s.value === v) ?? SKINS[0]

/** The card's variables for a dress (none for «آبی کافه»: the house card is the default). */
export function skinVars(v: Skin | undefined): Record<string, string> | undefined {
  if (!v || v === 'house') return undefined
  const s: SkinDef = skinOf(v)
  return { '--sk-frame': s.frame, '--sk-panel': s.panel, '--sk-key': s.key, '--sk-accent': s.accent ?? s.key, '--sk-go-ink': s.goInk ?? '#fff' }
}
