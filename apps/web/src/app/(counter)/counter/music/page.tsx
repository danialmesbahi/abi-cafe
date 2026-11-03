import type { Metadata } from 'next'
import { Shell } from '@/modules/counter/components/Shell'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { MusicRoom } from '@/modules/counter/rooms/music/MusicRoom'
import { getCrate } from '@/modules/counter/rooms/music/data'
import { requireStaff } from '@/modules/counter/session'

export const metadata: Metadata = { title: 'گرامافون' }
export const dynamic = 'force-dynamic'

export default async function MusicPage() {
  const staff = await requireStaff('music')
  const records = await getCrate(staff)
  return (
    <Shell staff={staff} here="today">
      <RoomHead keyName="music" title="گرامافون" line="صفحه‌هایی که گرامافون صفحه اول می‌نوازد، به همان ترتیبی که مهمان می‌شنود. فایل آهنگ را بینداز؛ نام، هنرمند و جلدش از خود فایل خوانده می‌شود." />
      <MusicRoom records={records} />
    </Shell>
  )
}
