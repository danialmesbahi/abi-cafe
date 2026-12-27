import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { breadcrumbJsonLd, JsonLd, ORG_ID } from '@/lib/jsonld'
import { asMedia } from '@/lib/media'
import { faNum } from '@/lib/persian'
import { clip, og, shareCard } from '@/lib/seo'
import { absolute } from '@/lib/site'
import { HallHead } from '@/modules/content/components/JournalHall'
import { Wall } from '@/modules/content/components/Wall'
import hall from '@/modules/content/components/hall.module.css'
import { authorPath, isDesk, listLd, personLd } from '@/modules/content/ld'
import { getAuthor, getPosts, getTerms } from '@/modules/content/queries'
import type { Post } from '@/payload-types'
import { Face } from '@/ui/Face'

export const revalidate = 1800

export async function generateStaticParams() {
  try {
    return (await getTerms()).authors.map((a) => ({ slug: a.slug }))
  } catch {
    return []
  }
}

async function read(params: Promise<{ slug: string }>) {
  const author = await getAuthor(decodeURIComponent((await params).slug))
  if (!author) return null
  const posts = await getPosts({ author: author.id, limit: 60 })
  return posts.docs.length ? { author, posts: posts.docs as Post[], total: posts.totalDocs } : null
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const got = await read(params)
  if (!got) return {}
  const { author } = got
  const path = authorPath(author)
  return {
    title: `${author.name}، نویسنده مجله`,
    description: clip([author.role, author.bio, `نوشته‌های ${author.name} در مجله کافه آبی، بوشهر.`].filter(Boolean).join(' ')),
    alternates: { canonical: path },
    openGraph: og(path, { images: [shareCard(path, author.name)] }),
  }
}

/** A writer's own wall: who they are, and every story they hung. */
export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const got = await read(params)
  if (!got) notFound()
  const { author, posts, total } = got
  const path = authorPath(author)
  const trail = [{ name: 'کافه آبی', path: '/' }, { name: 'مجله', path: '/journal' }, { name: author.name, path }]
  const links = (author.links ?? []).filter((l) => /^https:\/\//.test(l.url))
  return (
    <div className={hall.hall}>
      <HallHead trail={trail} title={author.name} lede={author.bio || undefined}>
        <div className={hall.writer}>
          <Face name={author.name} photo={asMedia(author.avatar)?.url} ink="var(--abi-600)" size={56} />
          <p>
            {author.role && <strong>{author.role}</strong>}
            <span>{faNum(total)} نوشته در مجله</span>
            {links.map((l) => (
              <a key={l.url} href={l.url} className="link-ink" rel="me noopener" target="_blank">
                {l.label || new URL(l.url).hostname.replace(/^www\./, '')}
              </a>
            ))}
          </p>
        </div>
      </HallHead>
      <div className={`wrap ${hall.walls}`}>
        <Wall posts={posts} />
      </div>
      <JsonLd
        data={[
          isDesk(author)
            ? listLd({ name: `نوشته‌های ${author.name}`, path, posts })
            : { '@context': 'https://schema.org', '@type': 'ProfilePage', '@id': `${absolute(path)}#profile`, url: absolute(path), inLanguage: 'fa-IR', publisher: { '@id': ORG_ID }, mainEntity: personLd(author) },
          breadcrumbJsonLd(trail),
        ]}
      />
    </div>
  )
}
