'use server'

import { revalidatePath } from 'next/cache'
import { JOURNAL_LIMITS } from '@abi/contracts/constants'
import { getPayloadClient } from '@/lib/payload'
import type { Staff } from '../../session'
import { actor, logRoom, say, type Done } from '../server'
import type { NoteStatus } from './data'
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

export type Story = {
  title: string
  excerpt: string
  cover: number | null
  category: number | null
  authors: number[]
  layout: string
  blocks: Block[]
  slug: string
  /** tag ids; a string is a new tag, made as the story is kept */
  tags: (number | string)[]
  points: string[]
  sources: { title: string; url: string }[]
  seoTitle: string
  seoDescription: string
  pinned: boolean
  notesOpen: boolean
}
const LAYOUTS = ['essay', 'interview', 'photo', 'news']

/** The tags of a story: the ones that exist, and a new one for each word that has none yet. */
async function tagsOf(list: (number | string)[], me: Staff): Promise<{ id: number; title: string }[]> {
  const payload = await getPayloadClient()
  const as = { user: me, overrideAccess: false } as const
  const out = new Map<number, string>()
  for (const t of list.slice(0, 8)) {
    if (typeof t === 'number') {
      const doc = await payload.findByID({ collection: 'tags', id: t, depth: 0, ...as }).catch(() => null)
      if (doc) out.set(doc.id, doc.title)
      continue
    }
    const title = t.trim().replace(/^#/, '').slice(0, 40)
    if (!title) continue
    const there = (await payload.find({ collection: 'tags', where: { title: { equals: title } }, limit: 1, depth: 0, ...as })).docs[0]
    const doc = there ?? (await payload.create({ collection: 'tags', data: { title } as never, depth: 0, ...as }))
    out.set(doc.id, doc.title)
  }
  return [...out].map(([id, title]) => ({ id, title }))
}

/**
 * Keep, publish or take down a story. «نگه داشتن» saves a draft (a published story stays as
 * readers know it until the next publish); «انتشار» puts this version on the site.
 */
export async function saveStoryAction(id: number | null, s: Story, mode: 'draft' | 'publish' | 'unpublish'): Promise<Done<{ id: number; slug: string; tags: { id: number; title: string }[] }>> {
  try {
    const me = await actor('journal')
    const title = s.title.trim().slice(0, 160)
    if (!title) return { ok: false, error: 'عنوان را بنویس.' }
    const payload = await getPayloadClient()
    // untouched special blocks may only be blocks this story already had
    let known = new Set<string>()
    let live = false
    if (id !== null) {
      const stored = await payload.findByID({ collection: 'posts', id, draft: true, depth: 0, user: me, overrideAccess: false })
      live = (await payload.count({ collection: 'posts', where: { and: [{ id: { equals: id } }, { _status: { equals: 'published' } }] }, user: me, overrideAccess: false })).totalDocs > 0
      known = new Set(((stored.content as { root?: { children?: unknown[] } } | null)?.root?.children ?? []).map((c) => JSON.stringify(c)))
    }
    const blocks = s.blocks.filter((b) => b.kind !== 'raw' || known.has(JSON.stringify(b.node)))
    const tags = await tagsOf(s.tags, me)
    const link = (u: string) => (/^https?:\/\/\S+$/.test(u.trim()) ? u.trim().slice(0, 500) : null)
    const data = {
      title,
      excerpt: s.excerpt.trim().slice(0, 280) || null,
      cover: s.cover,
      category: s.category,
      authors: s.authors.slice(0, 6),
      layout: LAYOUTS.includes(s.layout) ? s.layout : 'essay',
      content: toLexical(blocks),
      ...(s.slug.trim() ? { slug: s.slug } : {}),
      tags: tags.map((t) => t.id),
      keyPoints: s.points.map((t) => ({ text: t.trim().slice(0, 220) })).filter((k) => k.text).slice(0, 5),
      sources: s.sources.map((x) => ({ title: x.title.trim().slice(0, 160) || link(x.url), url: link(x.url) })).filter((x) => x.title).slice(0, 12),
      meta: { title: s.seoTitle.trim().slice(0, 100) || null, description: s.seoDescription.trim().slice(0, 320) || null },
      pinned: s.pinned,
      notesOpen: s.notesOpen,
      _status: mode === 'publish' ? 'published' : 'draft',
    } as never
    // a draft beside the story that is on the site; a story that never was there is kept as itself
    const draft = mode === 'draft' && live
    const doc = id === null ? await payload.create({ collection: 'posts', data, draft, user: me, overrideAccess: false }) : await payload.update({ collection: 'posts', id, data, draft, user: me, overrideAccess: false })
    if (mode !== 'draft') await logRoom('journal', `${title}: ${mode === 'publish' ? 'منتشر شد' : 'از سایت برداشته شد'}`, me)
    revalidatePath('/counter/journal')
    return { ok: true, id: doc.id, slug: doc.slug ?? String(doc.id), tags }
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

/** A guest's story goes back to its writer with a word from the café; it opens again in their own shelf. */
export async function returnStoryAction(id: number, note: string): Promise<Done> {
  try {
    const me = await actor('journal')
    const words = note.trim().slice(0, 500)
    if (!words) return { ok: false, error: 'بنویس چه چیزی را عوض کند.' }
    const payload = await getPayloadClient()
    const post = await payload.findByID({ collection: 'posts', id, depth: 0, user: me, overrideAccess: false })
    if (!post.member || post._status === 'published') return { ok: false, error: 'این نوشته روی میز مهمان نیست.' }
    const doc = await payload.update({ collection: 'posts', id, data: { guestState: 'returned', guestNote: words, _status: 'draft' }, user: me, overrideAccess: false })
    await logRoom('journal', `برگشت پیش نویسنده: ${doc.title}`, me)
    revalidatePath('/counter/journal')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** Into the book, aside, or back to waiting. */
export async function decideNoteAction(id: number, status: NoteStatus): Promise<Done> {
  try {
    if (!['pending', 'approved', 'rejected'].includes(status)) return { ok: false, error: 'این تصمیم شناخته نشد.' }
    const me = await actor('journal')
    const payload = await getPayloadClient()
    await payload.update({ collection: 'journal-notes', id, data: { status }, user: me, overrideAccess: false })
    revalidatePath('/counter/journal')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** The café answers a note, in its own name; the note goes into the book with it. */
export async function answerNoteAction(id: number, body: string): Promise<Done> {
  try {
    const me = await actor('journal')
    const words = body.trim().slice(0, JOURNAL_LIMITS.noteMax)
    if (words.length < JOURNAL_LIMITS.noteMin) return { ok: false, error: 'جواب را بنویس.' }
    const payload = await getPayloadClient()
    const as = { user: me, overrideAccess: false } as const
    const note = await payload.findByID({ collection: 'journal-notes', id, depth: 0, ...as })
    if (note.status !== 'approved') await payload.update({ collection: 'journal-notes', id, data: { status: 'approved' }, ...as })
    await payload.create({ collection: 'journal-notes', data: { post: note.post, parent: (note.parent as number | null) ?? note.id, body: words, status: 'approved', byCafe: true }, ...as })
    revalidatePath('/counter/journal')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

export async function deleteNoteAction(id: number): Promise<Done> {
  try {
    const me = await actor('journal')
    const payload = await getPayloadClient()
    await payload.delete({ collection: 'journal-notes', id, user: me, overrideAccess: false })
    revalidatePath('/counter/journal')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

export type ShelfKind = 'sections' | 'authors' | 'tags'
export type ShelfDraft = { title: string; description?: string; role?: string; bio?: string; avatar?: number | null; links?: { label: string; url: string }[] }
const COLLECTION = { sections: 'journal-categories', authors: 'authors', tags: 'tags' } as const

/** Make or change a section, a writer or a tag. Its address is made once from its name and then stays, so links keep working. */
export async function saveShelfAction(kind: ShelfKind, id: number | null, d: ShelfDraft): Promise<Done<{ id: number }>> {
  try {
    const me = await actor('journal')
    const title = d.title.trim().slice(0, 60)
    if (!title) return { ok: false, error: 'اسمش را بنویس.' }
    const data =
      kind === 'authors'
        ? {
            name: title,
            role: d.role?.trim().slice(0, 80) || null,
            bio: d.bio?.trim().slice(0, 600) || null,
            avatar: d.avatar ?? null,
            links: (d.links ?? []).filter((l) => /^https:\/\/\S+$/.test(l.url.trim())).slice(0, 5).map((l) => ({ label: l.label.trim().slice(0, 40) || new URL(l.url.trim()).hostname, url: l.url.trim() })),
          }
        : { title, ...(kind === 'sections' ? { description: d.description?.trim().slice(0, 300) || null } : {}) }
    const payload = await getPayloadClient()
    const as = { collection: COLLECTION[kind], data: data as never, user: me, overrideAccess: false, depth: 0 } as const
    const doc = id === null ? await payload.create(as) : await payload.update({ ...as, id })
    revalidatePath('/counter/journal')
    return { ok: true, id: doc.id }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** Take one off the shelf: only while no story stands under it. */
export async function deleteShelfAction(kind: ShelfKind, id: number): Promise<Done> {
  try {
    const me = await actor('journal')
    const payload = await getPayloadClient()
    const where = kind === 'sections' ? { category: { equals: id } } : { [kind]: { in: [id] } }
    const held = await payload.count({ collection: 'posts', where: where as never, user: me, overrideAccess: false })
    if (held.totalDocs) return { ok: false, error: 'هنوز نوشته‌ای زیر این اسم هست.' }
    await payload.delete({ collection: COLLECTION[kind], id, user: me, overrideAccess: false })
    revalidatePath('/counter/journal')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}
