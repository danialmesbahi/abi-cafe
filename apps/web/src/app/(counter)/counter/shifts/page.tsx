import { redirect } from 'next/navigation'
import { attendanceHref, shiftWorkspaceHref } from '@/modules/counter/rooms/shifts/calendarContext'
import { MySchedule } from '@/modules/counter/rooms/shifts/MySchedule'
import { readMySchedule } from '@/modules/counter/rooms/shifts/myScheduleData'
import { ShiftTabs } from '@/modules/counter/rooms/shifts/ShiftTabs'
import type { Metadata } from 'next'
import { tehranDate } from '@/lib/tehran'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { getStaff } from '@/modules/counter/session'
import { getShiftBoard } from '@/modules/counter/rooms/shifts/data'
import { ShiftRoom } from '@/modules/counter/rooms/shifts/ShiftRoom'
import { CalendarTaskLink, ShiftDateNavigation } from '@/modules/counter/rooms/shifts/ShiftDateNavigation'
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
    teamFilter?: string
    calendarPerson?: string
    section?: string
    setup?: string
    reviewShift?: string
    editAbsence?: string
    span?: string
    at?: string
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
  // «ورود و خروج» and «کارکرد ماه» moved to their own room; old links and bookmarks follow them there.
  if (params.view === 'clock' || params.view === 'month') {
    const query = new URLSearchParams()
    for (const [key, value] of Object.entries(params)) if (typeof value === 'string') query.set(key, value)
    redirect(attendanceHref(query))
  }
  const today = tehranDate()
  const day = validDay(params.day) ? params.day : today
  const view = params.view === 'mine' ? 'mine' : 'calendar'
  const staff = await getStaff()
  const navigation = <ShiftTabs view={view} managesAttendance={holds(staff, 'staff')} />
  const showTasks = view === 'calendar' && holds(staff, 'tasks') && counterModeNow('tasks') === 'on'
  const header = <RoomHead keyName="shifts" title="برنامه شیفت‌ها" line="به وقت تهران" compactActions={showTasks}>
    {showTasks && <CalendarTaskLink day={day} today={today} />}
  </RoomHead>
  if (view === 'mine') {
    const schedule = await readMySchedule(params.span, params.at, params.person, today)
    return (
      <>
        {header}
        {navigation}
        <MySchedule schedule={schedule} today={today} />
      </>
    )
  }
  const board = await getShiftBoard(day)
  const filter = board.canManage ? board.people.find(person => String(person.id) === params.person)?.id ?? null : null
  const focusMinute = typeof params.focusMinute === 'string' && /^(0|[1-9][0-9]{0,3})$/.test(params.focusMinute)
    ? Number(params.focusMinute) : undefined
  const initialEdit = params.reviewShift && board.canManage
    ? { kind: 'shift' as const, id: Number(params.reviewShift) }
    : params.editAbsence ? { kind: 'absence' as const, id: Number(params.editAbsence) } : undefined
  return (
    <ShiftDateNavigation>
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
    </ShiftDateNavigation>
  )
}
