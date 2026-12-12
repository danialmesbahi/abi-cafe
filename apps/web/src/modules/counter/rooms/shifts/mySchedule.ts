import 'server-only'
import { sql } from '@payloadcms/db-postgres'
import { redirect } from 'next/navigation'
import { addMonths, fromJalali, monthsRange, toJalali } from '@/lib/jalali'
import { requireShiftRoom } from './data'
import { canManageShifts } from '@/modules/shifts/access'
import type { Span } from '@/modules/shifts/contract'
import { inSchedule, inWindow, liveShifts } from '@/modules/shifts/store'
import { minutesIn, moveDay, overlaps, periodDays, validDay } from '@/modules/shifts/time'

/** One piece of a shift or an absence, cut to the day it falls on. */
export type DayPiece = {
  key: string
  kind: 'shift' | 'absence'
  start: string // Tehran wall minute, `YYYY-MM-DDTHH:MM`, already cut to this day
  end: string
  minutes: number
  fromYesterday: boolean
  intoTomorrow: boolean
  /** the whole piece before it was cut, for «تا ۰۰:۳۰ بامداد فردا» */
  whole: Span
  allDay: boolean
  reason?: string
}

export type MyScheduleVM = {
  span: 'week' | 'month'
  at: string
  days: string[]
  /** for the month: the empty cells before the first day, so Saturday stays the first column */
  lead: number
  jy: number
  jm: number
  prev: string
  next: string
  person: { id: number; name: string }
  /** the signed-in account, so the page can say «برنامه من» or the colleague's name */
  meId: number
  people: { id: number; name: string }[]
  canManage: boolean
  byDay: Record<string, DayPiece[]>
  totals: { minutes: number; shifts: number; days: number; absences: number }
}

const saturdayIndex = (day: string) => (new Date(day + 'T00:00Z').getUTCDay() + 1) % 7

/**
 * «هفته و ماه من»: one person's shifts for a week or a Jalali month, side by side. Everyone reads their
 * own; a planner («شیفت‌ها» or «کارکنان» key) may pick any active member.
 */
export async function readMySchedule(spanParam: unknown, atParam: unknown, personParam: unknown, today: string): Promise<MyScheduleVM> {
  const staff = await requireShiftRoom()
  const span = spanParam === 'month' ? 'month' : 'week'
  const at = validDay(atParam) ? atParam : today
  if (atParam !== undefined && !validDay(atParam)) redirect('/counter/shifts?view=mine')

  let days: string[]
  let lead = 0
  let prev: string
  let next: string
  const { jy, jm } = toJalali(at)
  if (span === 'week') {
    days = periodDays(at, 'week')
    prev = moveDay(days[0]!, -7)
    next = moveDay(days[0]!, 7)
  } else {
    const { start, end } = monthsRange(jy, jm)
    days = []
    for (let day = start; day <= end; day = moveDay(day, 1)) days.push(day)
    lead = saturdayIndex(start)
    prev = fromJalali({ ...addMonths(jy, jm, -1), jd: 1 })
    next = fromJalali({ ...addMonths(jy, jm, 1), jd: 1 })
  }
  const window: Span = { start: days[0] + 'T00:00', end: moveDay(days[days.length - 1]!, 1) + 'T00:00' }

  return inSchedule(staff, false, null, async ({ payload, tx, options }) => {
    const me = options.user
    const canManage = canManageShifts(me)
    const people = canManage
      ? (await tx.execute<{ id: number; name: string }>(sql`SELECT id, name FROM users WHERE active IS NOT FALSE ORDER BY name, id`)).rows
      : [{ id: me.id, name: me.name }]
    const wanted = Number(personParam)
    const person = people.find((p) => p.id === wanted) ?? people.find((p) => p.id === me.id) ?? { id: me.id, name: me.name }
    const self = { person: { equals: person.id } }
    const [shifts, absences] = await Promise.all([
      payload.find({ ...options, collection: 'staff-shifts', pagination: false, select: { segments: true },
        where: { and: [self, liveShifts, inWindow(window)] } }),
      payload.find({ ...options, collection: 'staff-absences', pagination: false, select: { start: true, end: true, reason: true },
        where: { and: [self, { rejected: { equals: false } }, { cancelled: { equals: false } }, inWindow(window)] } }),
    ])

    const byDay: Record<string, DayPiece[]> = Object.fromEntries(days.map((day) => [day, []]))
    const cut = (key: string, kind: DayPiece['kind'], part: Span, reason?: string) => {
      for (const day of days) {
        const dayWindow = { start: day + 'T00:00', end: moveDay(day, 1) + 'T00:00' }
        if (!overlaps(part, dayWindow)) continue
        byDay[day]!.push({
          key: key + '@' + day, kind, reason,
          start: part.start < dayWindow.start ? dayWindow.start : part.start,
          end: part.end > dayWindow.end ? dayWindow.end : part.end,
          minutes: minutesIn(part, dayWindow),
          fromYesterday: part.start < dayWindow.start,
          intoTomorrow: part.end > dayWindow.end,
          whole: part,
          allDay: part.start <= dayWindow.start && part.end >= dayWindow.end,
        })
      }
    }
    let shiftCount = 0
    for (const { id, segments } of shifts.docs) {
      const parts = segments.filter((part) => overlaps(part, window))
      if (parts.length) shiftCount += 1
      parts.forEach(({ start, end }, i) => cut('shift-' + id + '/' + i, 'shift', { start, end }))
    }
    for (const { id, start, end, reason } of absences.docs) cut('absence-' + id, 'absence', { start, end }, reason)
    for (const day of days) byDay[day]!.sort((a, b) => a.start.localeCompare(b.start) || a.kind.localeCompare(b.kind))

    const shiftPieces = days.flatMap((day) => byDay[day]!.filter((p) => p.kind === 'shift'))
    return {
      span, at, days, lead, jy, jm, prev, next, person, meId: me.id, people: canManage ? people : [], canManage, byDay,
      totals: {
        minutes: shiftPieces.reduce((sum, p) => sum + p.minutes, 0),
        shifts: shiftCount,
        days: days.filter((day) => byDay[day]!.some((p) => p.kind === 'shift')).length,
        absences: absences.docs.length,
      },
    }
  })
}
