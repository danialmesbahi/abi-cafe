import type { MetadataRoute } from 'next'
import { getPayloadClient } from '@/lib/payload'
import { absolute } from '@/lib/site'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const base: MetadataRoute.Sitemap = [
    { url: absolute('/'), lastModified: now, changeFrequency: 'daily', priority: 1 },
    { url: absolute('/menu'), lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: absolute('/journal'), lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: absolute('/voices'), lastModified: now, changeFrequency: 'weekly', priority: 0.6 },
    { url: absolute('/surveys'), changeFrequency: 'monthly', priority: 0.3 },
    { url: absolute('/privacy'), changeFrequency: 'yearly', priority: 0.2 },
  ]
  try {
    const payload = await getPayloadClient()
    const [posts, cats] = await Promise.all([
      payload.find({ collection: 'posts', where: { _status: { equals: 'published' } }, limit: 1000, depth: 1, select: { slug: true, updatedAt: true, cover: true } }),
      payload.find({ collection: 'journal-categories', limit: 100, depth: 0, select: { slug: true, updatedAt: true } }),
    ])
    return [
      ...base,
      ...cats.docs.map((c) => ({ url: absolute(`/journal/category/${c.slug}`), lastModified: new Date(c.updatedAt), changeFrequency: 'weekly' as const, priority: 0.5 })),
      ...posts.docs.map((p) => {
        const cover = typeof p.cover === 'object' && p.cover?.url ? p.cover.url : null
        return {
          url: absolute(`/journal/${p.slug}`),
          lastModified: new Date(p.updatedAt),
          changeFrequency: 'monthly' as const,
          priority: 0.6,
          images: cover ? [cover.startsWith('http') ? cover : absolute(cover)] : undefined,
        }
      }),
    ]
  } catch {
    return base
  }
}
