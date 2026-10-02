import type { Metadata } from 'next'
import { Shell } from '@/modules/counter/components/Shell'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { Logbook } from '@/modules/counter/rooms/reports/Logbook'
import { getLogbook } from '@/modules/counter/rooms/reports/data'
import { requireStaff } from '@/modules/counter/session'

export const metadata: Metadata = { title: 'آمار' }
export const dynamic = 'force-dynamic'

export default async function ReportsRoom({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  const staff = await requireStaff('reports')
  const asked = Number((await searchParams).days)
  const days = [7, 30, 90].includes(asked) ? asked : 7
  const data = await getLogbook(days)
  return (
    <Shell staff={staff} here="today">
      <RoomHead keyName="reports" title="آمار" line={`دفتر آبی در ${days.toLocaleString('fa-IR')} روز گذشته: مهمان‌ها کی آمدند، چه چیزی را باز کردند و دنبال چه گشتند.`} />
      <Logbook data={data} />
    </Shell>
  )
}
