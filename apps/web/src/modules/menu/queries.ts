import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import { asMedia, relativeUrl } from '@/lib/media'
import type { MenuCategory, MenuChoice, MenuItem } from '@/payload-types'
import { tehranDate } from '@/lib/tehran'
import { taxRate } from './tax'
import type { DietTag, Emblem, Ingredient, Ink, Meal } from './constants'
import { offSeason, toSeasonVM, type SeasonVM } from './season'
import { ownPrices, type ChoiceGroupVM } from './choices'
import { categorySkin, itemSkin, type Skin } from './skins'

/** Serializable view model sent to the menu client: only what the UI needs. */
export interface MenuItemVM {
  id: string
  slug: string
  title: string
  latinName?: string
  description?: string
  price: number | null
  priceNote?: string
  /** each version's real price: one without its own already carries the item's (`ownPrices`) */
  variants: { label: string; price: number | null }[]
  /** groups of options picked at the + key: «دانه»، «شیر» */
  choices: ChoiceGroupVM[]
  ingredients: string[]
  tags: DietTag[]
  status: 'available' | 'soldOut'
  isSpecial: boolean
  isRecommended: boolean
  isNew: boolean
  specialNote?: string
  image?: { src: string; thumb: string; alt: string; width: number; height: number; blur?: string }
  categorySlug: string
  /** the kitchen's meal its category is served at; none: the café's own menu */
  meal?: Exclude<Meal, 'always'>
  strength: number | null
  sweetness: number | null
  layers: { ingredient: Ingredient; share: number }[]
  temp: 'hot' | 'cold' | null
  /** a seasonal item in its days: «فقط تیرماه», with when it closes for good */
  season?: SeasonVM
  /** the dress its card wears (skins.ts): its own, else its category's; none is «آبی کافه» */
  skin?: Skin
}

export interface MenuCategoryVM {
  id: string
  slug: string
  title: string
  intro?: string
  emblem: Emblem
  ink: Ink
  /** the dress its items' cards wear unless an item has its own (skins.ts) */
  skin: Skin
  notes: { title: string; body: string }[]
  items: MenuItemVM[]
  /** «always» is the café's menu; a meal shows only between its hours (Tehran, «08:00») */
  meal: Meal
  servedFrom?: string
  servedTo?: string
}

export interface MenuSettingsVM {
  showPrices: boolean
  priceUnitNote?: string
  /** VAT the counter adds to every order, in percent (0 = none); the tray adds it to its total */
  taxPercent: number
  offMenuNote?: string
  /** the day's line from «تخته‌ی امروز» */
  announcement?: string
}

/** Out for now (a lasting decision) or out for today only (from «امروز پشت پیشخوان»). */
export function isSoldOut(i: Pick<MenuItem, 'status' | 'soldOutOn'>, today = tehranDate()): boolean {
  return i.status === 'soldOut' || i.soldOutOn === today
}

/** The shelves an item takes, in their order; an option run out today shows as out. */
export function toChoicesVM(shelves: MenuItem['choices'], today = tehranDate()): ChoiceGroupVM[] {
  return (shelves ?? [])
    .filter((s): s is MenuChoice => typeof s === 'object' && s !== null)
    .sort((a, b) => (a.sortOrder ?? 10) - (b.sortOrder ?? 10))
    .map((s) => ({ name: s.name, options: (s.options ?? []).map((o) => ({ label: o.label, extra: o.extra ?? null, ...(o.outOn === today ? { out: true } : {}) })) }))
    .filter((g) => g.options.length > 0)
}

