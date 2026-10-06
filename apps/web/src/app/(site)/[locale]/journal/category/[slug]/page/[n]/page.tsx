import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import { breadcrumbJsonLd, JsonLd } from '@/lib/jsonld'
import { toFaDigits } from '@/lib/persian'
import { og, shareCard } from '@/lib/seo'
import { JournalIndex } from '@/modules/content/components/JournalIndex'
import { getJournalCategories, getPosts } from '@/modules/content/queries'
import type { Post } from '@/payload-types'

export const revalidate = 1800
// Built the first time someone opens it, then kept like the section's first page.
export const generateStaticParams = async () => []

const pageOf = (n: string) => (/^\d{1,4}$/.test(n) ? Number(n) : NaN)

export async function generateMetadata({ params }: { params: Promise<{ slug: string; n: string }> }): Promise<Metadata> {
  const { slug, n } = await params
  const cat = (await getJournalCategories()).find((c) => c.slug === decodeURIComponent(slug))
  if (!cat) return {}
  return { title: `${cat.title}، صفحه ${toFaDigits(pageOf(n))} | مجله`, alternates: { canonical: `/journal/category/${cat.slug}/page/${pageOf(n)}` }, openGraph: og(`/journal/category/${cat.slug}/page/${pageOf(n)}`, { images: [shareCard(`/journal/category/${cat.slug}`, cat.title)] }) }
}

/** /journal/category/<section>/page/2…: a section's later pages. */
export default async function CategoryPageN({ params }: { params: Promise<{ slug: string; n: string }> }) {
  const { slug, n } = await params
  const categories = await getJournalCategories()
  const cat = categories.find((c) => c.slug === decodeURIComponent(slug))
  if (!cat) notFound()
  const page = pageOf(n)
  if (page === 1) permanentRedirect(`/journal/category/${cat.slug}`)
  if (!(page > 1)) notFound()
  const posts = await getPosts({ page, limit: 12, category: cat.slug! })
  if (page > posts.totalPages) notFound()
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
