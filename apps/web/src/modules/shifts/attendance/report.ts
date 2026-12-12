import { monthsRange } from '@/lib/jalali'
import { instant, moveDay, validDay } from '../time'
import type { DutyPlan, Entry, MonthInput } from './contract'
import { attendanceRecordState, MAX_APPROVED_ATTENDANCE_MS } from './recordState'

export function monthWindow(input: MonthInput, today: string) {
  if (!Number.isInteger(input.jy) || input.jy < 1200 || input.jy > 1600 ||
      !Number.isInteger(input.jm) || input.jm < 1 || input.jm > 12) throw Error('ماه شمسی درست نیست.')
  const month = monthsRange(input.jy, input.jm)
  const through = input.through ?? month.end
  if (!validDay(through) || through < month.start || through > month.end || today < month.start)
    throw Error('روز گزارش باید در ماه انتخاب‌شده و ماه شروع شده باشد.')
  const until = through > today ? today : through
  const days: { day: string; weekday: number; start: number; end: number }[] = []
  for (let day = month.start; day <= until; day = moveDay(day, 1)) {
    days.push({ day, weekday: (new Date(day + 'T12:00Z').getUTCDay() + 1) % 7,
      start: instant(day + 'T00:00'), end: instant(moveDay(day, 1) + 'T00:00') })
  }
  return { ...month, through: until, days }
}

export function summarize(days: ReturnType<typeof monthWindow>['days'], entries: Entry[], plans: DutyPlan[], asOf: number) {
  // A plan takes effect at midnight and is carried forward until superseded.
  const ordered = [...plans].sort((a, b) => a.effective.localeCompare(b.effective))
  let index = -1
  const pendingIds = new Set<number>()
  const incompleteIds = new Set<number>()
  const activeIds = new Set<number>()
  const daily = days.map(({ day, weekday, start, end }) => {
    while (index + 1 < ordered.length && ordered[index + 1].effective <= day) index++
    const plan = ordered[index]
    const targetMinutes = !plan ? null : plan.weekdays.includes(weekday) ? plan.dailyMinutes : 0
    let workedMs = 0
    let provisional = asOf < end
    for (const row of entries) {
      const arrival = Date.parse(row.start)
      if (row.status === 'void' || arrival >= end) continue
      if (!row.end) {
        const state = attendanceRecordState(row, asOf)
        const possibleEnd = Math.min(asOf, arrival + MAX_APPROVED_ATTENDANCE_MS)
        // Flag days a later correction might affect. Count the unresolved receipt once, on arrival.
        if ((state === 'missing-exit' || state === 'active') && possibleEnd > Math.max(start, arrival)) provisional = true
        if (arrival >= start) {
          if (state === 'missing-exit') incompleteIds.add(row.id)
          else if (state === 'active') activeIds.add(row.id)
        }
        continue
      }
      const overlap = Math.min(end, Date.parse(row.end)) - Math.max(arrival, start)
      if (overlap <= 0) continue
      if (row.status === 'approved') workedMs += overlap
      else {
        pendingIds.add(row.id)
        provisional = true
      }
    }
    return { day, workedMs, targetMinutes, provisional }
  })
  let workedMs = 0
  let workedWithoutTargetMs = 0
  let targetMinutes = 0
  let missingPlanDays = 0
  let overtimeMs = 0
  let shortageMs = 0
  for (const day of daily) {
    workedMs += day.workedMs
    if (day.targetMinutes === null) {
      missingPlanDays++
      workedWithoutTargetMs += day.workedMs
      continue
    }
    targetMinutes += day.targetMinutes
    const difference = day.workedMs - day.targetMinutes * 60_000
    overtimeMs += Math.max(0, difference)
    shortageMs += Math.max(0, -difference)
  }
  return { daily, workedMs, workedWithoutTargetMs, targetMinutes, missingPlanDays, overtimeMs, shortageMs,
    hasProvisionalDays: daily.some(day => day.provisional),
    balanceMs: missingPlanDays === daily.length ? null : overtimeMs - shortageMs,
    pendingCount: pendingIds.size, incompleteCount: incompleteIds.size, activeCount: activeIds.size }
}
