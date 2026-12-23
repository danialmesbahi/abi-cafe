import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { breadcrumbJsonLd, JsonLd } from '@/lib/jsonld'
import { faNum } from '@/lib/persian'
import { clip, og, shareCard } from '@/lib/seo'
import { HallHead } from '@/modules/content/components/JournalHall'
import { Wall } from '@/modules/content/components/Wall'
import hall from '@/modules/content/components/hall.module.css'
import { listLd, tagPath } from '@/modules/content/ld'
import { getPosts, getTerms, TAG_WORTH } from '@/modules/content/queries'
import type { Post } from '@/payload-types'

export const revalidate = 1800
// Built the first time someone opens it, then kept like the other lists.
export const generateStaticParams = async () => []

const find = async (params: Promise<{ slug: string }>) => {
  const slug = decodeURIComponent((await params).slug)
  return (await getTerms()).tags.find((t) => t.slug === slug)
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const tag = await find(params)
  if (!tag) return {}
  const titles = ((await getPosts({ tag: tag.id, limit: 3 })).docs as Post[]).map((p) => `«${p.title}»`).join('، ')
  return {
    title: `${tag.title} | مجله`,
    description: clip(`نوشته‌های مجله کافه آبی بوشهر درباره ${tag.title}: ${titles}.`),
    alternates: { canonical: tagPath(tag) },
    openGraph: og(tagPath(tag), { images: [shareCard(tagPath(tag), tag.title)] }),
    // a page with one story on it only repeats that story: search engines follow it, they don't list it
    robots: tag.count < TAG_WORTH ? { index: false, follow: true } : undefined,
  }
}

/** Every story with this tag. */
export default async function TagPage({ params }: { params: Promise<{ slug: string }> }) {
  const tag = await find(params)
  if (!tag) notFound()
  const posts = (await getPosts({ tag: tag.id, limit: 60 })).docs as Post[]
  const trail = [{ name: 'کافه آبی', path: '/' }, { name: 'مجله', path: '/journal' }, { name: tag.title, path: tagPath(tag) }]
  return (
    <div className={hall.hall}>
      <HallHead trail={trail} title={tag.title} lede={`${faNum(tag.count)} نوشته با این برچسب`} />
      <div className={`wrap ${hall.walls}`}>
        <Wall posts={posts} />
      </div>
      <JsonLd data={[listLd({ name: `${tag.title} در مجله کافه آبی`, path: tagPath(tag), posts }), breadcrumbJsonLd(trail)]} />
    </div>
  )
}
