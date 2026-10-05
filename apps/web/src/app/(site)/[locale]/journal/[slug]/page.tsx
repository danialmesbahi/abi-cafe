import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { breadcrumbJsonLd, JsonLd, ORG_ID } from '@/lib/jsonld'
import { asMedia, mediaAbsoluteUrl } from '@/lib/media'
import { formatDate, toFaDigits } from '@/lib/persian'
import { getPayloadClient } from '@/lib/payload'
import { og } from '@/lib/seo'
import { absolute } from '@/lib/site'
import { ArticleBar, BackToJournal, ReadSentinel, ShareBar } from '@/modules/content/components/ArticleTools'
import { PostCard } from '@/modules/content/components/PostCard'
import { RichText } from '@/modules/content/components/RichText'
import { lexicalToPlainText } from '@/modules/content/lexical-text'
import { getPostBySlug, getRelatedPosts } from '@/modules/content/queries'
import type { Author, JournalCategory, Tag } from '@/payload-types'
import { MediaImage } from '@/ui/MediaImage'
import styles from '@/modules/content/components/article.module.css'

export const revalidate = 3600

export async function generateStaticParams() {
  try {
    const payload = await getPayloadClient()
    const res = await payload.find({ collection: 'posts', where: { _status: { equals: 'published' } }, limit: 200, depth: 0, select: { slug: true } })
    return res.docs.map((d) => ({ slug: d.slug! }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(decodeURIComponent(slug))
  if (!post) return {}
  const meta = (post as { meta?: { title?: string; description?: string; image?: unknown } }).meta
  const image = mediaAbsoluteUrl((meta?.image as never) ?? post.cover, 'og')
  const authors = (post.authors ?? []).filter((a): a is Author => Boolean(a) && typeof a === 'object')
  return {
    title: meta?.title || post.title,
    description: meta?.description || post.excerpt || lexicalToPlainText(post.content).slice(0, 160),
    alternates: { canonical: `/journal/${post.slug}` },
    openGraph: og(`/journal/${post.slug}`, {
      type: 'article',
      title: post.title,
      description: post.excerpt ?? undefined,
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt,
      authors: authors.map((a) => a.name),
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: post.title }] } : {}),
    }),
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPostBySlug(decodeURIComponent(slug))
  if (!post) notFound()

  const category = post.category && typeof post.category === 'object' ? (post.category as JournalCategory) : null
  const authors = (post.authors ?? []).filter((a): a is Author => Boolean(a) && typeof a === 'object')
  const tags = (post.tags ?? []).filter((t): t is Tag => Boolean(t) && typeof t === 'object')
  const related = await getRelatedPosts(post)
  const cover = asMedia(post.cover)
  const url = absolute(`/journal/${post.slug}`)
  const layout = post.layout ?? 'essay'

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': layout === 'news' ? 'NewsArticle' : 'BlogPosting',
    headline: post.title,
    description: post.excerpt ?? undefined,
    inLanguage: 'fa-IR',
    mainEntityOfPage: url,
    url,
    datePublished: post.publishedAt ?? post.createdAt,
    dateModified: post.updatedAt,
    image: mediaAbsoluteUrl(cover, 'og') ?? undefined,
    author: authors.length ? authors.map((a) => ({ '@type': 'Person', name: a.name, jobTitle: a.role ?? undefined })) : { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    articleSection: category?.title,
    keywords: tags.map((t) => t.title).join(', ') || undefined,
    wordCount: lexicalToPlainText(post.content).split(/\s+/).filter(Boolean).length,
    about: { '@id': ORG_ID },
  }

  const [next, ...more] = related

  return (
    <article className={styles.article} data-layout={layout} id="article">
      <ArticleBar title={post.title} url={url} targetId="article" titleId="article-title" />

      <header className={styles.head}>
        <BackToJournal category={category ? { title: category.title, slug: category.slug ?? String(category.id) } : null} />
        <h1 id="article-title" className={styles.title} data-selectable>
          {post.title}
        </h1>
        {post.excerpt && (
          <p className={styles.dek} data-selectable>
            {post.excerpt}
          </p>
        )}
        <div className={styles.byline}>
          <span className={styles.avatar} aria-hidden="true">
            {(authors[0]?.name ?? 'آ').trim().charAt(0)}
          </span>
          <span className={styles.author}>{authors.length ? authors.map((a) => a.name).join('، ') : 'کافه آبی'}</span>
          {post.publishedAt && <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>}
          {post.readingTime ? <span className={styles.readTime}>{toFaDigits(post.readingTime)} دقیقه مطالعه</span> : null}
        </div>
      </header>

      {cover && (
        <figure className={styles.cover}>
          <div className={styles.coverFrame}>
            <MediaImage media={cover} priority sizes="(min-width: 1100px) 900px, 100vw" className={styles.coverImg} />
          </div>
          {cover.caption && <figcaption>{cover.caption}</figcaption>}
        </figure>
      )}

      {/* the article's words can be selected and copied (the rest of the site is an app: it can't) */}
      <div className={styles.body} data-selectable>
        <RichText data={post.content} />
      </div>
      <p className={styles.end} aria-hidden="true">
        <span />
        <span />
        <span />
      </p>
      <ReadSentinel slug={post.slug ?? String(post.id)} />

      <footer className={styles.foot}>
        {tags.length > 0 && (
          <ul className={styles.tags} aria-label="برچسب‌ها">
            {tags.map((t) => (
              <li key={t.id}>#{t.title}</li>
            ))}
          </ul>
        )}
        {authors
          .filter((a) => a.bio)
          .map((a) => (
            <div key={a.id} className={styles.authorCard}>
              <span className={styles.avatar} aria-hidden="true">
                {a.name.trim().charAt(0)}
              </span>
              <div>
                <strong>{a.name}</strong>
                {a.role && <span className={styles.role}> {a.role}</span>}
                <p>{a.bio}</p>
              </div>
            </div>
          ))}
        <ShareBar url={url} title={post.title} />
      </footer>

      {next && (
        <aside className={styles.related} aria-labelledby="related-title">
          <h2 id="related-title" className={styles.relatedTitle}>
            بعد از این بخوانید
          </h2>
          <PostCard post={next} />
          {more.length > 0 && (
            <div className={styles.moreList}>
              {more.map((r) => (
                <PostCard key={r.id} post={r} variant="compact" />
              ))}
            </div>
          )}
          <Link href="/journal" className={`btn btn--ghost ${styles.allLink}`}>
            همه نوشته‌های مجله
          </Link>
        </aside>
      )}

      <JsonLd
        data={[
          articleLd,
          breadcrumbJsonLd([
            { name: 'کافه آبی', path: '/' },
            { name: 'مجله', path: '/journal' },
            ...(category ? [{ name: category.title, path: `/journal/category/${category.slug}` }] : []),
            { name: post.title, path: `/journal/${post.slug}` },
          ]),
        ]}
      />
    </article>
  )
}
