import type { Metadata } from 'next'
import { Shell } from '@/modules/counter/components/Shell'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { Stats } from '@/modules/counter/rooms/reports/Stats'
import { getStats } from '@/modules/counter/rooms/reports/data'
import { rangeOf, viewOf } from '@/modules/counter/rooms/reports/ranges'
import { requireStaff } from '@/modules/counter/session'

export const metadata: Metadata = { title: 'آمار' }
export const dynamic = 'force-dynamic'

export default async function ReportsRoom({ searchParams }: { searchParams: Promise<{ days?: string; view?: string }> }) {
  const staff = await requireStaff('reports')
  const params = await searchParams
  const data = await getStats(rangeOf(params.days))
  return (
    <Shell staff={staff} here="today">
      <RoomHead keyName="reports" title="آمار" line="عددهای کافه از خود سایت: مهمان‌ها، منو، صداها، گرامافون، نظرسنجی، بازی و سلامت سایت." />
      <Stats data={data} view={viewOf(params.view)} />
    </Shell>
  )
}
