import type { Metadata } from 'next'
import { Shell } from '@/modules/counter/components/Shell'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { Booth } from '@/modules/counter/rooms/voices/Booth'
import { getBooth } from '@/modules/counter/rooms/voices/data'
import { requireStaff } from '@/modules/counter/session'

export const metadata: Metadata = { title: 'صداها' }
export const dynamic = 'force-dynamic'

export default async function VoicesRoom() {
  const staff = await requireStaff('voices')
  const { voices, canErase } = await getBooth(staff)
  const waiting = voices.filter((v) => v.status === 'pending').length
  return (
    <Shell staff={staff} here="today">
      <RoomHead keyName="voices" title="صداها" line={waiting ? `${waiting.toLocaleString('fa-IR')} پیام روی تلفن قرمز منتظر شنیدن است. گوش بده و تصمیمش را بگیر.` : 'هر صدایی که مهمان‌ها روی تلفن قرمز می‌گذارند اینجا می‌رسد؛ هر کدام را با جستجو پیدا کن.'} />
      <Booth voices={voices} canErase={canErase} />
    </Shell>
  )
}
