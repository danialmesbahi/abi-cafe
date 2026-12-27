import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { breadcrumbJsonLd, JsonLd } from '@/lib/jsonld'
import { clip, og, shareCard } from '@/lib/seo'
import { JournalHall } from '@/modules/content/components/JournalHall'
import { listLd } from '@/modules/content/ld'
import { getJournalCategories, getPosts } from '@/modules/content/queries'
import type { Post } from '@/payload-types'

export const revalidate = 1800

export async function generateStaticParams() {
  try {
    return (await getJournalCategories()).map((c) => ({ slug: c.slug! }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const cat = (await getJournalCategories()).find((c) => c.slug === decodeURIComponent(slug))
  if (!cat) return {}
  // the section's own words, then its newest stories, so even a short section says what it holds
  const latest = await getPosts({ limit: 3, category: cat.slug! })
  const titles = (latest.docs as Post[]).map((p) => `«${p.title}»`).join('، ')
  const description = clip([cat.description || `نوشته‌های بخش «${cat.title}» در مجله کافه آبی، بوشهر.`, titles && `تازه‌ترین‌ها: ${titles}.`].filter(Boolean).join(' '))
  return {
    title: `${cat.title} | مجله`,
    description,
    alternates: { canonical: `/journal/category/${cat.slug}` },
    openGraph: og(`/journal/category/${cat.slug}`, { images: [shareCard(`/journal/category/${cat.slug}`, cat.title)] }),
  }
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const categories = await getJournalCategories()
  const cat = categories.find((c) => c.slug === decodeURIComponent(slug))
  if (!cat) notFound()
  const page = 1
  const posts = await getPosts({ page, category: cat.slug! })
  return (
    <>
      <JournalHall posts={posts.docs as Post[]} sections={categories} active={cat} page={page} totalPages={posts.totalPages} base={`/journal/category/${cat.slug}`} />
      <JsonLd
        data={[
          listLd({ name: `${cat.title} در مجله کافه آبی`, description: cat.description ?? undefined, path: `/journal/category/${cat.slug}`, posts: posts.docs as Post[] }),
          breadcrumbJsonLd([
            { name: 'کافه آبی', path: '/' },
            { name: 'مجله', path: '/journal' },
            { name: cat.title, path: `/journal/category/${cat.slug}` },
          ]),
        ]}
      />
    </>
  )
}
