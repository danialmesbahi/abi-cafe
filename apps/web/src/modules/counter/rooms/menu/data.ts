import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import { asMedia, relativeUrl } from '@/lib/media'
import { holds } from '@/modules/identity/keys'
import type { Staff } from '../../session'

export interface DeskImage {
  id: number
  src: string
  thumb: string
  width: number
  height: number
  alt: string
}
export interface DeskItem {
  id: number
  slug: string
  title: string
  latinName: string
  description: string
  category: number
  price: number | null
  priceNote: string
  variants: { id: string; label: string; price: number | null }[]
  /** the shelves it takes («دانه قهوه»، «شیر»), by id */
  choices: number[]
  ingredients: string[]
  image: DeskImage | null
  strength: number | null
  sweetness: number | null
  layers: { ingredient: string; share: number }[]
  status: 'available' | 'soldOut' | 'hidden'
  isSpecial: boolean
  isRecommended: boolean
  isNew: boolean
  specialNote: string
  tags: string[]
  /** its card's own dress (skins.ts); empty: its category's */
  cardSkin: string
  sortOrder: number
  /** «فقط تیرماه»: Tehran days (YYYY-MM-DD), empty when not seasonal */
  seasonal: boolean
  seasonStart: string
  seasonEnd: string
  seasonLabel: string
  seasonNote: string
}
export interface DeskCategory {
  id: number
  title: string
  intro: string
  emblem: string
  ink: string
  /** its items' cards' dress (skins.ts); «auto»: the one of its ink */
  cardSkin: string
  visible: boolean
  order: number
  notes: { title: string; body: string }[]
  meal: string
  servedFrom: string
  servedTo: string
}
/** «قفسه انتخاب‌ها»: choices many drinks share */
export interface DeskShelf {
  id: number
  name: string
  options: { id: string; label: string; extra: number | null; outOn: string }[]
}
export interface Desk {
  categories: DeskCategory[]
  items: DeskItem[]
  shelves: DeskShelf[]
  canPrices: boolean
  showPrices: boolean
  /** the menu's signboard, kept in «تنظیمات» (and the day's line in «امروز»): shown here, changed there */
  sign: { priceUnitNote: string; offMenuNote: string; announcement: string; canSettings: boolean; canToday: boolean }
}

export const toDeskImage = (m: unknown): DeskImage | null => {
  const img = asMedia(m as never)
  if (!img?.url) return null
  return {
    id: img.id,
    src: relativeUrl(img.sizes?.card?.url || img.url)!,
    thumb: relativeUrl(img.sizes?.thumb?.url || img.url)!,
    width: img.width ?? 800,
    height: img.height ?? 800,
    alt: img.alt ?? '',
  }
}

export async function getDesk(staff: Staff): Promise<Desk> {
  const payload = await getPayloadClient()
  const [cats, items, site, home, shelves] = await Promise.all([
    payload.find({ collection: 'menu-categories', sort: 'order', limit: 100, depth: 0, pagination: false, user: staff, overrideAccess: false }),
    payload.find({ collection: 'menu-items', sort: 'sortOrder', limit: 500, depth: 1, pagination: false, user: staff, overrideAccess: false }),
    payload.findGlobal({ slug: 'site-settings', depth: 0, select: { showPrices: true, priceUnitNote: true, offMenuNote: true } }),
    payload.findGlobal({ slug: 'home-page', depth: 0, select: { announcement: true } }),
    payload.find({ collection: 'menu-choices', sort: 'sortOrder', limit: 100, depth: 0, pagination: false, user: staff, overrideAccess: false }),
  ])
  return {
    categories: cats.docs.map((c) => ({
      id: c.id,
      title: c.title,
      intro: c.intro ?? '',
      emblem: c.emblem ?? 'cup',
      ink: c.ink ?? 'clay',
      cardSkin: c.cardSkin ?? 'auto',
      visible: c.visible !== false,
      order: c.order ?? 10,
      notes: (c.notes ?? []).map((n) => ({ title: n.title, body: n.body })),
      meal: (c as { meal?: string }).meal ?? 'always',
      servedFrom: (c as { servedFrom?: string | null }).servedFrom ?? '',
      servedTo: (c as { servedTo?: string | null }).servedTo ?? '',
    })),
    items: items.docs.map((i) => ({
      id: i.id,
      slug: i.slug ?? String(i.id),
      title: i.title,
      latinName: i.latinName ?? '',
      description: i.description ?? '',
      category: typeof i.category === 'object' && i.category ? i.category.id : (i.category as number),
      price: i.price ?? null,
      priceNote: i.priceNote ?? '',
      variants: (i.variants ?? []).map((v, n) => ({ id: v.id ?? `v${n}`, label: v.label, price: v.price ?? null })),
      choices: (i.choices ?? []).map((c) => (typeof c === 'object' ? c.id : c)),
      ingredients: (i.ingredients ?? []).map((x) => x.name),
      image: toDeskImage(i.image),
      strength: i.strength ?? null,
      sweetness: i.sweetness ?? null,
      layers: (i.layers ?? []).map((l) => ({ ingredient: l.ingredient, share: l.share })),
      status: (i.status ?? 'available') as DeskItem['status'],
      isSpecial: Boolean(i.isSpecial),
      isRecommended: Boolean(i.isRecommended),
      isNew: Boolean(i.isNew),
      specialNote: i.specialNote ?? '',
      tags: (i.tags ?? []) as string[],
      cardSkin: i.cardSkin ?? '',
      sortOrder: i.sortOrder ?? 10,
      seasonal: Boolean(i.seasonal),
      seasonStart: i.seasonStart ?? '',
      seasonEnd: i.seasonEnd ?? '',
      seasonLabel: i.seasonLabel ?? '',
      seasonNote: i.seasonNote ?? '',
    })),
    shelves: shelves.docs.map((s) => ({ id: s.id, name: s.name, options: (s.options ?? []).map((o, n) => ({ id: o.id ?? `o${n}`, label: o.label, extra: o.extra ?? null, outOn: o.outOn ?? '' })) })),
    canPrices: holds(staff, 'prices'),
    showPrices: site.showPrices !== false,
    sign: {
      priceUnitNote: (site as { priceUnitNote?: string | null }).priceUnitNote ?? '',
      offMenuNote: (site as { offMenuNote?: string | null }).offMenuNote ?? '',
      announcement: (home as { announcement?: string | null }).announcement ?? '',
      canSettings: holds(staff, 'settings'),
      canToday: holds(staff, 'today'),
    },
  }
}
