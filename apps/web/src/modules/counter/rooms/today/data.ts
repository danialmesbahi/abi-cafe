import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import { asMedia, relativeUrl } from '@/lib/media'
import { tehranDate } from '@/lib/tehran'
import { holds } from '@/modules/identity/keys'
import { offSeason, toSeasonVM } from '@/modules/menu/season'
import type { Staff } from '../../session'

export interface BoardItem {
  id: number
  title: string
  /** the English name and the slug, so «latte» finds «لته» */
  latin: string
  thumb: string | null
  /** whole tomans, or null when the menu shows no price */
  price: number | null
  /** the versions a guest picks between («کلاسیک», «سودا») */
  variants: string[]
  /** the shelves of choices this drink uses («شیر»), so a missing option shows on its row */
  shelves: number[]
  /** «پیشنهاد باریستا» and «تازه» on the guests' menu */
  pick: boolean
  fresh: boolean
  /** «تموم شد» for today only (comes back by itself tomorrow) */
  outToday: boolean
  /** marked out in the menu room, until someone puts it back */
  outLasting: boolean
  special: boolean
  note: string
  /** a seasonal item in its days: «فصلی، تا ۳۱ تیر» */
  season?: string
}
export interface BoardCategory {
  id: number
  title: string
  ink: string
  items: BoardItem[]
}
/** a shelf of choices («شیر»): one option can run out for today, from every drink at once */
export interface BoardShelf {
  id: number
  name: string
  options: { id: string; label: string; outToday: boolean }[]
}
export interface Board {
  categories: BoardCategory[]
  shelves: BoardShelf[]
  announcement: string
  canAnnounce: boolean
}

/** Everything on the café's «امروز» page right now, read with the person's own permissions. */
export async function getBoard(staff: Staff): Promise<Board> {
  const payload = await getPayloadClient()
  const today = tehranDate()
  const [cats, items, home, shelves] = await Promise.all([
    payload.find({ collection: 'menu-categories', sort: 'order', limit: 100, depth: 0, pagination: false, user: staff, overrideAccess: false }),
    payload.find({
      collection: 'menu-items',
      where: { status: { not_equals: 'hidden' } },
      sort: 'sortOrder',
      limit: 500,
      depth: 1,
      pagination: false,
      user: staff,
      overrideAccess: false,
      select: { title: true, latinName: true, slug: true, image: true, price: true, variants: true, choices: true, isRecommended: true, isNew: true, status: true, soldOutOn: true, isSpecial: true, specialNote: true, category: true, seasonal: true, seasonStart: true, seasonEnd: true, seasonLabel: true },
    }),
    payload.findGlobal({ slug: 'home-page', depth: 0, user: staff, overrideAccess: false, select: { announcement: true } }),
    payload.find({ collection: 'menu-choices', sort: 'sortOrder', limit: 100, depth: 0, pagination: false, user: staff, overrideAccess: false }),
  ])
  const byCat = new Map<number, BoardItem[]>()
  for (const i of items.docs) {
    // the page holds what can be served today: seasonal items only in their days
    if (offSeason(i, today)) continue
    const season = toSeasonVM(i)
    const cat = typeof i.category === 'object' && i.category ? i.category.id : (i.category as number)
    const img = asMedia(i.image)
    const row: BoardItem = {
      id: i.id,
      title: i.title,
      latin: [i.latinName, i.slug].filter(Boolean).join(' '),
      thumb: relativeUrl(img?.sizes?.thumb?.url || img?.url) ?? null,
      price: typeof i.price === 'number' && i.price > 0 ? i.price : null,
      variants: (i.variants ?? []).map((v) => v.label).filter(Boolean),
      shelves: (i.choices ?? []).map((c) => (typeof c === 'object' && c ? c.id : c)),
      pick: Boolean(i.isRecommended),
      fresh: Boolean(i.isNew),
      outToday: i.soldOutOn === today,
      outLasting: i.status === 'soldOut',
      special: Boolean(i.isSpecial),
      note: i.specialNote ?? '',
      ...(season ? { season: `فصلی، تا ${season.lastDay}` } : {}),
    }
    byCat.set(cat, [...(byCat.get(cat) ?? []), row])
  }
  return {
    categories: cats.docs
      .filter((c) => c.visible !== false)
      .map((c) => ({ id: c.id, title: c.title, ink: c.ink ?? 'clay', items: byCat.get(c.id) ?? [] }))
      .filter((c) => c.items.length),
    shelves: shelves.docs.map((s) => ({ id: s.id, name: s.name, options: (s.options ?? []).map((o, n) => ({ id: o.id ?? `o${n}`, label: o.label, outToday: o.outOn === today })) })),
    announcement: home.announcement ?? '',
    canAnnounce: holds(staff, 'home', 'today'),
  }
}
