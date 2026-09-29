import 'server-only'
import { draftMode } from 'next/headers'
import { getPayloadClient } from '@/lib/payload'
import type { Post } from '@/payload-types'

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
} as const

export async function getPosts({ page = 1, limit = 12, category }: { page?: number; limit?: number; category?: string } = {}) {
  const payload = await getPayloadClient()
  const where = category ? { 'category.slug': { equals: category } } : undefined
  return payload.find({
    collection: 'posts',
    where: { and: [{ _status: { equals: 'published' } }, ...(where ? [where] : [])] },
    sort: '-publishedAt',
    page,
    limit,
    depth: 1,
    select: listSelect,
  })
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
  return res.docs[0] ?? null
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
        { _status: { equals: 'published' } },
        { id: { not_in: [post.id, ...manual.map((m) => m.id)] } },
        ...(categoryId ? [{ category: { equals: categoryId } }] : []),
      ],
    },
    sort: '-publishedAt',
    limit: limit - manual.length,
    depth: 1,
    select: listSelect,
  })
  let docs = [...manual, ...(res.docs as Post[])]
  if (docs.length < limit) {
    const more = await payload.find({
      collection: 'posts',
      where: { and: [{ _status: { equals: 'published' } }, { id: { not_in: [post.id, ...docs.map((d) => d.id)] } }] },
      sort: '-publishedAt',
      limit: limit - docs.length,
      depth: 1,
      select: listSelect,
    })
    docs = [...docs, ...(more.docs as Post[])]
  }
  return docs
}

export async function getJournalCategories() {
  const payload = await getPayloadClient()
  return (await payload.find({ collection: 'journal-categories', limit: 50, depth: 0, sort: 'title' })).docs
}
