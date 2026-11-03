import Link from 'next/link'
import { formatDate, toFaDigits } from '@/lib/persian'
import type { JournalCategory, Post } from '@/payload-types'
import { MediaImage } from '@/ui/MediaImage'
import styles from './postcard.module.css'

/**
 * One journal story as a card: image, section, title, standfirst, date and reading time.
 * `heading` keeps the outline in order: h2 right under a page's h1 (the journal), h3 under a section's h2.
 */
export function PostCard({
  post,
  variant = 'default',
  priority,
  heading: Heading = 'h3',
}: {
  post: Post
  variant?: 'default' | 'lead' | 'compact' | 'row'
  priority?: boolean
  heading?: 'h2' | 'h3'
}) {
  const cat = typeof post.category === 'object' ? (post.category as JournalCategory | null) : null
  return (
    <article className={styles.card} data-variant={variant}>
      <Link href={`/journal/${post.slug}`} className={`${styles.link} lift-card`}>
        <div className={styles.media}>
          {post.cover ? (
            <MediaImage
              media={post.cover}
              priority={priority}
              sizes={variant === 'lead' ? '(min-width: 960px) 60vw, 100vw' : '(min-width: 960px) 30vw, (min-width: 640px) 50vw, 100vw'}
              className={styles.img}
            />
          ) : (
            <span className={styles.noImg} aria-hidden="true" />
          )}
        </div>
        <div className={styles.body}>
          {cat && <span className={styles.cat}>{cat.title}</span>}
          <Heading className={styles.title}>{post.title}</Heading>
          {post.excerpt && variant !== 'compact' && <p className={styles.excerpt}>{post.excerpt}</p>}
          <p className={styles.meta}>
            {post.publishedAt && <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>}
            {post.readingTime ? <span>{toFaDigits(post.readingTime)} دقیقه مطالعه</span> : null}
          </p>
        </div>
      </Link>
    </article>
  )
}
