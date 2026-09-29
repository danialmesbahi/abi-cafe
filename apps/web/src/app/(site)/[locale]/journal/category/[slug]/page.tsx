import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { breadcrumbJsonLd, JsonLd } from '@/lib/jsonld'
import { JournalIndex } from '@/modules/content/components/JournalIndex'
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
  return { title: `${cat.title} | مجله`, description: cat.description ?? undefined, alternates: { canonical: `/journal/category/${cat.slug}` } }
}

export default async function CategoryPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ page?: string }> }) {
  const { slug } = await params
  const sp = await searchParams
  const categories = await getJournalCategories()
  const cat = categories.find((c) => c.slug === decodeURIComponent(slug))
  if (!cat) notFound()
  const page = Math.max(1, Number(sp.page) || 1)
  const posts = await getPosts({ page, limit: 12, category: cat.slug! })
  return (
    <>
      <JournalIndex posts={posts.docs as Post[]} categories={categories} activeCategory={cat} page={page} totalPages={posts.totalPages} basePath={`/journal/category/${cat.slug}`} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'کافه آبی', path: '/' },
          { name: 'مجله', path: '/journal' },
          { name: cat.title, path: `/journal/category/${cat.slug}` },
        ])}
      />
    </>
  )
}
