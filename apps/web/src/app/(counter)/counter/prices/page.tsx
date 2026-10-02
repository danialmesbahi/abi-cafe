import type { Metadata } from 'next'
import { Shell } from '@/modules/counter/components/Shell'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { PricesRoom } from '@/modules/counter/rooms/prices/PricesRoom'
import { getPriceBook } from '@/modules/counter/rooms/prices/data'
import { requireStaff } from '@/modules/counter/session'

export const metadata: Metadata = { title: 'قیمت‌ها' }
export const dynamic = 'force-dynamic'

export default async function PricesPage() {
  const staff = await requireStaff('prices', 'menu')
  const book = await getPriceBook(staff)
  return (
    <Shell staff={staff} here="today">
      <RoomHead keyName="prices" title="قیمت‌ها" line="منوی روی میزها، با قیمت‌هایی که می‌شود برداشت و عوض کرد. هر تغییر در دفتر قیمت‌ها نوشته می‌شود." />
      <PricesRoom book={book} />
    </Shell>
  )
}
