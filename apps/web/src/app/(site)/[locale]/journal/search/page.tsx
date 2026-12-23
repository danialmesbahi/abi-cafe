import type { Metadata } from 'next'
import { faNum } from '@/lib/persian'
import { HallHead } from '@/modules/content/components/JournalHall'
import { Wall } from '@/modules/content/components/Wall'
import hall from '@/modules/content/components/hall.module.css'
import { getJournalCategories, getTerms, searchStories } from '@/modules/content/queries'
import { Button } from '@/ui/Button'
import { ChipLink } from '@/ui/Chip'
import { Empty } from '@/ui/Empty'

export const metadata: Metadata = {
  title: 'جست‌وجو در مجله',
  alternates: { canonical: '/journal/search' },
  robots: { index: false, follow: true },
}

/** Search in the journal's stories: a plain GET form, so it works before any script does. */
export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const raw = (await searchParams).q
  const q = (Array.isArray(raw) ? raw[0] : raw)?.trim().slice(0, 80) ?? ''
  const [posts, sections, { tags }] = await Promise.all([q ? searchStories(q) : [], getJournalCategories(), getTerms()])
  const trail = [{ name: 'کافه آبی', path: '/' }, { name: 'مجله', path: '/journal' }, { name: 'جست‌وجو', path: '/journal/search' }]
  return (
    <div className={hall.hall}>
      <HallHead trail={trail} title={q ? `«${q}»` : 'جست‌وجو در مجله'} lede={q ? (posts.length ? `${faNum(posts.length)} نوشته پیدا شد` : undefined) : 'اسم یک نوشیدنی، یک هنرمند یا هر واژه‌ای از یک نوشته را بنویس.'} q={q} sections={sections} />
      <div className={`wrap ${hall.walls}`}>
        {q && !posts.length ? (
          <Empty title={`چیزی با «${q}» پیدا نشد.`} actions={<Button href="/journal" variant="ghost">همه نوشته‌ها</Button>}>
            با یک واژه کوتاه‌تر امتحان کن.
          </Empty>
        ) : (
          <Wall posts={posts} />
        )}
        {tags.length > 0 && !posts.length && (
          <nav aria-label="برچسب‌های مجله" className={hall.tagRow}>
            {tags.slice(0, 16).map((t) => (
              <ChipLink key={t.id} href={`/journal/tag/${t.slug}`}>
                {t.title}
              </ChipLink>
            ))}
          </nav>
        )}
      </div>
    </div>
  )
}
