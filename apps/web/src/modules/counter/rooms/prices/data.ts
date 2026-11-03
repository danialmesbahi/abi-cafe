import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import { asMedia, relativeUrl } from '@/lib/media'
import { isSoldOut } from '@/modules/menu/queries'
import type { Staff } from '../../session'

export interface PriceVariant {
  id: string
  label: string
  price: number | null
}
export interface PriceLine {
  id: number
  title: string
  latin: string
  price: number | null
  priceNote: string
  variants: PriceVariant[]
  out: boolean
  thumb: string | null
}
export interface PriceSection {
  id: number
  title: string
  ink: string
  lines: PriceLine[]
}
export interface PriceLog {
  id: number
  /** the menu item it was about (null for old entries whose item is gone) */
  itemId: number | null
  item: string
  variant: string
  from: number | null
  to: number | null
  by: string
  at: string
}
/** a shelf of choices («شیر»): what each option adds to (+) or takes off (−) a drink's price */
export interface PriceShelf {
  id: number
  name: string
  options: { id: string; label: string; extra: number | null }[]
}
export interface PriceBook {
  sections: PriceSection[]
  shelves: PriceShelf[]
  log: PriceLog[]
  showPrices: boolean
  unitNote: string
}

/** The menu as a price list (hidden items too: they may come back with a new price). */
export async function getPriceBook(staff: Staff): Promise<PriceBook> {
  const payload = await getPayloadClient()
  const [cats, items, log, site, shelves] = await Promise.all([
    payload.find({ collection: 'menu-categories', sort: 'order', limit: 100, depth: 0, pagination: false, user: staff, overrideAccess: false }),
    payload.find({
      collection: 'menu-items',
      sort: 'sortOrder',
      limit: 500,
      depth: 1,
      pagination: false,
      user: staff,
      overrideAccess: false,
      select: { title: true, latinName: true, price: true, priceNote: true, variants: true, status: true, soldOutOn: true, image: true, category: true },
    }),
    payload.find({ collection: 'price-changes', sort: '-createdAt', limit: 120, depth: 0, user: staff, overrideAccess: false }),
    payload.findGlobal({ slug: 'site-settings', depth: 0, select: { showPrices: true, priceUnitNote: true } }),
    payload.find({ collection: 'menu-choices', sort: 'sortOrder', limit: 100, depth: 0, pagination: false, user: staff, overrideAccess: false }),
  ])
  const byCat = new Map<number, PriceLine[]>()
  for (const i of items.docs) {
    const cat = typeof i.category === 'object' && i.category ? i.category.id : (i.category as number)
    const img = asMedia(i.image)
    byCat.set(cat, [
      ...(byCat.get(cat) ?? []),
      {
        id: i.id,
        title: i.title,
        latin: i.latinName ?? '',
        price: i.price ?? null,
        priceNote: i.priceNote ?? '',
        variants: (i.variants ?? []).map((v, n) => ({ id: v.id ?? String(n), label: v.label, price: v.price ?? null })),
        out: i.status === 'hidden' || isSoldOut(i),
        thumb: relativeUrl(img?.sizes?.thumb?.url || img?.url) ?? null,
      },
    ])
  }
  return {
    sections: cats.docs.map((c) => ({ id: c.id, title: c.title, ink: c.ink ?? 'clay', lines: byCat.get(c.id) ?? [] })).filter((s) => s.lines.length),
    shelves: shelves.docs.map((s) => ({ id: s.id, name: s.name, options: (s.options ?? []).map((o, n) => ({ id: o.id ?? String(n), label: o.label, extra: o.extra ?? null })) })),
    log: log.docs.map((l) => ({ id: l.id, itemId: typeof l.item === 'object' && l.item ? l.item.id : (l.item ?? null), item: l.itemTitle, variant: l.variant ?? '', from: l.from ?? null, to: l.to ?? null, by: l.byName ?? '', at: l.createdAt })),
    showPrices: site.showPrices !== false,
    unitNote: site.priceUnitNote ?? 'قیمت‌ها به تومان است.',
  }
}
