import type { Metadata } from 'next'
import { Shell } from '@/modules/counter/components/Shell'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { TableRoom } from '@/modules/counter/rooms/tables/TableRoom'
import { getTables } from '@/modules/counter/rooms/tables/data'
import { requireStaff } from '@/modules/counter/session'

export const metadata: Metadata = { title: 'میزها و QR' }
export const dynamic = 'force-dynamic'

export default async function TablesRoom() {
  const staff = await requireStaff('tables')
  const board = await getTables(staff)
  const live = board.tables.filter((t) => t.state !== 'blocked').length
  return (
    <Shell staff={staff} here="tables">
      <RoomHead
        keyName="tables"
        title="میزها و QR"
        line={live ? `${live.toLocaleString('fa-IR')} میز با کارت QR. هر اسکن، بازدید منو از همان میز است.` : 'برای هر میز یک کارت QR بساز و چاپ کن؛ بازدید منو از هر میز جدا شمرده می‌شود.'}
      />
      <TableRoom board={board} />
    </Shell>
  )
}
