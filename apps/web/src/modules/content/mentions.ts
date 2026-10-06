import 'server-only'
import { cache } from 'react'
import { getPayloadClient } from '@/lib/payload'
import { lexicalToPlainText } from './lexical-text'

export type StoryLink = { title: string; slug: string }
type Named = { slug: string; title: string }

/** «لته» in «لته‌ات» or «، لته.» but not inside «فلته»: a menu name as a whole word in Persian text. */
export function mentions(text: string, name: string) {
  const n = name.trim()
  if (n.length < 2) return false
  const esc = n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`(^|[^\\p{L}\\p{M}])${esc}(?=$|[^\\p{L}\\p{M}])`, 'u').test(text)
}

export type StoryText = { title: string; slug: string; text: string }

/** Published stories as plain text, newest first (one read per request, shared by every caller). */
export const storyTexts = cache(async (): Promise<StoryText[]> => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'posts',
    where: { _status: { equals: 'published' } },
    sort: '-publishedAt',
    limit: 200,
    depth: 0,
    select: { title: true, slug: true, excerpt: true, content: true },
  })
  return res.docs.map((p) => ({ title: p.title, slug: p.slug ?? String(p.id), text: [p.title, p.excerpt, lexicalToPlainText(p.content)].filter(Boolean).join('\n') }))
})

/**
 * Menu and journal, linked both ways without anyone typing a link: each menu item gets the newest
 * story that names it («داستانش در مجله»), and each story lists the menu items it names.
 */
export function storiesForItems(items: Named[], stories: StoryText[]): Record<string, StoryLink> {
  const out: Record<string, StoryLink> = {}
  for (const it of items) {
    const s = stories.find((p) => mentions(p.text, it.title))
    if (s) out[it.slug] = { title: s.title, slug: s.slug }
  }
  return out
}

export function itemsInText<T extends Named>(text: string, items: T[], max = 4): T[] {
  // longer names first, so «آیس لته» wins over «لته» and the plain one is not listed twice
  const found: T[] = []
  for (const it of [...items].sort((a, b) => b.title.length - a.title.length)) {
    if (found.length >= max) break
    if (mentions(text, it.title) && !found.some((f) => f.title.includes(it.title))) found.push(it)
  }
  return found
}
