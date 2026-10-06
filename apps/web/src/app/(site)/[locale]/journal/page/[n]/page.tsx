import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import { breadcrumbJsonLd, JsonLd } from '@/lib/jsonld'
import { toFaDigits } from '@/lib/persian'
import { og, shareCard } from '@/lib/seo'
import { JournalIndex } from '@/modules/content/components/JournalIndex'
import { getJournalCategories, getPosts } from '@/modules/content/queries'
import type { Post } from '@/payload-types'

export const revalidate = 1800
// Built the first time someone opens it, then kept like the first page.
export const generateStaticParams = async () => []

const pageOf = (n: string) => (/^\d{1,4}$/.test(n) ? Number(n) : NaN)

export async function generateMetadata({ params }: { params: Promise<{ n: string }> }): Promise<Metadata> {
  const n = pageOf((await params).n)
  return { title: `مجله، صفحه ${toFaDigits(n)}`, alternates: { canonical: `/journal/page/${n}` }, openGraph: og(`/journal/page/${n}`, { images: [shareCard('/journal', 'مجله آبی')] }) }
}

/** /journal/page/2…: the journal's later pages. */
export default async function JournalPageN({ params }: { params: Promise<{ n: string }> }) {
  const page = pageOf((await params).n)
  if (page === 1) permanentRedirect('/journal')
  if (!(page > 1)) notFound()
  const [posts, categories] = await Promise.all([getPosts({ page, limit: 12 }), getJournalCategories()])
  if (page > posts.totalPages) notFound()
  return (
    <>
      <JournalIndex posts={posts.docs as Post[]} categories={categories} page={page} totalPages={posts.totalPages} basePath="/journal" />
      <JsonLd data={breadcrumbJsonLd([{ name: 'کافه آبی', path: '/' }, { name: 'مجله', path: '/journal' }])} />
    </>
  )
}
