import type { Metadata } from 'next'
import { Shell } from '@/modules/counter/components/Shell'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { SignboardRoom } from '@/modules/counter/rooms/settings/SignboardRoom'
import { getSignboard } from '@/modules/counter/rooms/settings/data'
import { requireStaff } from '@/modules/counter/session'

export const metadata: Metadata = { title: 'تنظیمات کافه' }
export const dynamic = 'force-dynamic'

export default async function SettingsRoom() {
  const staff = await requireStaff('settings')
  const board = await getSignboard(staff)
  return (
    <Shell staff={staff} here="today">
      <RoomHead keyName="settings" title="تنظیمات کافه" line="آبی همان‌طور که گوگل و نقشه نشانش می‌دهند. هر چه اینجا بنویسی، سایت و موتورهای جستجو همان را می‌گویند." />
      <SignboardRoom board={board} />
    </Shell>
  )
}
