import { ORG_ID } from '@/lib/jsonld'
import { asMedia, mediaAbsoluteUrl } from '@/lib/media'
import { absolute } from '@/lib/site'
import { shareCard } from '@/lib/seo'
import { itemPath } from '@/modules/menu/itemPage'
import type { Author, JournalCategory, Post, Tag } from '@/payload-types'
import type { NoteVM } from './guests'

/** The journal's structured data: what search engines and answer engines read to say who wrote what, and when. */

export const authorPath = (a: Pick<Author, 'slug' | 'id'>) => `/journal/author/${a.slug ?? a.id}`
export const tagPath = (t: { slug?: string | null; id: number }) => `/journal/tag/${t.slug ?? t.id}`
export const authorsOf = (post: Pick<Post, 'authors'>): Author[] => (post.authors ?? []).filter((a): a is Author => Boolean(a) && typeof a === 'object')

/** The café's own desk («تحریریه آبی») is the café itself, not a person. */
export const isDesk = (a: Pick<Author, 'name'>) => /تحریریه|کافه آبی/.test(a.name)

/** A writer as search engines judge expertise (E-E-A-T): a real person with their bio, picture and own pages. */
export function personLd(a: Author) {
  if (isDesk(a)) return { '@id': ORG_ID }
  const sameAs = (a.links ?? []).map((l) => l.url).filter((u) => /^https:\/\//.test(u))
  return {
    '@type': 'Person',
    '@id': `${absolute(authorPath(a))}#person`,
    name: a.name,
    url: absolute(authorPath(a)),
    jobTitle: a.role ?? undefined,
    description: a.bio ?? undefined,
    image: mediaAbsoluteUrl(a.avatar as never, 'card') ?? undefined,
    sameAs: sameAs.length ? sameAs : undefined,
    worksFor: { '@id': ORG_ID },
  }
}

/** A guest's story is signed by the guest's own name; it has no page of its own. */
export const guestLd = (name: string) => ({ '@type': 'Person', name })

/** A list page (the journal, a section, a tag): its stories in order, each with its address and dates. */
export function listLd(o: { type?: 'Blog' | 'CollectionPage'; name: string; description?: string; path: string; posts: Post[] }) {
  const url = absolute(o.path)
  const stories = o.posts.map((p) => ({
    '@type': 'BlogPosting',
    '@id': `${absolute(`/journal/${p.slug}`)}#story`,
    headline: p.title,
    url: absolute(`/journal/${p.slug}`),
    datePublished: p.publishedAt ?? undefined,
    dateModified: p.updatedAt ?? undefined,
    image: mediaAbsoluteUrl(p.cover as never, 'og') ?? undefined,
    author: p.member ? guestLd(typeof p.member === 'object' ? (p.member.name ?? 'مهمان آبی') : 'مهمان آبی') : authorsOf(p).length ? authorsOf(p).map((a) => (isDesk(a) ? { '@id': ORG_ID } : { '@type': 'Person', name: a.name, url: absolute(authorPath(a)) })) : { '@id': ORG_ID },
  }))
  return {
    '@context': 'https://schema.org',
    '@type': o.type ?? 'CollectionPage',
    '@id': `${url}#list`,
    name: o.name,
    description: o.description,
    url,
    inLanguage: 'fa-IR',
    publisher: { '@id': ORG_ID },
    ...(o.type === 'Blog' ? { blogPost: stories } : { mainEntity: { '@type': 'ItemList', itemListElement: stories.map((s, n) => ({ '@type': 'ListItem', position: n + 1, item: s })) } }),
  }
}

/** Rewritten after it was published (a day or more later), so the page says when. */
export const isRenewed = (p: Pick<Post, 'publishedAt' | 'updatedAt'>) => Boolean(p.publishedAt) && Date.parse(p.updatedAt) - Date.parse(p.publishedAt!) > 864e5

const noteLd = (n: NoteVM, url: string): object => ({
  '@type': 'Comment',
  '@id': `${url}#note-${n.id}`,
  text: n.body,
  dateCreated: n.at,
  author: n.byCafe ? { '@id': ORG_ID } : guestLd(n.who.name),
  comment: n.answers.length ? n.answers.map((a) => noteLd(a, url)) : undefined,
})

/** One story, whole: who, when, what it is about, what it cites, what its readers wrote. */
export function storyLd(o: {
  post: Post
  category: JournalCategory | null
  tags: Tag[]
  plain: string
  onMenu: { slug: string; title: string }[]
  points: string[]
  sources: { title: string; url?: string | null }[]
  notes: NoteVM[]
  likes: number
  guest?: string
}) {
  const { post, notes } = o
  const url = absolute(`/journal/${post.slug}`)
  const authors = authorsOf(post)
  const cover = asMedia(post.cover)
  const noteCount = notes.reduce((n, x) => n + 1 + x.answers.length, 0)
  return {
    '@context': 'https://schema.org',
    '@type': post.layout === 'news' ? 'NewsArticle' : 'BlogPosting',
    '@id': `${url}#story`,
    headline: post.title,
    description: post.excerpt ?? undefined,
    abstract: o.points.length ? o.points.join(' ') : undefined,
    inLanguage: 'fa-IR',
    mainEntityOfPage: url,
    url,
    isPartOf: { '@id': `${absolute('/journal')}#list` },
    datePublished: post.publishedAt ?? post.createdAt,
    dateModified: post.updatedAt,
    image: [mediaAbsoluteUrl(cover, 'og'), mediaAbsoluteUrl(cover, 'wide')].filter(Boolean).length
      ? [...new Set([mediaAbsoluteUrl(cover, 'og'), mediaAbsoluteUrl(cover, 'wide')].filter(Boolean))]
      : absolute(shareCard(`/journal/${post.slug}`, post.title).url),
    author: o.guest ? guestLd(o.guest) : authors.length ? authors.map(personLd) : { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    articleSection: o.category?.title,
    keywords: o.tags.map((t) => t.title).join(', ') || undefined,
    wordCount: o.plain.split(/\s+/).filter(Boolean).length,
    timeRequired: post.readingTime ? `PT${post.readingTime}M` : undefined,
    isAccessibleForFree: true,
    about: o.tags.length ? o.tags.map((t) => ({ '@type': 'Thing', name: t.title })) : { '@id': ORG_ID },
    mentions: o.onMenu.length ? o.onMenu.map((i) => ({ '@type': 'MenuItem', name: i.title, url: absolute(itemPath(i.slug)) })) : undefined,
    citation: o.sources.length ? o.sources.map((x) => ({ '@type': 'CreativeWork', name: x.title, url: x.url || undefined })) : undefined,
    commentCount: noteCount || undefined,
    comment: notes.length ? notes.slice(0, 30).map((n) => noteLd(n, url)) : undefined,
    interactionStatistic: o.likes ? { '@type': 'InteractionCounter', interactionType: 'https://schema.org/LikeAction', userInteractionCount: o.likes } : undefined,
  }
}
