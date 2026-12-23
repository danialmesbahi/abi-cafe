import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { breadcrumbJsonLd, JsonLd } from '@/lib/jsonld'
import { asMedia, mediaAbsoluteUrl } from '@/lib/media'
import { getPayloadClient } from '@/lib/payload'
import { formatDate, toFaDigits } from '@/lib/persian'
import { clip, og, shareCard } from '@/lib/seo'
import { absolute } from '@/lib/site'
import styles from '@/modules/content/components/article.module.css'
import { ArticleBar, ReadSentinel, ShareBar } from '@/modules/content/components/ArticleTools'
import { Contents } from '@/modules/content/components/Contents'
import { Guestbook } from '@/modules/content/components/Guestbook'
import { Crumbs } from '@/modules/content/components/JournalHall'
import { RichText } from '@/modules/content/components/RichText'
import { StoryBar, StoryDock, StoryKeys, StoryLife } from '@/modules/content/components/StoryLife'
import { Framed, Wall } from '@/modules/content/components/Wall'
import { getCounts, getNotes, personOf } from '@/modules/content/guests'
import { authorPath, authorsOf, isRenewed, storyLd, tagPath } from '@/modules/content/ld'
import { headingsOf, lexicalToPlainText } from '@/modules/content/lexical-text'
import { itemsInText } from '@/modules/content/mentions'
import { getPostBySlug, getRelatedPosts } from '@/modules/content/queries'
import { itemPath, priceLine } from '@/modules/menu/itemPage'
import { getMenu } from '@/modules/menu/queries'
import type { JournalCategory, Member, Tag } from '@/payload-types'
import { Button } from '@/ui/Button'
import { ChipLink } from '@/ui/Chip'
import { Face } from '@/ui/Face'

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
  return {
    title: meta?.title || post.title,
    description: meta?.description || post.excerpt || clip(lexicalToPlainText(post.content)),
    alternates: { canonical: `/journal/${post.slug}` },
    openGraph: og(`/journal/${post.slug}`, {
      type: 'article',
      title: post.title,
      description: post.excerpt ?? undefined,
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt,
      authors: post.member ? [personOf(post.member as Member | number).name] : authorsOf(post).map((a) => absolute(authorPath(a))),
      section: post.category && typeof post.category === 'object' ? post.category.title : undefined,
      tags: (post.tags ?? []).flatMap((t) => (typeof t === 'object' ? [t.title] : [])),
      images: [image ? { url: image, width: 1200, height: 630, alt: post.title } : shareCard(`/journal/${post.slug}`, post.title)],
    }),
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPostBySlug(decodeURIComponent(slug))
  if (!post) notFound()

  const category = post.category && typeof post.category === 'object' ? (post.category as JournalCategory) : null
  const authors = authorsOf(post)
  const guest = post.member ? personOf(post.member as Member | number) : null
  const tags = (post.tags ?? []).filter((t): t is Tag => Boolean(t) && typeof t === 'object')
  const [related, menu, notes, counts] = await Promise.all([getRelatedPosts(post), getMenu('fa').catch(() => null), getNotes(post.id), getCounts([post.id])])
  const { likes, notes: noteCount } = counts.get(post.id)!
  const plain = lexicalToPlainText(post.content)
  // the menu items this story names, each with its drawing and today's price
  const onMenu = itemsInText([post.title, post.excerpt, plain].filter(Boolean).join('\n'), menu?.categories.flatMap((c) => c.items) ?? [])
  const { list: parts, idOf } = headingsOf(post.content)
  const points = (post.keyPoints ?? []).map((k) => k.text).filter(Boolean)
  const sources = (post.sources ?? []).filter((x) => x.title)
  const cover = asMedia(post.cover)
  const url = absolute(`/journal/${post.slug}`)
  const layout = post.layout ?? 'essay'
  const renewed = isRenewed(post)
  const trail = [
    { name: 'کافه آبی', path: '/' },
    { name: 'مجله', path: '/journal' },
    ...(category ? [{ name: category.title, path: `/journal/category/${category.slug}` }] : []),
    { name: post.title, path: `/journal/${post.slug}` },
  ]

  return (
    <StoryLife slug={post.slug ?? String(post.id)} likes={likes} notes={noteCount}>
      <article className={styles.article} data-layout={layout} id="article">
        <ArticleBar title={post.title} url={url} targetId="story-text" titleId="article-title" />

        <header className={styles.head} data-cover={cover ? '' : undefined}>
          <div className={styles.words}>
            {/* the last step is the title itself, one line below */}
            <Crumbs trail={trail.slice(0, -1)} here={false} />
            <h1 id="article-title" className={styles.title} data-selectable>
              {post.title}
            </h1>
            {post.excerpt && (
              <p className={styles.dek} data-selectable>
                {post.excerpt}
              </p>
            )}
            <div className={styles.byline}>
              {guest ? <Face name={guest.name} photo={guest.face} size={44} /> : <Face name={authors[0]?.name ?? 'آبی'} photo={asMedia(authors[0]?.avatar)?.url} ink="var(--abi-600)" size={44} />}
              <p>
                <span className={styles.author}>
                  {guest ? (
                    <>
                      {guest.name} <span className={styles.guest}>مهمان آبی</span>
                    </>
                  ) : authors.length ? (
                    authors.map((a, n) => (
                      <span key={a.id}>
                        {n > 0 && '، '}
                        <Link href={authorPath(a)} rel="author">
                          {a.name}
                        </Link>
                      </span>
                    ))
                  ) : (
                    'کافه آبی'
                  )}
                </span>
                <span className={styles.when}>
                  {post.publishedAt && <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>}
                  {renewed && (
                    <span>
                      به‌روز شد: <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
                    </span>
                  )}
                  {post.readingTime ? <span>{toFaDigits(post.readingTime)} دقیقه مطالعه</span> : null}
                </span>
              </p>
            </div>
          </div>
          {cover && (
            <figure className={styles.cover}>
              <Framed media={cover} priority sizes="(min-width: 960px) 40rem, 100vw" />
              {cover.caption && <figcaption>{cover.caption}</figcaption>}
            </figure>
          )}
        </header>

        {points.length > 0 && (
          <section className={styles.points} aria-labelledby="points-title" data-selectable>
            <h2 id="points-title">در یک نگاه</h2>
            <ul>
              {points.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        )}
        {parts.length > 2 && <Contents parts={parts} folded />}

        <div className={styles.reading} id="story-text">
          <aside className={styles.side} aria-label="همراه نوشته">
            <div>
              {parts.length > 2 && <Contents parts={parts} />}
              <StoryBar className={styles.sideBar} />
            </div>
          </aside>
          {/* the article's words can be selected and copied (the rest of the site is an app: it can't) */}
          <div data-selectable>
            <RichText data={post.content} idOf={idOf} />
          </div>
        </div>
        <ReadSentinel slug={post.slug ?? String(post.id)} />

        <footer className={styles.foot}>
          <StoryKeys />
          {sources.length > 0 && (
            <section className={styles.sources} aria-labelledby="sources-title">
              <h2 id="sources-title">منبع‌ها</h2>
              <ol>
                {sources.map((x) => (
                  <li key={x.id ?? x.title}>
                    {x.url && /^https?:\/\//.test(x.url) ? (
                      <a href={x.url} className="link-ink" target="_blank" rel={guest ? 'ugc nofollow noopener' : 'noopener'}>
                        {x.title}
                      </a>
                    ) : (
                      x.title
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}
          {onMenu.length > 0 && (
            <nav className={styles.onMenu} aria-labelledby="on-menu-title">
              <h2 id="on-menu-title">در منوی آبی</h2>
              <ul>
                {onMenu.map((i) => (
                  <li key={i.slug}>
                    <Link href={itemPath(i.slug)}>
                      {i.image && <img src={i.image.thumb} alt="" width={64} height={64} loading="lazy" />}
                      <span>
                        <strong>{i.title}</strong>
                        <span>{priceLine(i, menu!.settings.showPrices) ?? 'ببین در منو'}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          {tags.length > 0 && (
            <nav className={styles.tags} aria-label="برچسب‌ها">
              {tags.map((t) => (
                <ChipLink key={t.id} href={tagPath(t)}>
                  {t.title}
                </ChipLink>
              ))}
            </nav>
          )}
          {authors
            .filter((a) => a.bio)
            .map((a) => (
              <div key={a.id} className={styles.authorCard}>
                <Face name={a.name} photo={asMedia(a.avatar)?.url} ink="var(--abi-600)" size={56} />
                <div>
                  <strong>{a.name}</strong>
                  {a.role && <span> {a.role}</span>}
                  <p>{a.bio}</p>
                  <Link href={authorPath(a)} className="link-ink">
                    همه نوشته‌های {a.name}
                  </Link>
                </div>
              </div>
            ))}
          <ShareBar url={url} title={post.title} />
        </footer>

        <div className={styles.foot} id="notes">
          <Guestbook notes={notes} open={post.notesOpen !== false} />
        </div>
        <StoryDock />
      </article>

      {related.length > 0 && (
        <aside className={`wrap ${styles.related}`} aria-labelledby="related-title">
          <h2 id="related-title" className="display">
            بعد از این بخوانید
          </h2>
          <Wall posts={related} heading="h3" />
          <Button href="/journal" variant="ghost">
            همه نوشته‌های مجله
          </Button>
        </aside>
      )}

      <JsonLd data={[storyLd({ post, category, tags, plain, onMenu, points, sources, notes, likes, guest: guest?.name }), breadcrumbJsonLd(trail)]} />
    </StoryLife>
  )
}
