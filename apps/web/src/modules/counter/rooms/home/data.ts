import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import { asMedia, relativeUrl } from '@/lib/media'
import { daysBetween, jalaliDayMonth } from '@/lib/jalali'
import { toFaDigits } from '@/lib/persian'
import { tehranDate } from '@/lib/tehran'
import { seasonPhase, toSeasonVM, type SeasonTheme } from '@/modules/menu/season'
import { homeOrder, type HomeSection } from '@/modules/site/sections'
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
  /** the sections below the harbour, top to bottom */
  sections: HomeSection[]
}
/** A seasonal item as the homepage's seasonal card shows it (live now, or coming). */
export interface SeasonSheet {
  id: number
  title: string
  thumb: string | null
  label: string
  /** the month's or season's print the card wears on the homepage */
  theme: SeasonTheme
  phase: 'soon' | 'live'
  /** «۳۱ تیر» (live) or «۱ تیر» (soon) */
  day: string
  days: number
}
export interface Shelf {
  window: Window
  items: (Pick & { auto: boolean })[]
  seasons: SeasonSheet[]
  posts: Pick[]
  surveys: Pick[]
}

const idOf = (v: unknown): number | null => (v && typeof v === 'object' ? ((v as { id?: number }).id ?? null) : typeof v === 'number' ? v : null)
const thumb = (m: unknown) => relativeUrl(asMedia(m as never)?.sizes?.thumb?.url || asMedia(m as never)?.url) ?? null

export async function getShelf(staff: Staff): Promise<Shelf> {
  const payload = await getPayloadClient()
  const today = tehranDate()
  const [home, items, posts, surveys] = await Promise.all([
    payload.findGlobal({ slug: 'home-page', depth: 0, user: staff, overrideAccess: false }),
    payload.find({ collection: 'menu-items', where: { status: { not_equals: 'hidden' } }, sort: 'sortOrder', limit: 300, depth: 1, pagination: false, overrideAccess: true, select: { title: true, image: true, isSpecial: true, isRecommended: true, seasonal: true, seasonStart: true, seasonEnd: true, seasonLabel: true } }),
    payload.find({ collection: 'posts', where: { _status: { equals: 'published' } }, sort: '-publishedAt', limit: 60, depth: 1, pagination: false, overrideAccess: true, select: { title: true, cover: true, excerpt: true } }),
    payload.find({ collection: 'surveys', where: { status: { equals: 'open' } }, limit: 20, depth: 0, pagination: false, overrideAccess: true, select: { title: true } }),
  ])
  return {
    window: {
      headline: home.headline ?? 'آبی منتظرته',
      lede: home.lede ?? '',
      announcement: home.announcement ?? '',
      counterTitle: home.counterTitle ?? 'امروز این‌ها را بچش',
      featuredItems: (home.featuredItems ?? []).map(idOf).filter((x): x is number => x !== null),
      wallTitle: home.wallTitle ?? 'روی دیوار',
      wallText: home.wallText ?? '',
      wallArtist: home.wallArtist ?? '',
      wallLink: idOf(home.wallLink),
      featuredPosts: (home.featuredPosts ?? []).map(idOf).filter((x): x is number => x !== null),
      survey: idOf(home.survey),
      sections: homeOrder(home.sections),
    },
    // seasonal items have their own calendar on the homepage, never a plate among the picks
    items: items.docs.filter((i) => seasonPhase(i, today) === 'none').map((i) => ({ id: i.id, title: i.title, thumb: thumb(i.image), auto: Boolean(i.isSpecial || i.isRecommended) })),
    seasons: items.docs.flatMap((i): SeasonSheet[] => {
      const phase = seasonPhase(i, today)
      if (phase !== 'live' && phase !== 'soon') return []
      const live = phase === 'live'
      return [
        {
          id: i.id,
          title: i.title,
          thumb: thumb(i.image),
          label: toSeasonVM(i)!.label,
          theme: toSeasonVM(i)!.theme,
          phase,
          day: toFaDigits(jalaliDayMonth(live ? i.seasonEnd! : i.seasonStart!)),
          days: live ? daysBetween(today, i.seasonEnd!) + 1 : daysBetween(today, i.seasonStart!),
        },
      ]
    }),
    posts: posts.docs.map((p) => ({ id: p.id, title: p.title, thumb: thumb(p.cover), note: p.excerpt ?? '' })),
    surveys: surveys.docs.map((s) => ({ id: s.id, title: s.title, thumb: null })),
  }
}
