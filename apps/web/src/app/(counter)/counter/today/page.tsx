import type { Metadata } from 'next'
import { tehranDayLine } from '@/lib/tehran'
import { Shell } from '@/modules/counter/components/Shell'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { TodayBoard } from '@/modules/counter/rooms/today/TodayBoard'
import { getBoard } from '@/modules/counter/rooms/today/data'
import { requireStaff } from '@/modules/counter/session'

export const metadata: Metadata = { title: 'امروز پشت پیشخوان' }
export const dynamic = 'force-dynamic'

export default async function TodayRoom() {
  const staff = await requireStaff('today', 'menu')
  const board = await getBoard(staff)
  const total = board.categories.reduce((n, c) => n + c.items.length, 0)
  return (
    <Shell staff={staff} here="today">
      <RoomHead keyName="today" title="امروز پشت پیشخوان" line={total ? 'چیزی تموم شد؟ پیدایش کن و بزن؛ منوی مهمان‌ها همان لحظه عوض می‌شود.' : 'هنوز آیتمی روی منو نیست.'} />
      <TodayBoard board={board} dayLine={tehranDayLine()} />
    </Shell>
  )
}
