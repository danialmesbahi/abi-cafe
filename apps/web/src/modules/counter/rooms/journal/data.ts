import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import { relativeUrl } from '@/lib/media'
import type { Staff } from '../../session'
import { toDeskImage, type DeskImage } from '../menu/data'
import { toBlocks, type Block } from '@/modules/content/deskBlocks'

export interface Sheet {
  id: number
  slug: string
  title: string
  excerpt: string
  status: 'draft' | 'published'
  /** a published story with newer, unpublished changes on the desk */
  hasDraft: boolean
  publishedAt: string | null
  updatedAt: string
  category: number | null
  authors: number[]
  layout: string
  cover: DeskImage | null
  readingTime: number | null
}
export interface Desk {
  sheets: Sheet[]
  categories: { id: number; title: string }[]
  authors: { id: number; name: string }[]
}

const idOf = (v: unknown): number | null => (v && typeof v === 'object' ? ((v as { id?: number }).id ?? null) : typeof v === 'number' ? v : null)

export async function getWritingDesk(staff: Staff): Promise<Desk> {
  const payload = await getPayloadClient()
  const [latest, live, cats, authors] = await Promise.all([
    payload.find({ collection: 'posts', draft: true, sort: '-updatedAt', limit: 200, depth: 1, pagination: false, user: staff, overrideAccess: false }),
    payload.find({ collection: 'posts', where: { _status: { equals: 'published' } }, limit: 500, depth: 0, pagination: false, user: staff, overrideAccess: false, select: { updatedAt: true } }),
    payload.find({ collection: 'journal-categories', limit: 100, depth: 0, pagination: false, user: staff, overrideAccess: false }),
    payload.find({ collection: 'authors', limit: 200, depth: 0, pagination: false, user: staff, overrideAccess: false }),
  ])
  const liveAt = new Map(live.docs.map((d) => [d.id, d.updatedAt]))
  return {
    sheets: latest.docs.map((p) => ({
      id: p.id,
      slug: p.slug ?? String(p.id),
      title: p.title || 'بی‌عنوان',
      excerpt: p.excerpt ?? '',
      status: liveAt.has(p.id) ? 'published' : 'draft',
      hasDraft: liveAt.has(p.id) && p._status === 'draft',
      publishedAt: p.publishedAt ?? null,
      updatedAt: p.updatedAt,
      category: idOf(p.category),
      authors: (p.authors ?? []).map(idOf).filter((x): x is number => x !== null),
      layout: p.layout ?? 'essay',
      cover: toDeskImage(p.cover),
      readingTime: p.readingTime ?? null,
    })),
    categories: cats.docs.map((c) => ({ id: c.id, title: c.title })),
    authors: authors.docs.map((a) => ({ id: a.id, name: a.name })),
  }
}

/** One story's body, as desk blocks (pictures resolved for the editor). */
export async function getStoryBody(staff: Staff, id: number): Promise<Block[]> {
  const payload = await getPayloadClient()
  const post = await payload.findByID({ collection: 'posts', id, draft: true, depth: 0, user: staff, overrideAccess: false })
  const blocks = toBlocks(post.content)
  // figures arrive with an id only (depth 0 keeps untouched blocks exactly as stored): resolve their pictures
  const raw = (post.content as { root?: { children?: { type?: string; fields?: { blockType?: string; image?: unknown } }[] } } | null)?.root?.children ?? []
  const figureIds = raw.filter((c) => c.type === 'block' && c.fields?.blockType === 'figure').map((c) => idOf(c.fields?.image)).filter((x): x is number => x !== null)
  const media = figureIds.length ? await payload.find({ collection: 'media', where: { id: { in: figureIds } }, limit: figureIds.length, depth: 0, pagination: false, user: staff, overrideAccess: false }) : { docs: [] }
  const byId = new Map(media.docs.map((m) => [m.id, m]))
  let f = 0
  return blocks.map((b) => {
    if (b.kind !== 'figure') return b
    const id = figureIds[f++]
    const m = id !== undefined ? byId.get(id) : undefined
    return m?.url ? { ...b, image: { id: m.id, src: relativeUrl(m.sizes?.card?.url || m.url)!, thumb: relativeUrl(m.sizes?.thumb?.url || m.url)! } } : b
  })
}
