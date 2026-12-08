import { toJalali, monthsRange } from '@/lib/jalali'
import { clockState, monthlyReport, outstanding, planHistory } from '@/modules/shifts/attendance/read'
import { validDay } from '@/modules/shifts/time'
import { requireShiftRoom } from './data'
import { AttendanceClock } from './AttendanceClock'
import { AttendanceMonth, type MonthSection } from './AttendanceMonth'

type Params = { setup?: string; month?: string; person?: string; through?: string; queue?: string; queueState?: string; section?: string }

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
  const clock = await clockState(staff)
  const current = toJalali(today)
  if (view === 'clock') {
    const self = await monthlyReport(staff, { ...current, personId: staff.id })
    return <AttendanceClock clock={clock} today={today} serverTime={new Date().toISOString()} person={self.people[0]} />
  }
  const [year, month] = (params.month ?? '').split('-').map(Number)
  const valid =
    Number.isInteger(year) &&
    year >= 1200 &&
    year <= current.jy &&
    Number.isInteger(month) &&
    month >= 1 &&
    month <= 12 &&
    (year !== current.jy || month <= current.jm)
  const { jy, jm } = valid ? { jy: year, jm: month } : current
  const range = monthsRange(jy, jm)
  const through =
    validDay(params.through) && params.through >= range.start && params.through <= range.end
      ? params.through
      : undefined
  const section: MonthSection = params.section === 'queue' || (params.section === 'team' && clock.canManage)
    ? params.section : 'report'
  const page = section === 'queue' ? Number(params.queue) || 1 : 1
  const queuePage = Number.isSafeInteger(page) && page > 0 && page <= 100000 ? page : 1
  const queueState = params.queueState === 'active' ? 'active' : 'review'
  const [report, queue] = await Promise.all([
    monthlyReport(staff, { jy, jm, through }),
    section === 'queue' ? outstanding(staff, queuePage, queueState) : null,
  ])
  const person =
    report.people.find((p) => p.id === Number(params.person)) ?? report.people.find((p) => p.id === staff.id)!
  const plans = await planHistory(staff, person.id)
  return (
    <AttendanceMonth
      key={[jy, jm, person.id].join('/')}
      section={section}
      today={today}
      clock={clock}
      person={person}
      people={report.people.map(({ id, name, workedMs, targetMinutes, balanceMs, missingPlanDays, pendingCount, incompleteCount, activeCount }) => ({
        id,
        name,
        workedMs,
        targetMinutes,
        balanceMs,
        missingPlanDays,
        pendingCount,
        incompleteCount,
        activeCount,
      }))}
      month={{ jy, jm, ...range, through: report.through }}
      plans={plans}
      queue={queue}
      queueState={queueState}
      asOf={report.asOf}
      setupLocation={params.setup === 'location' && clock.canManage && !clock.readOnly}
      queuePage={queuePage}
    />
  )
}
