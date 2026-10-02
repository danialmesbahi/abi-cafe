import type { Metadata } from 'next'
import { Shell } from '@/modules/counter/components/Shell'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { MenuDesk } from '@/modules/counter/rooms/menu/MenuDesk'
import { getDesk } from '@/modules/counter/rooms/menu/data'
import { requireStaff } from '@/modules/counter/session'

export const metadata: Metadata = { title: 'منو' }
export const dynamic = 'force-dynamic'

export default async function MenuRoom() {
  const staff = await requireStaff('menu')
  const desk = await getDesk(staff)
  return (
    <Shell staff={staff} here="today">
      <RoomHead keyName="menu" title="منو" line="دسته‌ها تمبرهای بالا هستند و آیتم‌ها کارت‌هایی که مهمان می‌بیند. هر کارت را باز کنی، نمای مهمان کنارت است." />
      <MenuDesk desk={desk} />
    </Shell>
  )
}
