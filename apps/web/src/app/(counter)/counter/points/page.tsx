import type { Metadata } from 'next'
import { Shell } from '@/modules/counter/components/Shell'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { PointsRoom } from '@/modules/counter/rooms/points/PointsRoom'
import { getPointsBoard } from '@/modules/counter/rooms/points/data'
import { cardOfGuest } from '@/modules/counter/rooms/points/found'
import { requireStaff } from '@/modules/counter/session'

export const metadata: Metadata = { title: 'مهر فاکتور' }
export const dynamic = 'force-dynamic'

export default async function PointsPage({ searchParams }: { searchParams: Promise<{ guest?: string }> }) {
  const staff = await requireStaff('points')
  const { guest } = await searchParams
  const [board, opened] = await Promise.all([getPointsBoard(staff), cardOfGuest(guest, staff)])
  return (
    <Shell staff={staff} here="points">
      <RoomHead keyName="points" title="مهر فاکتور" line="مهمان کد کارتش را نشان می‌دهد، مبلغ فاکتور را می‌نویسی و صدفش را می‌گیرد." />
      <PointsRoom key={guest ?? ''} board={board} opened={opened} />
    </Shell>
  )
}
