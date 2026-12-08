import { redirect } from 'next/navigation'
import { AttendanceDesk } from '@/modules/counter/rooms/shifts/AttendanceDesk'
import { shiftWorkspaceHref } from '@/modules/counter/rooms/shifts/calendarContext'
import { ShiftTabs } from '@/modules/counter/rooms/shifts/ShiftTabs'
import type { Metadata } from 'next'
import { tehranDate } from '@/lib/tehran'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { getShiftBoard } from '@/modules/counter/rooms/shifts/data'
import { ShiftRoom } from '@/modules/counter/rooms/shifts/ShiftRoom'
import { counterModeNow } from '@/modules/engine/state'
import { validDay } from '@/modules/shifts/time'

export const metadata: Metadata = { title: 'برنامه شیفت‌ها' }
export const dynamic = 'force-dynamic'

export default async function ShiftPage({
  searchParams,
}: {
  searchParams: Promise<{
    day?: string
    period?: string
    person?: string
    view?: string
    month?: string
    through?: string
    receiptDay?: string
    queue?: string
    queueState?: string
    queueScope?: string
    calendarPerson?: string
    section?: string
    setup?: string
    reviewShift?: string
    editAbsence?: string
  }>
}) {
  const params = await searchParams
  if (params.period !== undefined) {
    const query = new URLSearchParams()
    for (const [key, value] of Object.entries(params)) {
      if (key !== 'period' && typeof value === 'string') query.set(key, value)
    }
    redirect(shiftWorkspaceHref(query))
  }
  const today = tehranDate()
  const day = validDay(params.day) ? params.day : today
  const view = params.view === 'clock' || params.view === 'month' ? params.view : 'calendar'
  const navigation = <ShiftTabs view={view} />
  const header = <RoomHead keyName="shifts" title="برنامه شیفت‌ها" line="به وقت تهران" />
  if (view !== 'calendar')
    return (
      <>
        {header}
        {navigation}
        <AttendanceDesk view={view} params={params} today={today} />
      </>
    )
  const board = await getShiftBoard(day)
  const filter = board.canManage ? board.people.find(person => String(person.id) === params.person)?.id ?? null : null
  const initialEdit = params.reviewShift && board.canManage
    ? { kind: 'shift' as const, id: Number(params.reviewShift) }
    : params.editAbsence ? { kind: 'absence' as const, id: Number(params.editAbsence) } : undefined
  return (
    <>
      {header}
      {navigation}
      <ShiftRoom
        key={day}
        initialEdit={initialEdit}
        board={board}
        day={day}
        today={today}
        initialFilter={filter}
        readOnly={counterModeNow('shifts') === 'readonly'}
      />
    </>
  )
}
