import type { Metadata } from 'next'
import { Shell } from '@/modules/counter/components/Shell'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { PointsRoom } from '@/modules/counter/rooms/points/PointsRoom'
import { getPointsBoard } from '@/modules/counter/rooms/points/data'
import { requireStaff } from '@/modules/counter/session'

export const metadata: Metadata = { title: 'امتیاز' }
export const dynamic = 'force-dynamic'

export default async function PointsPage() {
  const staff = await requireStaff('points')
  const board = await getPointsBoard(staff)
  return (
    <Shell staff={staff} here="points">
      <RoomHead keyName="points" title="امتیاز" line="کد کارت مهمان را بزن، مبلغ سفارش را بنویس و مهرش کن." />
      <PointsRoom board={board} />
    </Shell>
  )
}
