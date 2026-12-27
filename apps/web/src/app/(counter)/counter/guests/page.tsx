import type { Metadata } from 'next'
import { tehranDate } from '@/lib/tehran'
import { exactGuest, facesOf, loadBook } from '@/modules/members/book'
import { PAGE_SIZE, findGuests, readQuery } from '@/modules/members/crm'
import { Shell } from '@/modules/counter/components/Shell'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { GuestBook } from '@/modules/counter/rooms/guests/GuestBook'
import { PulseBoard } from '@/modules/counter/rooms/guests/PulseBoard'
import { requireStaff } from '@/modules/counter/session'
import { holds } from '@/modules/identity/keys'
import { Button } from '@/ui/Button'
import { Icon } from '@/ui/Icon'

export const metadata: Metadata = { title: 'دفتر مهمان‌ها' }
export const dynamic = 'force-dynamic'

export default async function GuestsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const staff = await requireStaff('guests')
  const asked = readQuery(await searchParams)
  const [book, exact] = await Promise.all([loadBook(), asked.q ? exactGuest(asked.q) : undefined])
  // a full code or number that is nobody's finds nobody (never someone it happens to look like)
  const found = findGuests(book.rows, asked, exact === undefined ? null : (exact ?? -1))
  const query = { ...asked, page: Math.min(asked.page, Math.max(1, Math.ceil(found.rows.length / PAGE_SIZE))) }
  const rows = found.rows.slice((query.page - 1) * PAGE_SIZE, query.page * PAGE_SIZE)
  const faces = await facesOf(rows.map((r) => r.id))
  return (
    <Shell staff={staff} here="guests">
      <RoomHead keyName="guests" title="دفتر مهمان‌ها" line="هر مهمانی که کارت دارد: کی می‌آید، چقدر خرید می‌کند و چه کسی کم‌پیدا شده.">
        {holds(staff, 'points') && (
          <Button surface="staff" tile href="/counter/points">
            <Icon name="stamp" size={20} /> مهر فاکتور
          </Button>
        )}
      </RoomHead>
      {book.rows.length > 0 && <PulseBoard pulse={book.pulse} />}
      <GuestBook found={found} query={query} rows={rows} faces={faces} tags={book.tags} today={tehranDate()} empty={!book.rows.length} />
    </Shell>
  )
}
