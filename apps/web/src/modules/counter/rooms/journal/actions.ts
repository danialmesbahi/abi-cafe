'use server'

import { revalidatePath } from 'next/cache'
import { getPayloadClient } from '@/lib/payload'
import { actor, logRoom, say, type Done } from '../server'
import { toLexical, type Block } from '@/modules/content/deskBlocks'
import { getStoryBody } from './data'

export async function openStoryAction(id: number): Promise<Done<{ blocks: Block[] }>> {
  try {
    const me = await actor('journal')
    return { ok: true, blocks: await getStoryBody(me, id) }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

type Story = { title: string; excerpt: string; cover: number | null; category: number | null; authors: number[]; layout: string; blocks: Block[] }
const LAYOUTS = ['essay', 'interview', 'photo', 'news']

/**
 * Keep, publish or take down a story. «نگه داشتن» saves a draft (a published story stays as
 * readers know it until the next publish); «انتشار» puts this version on the site.
 */
export async function saveStoryAction(id: number | null, s: Story, mode: 'draft' | 'publish' | 'unpublish'): Promise<Done<{ id: number; slug: string }>> {
  try {
    const me = await actor('journal')
    const title = s.title.trim().slice(0, 160)
    if (!title) return { ok: false, error: 'عنوان را بنویس.' }
    const payload = await getPayloadClient()
    // untouched special blocks may only be blocks this story already had
    let known = new Set<string>()
    if (id !== null) {
      const stored = await payload.findByID({ collection: 'posts', id, draft: true, depth: 0, user: me, overrideAccess: false })
      known = new Set(((stored.content as { root?: { children?: unknown[] } } | null)?.root?.children ?? []).map((c) => JSON.stringify(c)))
    }
    const blocks = s.blocks.filter((b) => b.kind !== 'raw' || known.has(JSON.stringify(b.node)))
    const data = {
      title,
      excerpt: s.excerpt.trim().slice(0, 280) || null,
      cover: s.cover,
      category: s.category,
      authors: s.authors.slice(0, 6),
      layout: LAYOUTS.includes(s.layout) ? s.layout : 'essay',
      content: toLexical(blocks),
      _status: mode === 'publish' ? 'published' : 'draft',
    } as never
    const draft = mode === 'draft'
    const doc = id === null ? await payload.create({ collection: 'posts', data, draft, user: me, overrideAccess: false }) : await payload.update({ collection: 'posts', id, data, draft, user: me, overrideAccess: false })
    if (mode !== 'draft') await logRoom('journal', `${title}: ${mode === 'publish' ? 'منتشر شد' : 'از سایت برداشته شد'}`, me)
    revalidatePath('/counter/journal')
    return { ok: true, id: doc.id, slug: doc.slug ?? String(doc.id) }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

export async function deleteStoryAction(id: number): Promise<Done> {
  try {
    const me = await actor('journal')
    const payload = await getPayloadClient()
    const doc = await payload.delete({ collection: 'posts', id, user: me, overrideAccess: false })
    await logRoom('journal', `نوشته دور انداخته شد: ${doc.title}`, me)
    revalidatePath('/counter/journal')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}
