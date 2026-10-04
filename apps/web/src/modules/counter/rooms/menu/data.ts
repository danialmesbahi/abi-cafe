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
  visible: boolean
  order: number
  notes: { title: string; body: string }[]
  meal: string
  servedFrom: string
  servedTo: string
}
export interface Desk {
  categories: DeskCategory[]
  items: DeskItem[]
  canPrices: boolean
  showPrices: boolean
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
  const [cats, items, site] = await Promise.all([
    payload.find({ collection: 'menu-categories', sort: 'order', limit: 100, depth: 0, pagination: false, user: staff, overrideAccess: false }),
    payload.find({ collection: 'menu-items', sort: 'sortOrder', limit: 500, depth: 1, pagination: false, user: staff, overrideAccess: false }),
    payload.findGlobal({ slug: 'site-settings', depth: 0, select: { showPrices: true } }),
  ])
  return {
    categories: cats.docs.map((c) => ({
      id: c.id,
      title: c.title,
      intro: c.intro ?? '',
      emblem: c.emblem ?? 'cup',
      ink: c.ink ?? 'clay',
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
      sortOrder: i.sortOrder ?? 10,
      seasonal: Boolean(i.seasonal),
      seasonStart: i.seasonStart ?? '',
      seasonEnd: i.seasonEnd ?? '',
      seasonLabel: i.seasonLabel ?? '',
      seasonNote: i.seasonNote ?? '',
    })),
    canPrices: holds(staff, 'prices'),
    showPrices: site.showPrices !== false,
  }
}
