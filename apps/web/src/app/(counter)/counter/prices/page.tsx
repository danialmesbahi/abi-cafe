import type { Metadata } from 'next'
import { Shell } from '@/modules/counter/components/Shell'
import { HeldPage } from '@/modules/counter/rooms/HeldPage'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { PricesRoom } from '@/modules/counter/rooms/prices/PricesRoom'
import { getPriceBook } from '@/modules/counter/rooms/prices/data'
import { requireStaff } from '@/modules/counter/session'

export const metadata: Metadata = { title: 'قیمت‌ها' }
export const dynamic = 'force-dynamic'

/** `?item=12` (from the menu room): that item's price, ready to type */
export default async function PricesPage({ searchParams }: { searchParams: Promise<{ item?: string }> }) {
  const staff = await requireStaff('prices', 'menu')
  const [book, { item }] = await Promise.all([getPriceBook(staff), searchParams])
  const focusItem = Number(item) || undefined
  return (
    <Shell staff={staff} here="today">
      <HeldPage>
        <RoomHead keyName="prices" title="قیمت‌ها" line="قیمت هر آیتم را همان‌جا بنویس، به هزار تومان. هر تغییر در دفتر قیمت‌ها می‌ماند." />
        <PricesRoom book={book} focusItem={focusItem} />
      </HeldPage>
    </Shell>
  )
}
