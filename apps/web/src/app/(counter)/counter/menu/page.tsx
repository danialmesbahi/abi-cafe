import type { Metadata } from 'next'
import { Shell } from '@/modules/counter/components/Shell'
import { HeldPage } from '@/modules/counter/rooms/HeldPage'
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
      <HeldPage>
        <RoomHead keyName="menu" title="منو" line="هر چیزی که منوی مهمان دارد، از یک جا: آیتم‌ها، وعده‌ها، نقشه طعم، فصلی‌ها و نشان‌ها. «تمام شد» و ویژه امروز در «امروز» است و عدد قیمت‌ها در «قیمت‌ها»." />
        <MenuDesk desk={desk} />
      </HeldPage>
    </Shell>
  )
}
