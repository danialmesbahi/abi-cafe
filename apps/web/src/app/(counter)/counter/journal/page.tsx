import type { Metadata } from 'next'
import { faNum } from '@/lib/persian'
import { Shell } from '@/modules/counter/components/Shell'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { getBook, getShelves, getWaiting, getWritingDesk } from '@/modules/counter/rooms/journal/data'
import { NoteBook } from '@/modules/counter/rooms/journal/NoteBook'
import { Shelves } from '@/modules/counter/rooms/journal/Shelves'
import { WritingDesk } from '@/modules/counter/rooms/journal/WritingDesk'
import { requireStaff } from '@/modules/counter/session'
import { SegmentLink, Segmented } from '@/ui/Segmented'
import styles from '@/modules/counter/rooms/journal/room.module.css'

export const metadata: Metadata = { title: 'مجله' }
export const dynamic = 'force-dynamic'

const VIEWS = {
  desk: { label: 'میز تحریر', line: 'برگ‌ها روی میز پیش‌نویس‌اند؛ هر کدام را برداری، روی خود صفحه می‌نویسی.' },
  guests: { label: 'نوشته مهمان‌ها', line: 'چیزی که مهمان‌ها برای مجله فرستاده‌اند؛ بی اجازه تو چیزی منتشر نمی‌شود.' },
  book: { label: 'دفتر یادبود', line: 'یادداشت‌های پای نوشته‌ها. هر کدام اول اینجا خوانده می‌شود، بعد روی سایت می‌رود.' },
  shelves: { label: 'بخش‌ها و نام‌ها', line: 'بخش‌های مجله، نویسنده‌ها و برچسب‌ها؛ هر کدام در سایت صفحه خودش را دارد.' },
} as const
type View = keyof typeof VIEWS

export default async function JournalRoom({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const staff = await requireStaff('journal')
  const asked = (await searchParams).view
  const view: View = asked && asked in VIEWS ? (asked as View) : 'desk'
  const waiting = await getWaiting(staff)
  const waits: Partial<Record<View, number>> = { guests: waiting.stories, book: waiting.notes }
  return (
    <Shell staff={staff} here="today">
      <RoomHead keyName="journal" title="مجله" line={VIEWS[view].line} />
      <Segmented nav label="بخش‌های اتاق مجله" className={styles.views}>
        {(Object.keys(VIEWS) as View[]).map((v) => (
          <SegmentLink key={v} on={v === view} href={v === 'desk' ? '/counter/journal' : `/counter/journal?view=${v}`}>
            {VIEWS[v].label}
            {waits[v] ? <b className={styles.waits}>{faNum(waits[v])}</b> : null}
          </SegmentLink>
        ))}
      </Segmented>
      {view === 'book' ? (
        <NoteBook notes={await getBook(staff)} />
      ) : view === 'shelves' ? (
        <Shelves data={await getShelves(staff)} />
      ) : (
        <WritingDesk key={view} desk={await getWritingDesk(staff)} guests={view === 'guests'} />
      )}
    </Shell>
  )
}
