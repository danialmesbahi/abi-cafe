import 'server-only'
import { sql } from '@payloadcms/db-postgres'
import { getPayloadClient } from '@/lib/payload'
import { relativeUrl } from '@/lib/media'
import type { Staff } from '../../session'
import { toDeskImage, type DeskImage } from '../menu/data'
import { toBlocks, type Block } from '@/modules/content/deskBlocks'
import { getCounts, personOf } from '@/modules/content/guests'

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
  tags: number[]
  points: string[]
  sources: { title: string; url: string }[]
  seoTitle: string
  seoDescription: string
  pinned: boolean
  notesOpen: boolean
  /** a guest's own story: who sent it, how it stands, what the café wrote back */
  guest: { name: string; face: string; state: 'waiting' | 'returned' | 'accepted'; note: string; at: string } | null
  /** read to the end, liked, noted: on the site so far */
  reads: number
  likes: number
  notes: number
}
export interface Desk {
  sheets: Sheet[]
  categories: { id: number; title: string }[]
  authors: { id: number; name: string }[]
  tags: { id: number; title: string }[]
}

/** How many people read each story to its end, by address. */
async function readsBySlug(): Promise<Map<string, number>> {
  const payload = await getPayloadClient()
  const db = (payload.db as unknown as { drizzle: { execute: (q: unknown) => Promise<{ rows: { slug: string; n: number }[] }> } }).drizzle
  const { rows } = await db.execute(sql`select props->>'slug' as slug, count(*)::int as n from analytics_events where name = 'article_read' group by 1`)
  return new Map(rows.map((r) => [r.slug, r.n]))
}

/** What waits for a person: guests' notes to read, and guests' stories. */
export async function getWaiting(staff: Staff) {
  const payload = await getPayloadClient()
  const as = { user: staff, overrideAccess: false } as const
  const [notes, stories] = await Promise.all([
    payload.count({ collection: 'journal-notes', where: { status: { equals: 'pending' } }, ...as }),
    payload.count({ collection: 'posts', where: { and: [{ guestState: { equals: 'waiting' } }, { _status: { equals: 'draft' } }] }, ...as }),
  ])
  return { notes: notes.totalDocs, stories: stories.totalDocs }
}

const idOf = (v: unknown): number | null => (v && typeof v === 'object' ? ((v as { id?: number }).id ?? null) : typeof v === 'number' ? v : null)

export async function getWritingDesk(staff: Staff): Promise<Desk> {
  const payload = await getPayloadClient()
  const [latest, live, cats, authors, tags, reads] = await Promise.all([
    payload.find({ collection: 'posts', draft: true, sort: '-updatedAt', limit: 200, depth: 1, pagination: false, user: staff, overrideAccess: false }),
    payload.find({ collection: 'posts', where: { _status: { equals: 'published' } }, limit: 500, depth: 0, pagination: false, user: staff, overrideAccess: false, select: { updatedAt: true } }),
    payload.find({ collection: 'journal-categories', limit: 100, depth: 0, pagination: false, user: staff, overrideAccess: false }),
    payload.find({ collection: 'authors', limit: 200, depth: 0, pagination: false, user: staff, overrideAccess: false }),
    payload.find({ collection: 'tags', limit: 300, depth: 0, pagination: false, sort: 'title', user: staff, overrideAccess: false }),
    readsBySlug(),
  ])
  const counts = await getCounts(live.docs.map((d) => d.id))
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
      tags: (p.tags ?? []).map(idOf).filter((x): x is number => x !== null),
      points: (p.keyPoints ?? []).map((k) => k.text),
      sources: (p.sources ?? []).map((x) => ({ title: x.title, url: x.url ?? '' })),
      seoTitle: p.meta?.title ?? '',
      seoDescription: p.meta?.description ?? '',
      pinned: Boolean(p.pinned),
      notesOpen: p.notesOpen !== false,
      guest: p.member ? { ...personOf(p.member), state: p.guestState ?? 'waiting', note: p.guestNote ?? '', at: p.guestAt ?? p.createdAt } : null,
      reads: reads.get(p.slug ?? '') ?? 0,
      likes: counts.get(p.id)?.likes ?? 0,
      notes: counts.get(p.id)?.notes ?? 0,
    })),
    categories: cats.docs.map((c) => ({ id: c.id, title: c.title })),
    authors: authors.docs.map((a) => ({ id: a.id, name: a.name })),
    tags: tags.docs.map((t) => ({ id: t.id, title: t.title })),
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

