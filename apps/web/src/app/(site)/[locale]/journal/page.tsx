import type { Metadata } from 'next'
import { breadcrumbJsonLd, JsonLd, ORG_ID } from '@/lib/jsonld'
import { og } from '@/lib/seo'
import { absolute } from '@/lib/site'
import { JournalIndex } from '@/modules/content/components/JournalIndex'
import { getJournalCategories, getPosts } from '@/modules/content/queries'
import type { Post } from '@/payload-types'

export const revalidate = 1800

export const metadata: Metadata = {
  title: 'مجله',
  description: 'مجله کافه آبی: روایت‌ها، معرفی هنرمندان، فرهنگ و طعم‌های بوشهر.',
  alternates: { canonical: '/journal' },
  openGraph: og('/journal'),
}

// Later pages live at /journal/page/2… (not ?page=), so every list is built ahead and opens at once.
export default async function JournalPage() {
  const page = 1
  const [posts, categories] = await Promise.all([getPosts({ page, limit: 12 }), getJournalCategories()])

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'مجله کافه آبی',
    url: absolute('/journal'),
    inLanguage: 'fa-IR',
    publisher: { '@id': ORG_ID },
    blogPost: (posts.docs as Post[]).map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: absolute(`/journal/${p.slug}`), datePublished: p.publishedAt })),
  }

  return (
    <>
      <JournalIndex posts={posts.docs as Post[]} categories={categories} page={page} totalPages={posts.totalPages} basePath="/journal" />
      <JsonLd data={[ld, breadcrumbJsonLd([{ name: 'کافه آبی', path: '/' }, { name: 'مجله', path: '/journal' }])]} />
    </>
  )
}
