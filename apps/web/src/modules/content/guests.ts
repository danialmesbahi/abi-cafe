import 'server-only'
import { characterSrc } from '@abi/contracts/members'
import type { JournalMark } from '@abi/contracts/constants'
import { getPayloadClient } from '@/lib/payload'
import { relativeUrl } from '@/lib/media'
import { photoUrl } from '@/modules/members/server'
import type { JournalNote, Member, Post } from '@/payload-types'
import { lexicalToText } from './guestText'

/** What guests do in the journal, read for its pages: notes, likes, their own shelf. */

export const GUEST_NAME = 'مهمان آبی'
export interface Person {
  name: string
  face: string
}
/** The name and face on a guest's card, as the journal shows them (nothing else of the card leaves the server). */
export function personOf(m: Member | number | null | undefined): Person {
  if (!m || typeof m !== 'object') return { name: GUEST_NAME, face: characterSrc(null) }
  return { name: m.name?.trim() || GUEST_NAME, face: relativeUrl(photoUrl(m.photo as never)) ?? characterSrc(m.avatar) }
}

export interface NoteVM {
  id: number
  body: string
  at: string
  byCafe: boolean
  who: Person
  answers: NoteVM[]
}
const idOf = (v: unknown) => (v && typeof v === 'object' ? (v as { id: number }).id : ((v as number | null | undefined) ?? null))
const noteVM = (n: JournalNote): NoteVM => ({
  id: n.id,
  body: n.body,
  at: n.createdAt,
  byCafe: Boolean(n.byCafe),
  who: n.byCafe ? { name: 'کافه آبی', face: '' } : personOf(n.member),
  answers: [],
})

/** A story's guestbook as everyone reads it: newest note first, its answers under it in the order they came. */
export async function getNotes(postId: number): Promise<NoteVM[]> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'journal-notes',
    where: { and: [{ post: { equals: postId } }, { status: { equals: 'approved' } }] },
    sort: 'createdAt',
    limit: 500,
    pagination: false,
    depth: 2,
    overrideAccess: true,
  })
  const roots = new Map<number, NoteVM>()
  for (const n of docs) if (!idOf(n.parent)) roots.set(n.id, noteVM(n))
  for (const n of docs) {
    const p = idOf(n.parent)
    if (p) roots.get(p)?.answers.push(noteVM(n))
  }
  return [...roots.values()].reverse()
}

/** The newest notes across the journal, each with the story it was left under (the wall's «از دفتر یادبود»). */
export async function getLatestNotes(limit = 3) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'journal-notes',
    where: { and: [{ status: { equals: 'approved' } }, { byCafe: { not_equals: true } }, { parent: { exists: false } }, { 'post._status': { equals: 'published' } }] },
    sort: '-createdAt',
    limit,
    depth: 2,
    overrideAccess: true,
  })
  return docs.flatMap((n) => (typeof n.post === 'object' && n.post?.slug ? [{ ...noteVM(n), story: { title: n.post.title, slug: n.post.slug } }] : []))
}

/** Likes and notes of these stories, in two queries. */
export async function getCounts(ids: number[]): Promise<Map<number, { likes: number; notes: number }>> {
  const out = new Map(ids.map((id) => [id, { likes: 0, notes: 0 }]))
  if (!ids.length) return out
  const payload = await getPayloadClient()
  const find = { limit: 20_000, pagination: false, depth: 0, overrideAccess: true, select: { post: true } } as const
  const [likes, notes] = await Promise.all([
    payload.find({ collection: 'journal-marks', where: { and: [{ kind: { equals: 'like' } }, { post: { in: ids } }] }, ...find }),
    payload.find({ collection: 'journal-notes', where: { and: [{ status: { equals: 'approved' } }, { post: { in: ids } }] }, ...find }),
  ])
  for (const m of likes.docs) out.get(idOf(m.post)!)!.likes++
  for (const n of notes.docs) out.get(idOf(n.post)!)!.notes++
  return out
}

/** The published story behind an address, for the public routes. */
export async function publishedStory(slug: string) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'posts',
    where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] },
    limit: 1,
    depth: 0,
    overrideAccess: true,
    select: { slug: true, title: true, notesOpen: true },
  })
  return docs[0] ?? null
}

/** Where a story stands with its readers, and what this guest did with it. */
export async function storyState(postId: number, memberId: number | null) {
  const payload = await getPayloadClient()
  const count = (kind: JournalMark) => payload.count({ collection: 'journal-marks', where: { and: [{ post: { equals: postId } }, { kind: { equals: kind } }] }, overrideAccess: true })
  const [likes, marks, waiting] = await Promise.all([
    count('like'),
    memberId ? payload.find({ collection: 'journal-marks', where: { and: [{ post: { equals: postId } }, { member: { equals: memberId } }] }, limit: 5, depth: 0, overrideAccess: true }) : null,
    memberId
      ? payload.find({ collection: 'journal-notes', where: { and: [{ post: { equals: postId } }, { member: { equals: memberId } }] }, sort: '-createdAt', limit: 50, depth: 0, overrideAccess: true })
      : null,
  ])
  return {
    likes: likes.totalDocs,
    liked: Boolean(marks?.docs.some((m) => m.kind === 'like')),
    saved: Boolean(marks?.docs.some((m) => m.kind === 'save')),
    /** the guest's own notes: the ones everyone sees (so they can take them back) and the ones still waiting */
    mine: (waiting?.docs ?? []).filter((n) => n.status !== 'rejected').map((n) => ({ id: n.id, body: n.body, at: n.createdAt, waiting: n.status === 'pending', parent: idOf(n.parent) })),
  }
}
export type StoryState = Awaited<ReturnType<typeof storyState>>

export type StoryStage = 'waiting' | 'returned' | 'published'
const storyLink = (p: Post) => ({ id: p.id, title: p.title, slug: p.slug ?? String(p.id), readingTime: p.readingTime ?? null })

/** «قفسه من»: what this guest kept, wrote and said. */
export async function getShelf(memberId: number) {
  const payload = await getPayloadClient()
  const mine = { member: { equals: memberId } }
  const [saved, stories, notes] = await Promise.all([
    payload.find({ collection: 'journal-marks', where: { and: [mine, { kind: { equals: 'save' } }, { 'post._status': { equals: 'published' } }] }, sort: '-createdAt', limit: 100, depth: 1, overrideAccess: true }),
    payload.find({ collection: 'posts', where: mine, sort: '-guestAt', limit: 50, depth: 0, overrideAccess: true }),
    payload.find({ collection: 'journal-notes', where: mine, sort: '-createdAt', limit: 50, depth: 1, overrideAccess: true }),
  ])
  return {
    saved: saved.docs.flatMap((m) => (m.post && typeof m.post === 'object' ? [storyLink(m.post)] : [])),
    stories: stories.docs.map((p) => ({
      ...storyLink(p),
      stage: (p._status === 'published' ? 'published' : p.guestState === 'returned' ? 'returned' : 'waiting') as StoryStage,
      word: p.guestState === 'returned' ? (p.guestNote ?? '') : '',
      at: p.guestAt ?? p.createdAt,
      section: idOf(p.category),
      text: p._status === 'published' ? '' : lexicalToText(p.content),
    })),
    notes: notes.docs.flatMap((n) =>
      n.status !== 'rejected' && n.post && typeof n.post === 'object' ? [{ id: n.id, body: n.body, at: n.createdAt, waiting: n.status === 'pending', story: storyLink(n.post) }] : [],
    ),
  }
}
export type Shelf = Awaited<ReturnType<typeof getShelf>>
