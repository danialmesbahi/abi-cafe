import type { Metadata } from 'next'
import { tehranDate } from '@/lib/tehran'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { AttendanceDesk } from '@/modules/counter/rooms/shifts/AttendanceDesk'
import { requireShiftRoom } from '@/modules/counter/rooms/shifts/data'
import { ShiftTabs } from '@/modules/counter/rooms/shifts/ShiftTabs'
import { holds } from '@/modules/identity/keys'

export const metadata: Metadata = { title: 'ورود و خروج' }
export const dynamic = 'force-dynamic'

/**
 * «ورود و خروج»: every member's own room, apart from the shift calendar. A punch is one tap,
 * and it counts only when the phone is inside the café's fence (no code). «کارکرد ماه» sits beside it.
 */
export default async function AttendancePage({
  searchParams,
}: {
  searchParams: Promise<{
    view?: string
    day?: string
    month?: string
    person?: string
    through?: string
    receiptDay?: string
    receiptId?: string
    queue?: string
    queueState?: string
    queueScope?: string
    teamFilter?: string
    calendarPerson?: string
    section?: string
    setup?: string
  }>
}) {
  const params = await searchParams
  const staff = await requireShiftRoom()
  const view = params.view === 'month' ? 'month' : 'clock'
  return (
    <>
      <RoomHead keyName="attendance" title="ورود و خروج" line="فقط در کافه، با مکان گوشی • به وقت تهران" />
      <ShiftTabs room="attendance" view={view} managesAttendance={holds(staff, 'staff')} />
      <AttendanceDesk view={view} params={params} today={tehranDate()} />
    </>
  )
}
