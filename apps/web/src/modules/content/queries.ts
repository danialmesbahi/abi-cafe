import 'server-only'
import { cache } from 'react'
import { draftMode } from 'next/headers'
import { getPayloadClient } from '@/lib/payload'
import { searchKey } from '@/lib/persian'
import type { Post } from '@/payload-types'
import { storyTexts } from './mentions'

const listSelect = {
  title: true,
  slug: true,
  excerpt: true,
  cover: true,
  category: true,
  authors: true,
  publishedAt: true,
  readingTime: true,
  layout: true,
  pinned: true,
  updatedAt: true,
  member: true,
} as const
/** a guest's story carries its writer's name only; nothing else of the card comes along */
const onlyName = { members: { name: true } } as const

const published = { _status: { equals: 'published' } } as const
/** How many stories hang on one page of the wall. */
export const PER_PAGE = 12

type Filter = { category?: string; author?: number; tag?: number }

export async function getPosts({ page = 1, limit = PER_PAGE, category, author, tag }: { page?: number; limit?: number } & Filter = {}) {
  const payload = await getPayloadClient()
  return payload.find({
    collection: 'posts',
    where: {
      and: [
        published,
        ...(category ? [{ 'category.slug': { equals: category } }] : []),
        ...(author ? [{ authors: { in: [author] } }] : []),
        ...(tag ? [{ tags: { in: [tag] } }] : []),
      ],
    },
    sort: '-publishedAt',
    page,
    limit,
    depth: 1,
    select: listSelect, populate: onlyName,
  })
}

/** The story in the big frame: the one the desk pinned (the newest of them), if any. */
export async function getPinned(): Promise<Post | null> {
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'posts', where: { and: [published, { pinned: { equals: true } }] }, sort: '-publishedAt', limit: 1, depth: 1, select: listSelect, populate: onlyName })
  return (res.docs[0] as Post | undefined) ?? null
}

/** The journal's first page: the pinned story leads it, and does not hang twice. */
export async function getFrontPage() {
  const [pinned, newest] = await Promise.all([getPinned(), getPosts()])
  const posts = newest.docs as Post[]
  return { posts: pinned ? [pinned, ...posts.filter((p) => p.id !== pinned.id)] : posts, totalPages: newest.totalPages }
}

export type Term = { id: number; slug: string; title: string; count: number; updatedAt: string }

/** Every author and tag that has a published story, with how many (one light read of all stories). */
export const getTerms = cache(async () => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'posts', where: published, limit: 2000, pagination: false, depth: 1, select: { authors: true, tags: true, updatedAt: true } })
  const gather = (pick: (p: (typeof docs)[number]) => { id: number; slug?: string | null; name: string }[]) => {
    const out = new Map<number, Term>()
    for (const p of docs)
      for (const t of pick(p)) {
        const seen = out.get(t.id)
        if (!seen) out.set(t.id, { id: t.id, slug: t.slug ?? String(t.id), title: t.name, count: 1, updatedAt: p.updatedAt })
        else {
          seen.count++
          if (p.updatedAt > seen.updatedAt) seen.updatedAt = p.updatedAt
        }
      }
    return [...out.values()].sort((a, b) => b.count - a.count || a.title.localeCompare(b.title, 'fa'))
  }
  return {
    authors: gather((p) => (p.authors ?? []).filter((a) => typeof a === 'object')),
    tags: gather((p) => (p.tags ?? []).flatMap((t) => (typeof t === 'object' ? [{ id: t.id, slug: t.slug, name: t.title }] : []))),
  }
})
/** A tag's page is worth a place in search results once it gathers a few stories. */
export const TAG_WORTH = 3

export async function getAuthor(slug: string) {
  const payload = await getPayloadClient()
  return (await payload.find({ collection: 'authors', where: { slug: { equals: slug } }, limit: 1, depth: 1 })).docs[0] ?? null
}

/** Stories that hold every word typed, best first: in the title, then the standfirst, then the text. Forgives آ/ا, ی/ي and half-spaces. */
export async function searchStories(q: string, limit = 24): Promise<Post[]> {
  const words = searchKey(q).split(/\s+/).filter((w) => w.length > 1).slice(0, 8)
  if (!words.length) return []
  const hits = (await storyTexts())
    .map((s, n) => {
      const title = searchKey(s.title)
      const text = searchKey(s.text)
      if (!words.every((w) => text.includes(w))) return null
      return { slug: s.slug, n, score: words.filter((w) => title.includes(w)).length * 10 + words.filter((w) => text.slice(0, 400).includes(w)).length }
    })
    .filter((h): h is NonNullable<typeof h> => h !== null)
    .sort((a, b) => b.score - a.score || a.n - b.n)
    .slice(0, limit)
  if (!hits.length) return []
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'posts', where: { and: [published, { slug: { in: hits.map((h) => h.slug) } }] }, limit, depth: 1, select: listSelect, populate: onlyName })
  const bySlug = new Map((docs as Post[]).map((d) => [d.slug, d]))
  return hits.flatMap((h) => bySlug.get(h.slug) ?? [])
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const payload = await getPayloadClient()
  let draft = false
  try {
    draft = (await draftMode()).isEnabled
  } catch {
    draft = false
  }
  const res = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug } },
    draft,
    overrideAccess: draft,
    limit: 1,
    depth: 2,
  })
  const post = res.docs[0]
  if (!post) return null
  // whose story it is, is closed to the public API; the page signs it with the name and face only
  const signed = await payload.findByID({ collection: 'posts', id: post.id, depth: 2, select: { member: true }, populate: { members: { name: true, avatar: true, photo: true } }, overrideAccess: true })
  return { ...post, member: signed.member }
}

export async function getRelatedPosts(post: Post, limit = 3) {
  const manual = (post.relatedPosts ?? []).filter((p): p is Post => typeof p === 'object' && p !== null)
  if (manual.length >= limit) return manual.slice(0, limit)
  const payload = await getPayloadClient()
  const categoryId = typeof post.category === 'object' ? post.category?.id : post.category
  const res = await payload.find({
    collection: 'posts',
    where: {
      and: [
        published,
        { id: { not_in: [post.id, ...manual.map((m) => m.id)] } },
        ...(categoryId ? [{ category: { equals: categoryId } }] : []),
      ],
    },
    sort: '-publishedAt',
    limit: limit - manual.length,
    depth: 1,
    select: listSelect, populate: onlyName,
  })
  let docs = [...manual, ...(res.docs as Post[])]
  if (docs.length < limit) {
    const more = await payload.find({
      collection: 'posts',
      where: { and: [published, { id: { not_in: [post.id, ...docs.map((d) => d.id)] } }] },
      sort: '-publishedAt',
      limit: limit - docs.length,
      depth: 1,
      select: listSelect, populate: onlyName,
    })
    docs = [...docs, ...(more.docs as Post[])]
  }
  return docs
}

export async function getJournalCategories() {
  const payload = await getPayloadClient()
  return (await payload.find({ collection: 'journal-categories', limit: 50, depth: 0, sort: 'title' })).docs
}
