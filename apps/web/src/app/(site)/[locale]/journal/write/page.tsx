import type { Metadata } from 'next'
import { og, shareCard } from '@/lib/seo'
import { HallHead } from '@/modules/content/components/JournalHall'
import { WriteDesk } from '@/modules/content/components/WriteDesk'
import hall from '@/modules/content/components/hall.module.css'
import { getJournalCategories } from '@/modules/content/queries'

export const revalidate = 1800

export const metadata: Metadata = {
  title: 'در مجله آبی بنویس',
  description: 'قصه‌ای از کافه، از بوشهر یا از یک فنجان قهوه داری؟ در مجله کافه آبی بنویس تا با اسم خودت روی دیوار قاب شود.',
  alternates: { canonical: '/journal/write' },
  openGraph: og('/journal/write', { images: [shareCard('/journal/write', 'در مجله آبی بنویس')] }),
}

/** A guest's own story: written here, read by the café, hung on the wall under the guest's own name. */
export default async function WritePage() {
  const sections = await getJournalCategories()
  const trail = [{ name: 'کافه آبی', path: '/' }, { name: 'مجله', path: '/journal' }, { name: 'بنویس', path: '/journal/write' }]
  return (
    <div className={hall.hall}>
      <HallHead trail={trail} title="جای نوشته تو" lede="قصه‌ای از کافه، از بوشهر یا از یک فنجان قهوه. تحریریه می‌خواندش و اگر روی دیوار رفت، با اسم خودت می‌رود." tools={false} />
      <WriteDesk sections={sections.map((c) => ({ id: c.id, title: c.title }))} />
    </div>
  )
}
