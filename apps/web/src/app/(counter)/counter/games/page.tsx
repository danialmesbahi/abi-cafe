import type { Metadata } from 'next'
import { Shell } from '@/modules/counter/components/Shell'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { TicketBooth } from '@/modules/counter/rooms/games/TicketBooth'
import { getTickets } from '@/modules/counter/rooms/games/data'
import { requireStaff } from '@/modules/counter/session'

export const metadata: Metadata = { title: 'بلیت بازی' }
export const dynamic = 'force-dynamic'

export default async function GamesRoom() {
  const staff = await requireStaff('games')
  const tickets = await getTickets(staff)
  const live = tickets.filter((t) => t.state === 'active').length
  return (
    <Shell staff={staff} here="today">
      <RoomHead
        keyName="games"
        title="بلیت بازی"
        line={live ? `${live.toLocaleString('fa-IR')} نفر الان با بلیت در بخش بازی‌اند.` : 'بعد از سفارش، برای هر نفر یک بلیت بده تا وارد بخش بازی شود.'}
      />
      <TicketBooth tickets={tickets} />
    </Shell>
  )
}
