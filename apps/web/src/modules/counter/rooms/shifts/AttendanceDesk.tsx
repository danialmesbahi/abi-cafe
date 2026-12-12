import { redirect } from 'next/navigation'
import { monthsRange, toJalali } from '@/lib/jalali'
import { attendancePeople, clockDay, clockState, findAttendanceReceipt, monthlyReport, outstanding, planHistory } from '@/modules/shifts/attendance/read'
import { validDay } from '@/modules/shifts/time'
import { requireShiftRoom } from './data'
import { AttendanceClock } from './AttendanceClock'
import { AttendanceMonth } from './AttendanceMonth'
import { AttendanceQueue } from './AttendanceQueue'
import { attendanceMonthHref, attendanceReceiptHref, receiptFallsOnDay, type QueueScope } from './attendanceRoute'
import { shiftWorkspaceHref } from './calendarContext'

type Params = {
  setup?: string
  month?: string
  person?: string
  through?: string
  receiptDay?: string
  receiptId?: string
  queue?: string
  queueState?: string
  queueScope?: string
  teamFilter?: string
  section?: string
  day?: string
  calendarPerson?: string
}

function selectedPerson<T extends { id: number }>(people: T[], selected: number, self: number) {
  return people.find(p => p.id === selected) ?? people.find(p => p.id === self)!
}

export async function AttendanceDesk({
  view,
  params,
  today,
}: {
  view: 'clock' | 'month'
  params: Params
  today: string
}) {
  const staff = await requireShiftRoom()
  if (view === 'clock') {
    const [clock, schedule] = await Promise.all([clockState(staff), clockDay(staff, today)])
    return <AttendanceClock clock={clock} schedule={schedule} today={today} serverTime={new Date().toISOString()} name={staff.name} />
  }
  const clock = await clockState(staff)
  const current = toJalali(today)
  const [year, month] = (typeof params.month === 'string' ? params.month : '').split('-').map(Number)
  const valid =
    Number.isInteger(year) &&
    year >= 1200 &&
    year <= current.jy &&
    Number.isInteger(month) &&
    month >= 1 &&
    month <= 12 &&
    (year !== current.jy || month <= current.jm)
  const { jy, jm } = valid ? { jy: year, jm: month } : current
  const { start, end } = monthsRange(jy, jm)
  const last = validDay(params.through) && params.through >= start && params.through <= end ? params.through : end
  const through = last <= today ? last : today
  const window = { jy, jm, start, end, through }
  const requestedPerson = Number(params.person)
  const currentQuery = new URLSearchParams(Object.entries(params).filter((pair): pair is [string, string] => typeof pair[1] === 'string'))
  if (params.section === 'queue') {
    const requestedPage = Number(params.queue)
    const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 && requestedPage <= 100000 ? requestedPage : 1
    const state = params.queueState === 'active' ? 'active' : 'review'
    const scope: QueueScope = params.queueScope === 'report' ? 'report' : 'all'
    const people = await attendancePeople(staff)
    const person = selectedPerson(people, requestedPerson, staff.id)
    const queue = await outstanding(staff, page, state, scope === 'report' ? { personId: person.id, from: start, through } : undefined)
    if (page > queue.lastPage) {
      redirect(attendanceMonthHref(currentQuery, window, clock.canManage, {
        tab: 'queue', member: person.id, scope, state, page: queue.lastPage,
      }))
    }
    return <AttendanceQueue key={[jy, jm, person.id].join('/')} today={today} clock={clock} person={person}
      people={people} month={window} queue={queue} page={page} state={state} scope={scope} />
  }

  const section = params.section === 'team' && clock.canManage ? 'team' : 'report'
  const report = await monthlyReport(staff, { jy, jm, through })
  const person = selectedPerson(report.people, requestedPerson, staff.id)
  const receiptDay = section === 'report' && validDay(params.receiptDay) && params.receiptDay >= start && params.receiptDay <= report.through
    ? params.receiptDay : undefined
  const idParam = typeof params.receiptId === 'string' && /^[1-9]\d*$/.test(params.receiptId) ? Number(params.receiptId) : undefined
  const requestedReceipt = section === 'report' && validDay(params.receiptDay) && Number.isSafeInteger(idParam) ? idParam : undefined
  const listedReceipt = requestedReceipt === undefined ? undefined : person.entries.find(entry => entry.id === requestedReceipt)
  const receiptId = listedReceipt && receiptDay && receiptFallsOnDay(listedReceipt, receiptDay) ? listedReceipt.id : undefined
  let relocatedReceiptHref: string | undefined
  if (requestedReceipt !== undefined && receiptId === undefined) {
    const actual = listedReceipt ?? await findAttendanceReceipt(staff, person.id, requestedReceipt)
    if (actual && (!receiptDay || !receiptFallsOnDay(actual, receiptDay))) {
      const href = attendanceReceiptHref(currentQuery, actual, today, { manager: clock.canManage, report: window })
      if (href !== shiftWorkspaceHref(currentQuery)) relocatedReceiptHref = href
    }
  }
  const plans = section === 'report' ? await planHistory(staff, person.id) : []
  return (
    <AttendanceMonth
      key={[jy, jm, person.id, receiptDay, requestedReceipt].join('/')}
      section={section}
      today={today}
      clock={clock}
      person={person}
      people={report.people.map(({ id, name, workedMs, workedWithoutTargetMs, targetMinutes, balanceMs, missingPlanDays,
        pendingCount, incompleteCount, activeCount, hasProvisionalDays, deviations }) => ({
        id,
        name,
        workedMs,
        workedWithoutTargetMs,
        targetMinutes,
        balanceMs,
        missingPlanDays,
        pendingCount,
        incompleteCount,
        activeCount,
        hasProvisionalDays,
        withoutReceipt: deviations.withoutReceipt,
      }))}
      month={{ ...window, through: report.through }}
      plans={plans}
      asOf={report.asOf}
      receiptDay={receiptDay}
      receiptId={receiptId}
      relocatedReceiptHref={relocatedReceiptHref}
      setupLocation={params.setup === 'location' && clock.canManage && !clock.readOnly}
    />
  )
}
