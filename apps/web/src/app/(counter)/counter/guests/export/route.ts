import { tehranDate } from '@/lib/tehran'
import { formatNumber } from '@/lib/persian'
import { exactGuest, loadBook } from '@/modules/members/book'
import { findGuests, readQuery } from '@/modules/members/crm'
import { guestsCsv } from '@/modules/members/csv'
import { logRoom } from '@/modules/counter/rooms/server'
import { requireStaff } from '@/modules/counter/session'

/** The list as it is filtered now, as a file. Whoever takes it leaves a line in the café's log. */
export async function GET(req: Request) {
  const staff = await requireStaff('guests')
  const query = readQuery(Object.fromEntries(new URL(req.url).searchParams))
  const [book, exact] = await Promise.all([loadBook(), query.q ? exactGuest(query.q) : undefined])
  const { rows } = findGuests(book.rows, query, exact === undefined ? null : (exact ?? -1))
  await logRoom('guests', `فهرست ${formatNumber(rows.length)} مهمان به شکل فایل گرفته شد`, staff)
  return new Response(guestsCsv(rows), {
    headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="abi-guests-${tehranDate()}.csv"`, 'Cache-Control': 'no-store' },
  })
}
