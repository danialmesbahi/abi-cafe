import type { MetadataRoute } from 'next'
import type { CollectionSlug, GlobalSlug, Where } from 'payload'
import { getPayloadClient } from '@/lib/payload'
import { absolute } from '@/lib/site'
import { getMenu } from '@/modules/menu/queries'
import { itemPath } from '@/modules/menu/itemPage'
import { authorPath, tagPath } from '@/modules/content/ld'
import { getTerms, TAG_WORTH } from '@/modules/content/queries'
import { offSections } from '@/modules/engine/server'
import { sectionOfPath } from '@/modules/engine/sections'

export const revalidate = 3600

type Payload = Awaited<ReturnType<typeof getPayloadClient>>

/** When a list last really changed (newest updatedAt), so search engines can trust lastmod. */
async function lastChange(payload: Payload, collection: CollectionSlug, where?: Where, overrideAccess = true) {
  const res = await payload.find({ collection, where, sort: '-updatedAt', limit: 1, depth: 0, overrideAccess, select: { updatedAt: true } as never })
  const at = (res.docs[0] as { updatedAt?: string } | undefined)?.updatedAt
  return at ? new Date(at) : undefined
}
async function globalChange(payload: Payload, slug: GlobalSlug) {
  const g = (await payload.findGlobal({ slug, depth: 0 })) as { updatedAt?: string }
  return g.updatedAt ? new Date(g.updatedAt) : undefined
}
const newest = (...dates: (Date | undefined)[]) => {
  const ts = dates.filter((d): d is Date => Boolean(d)).map((d) => d.getTime())
  return ts.length ? new Date(Math.max(...ts)) : undefined
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // sections switched off in «موتورخانه» leave the sitemap (and so, in time, the search results)
  const off = await offSections()
  const open = (list: MetadataRoute.Sitemap) => list.filter((e) => {
    const section = sectionOfPath(new URL(e.url).pathname)
    return !section || !off.includes(section)
  })
  return open(await everything())
}

async function everything(): Promise<MetadataRoute.Sitemap> {
  const base = (dates: Partial<Record<'home' | 'menu' | 'journal' | 'voices' | 'about', Date>> = {}, menuImages?: string[]): MetadataRoute.Sitemap => [
    { url: absolute('/'), lastModified: dates.home, changeFrequency: 'daily', priority: 1 },
    // the menu's drawings, so «چای کرک» or «آفوگاتو» in image search can lead to the café
    { url: absolute('/menu'), lastModified: dates.menu, changeFrequency: 'daily', priority: 0.9, images: menuImages?.length ? menuImages : undefined },
    { url: absolute('/journal'), lastModified: dates.journal, changeFrequency: 'weekly', priority: 0.7 },
    { url: absolute('/voices'), lastModified: dates.voices, changeFrequency: 'weekly', priority: 0.6 },
    { url: absolute('/about'), lastModified: dates.about, changeFrequency: 'monthly', priority: 0.7 },
    { url: absolute('/surveys'), changeFrequency: 'monthly', priority: 0.3 },
    { url: absolute('/privacy'), changeFrequency: 'yearly', priority: 0.2 },
  ]
  try {
    const payload = await getPayloadClient()
    const published: Where = { _status: { equals: 'published' } }
    const [posts, cats, menuItems, menuCats, settings, home, voices, journal, menuNow, terms] = await Promise.all([
      payload.find({ collection: 'posts', where: published, limit: 1000, depth: 1, select: { slug: true, updatedAt: true, cover: true } }),
      payload.find({ collection: 'journal-categories', limit: 100, depth: 0, select: { slug: true, updatedAt: true } }),
      lastChange(payload, 'menu-items'),
      lastChange(payload, 'menu-categories'),
      globalChange(payload, 'site-settings'),
      globalChange(payload, 'home-page'),
      lastChange(payload, 'voices', undefined, false),
      lastChange(payload, 'posts', published),
      getMenu('fa').catch(() => null),
      getTerms(),
    ])
    const menuImages = [...new Set((menuNow?.categories ?? []).flatMap((c) => c.items.map((i) => i.image?.src)).filter((src): src is string => Boolean(src)))].map((src) =>
      src.startsWith('http') ? src : absolute(src),
    )
    const menu = newest(menuItems, menuCats, settings)
    return [
      ...base({ home: newest(home, settings, menu, journal), menu, journal, voices, about: settings }, menuImages),
      // each item's own page, with its drawing: «چای کرک» or «املت خرما» in search leads to it
      ...(menuNow?.categories ?? []).flatMap((c) =>
        c.items.map((i) => ({
          url: absolute(itemPath(i.slug)),
          lastModified: menu,
          changeFrequency: 'weekly' as const,
          priority: 0.6,
          images: i.image ? [i.image.src.startsWith('http') ? i.image.src : absolute(i.image.src)] : undefined,
        })),
      ),
      ...cats.docs.map((c) => ({ url: absolute(`/journal/category/${c.slug}`), lastModified: new Date(c.updatedAt), changeFrequency: 'weekly' as const, priority: 0.5 })),
      // a writer's page, and a tag's once enough stories share it (a thinner one says noindex itself)
      ...terms.authors.map((a) => ({ url: absolute(authorPath(a)), lastModified: new Date(a.updatedAt), changeFrequency: 'monthly' as const, priority: 0.4 })),
      ...terms.tags.filter((t) => t.count >= TAG_WORTH).map((t) => ({ url: absolute(tagPath(t)), lastModified: new Date(t.updatedAt), changeFrequency: 'weekly' as const, priority: 0.4 })),
      { url: absolute('/journal/write'), changeFrequency: 'yearly' as const, priority: 0.3 },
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
    return base()
  }
}
