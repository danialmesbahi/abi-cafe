import { KeyGlyph } from '@/modules/counter/components/KeyArt'
import Link from 'next/link'
import { AttendanceDesk } from '@/modules/counter/rooms/shifts/AttendanceDesk'
import s from '@/modules/counter/rooms/shifts/attendance.module.css'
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
    queue?: string
    section?: string
    setup?: string
    reviewShift?: string
    editAbsence?: string
  }>
}) {
  const params = await searchParams
  const today = tehranDate()
  const day = validDay(params.day) ? params.day : today
  const view = params.view === 'clock' || params.view === 'month' ? params.view : 'calendar'
  const navigation = (
    <nav className={s.tabs} aria-label="دفتر شیفت‌ها">
      {(
        [
          ['calendar', 'تقویم شیفت‌ها','shifts'],
          ['clock', 'ورود و خروج','clock-code'],
          ['month', 'کارکرد ماه','reports'],
        ] as const
      ).map(([key, label, mark]) => (
        <Link
          key={key}
          href={key === 'calendar' ? '/counter/shifts' : '/counter/shifts?view=' + key}
          aria-current={view === key ? 'page' : undefined}
        >
          <KeyGlyph name={mark} size={18}/>{label}
        </Link>
      ))}
    </nav>
  )
  const header = <RoomHead keyName="shifts" title="برنامه شیفت‌ها" line="به وقت تهران" />
  if (view !== 'calendar')
    return (
      <>
        {header}
        {navigation}
        <AttendanceDesk view={view} params={params} today={today} />
      </>
    )
  const board = await getShiftBoard(day, params.period === 'day' ? 'day' : 'week')
  const person =
    board.people.find((p) => p.id === Number(params.person)) ?? board.people.find((p) => p.id === board.meId)!
  const initialEdit = params.reviewShift && board.canManage
    ? { kind: 'shift' as const, id: Number(params.reviewShift) }
    : params.editAbsence ? { kind: 'absence' as const, id: Number(params.editAbsence) } : undefined
  return (
    <>
      {header}
      {navigation}
      <ShiftRoom
        key={[day, board.period].join('/')}
        initialEdit={initialEdit}
        board={board}
        day={day}
        today={today}
        initialFilter={board.canManage && String(person.id) === params.person ? person.id : null}
        person={person}
        readOnly={counterModeNow('shifts') === 'readonly'}
      />
    </>
  )
}
