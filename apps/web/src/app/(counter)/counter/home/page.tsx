import type { Metadata } from 'next'
import { Shell } from '@/modules/counter/components/Shell'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { ShopWindow } from '@/modules/counter/rooms/home/ShopWindow'
import { getShelf } from '@/modules/counter/rooms/home/data'
import { requireStaff } from '@/modules/counter/session'

export const metadata: Metadata = { title: 'صفحهٔ اول' }
export const dynamic = 'force-dynamic'

export default async function HomeRoom() {
  const staff = await requireStaff('home')
  const shelf = await getShelf(staff)
  return (
    <Shell staff={staff} here="today">
      <RoomHead keyName="home" title="صفحهٔ اول" line="ویترین آبی: تیتر بندر، بشقاب‌های پیشخوان، حرف دیوار و نوشته‌های قفسه." />
      <ShopWindow shelf={shelf} />
    </Shell>
  )
}
