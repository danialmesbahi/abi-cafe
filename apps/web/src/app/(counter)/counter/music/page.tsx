import type { Metadata } from 'next'
import { Shell } from '@/modules/counter/components/Shell'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { Crate } from '@/modules/counter/rooms/music/Crate'
import { getCrate } from '@/modules/counter/rooms/music/data'
import { requireStaff } from '@/modules/counter/session'

export const metadata: Metadata = { title: 'گرامافون' }
export const dynamic = 'force-dynamic'

export default async function MusicRoom() {
  const staff = await requireStaff('music')
  const records = await getCrate(staff)
  return (
    <Shell staff={staff} here="today">
      <RoomHead keyName="music" title="گرامافون" line="جعبه‌ی صفحه‌هایی که گرامافون صفحه‌ی اول می‌نوازد. یکی را بیرون بکش تا جلد و حرفش را عوض کنی." />
      <Crate records={records} />
    </Shell>
  )
}
