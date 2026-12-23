import type { Metadata } from 'next'
import { breadcrumbJsonLd, JsonLd } from '@/lib/jsonld'
import { og, shareCard } from '@/lib/seo'
import { JournalHall } from '@/modules/content/components/JournalHall'
import { GuestbookStrip } from '@/modules/content/components/GuestbookStrip'
import { getLatestNotes } from '@/modules/content/guests'
import { listLd } from '@/modules/content/ld'
import { getFrontPage, getJournalCategories } from '@/modules/content/queries'

export const revalidate = 1800

const description = 'مجله کافه آبی در بوشهر: روایت‌های کافه، معرفی هنرمندانی که روی دیوار آبی‌اند، و فرهنگ و طعم‌های بوشهر و خلیج فارس.'

export const metadata: Metadata = {
  title: { absolute: 'مجله کافه آبی بوشهر | روایت‌ها، هنرمندان و طعم‌های جنوب' },
  description,
  alternates: { canonical: '/journal', types: { 'application/rss+xml': [{ url: '/journal/feed.xml', title: 'مجله کافه آبی' }] } },
  openGraph: og('/journal', { title: 'مجله کافه آبی', images: [shareCard('/journal', 'مجله آبی')] }),
}

// Later pages live at /journal/page/2… (not ?page=), so every list is built ahead and opens at once.
export default async function JournalPage() {
  const [{ posts, totalPages }, categories, notes] = await Promise.all([getFrontPage(), getJournalCategories(), getLatestNotes(3)])
  return (
    <>
      <JournalHall posts={posts} sections={categories} page={1} totalPages={totalPages} base="/journal" after={<GuestbookStrip notes={notes} />} />
      <JsonLd data={[listLd({ type: 'Blog', name: 'مجله کافه آبی', description, path: '/journal', posts }), breadcrumbJsonLd([{ name: 'کافه آبی', path: '/' }, { name: 'مجله', path: '/journal' }])]} />
    </>
  )
}
