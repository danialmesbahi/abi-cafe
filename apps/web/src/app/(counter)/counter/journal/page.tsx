import type { Metadata } from 'next'
import { Shell } from '@/modules/counter/components/Shell'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { WritingDesk } from '@/modules/counter/rooms/journal/WritingDesk'
import { getWritingDesk } from '@/modules/counter/rooms/journal/data'
import { requireStaff } from '@/modules/counter/session'

export const metadata: Metadata = { title: 'مجله' }
export const dynamic = 'force-dynamic'

export default async function JournalRoom() {
  const staff = await requireStaff('journal')
  const desk = await getWritingDesk(staff)
  return (
    <Shell staff={staff} here="today">
      <RoomHead keyName="journal" title="مجله" line="میز تحریر آبی: برگ‌ها روی میز پیش‌نویس‌اند؛ هر کدام را برداری، روی خود صفحه می‌نویسی." />
      <WritingDesk desk={desk} />
    </Shell>
  )
}
