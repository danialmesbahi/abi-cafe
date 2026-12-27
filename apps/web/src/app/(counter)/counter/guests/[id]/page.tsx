import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { loadBook, loadGuest } from '@/modules/members/book'
import { readQuery, writeQuery } from '@/modules/members/crm'
import { memberNoLabel } from '@/modules/members/ranks'
import { toFaDigits } from '@/lib/persian'
import { Shell } from '@/modules/counter/components/Shell'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { GuestFile } from '@/modules/counter/rooms/guests/GuestFile'
import { requireStaff } from '@/modules/counter/session'
import { holds } from '@/modules/identity/keys'

export const metadata: Metadata = { title: 'پرونده مهمان' }
export const dynamic = 'force-dynamic'

export default async function GuestPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ from?: string }> }) {
  const staff = await requireStaff('guests')
  const [{ id }, { from }] = await Promise.all([params, searchParams])
  const [file, book] = await Promise.all([/^\d{1,9}$/.test(id) ? loadGuest(Number(id)) : null, loadBook()])
  if (!file) notFound()
  // back to the list as it was left; read and written again, so only a real view of the book gets into the link
  const list = from ? writeQuery(readQuery(Object.fromEntries(new URLSearchParams(from))), { page: readQuery(Object.fromEntries(new URLSearchParams(from))).page }) : ''
  return (
    <Shell staff={staff} here="guests">
      <RoomHead keyName="guests" title={file.name} line={file.no != null ? `عضو ${toFaDigits(memberNoLabel(file.no))}` : undefined} back={{ href: `/counter/guests${list}`, label: 'برگشت به دفتر مهمان‌ها' }} />
      <GuestFile file={file} tags={book.tags.map((t) => t.tag)} canStamp={holds(staff, 'points')} />
    </Shell>
  )
}