function toItemVM(i: MenuItem, categorySlug: string, dress: Skin = 'house', meal?: Meal | null): MenuItemVM {
  const img = asMedia(i.image)
  return {
    id: String(i.id),
    slug: i.slug ?? String(i.id),
    title: i.title,
    latinName: i.latinName || undefined,
    description: i.description || undefined,
    price: i.price ?? null,
    priceNote: i.priceNote || undefined,
    variants: ownPrices(i.price ?? null, (i.variants ?? []).map((v) => ({ label: v.label, price: v.price ?? null }))),
    choices: toChoicesVM(i.choices),
    ingredients: (i.ingredients ?? []).map((x) => x.name),
    tags: (i.tags ?? []) as DietTag[],
    status: isSoldOut(i) ? 'soldOut' : 'available',
    isSpecial: Boolean(i.isSpecial),
    isRecommended: Boolean(i.isRecommended),
    isNew: Boolean(i.isNew),
    specialNote: i.specialNote || undefined,
    image:
      img?.url && img.width && img.height
        ? {
            src: relativeUrl(img.sizes?.card?.url || img.url)!,
            thumb: relativeUrl(img.sizes?.card?.url || img.url)!,
            alt: img.alt,
            width: img.width,
            height: img.height,
            blur: img.blurDataURL || undefined,
          }
        : undefined,
    categorySlug,
    ...(meal && meal !== 'always' ? { meal } : {}),
    strength: i.strength ?? null,
    sweetness: i.sweetness ?? null,
    layers: (i.layers ?? []).map((l) => ({ ingredient: l.ingredient as Ingredient, share: l.share })),
    temp: i.tags?.includes('cold') ? 'cold' : i.tags?.includes('hot') ? 'hot' : null,
    season: toSeasonVM(i),
    ...(itemSkin(i, dress) !== 'house' ? { skin: itemSkin(i, dress) } : {}),
  }
}

export async function getMenu(locale = 'fa'): Promise<{ categories: MenuCategoryVM[]; settings: MenuSettingsVM }> {
  const payload = await getPayloadClient()
  const [cats, items, site, home] = await Promise.all([
    payload.find({ collection: 'menu-categories', where: { visible: { equals: true } }, sort: 'order', limit: 100, depth: 0, locale: locale as 'fa' }),
    payload.find({ collection: 'menu-items', where: { status: { not_equals: 'hidden' } }, sort: 'sortOrder', limit: 500, depth: 1, locale: locale as 'fa', overrideAccess: false }),
    payload.findGlobal({ slug: 'site-settings', depth: 0, locale: locale as 'fa' }),
    payload.findGlobal({ slug: 'home-page', depth: 0, locale: locale as 'fa', select: { announcement: true } }),
  ])

  // Seasonal items are on the menu only in their days: not before, never after.
  const today = tehranDate()
  const byCat = new Map<string, MenuItem[]>()
  for (const it of items.docs) {
    if (offSeason(it, today)) continue
    const cid = String(typeof it.category === 'object' ? it.category.id : it.category)
    byCat.set(cid, [...(byCat.get(cid) ?? []), it])
  }

  const categories = cats.docs.map((c: MenuCategory) => {
    const skin = categorySkin(c)
    return {
    id: String(c.id),
    slug: c.slug ?? String(c.id),
    title: c.title,
    intro: c.intro || undefined,
    emblem: (c.emblem ?? 'cup') as Emblem,
    ink: (c.ink ?? 'clay') as Ink,
    skin,
    notes: (c.notes ?? []).map((n) => ({ title: n.title, body: n.body })),
    items: (byCat.get(String(c.id)) ?? []).map((i) => toItemVM(i, c.slug ?? String(c.id), skin, (c as { meal?: Meal }).meal)),
    meal: ((c as { meal?: Meal }).meal ?? 'always') as Meal,
    servedFrom: (c as { servedFrom?: string | null }).servedFrom || undefined,
    servedTo: (c as { servedTo?: string | null }).servedTo || undefined,
    }
  })

  return {
    categories,
    settings: {
      showPrices: site.showPrices !== false,
      priceUnitNote: site.priceUnitNote || undefined,
      taxPercent: taxRate(site.taxPercent),
      offMenuNote: site.offMenuNote || undefined,
      announcement: home.announcement || undefined,
    },
  }
}
