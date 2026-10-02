import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import { asMedia, relativeUrl } from '@/lib/media'
import type { Staff } from '../../session'

export interface Pick {
  id: number
  title: string
  thumb: string | null
  note?: string
}
export interface Window {
  headline: string
  lede: string
  announcement: string
  counterTitle: string
  featuredItems: number[]
  wallTitle: string
  wallText: string
  wallArtist: string
  wallLink: number | null
  featuredPosts: number[]
  survey: number | null
}
export interface Shelf {
  window: Window
  items: (Pick & { auto: boolean })[]
  posts: Pick[]
  surveys: Pick[]
}

const idOf = (v: unknown): number | null => (v && typeof v === 'object' ? ((v as { id?: number }).id ?? null) : typeof v === 'number' ? v : null)
const thumb = (m: unknown) => relativeUrl(asMedia(m as never)?.sizes?.thumb?.url || asMedia(m as never)?.url) ?? null

export async function getShelf(staff: Staff): Promise<Shelf> {
  const payload = await getPayloadClient()
  const [home, items, posts, surveys] = await Promise.all([
    payload.findGlobal({ slug: 'home-page', depth: 0, user: staff, overrideAccess: false }),
    payload.find({ collection: 'menu-items', where: { status: { not_equals: 'hidden' } }, sort: 'sortOrder', limit: 300, depth: 1, pagination: false, overrideAccess: true, select: { title: true, image: true, isSpecial: true, isRecommended: true } }),
    payload.find({ collection: 'posts', where: { _status: { equals: 'published' } }, sort: '-publishedAt', limit: 60, depth: 1, pagination: false, overrideAccess: true, select: { title: true, cover: true, excerpt: true } }),
    payload.find({ collection: 'surveys', where: { status: { equals: 'open' } }, limit: 20, depth: 0, pagination: false, overrideAccess: true, select: { title: true } }),
  ])
  return {
    window: {
      headline: home.headline ?? 'آبی منتظرته',
      lede: home.lede ?? '',
      announcement: home.announcement ?? '',
      counterTitle: home.counterTitle ?? 'امروز پشت پیشخوان',
      featuredItems: (home.featuredItems ?? []).map(idOf).filter((x): x is number => x !== null),
      wallTitle: home.wallTitle ?? 'روی دیوار',
      wallText: home.wallText ?? '',
      wallArtist: home.wallArtist ?? '',
      wallLink: idOf(home.wallLink),
      featuredPosts: (home.featuredPosts ?? []).map(idOf).filter((x): x is number => x !== null),
      survey: idOf(home.survey),
    },
    items: items.docs.map((i) => ({ id: i.id, title: i.title, thumb: thumb(i.image), auto: Boolean(i.isSpecial || i.isRecommended) })),
    posts: posts.docs.map((p) => ({ id: p.id, title: p.title, thumb: thumb(p.cover), note: p.excerpt ?? '' })),
    surveys: surveys.docs.map((s) => ({ id: s.id, title: s.title, thumb: null })),
  }
}
