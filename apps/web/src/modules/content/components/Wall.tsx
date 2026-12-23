import Link from 'next/link'
import type { ReactNode } from 'react'
import { formatDate, toFaDigits } from '@/lib/persian'
import { personOf } from '../guests'
import type { JournalCategory, Post } from '@/payload-types'
import { Icon } from '@/ui/Icon'
import { MediaImage } from '@/ui/MediaImage'
import type { MediaLike } from '@/lib/media'
import s from './wall.module.css'

/**
 * «دیوار آبی»: the café hangs its guests' favourite pictures on its walls, so the journal does the
 * same with its stories. Each one is a framed picture on two cords from the picture rail, with a
 * museum's label beside it. One wall for every list of stories: the journal, its sections, an
 * author, a tag, the homepage, «بعد از این بخوانید».
 */

/** A picture in its frame: navy moulding, white mat. A story with no picture (a guest's, usually) hangs its own first words instead, set large. */
export function Framed({ media, words, sizes, priority, hung = true, className }: { media?: MediaLike; words?: string | null; sizes?: string; priority?: boolean; hung?: boolean; className?: string }) {
  return (
    <span className={className ? `${s.hang} ${className}` : s.hang} data-hung={hung || undefined}>
      <span className={s.frame}>
        <span className={s.picture} data-tide-on={media ? '' : undefined}>
          {media ? (
            <MediaImage media={media} sizes={sizes} priority={priority} className={s.img} />
          ) : (
            <span className={s.plate} aria-hidden="true">
              <span>{words}</span>
            </span>
          )}
        </span>
      </span>
    </span>
  )
}

/** The line a museum prints under a title: section, date, how long it takes. */
export function WorkLine({ post, date = true }: { post: Post; date?: boolean }) {
  const section = post.category && typeof post.category === 'object' ? (post.category as JournalCategory).title : null
  return (
    <span className={s.line}>
      {post.member ? <span>نوشته {personOf(post.member).name}</span> : null}
      {section && <span>{section}</span>}
      {date && post.publishedAt && <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>}
      {post.readingTime ? <span>{toFaDigits(post.readingTime)} دقیقه</span> : null}
    </span>
  )
}

type HeadingTag = 'h2' | 'h3'

function Work({ post, heading: Heading, sizes }: { post: Post; heading: HeadingTag; sizes: string }) {
  return (
    <article className={s.work}>
      <Link href={`/journal/${post.slug}`} className={s.link}>
        <Framed media={post.cover} words={post.excerpt || post.title} sizes={sizes} />
        <span className={s.label}>
          <Heading className={s.title}>{post.title}</Heading>
          <WorkLine post={post} />
        </span>
      </Link>
    </article>
  )
}

/** The lead: hung large, its label beside it with the standfirst. */
export function LeadWork({ post, heading: Heading = 'h2', foot }: { post: Post; heading?: HeadingTag; foot?: ReactNode }) {
  return (
    <article className={`${s.work} ${s.lead}`}>
      <Link href={`/journal/${post.slug}`} className={s.link}>
        <Framed media={post.cover} words={post.excerpt || post.title} priority sizes="(min-width: 960px) 46rem, 100vw" />
        <span className={s.label}>
          <Heading className={s.title}>{post.title}</Heading>
          {post.excerpt && <span className={s.excerpt}>{post.excerpt}</span>}
          <WorkLine post={post} />
          {foot}
        </span>
      </Link>
    </article>
  )
}

/** The empty frame: a place on the wall kept for the guest's own story. */
function EmptyFrame({ heading: Heading }: { heading: HeadingTag }) {
  return (
    <article className={`${s.work} ${s.vacant}`}>
      <Link href="/journal/write" className={s.link}>
        <span className={s.hang} data-hung>
          <span className={s.frame}>
            <span className={s.picture}>
              <span className={s.invite}>
                <Icon name="pen" size={30} />
                جای نوشته تو
              </span>
            </span>
          </span>
        </span>
        <span className={s.label}>
          <Heading className={s.title}>قصه‌ای از کافه یا بوشهر داری؟</Heading>
          <span className={s.line}>بنویس؛ با اسم خودت اینجا قاب می‌شود.</span>
        </span>
      </Link>
    </article>
  )
}

/**
 * The hung stories, three to a row on a wide wall (a wide, a square and a tall frame, their cords
 * cut to different lengths) and two on a phone. `invite` keeps the last place empty for a guest.
 */
export function Wall({ posts, heading = 'h2', invite }: { posts: Post[]; heading?: HeadingTag; invite?: boolean }) {
  const count = posts.length + (invite ? 1 : 0)
  if (!count) return null
  return (
    <ul className={s.wall} data-odd={count % 2 ? '' : undefined} data-reveal-kids>
      {posts.map((p, n) => (
        <li key={p.id}>
          <Work post={p} heading={heading} sizes={n === 0 && count % 2 ? '(min-width: 900px) 34rem, 100vw' : '(min-width: 900px) 30rem, 50vw'} />
        </li>
      ))}
      {invite && (
        <li className={s.invited}>
          <EmptyFrame heading={heading} />
        </li>
      )}
    </ul>
  )
}
