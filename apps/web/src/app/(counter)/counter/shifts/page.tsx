import { redirect } from 'next/navigation'
import Link from 'next/link'
import { AttendanceDesk } from '@/modules/counter/rooms/shifts/AttendanceDesk'
import { shiftWorkspaceHref } from '@/modules/counter/rooms/shifts/calendarContext'
import { ShiftTabs } from '@/modules/counter/rooms/shifts/ShiftTabs'
import type { Metadata } from 'next'
import { tehranDate } from '@/lib/tehran'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import kit from '@/modules/counter/rooms/rooms.module.css'
import { getStaff } from '@/modules/counter/session'
import { getShiftBoard } from '@/modules/counter/rooms/shifts/data'
import { ShiftRoom } from '@/modules/counter/rooms/shifts/ShiftRoom'
import { counterModeNow } from '@/modules/engine/state'
import { holds } from '@/modules/identity/keys'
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
    focusMinute?: string
    view?: string
    month?: string
    through?: string
    receiptDay?: string
    receiptId?: string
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
  const staff = view === 'calendar' ? await getStaff() : null
  const showTasks = staff && holds(staff, 'tasks') && counterModeNow('tasks') === 'on'
  const header = <RoomHead keyName="shifts" title="برنامه شیفت‌ها" line="به وقت تهران">
    {showTasks && <Link className={kit.btn} href={day < today ? `/counter/tasks?day=${day}` : `/counter/tasks?shiftDay=${day}`}>
      {day < today ? 'گزارش کارهای این روز' : 'فرستادن کار برای شیفت‌ها'}
    </Link>}
  </RoomHead>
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
  const focusMinute = typeof params.focusMinute === 'string' && /^(0|[1-9][0-9]{0,3})$/.test(params.focusMinute)
    ? Number(params.focusMinute) : undefined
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
        initialRequestMinute={focusMinute !== undefined && focusMinute < 1440 ? focusMinute : undefined}
        readOnly={counterModeNow('shifts') === 'readonly'}
      />
    </>
  )
}
