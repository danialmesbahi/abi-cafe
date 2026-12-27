import { INKS } from '@/modules/menu/constants'
import { FOLLOW_CATEGORY, categorySkin, itemSkin } from '@/modules/menu/skins'
import { toSeasonVM } from '@/modules/menu/season'
import type { MenuItemVM } from '@/modules/menu/queries'
import { faMoney } from '@/lib/persian'
import type { DeskCategory, DeskItem, DeskShelf } from './data'

/* What the menu room's list, its open item and its views read alike. Plain module (no React). */

/** the site's own category inks (menu/constants.ts), so the room shows what guests will see */
export const INK_HEX: Record<string, string> = Object.fromEntries(INKS.map((i) => [i.value, i.hex]))

/** the guest menu's own meals, said the way its tabs say them */
export const MEAL_TABS = [
  { k: 'always', label: 'کافه' },
  { k: 'breakfast', label: 'صبحانه' },
  { k: 'lunch', label: 'ناهار' },
  { k: 'dinner', label: 'شام' },
] as const
export type MealKey = (typeof MEAL_TABS)[number]['k']
/** the meal a category is served at, said in its tab's word */
export const mealLabel = (c: DeskCategory | undefined) => MEAL_TABS.find((t) => t.k === (c?.meal || 'always'))!.label

/** an empty card, in the category it was asked for */
export const blank = (category: number): DeskItem => ({
  id: 0,
  slug: '',
  title: '',
  latinName: '',
  description: '',
  category,
  price: null,
  priceNote: '',
  variants: [],
  choices: [],
  ingredients: [],
  image: null,
  strength: null,
  sweetness: null,
  layers: [],
  status: 'available',
  isSpecial: false,
  isRecommended: false,
  isNew: true,
  specialNote: '',
  tags: [],
  cardSkin: FOLLOW_CATEGORY,
  sortOrder: 9999,
  seasonal: false,
  seasonStart: '',
  seasonEnd: '',
  seasonLabel: '',
  seasonNote: '',
})

/** The guest's own view of an item, built from whatever is on the desk right now. */
export function toVM(d: DeskItem, category: DeskCategory | undefined, shelves: DeskShelf[], today: string): MenuItemVM {
  return {
    id: String(d.id),
    slug: d.slug || 'preview',
    title: d.title || 'نام آیتم',
    latinName: d.latinName || undefined,
    description: d.description || undefined,
    price: d.price,
    priceNote: d.priceNote || undefined,
    variants: d.variants.map((v) => ({ label: v.label, price: v.price })),
    choices: shelves
      .filter((s) => d.choices.includes(s.id))
      .map((s) => ({ name: s.name, options: s.options.map((o) => ({ label: o.label, extra: o.extra, out: o.outOn === today })) })),
    ingredients: d.ingredients,
    tags: d.tags as MenuItemVM['tags'],
    status: d.status === 'soldOut' ? 'soldOut' : 'available',
    isSpecial: d.isSpecial,
    isRecommended: d.isRecommended,
    isNew: d.isNew,
    specialNote: d.specialNote || undefined,
    image: d.image ? { src: d.image.src, thumb: d.image.thumb, alt: d.image.alt, width: d.image.width, height: d.image.height } : undefined,
    categorySlug: String(d.category),
    strength: d.strength,
    sweetness: d.sweetness,
    layers: d.layers as MenuItemVM['layers'],
    temp: d.tags.includes('cold') ? 'cold' : d.tags.includes('hot') ? 'hot' : null,
    season: d.seasonal && d.seasonStart && d.seasonEnd ? toSeasonVM(d) : undefined,
    skin: category && itemSkin(d, categorySkin(category)),
  }
}

/** its price as a list says it: its own, else from its cheapest version */
export function priceText(i: DeskItem) {
  if (i.price !== null) return faMoney(i.price)
  const priced = i.variants.filter((v) => v.price !== null)
  if (priced.length) return `از ${faMoney(Math.min(...priced.map((v) => v.price!)))}`
  return null
}