export type NoteStatus = 'pending' | 'approved' | 'rejected'
export interface BookNote {
  id: number
  body: string
  at: string
  status: NoteStatus
  byCafe: boolean
  who: { name: string; face: string }
  story: { title: string; slug: string } | null
  /** the note it answers */
  to: { name: string; body: string } | null
  readBy: string | null
}

/** The guestbook as the counter reads it, newest first. */
export async function getBook(staff: Staff): Promise<BookNote[]> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'journal-notes', sort: '-createdAt', limit: 300, pagination: false, depth: 2, user: staff, overrideAccess: false })
  const cafe = { name: 'کافه آبی', face: '' }
  return docs.map((n) => {
    const up = n.parent && typeof n.parent === 'object' ? n.parent : null
    const by = n.moderatedBy && typeof n.moderatedBy === 'object' ? n.moderatedBy : null
    return {
      id: n.id,
      body: n.body,
      at: n.createdAt,
      status: n.status,
      byCafe: Boolean(n.byCafe),
      who: n.byCafe ? cafe : personOf(n.member),
      story: n.post && typeof n.post === 'object' ? { title: n.post.title, slug: n.post.slug ?? String(n.post.id) } : null,
      to: up ? { name: up.byCafe ? cafe.name : personOf(up.member).name, body: up.body } : null,
      readBy: by?.name ?? null,
    }
  })
}

export interface ShelfRow {
  id: number
  title: string
  slug: string
  stories: number
}
export interface AuthorRow extends ShelfRow {
  role: string
  bio: string
  avatar: DeskImage | null
  links: { label: string; url: string }[]
}
export interface Shelves {
  sections: (ShelfRow & { description: string })[]
  authors: AuthorRow[]
  tags: ShelfRow[]
}

/** «بخش‌ها و نام‌ها»: what the stories are filed under, with how many stories (drafts too) each holds. */
export async function getShelves(staff: Staff): Promise<Shelves> {
  const payload = await getPayloadClient()
  const as = { limit: 300, pagination: false, user: staff, overrideAccess: false } as const
  const [sections, authors, tags, posts] = await Promise.all([
    payload.find({ collection: 'journal-categories', depth: 0, sort: 'title', ...as }),
    payload.find({ collection: 'authors', depth: 1, sort: 'name', ...as }),
    payload.find({ collection: 'tags', depth: 0, sort: 'title', ...as }),
    payload.find({ collection: 'posts', depth: 0, ...as, limit: 2000, select: { category: true, authors: true, tags: true } }),
  ])
  const tally = (pick: (p: (typeof posts.docs)[number]) => unknown[]) => {
    const m = new Map<number, number>()
    for (const p of posts.docs) for (const v of pick(p)) if (idOf(v) !== null) m.set(idOf(v)!, (m.get(idOf(v)!) ?? 0) + 1)
    return m
  }
  const bySection = tally((p) => [p.category])
  const byAuthor = tally((p) => p.authors ?? [])
  const byTag = tally((p) => p.tags ?? [])
  return {
    sections: sections.docs.map((c) => ({ id: c.id, title: c.title, slug: c.slug ?? '', description: c.description ?? '', stories: bySection.get(c.id) ?? 0 })),
    authors: authors.docs.map((a) => ({
      id: a.id,
      title: a.name,
      slug: a.slug ?? '',
      role: a.role ?? '',
      bio: a.bio ?? '',
      avatar: toDeskImage(a.avatar),
      links: (a.links ?? []).map((l) => ({ label: l.label, url: l.url })),
      stories: byAuthor.get(a.id) ?? 0,
    })),
    tags: tags.docs.map((t) => ({ id: t.id, title: t.title, slug: t.slug ?? '', stories: byTag.get(t.id) ?? 0 })),
  }
}
