import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { breadcrumbJsonLd, JsonLd, ORG_ID } from '@/lib/jsonld'
import { asMedia, mediaAbsoluteUrl } from '@/lib/media'
import { formatDate, toFaDigits } from '@/lib/persian'
import { getPayloadClient } from '@/lib/payload'
import { absolute } from '@/lib/site'
import { ReadSentinel, ShareBar } from '@/modules/content/components/ArticleTools'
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
  const authors = (post.authors ?? []).filter((a): a is Author => typeof a === 'object')
  return {
    title: meta?.title || post.title,
    description: meta?.description || post.excerpt || lexicalToPlainText(post.content).slice(0, 160),
    alternates: { canonical: `/journal/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt ?? undefined,
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt,
      authors: authors.map((a) => a.name),
      images: image ? [{ url: image, width: 1200, height: 630 }] : undefined,
    },
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPostBySlug(decodeURIComponent(slug))
  if (!post) notFound()

  const category = typeof post.category === 'object' ? (post.category as JournalCategory | null) : null
  const authors = (post.authors ?? []).filter((a): a is Author => typeof a === 'object')
  const tags = (post.tags ?? []).filter((t): t is Tag => typeof t === 'object')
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

  return (
    <article className={styles.article} data-layout={layout}>
      <header className={styles.head}>
        <nav aria-label="مسیر" className={styles.crumbs}>
          <Link href="/journal">مجلهٔ آبی</Link>
          {category && (
            <>
              <span aria-hidden="true"> / </span>
              <Link href={`/journal/category/${category.slug}`}>{category.title}</Link>
            </>
          )}
        </nav>
        <h1 className={`display ${styles.title}`}>{post.title}</h1>
        {post.excerpt && <p className={styles.dek}>{post.excerpt}</p>}
        <p className={styles.byline}>
          {authors.length > 0 && <span>{authors.map((a) => a.name).join('، ')}</span>}
          {post.publishedAt && (
            <time dateTime={post.publishedAt}>
              {authors.length > 0 && '، '}
              {formatDate(post.publishedAt)}
            </time>
          )}
          {post.readingTime ? <span>، {toFaDigits(post.readingTime)} دقیقه خواندن</span> : null}
        </p>
      </header>

      {cover && (
        <figure className={styles.cover}>
          <MediaImage media={cover} priority sizes="100vw" />
          {cover.caption && <figcaption>{cover.caption}</figcaption>}
        </figure>
      )}

      <div className={styles.body}>
        <RichText data={post.content} />
      </div>

      <footer className={styles.foot}>
        {tags.length > 0 && (
          <ul className={styles.tags} aria-label="برچسب‌ها">
            {tags.map((t) => (
              <li key={t.id}>#{t.title}</li>
            ))}
          </ul>
        )}
        <ShareBar url={url} title={post.title} />
        {authors.map((a) => (
          <div key={a.id} className={styles.author}>
            <strong>{a.name}</strong>
            {a.role && <span>، {a.role}</span>}
            {a.bio && <p>{a.bio}</p>}
          </div>
        ))}
      </footer>
      <ReadSentinel slug={post.slug ?? String(post.id)} />

      {related.length > 0 && (
        <aside className={styles.related} aria-labelledby="related-title">
          <h2 id="related-title" className="display">
            بیشتر بخوانید
          </h2>
          <ol>
            {related.map((r) => (
              <li key={r.id}>
                <Link href={`/journal/${r.slug}`}>
                  <span className="display">{r.title}</span>
                  {r.excerpt && <span className={styles.relatedDek}>{r.excerpt}</span>}
                </Link>
              </li>
            ))}
          </ol>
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
