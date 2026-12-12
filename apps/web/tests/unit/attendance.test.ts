import { monthBalance, dayLabel } from '@/modules/counter/rooms/shifts/attendanceView'
import { attendanceReceiptHref, receiptFallsOnDay } from '@/modules/counter/rooms/shifts/attendanceRoute'
import { monthsRange } from '@/lib/jalali'
import { describe, expect, it } from 'vitest'
import { checkedFence, locate } from '@/modules/shifts/attendance/location'
import { compareShifts, punctualityTotals } from '@/modules/shifts/attendance/punctuality'
import { monthWindow, summarize } from '@/modules/shifts/attendance/report'
import { attendanceRecordState, OVERDUE_MS } from '@/modules/shifts/attendance/recordState'
import type { DutyPlan, Entry } from '@/modules/shifts/attendance/contract'
import { instant, moveDay } from '@/modules/shifts/time'

const site = { latitude: 0, longitude: 0, radius: 50 }
describe('one-shot attendance location', () => {
  it('validates site and precision; only the full accuracy circle inside passes', () => {
    expect(checkedFence(null)).toBeNull()
    expect(() => checkedFence({ ...site, latitude: NaN })).toThrow()
    expect(() => checkedFence({ ...site, radius: 0 })).toThrow()
    expect(locate(null, null)).toBe('unconfigured')
    expect(locate(site, null)).toBe('unavailable')
    expect(locate(site, { ...site, accuracy: 0 })).toBe('unavailable')
    expect(locate(site, { ...site, accuracy: 76 })).toBe('uncertain')
    expect(locate(site, { ...site, accuracy: 50 })).toBe('inside')
    expect(locate(site, { ...site, longitude: 0.0004, accuracy: 10 })).toBe('uncertain')
    expect(locate(site, { ...site, longitude: 0.001, accuracy: 10 })).toBe('outside')
  })
})
const row = (id: number, start: string, end: string | null, status: Entry['status'] = 'approved'): Entry => ({
  id, start, end, status, arrival: 'inside', departure: end ? 'inside' : null, history: [], personId: 1, revision: 1,
})

it('targets the exact corrected receipt inside the current report when it overlaps the first day', () => {
  const window = { jy: 1404, jm: 1, ...monthsRange(1404, 1), through: '2025-03-22' }
  const overnight = row(61, '2025-03-20T20:00:00Z', '2025-03-20T21:00:00Z')
  const context = new URLSearchParams({ day: '2025-03-25', calendarPerson: '8', section: 'queue' })
  const href = new URL(attendanceReceiptHref(context, overnight, '2025-03-25', { manager: true, report: window }), 'http://test.local')
  expect(href.pathname).toBe('/counter/attendance')
  expect(Object.fromEntries(href.searchParams)).toEqual({
    view: 'month', month: '1404-1', person: '1', through: '2025-03-22', receiptDay: '2025-03-21', receiptId: '61',
    day: '2025-03-25', calendarPerson: '8',
  })
  expect(receiptFallsOnDay(overnight, '2025-03-21')).toBe(true)
  expect(receiptFallsOnDay({ ...overnight, end: '2025-03-20T20:30:00Z' }, '2025-03-21')).toBe(false)
  expect(receiptFallsOnDay(row(62, overnight.start, null, 'open'), '2025-03-20')).toBe(true)
})

it('links to the new receipt month when a correction leaves the open report', () => {
  const { start, end } = monthsRange(1404, 2)
  const correction = row(72, new Date(instant(start + 'T09:20')).toISOString(), new Date(instant(start + 'T11:40')).toISOString())
  const prior = monthsRange(1404, 1)
  const today = moveDay(start, 5)
  expect(today < end).toBe(true)
  const href = new URL(attendanceReceiptHref(new URLSearchParams(), correction, today,
    { manager: true, report: { jy: 1404, jm: 1, ...prior, through: prior.end } }), 'http://test.local')
  expect(Object.fromEntries(href.searchParams)).toEqual({
    view: 'month', month: '1404-2', person: '1', through: today, receiptDay: start, receiptId: '72',
  })
})

it('links a member to their exact pending receipt in the preceding Persian month', () => {
  const followUp = row(49, '2025-03-20T18:30:00.000Z', null, 'pending')
  const context = new URLSearchParams({ day: '2025-03-21', person: '18' })
  const href = new URL(attendanceReceiptHref(context, followUp, '2025-03-21', { manager: false }), 'http://test.local')
  expect(Object.fromEntries(href.searchParams)).toEqual({
    view: 'month', month: '1403-12', through: '2025-03-20', receiptDay: '2025-03-20', receiptId: '49',
    day: '2025-03-21',
  })
})

const plan: DutyPlan = { personId: 1, effective: '2025-03-21', weekdays: [0], dailyMinutes: 60 }
it('splits at Tehran midnight, leap Esfand, Nowruz; counts off-day work and caps a current month', () => {
  const nowruz = '2025-03-21' // Friday, Farvardin 1
  const entries = [
    row(1, '2025-03-20T20:00:00Z', '2025-03-20T21:00:00Z'), // 30 min on either side
    row(2, '2025-03-21T20:00:00Z', '2025-03-21T21:30:00Z'), // 30 on Friday, 60 on Saturday
    row(3, '2025-03-21T18:00:00Z', '2025-03-21T19:00:00Z', 'pending'),
    row(4, '2025-03-22T00:00:00Z', null, 'open'),
    row(5, '2025-03-22T03:00:00Z', '2025-03-22T04:00:00Z', 'void'),
  ]
  const prev = monthWindow({ jy: 1403, jm: 12 }, '2025-03-22')
  const asOf = Date.parse('2025-03-22T18:00:00Z')
  expect(prev.days.length).toBe(30)
  expect(summarize(prev.days, entries, [plan], asOf)).toMatchObject({ workedMs: 30 * 60000, balanceMs: null })
  const cur = monthWindow({ jy: 1404, jm: 1 }, '2025-03-22')
  const report = summarize(cur.days, entries, [plan], asOf)
  expect(report).toMatchObject({ workedMs: 120 * 60000, targetMinutes: 60, balanceMs: 60 * 60000,
    incompleteCount: 1, pendingCount: 1, missingPlanDays: 0 })
  expect(report.daily).toEqual([
    { day: nowruz, workedMs: 60 * 60000, targetMinutes: 0, provisional: true },
    { day: '2025-03-22', workedMs: 60 * 60000, targetMinutes: 60, provisional: true },
  ])
  const cutoff = monthWindow({ jy: 1404, jm: 1, through: nowruz }, '2025-03-22')
  expect(summarize(cutoff.days, entries, [plan], asOf)).toMatchObject({ workedMs: 60 * 60000, incompleteCount: 0 })
})
it('keeps active attendance separate from missed exits, including at the 16-hour boundary', () => {
  const nowruz = '2025-03-21'
  const days = monthWindow({ jy:1404, jm:1 }, nowruz).days
  const open = row(1, '2025-03-20T22:30:00Z', null, 'open')
  const restarted = row(2, '2025-03-21T10:00:00Z', null, 'pending')
  const waiting = row(3, '2025-03-21T12:00:00Z', '2025-03-21T13:00:00Z', 'pending')
  const asOf = Date.parse(open.start) + OVERDUE_MS
  expect(attendanceRecordState(open, asOf)).toBe('active')
  expect(summarize(days, [open, restarted, waiting], [], asOf)).toMatchObject({
    activeCount:1, incompleteCount:1, pendingCount:1, workedMs:0,
  })
  expect(attendanceRecordState(open, asOf + 1)).toBe('missing-exit')
  expect(summarize(days, [open, restarted, waiting], [], asOf + 1)).toMatchObject({
    activeCount:0, incompleteCount:2, pendingCount:1, workedMs:0,
  })
})
it('applies changes only on their effective day and distinguishes an unknown target from a day off', () => {
  const days = monthWindow({ jy: 1404, jm: 1 }, '2025-03-23').days
  const all = [0,1,2,3,4,5,6]
  const total = summarize(days, [], [{...plan, effective: '2025-03-22', weekdays: all},
    {...plan, effective: '2025-03-23', weekdays: all, dailyMinutes: 90}], Date.parse('2025-03-23T12:00:00Z'))
  expect(total.daily.map(d => d.targetMinutes)).toEqual([null, 60, 90])
  expect(total).toMatchObject({ missingPlanDays: 1, balanceMs: -150 * 60000 })
  expect(() => monthWindow({jy: 1404, jm: 1, through: '2025-04-30'}, '2025-03-22')).toThrow()
})

it('marks today provisional without a receipt and settles its empty total at midnight', () => {
  const days = monthWindow({jy:1404, jm:1, through:'2025-03-22'}, '2025-03-22').days
  const open = summarize(days, [], [plan], instant('2025-03-22T08:00'))
  const closed = summarize(days, [], [plan], instant('2025-03-23T00:00'))
  expect(open.daily.map(({provisional}) => provisional)).toEqual([false,true])
  expect(closed.daily.map(({provisional}) => provisional)).toEqual([false,false])
  expect(open).toMatchObject({ workedMs:0, balanceMs:-60 * 60_000, hasProvisionalDays:true, incompleteCount:0 })
  expect(closed).toMatchObject({ workedMs:0, balanceMs:-60 * 60_000, hasProvisionalDays:false })
})

it('marks a pending night only on covered days and never credits until approved', () => {
  const days = monthWindow({jy:1404, jm:1, through:'2025-03-22'}, '2025-03-23').days
  const asOf = instant('2025-03-23T00:00')
  const session = row(1, '2025-03-21T18:30:00Z', '2025-03-21T20:30:00Z', 'pending') // 22:00 to 00:00
  const untilMidnight = summarize(days, [session], [plan], asOf)
  expect(untilMidnight.daily.map(({provisional}) => provisional)).toEqual([true,false])
  const overnight = { ...session, end:'2025-03-21T21:30:00Z' }
  const pending = summarize(days, [overnight], [plan], asOf)
  expect(pending.daily.map(({provisional}) => provisional)).toEqual([true,true])
  expect(pending).toMatchObject({ workedMs:0, pendingCount:1, hasProvisionalDays:true })
  const approved = summarize(days, [{ ...overnight, status:'approved' }], [plan], asOf)
  expect(approved.daily.map(({provisional,workedMs}) => [provisional,workedMs / 60_000])).toEqual([[false,120],[false,60]])
  expect(approved).toMatchObject({ workedMs:180 * 60_000, pendingCount:0, hasProvisionalDays:false })
})

it('flags a possible missing-exit carry-in without expanding receipt counts or crediting any time', () => {
  const days = monthWindow({jy:1404, jm:1, through:'2025-03-22'}, '2025-03-23').days
  const asOf = instant('2025-03-23T00:00')
  const carryIn = row(1, '2025-03-20T18:30:00Z', null, 'open') // 22:00 on the previous month’s last day
  const report = summarize(days, [carryIn], [plan], asOf)
  expect(report.daily.map(({provisional}) => provisional)).toEqual([true,false])
  expect(report).toMatchObject({ workedMs:0, pendingCount:0, incompleteCount:0, activeCount:0, hasProvisionalDays:true })
  expect(summarize(days, [{ ...carryIn, start:'2025-03-19T20:30:00Z' }], [plan], asOf).hasProvisionalDays).toBe(false)
  expect(summarize(days, [{ ...carryIn, status:'void' }], [plan], asOf).hasProvisionalDays).toBe(false)
})

describe('month balance title', () => {
  const end = '2026-12-21'
  const closed = '2026-12-22'
  const complete = { missingPlanDays: 0, pendingCount: 0, incompleteCount: 0, activeCount: 0, hasProvisionalDays: false }
  it.each([
    [15, '۱۵ دقیقه اضافه‌کاری'], [-15, '۱۵ دقیقه کم‌کاری'], [0, 'تراز'],
  ] as const)('names a settled complete month (%i minutes)', (minutes, amount) => {
    expect(monthBalance({ ...complete, balanceMs:minutes * 60000 }, { end, through:end }, closed))
      .toEqual({period:'مانده ماه تا ۳۰ آذر ۱۴۰۵', amount})
  })
  it.each([
    [15, '۱۵ دقیقه بیشتر از موظفی معلوم'], [-15, '۱۵ دقیقه کمتر از موظفی معلوم'], [0, 'برابر با موظفی معلوم'],
    [null, 'موظفی تعیین نشده • مانده قابل محاسبه نیست'],
  ] as const)('limits a partial contract comparison (%s minutes)', (minutes, amount) => {
    expect(monthBalance({ ...complete, missingPlanDays:13, balanceMs:minutes === null ? null : minutes * 60000 },
      { end, through:'2026-12-05' }, closed)).toEqual({period:'مانده موقت تا ۱۴ آذر ۱۴۰۵', amount})
  })
  it.each([
    ['end date still in progress',end,end,0,0], ['explicit cutoff','2026-12-05',closed,0,0],
    ['pending approval',end,closed,1,0], ['missing checkout',end,closed,0,1],
  ] as const)('keeps the heading provisional for %s', (_,through,today,pendingCount,incompleteCount) => {
    expect(monthBalance({ ...complete, pendingCount, incompleteCount, balanceMs:0 }, { end,through }, today))
      .toEqual({period:'مانده موقت تا '+dayLabel(through),amount:'برابر با موظفی'})
  })
  it('counts approved work against a known zero target on a free day', () => {
    const days = monthWindow({jy:1404,jm:1,through:'2025-03-21'}, '2025-03-21').days
    const free = summarize(days,[row(1,'2025-03-21T08:00:00Z','2025-03-21T09:00:00Z')],[plan],Date.parse('2025-03-21T12:00:00Z'))
    expect(free).toMatchObject({targetMinutes:0, missingPlanDays:0, balanceMs:3600000})
    expect(monthBalance(free,{end:'2025-04-20',through:days[0].day},days[0].day).amount).toBe('۱ ساعت بیشتر از موظفی')
  })
  it('shows a provisional balance if the last day starts an overnight shift that is still active', () => {
    expect(monthBalance({ ...complete, balanceMs:0, activeCount:1 }, { end, through:end }, closed))
      .toEqual({period:'مانده موقت تا '+dayLabel(end), amount:'برابر با موظفی'})
  })
  it('shows a provisional balance for potential carry-in from a previous month', () => {
    expect(monthBalance({ ...complete, balanceMs:0, hasProvisionalDays:true }, { end, through:end }, closed))
      .toEqual({period:'مانده موقت تا '+dayLabel(end), amount:'برابر با موظفی'})
  })
})

const afterShifts = instant('2025-03-23T00:00')
const localReceipt = (id: number, start: string, end: string) =>
  row(id, new Date(instant(start)).toISOString(), new Date(instant(end)).toISOString())

it('balances only days with a known target, including the Tehran portion of an overnight receipt and known zero-duty days', () => {
  const days = monthWindow({ jy: 1404, jm: 1, through: '2025-03-23' }, '2025-03-24').days
  const asOf = instant('2025-03-24T00:00')
  const entries = [
    localReceipt(1, '2025-03-21T23:00', '2025-03-22T01:00'),
    localReceipt(2, '2025-03-21T09:00', '2025-03-21T10:00'),
    localReceipt(3, '2025-03-23T09:00', '2025-03-23T09:30'),
  ]
  const target = { ...plan, effective: '2025-03-22', dailyMinutes: 120 }
  const report = summarize(days, entries, [target], asOf)
  expect(report.daily.map(day => day.targetMinutes)).toEqual([null, 120, 0])
  expect(report).toMatchObject({
    workedMs: 210 * 60_000, workedWithoutTargetMs: 120 * 60_000, targetMinutes: 120,
    missingPlanDays: 1, overtimeMs: 30 * 60_000, shortageMs: 60 * 60_000, balanceMs: -30 * 60_000,
  })
  expect(summarize(days, entries, [], asOf)).toMatchObject({
    workedMs: 210 * 60_000, workedWithoutTargetMs: 210 * 60_000, targetMinutes: 0,
    missingPlanDays: 3, overtimeMs: 0, shortageMs: 0, balanceMs: null,
  })
})

it('compares confirmed punches with one split shift and one overnight shift without duplicating arrivals', () => {
  const shifts = [
    { id:1, segments:[{start:'2025-03-21T08:00',end:'2025-03-21T12:00'}, {start:'2025-03-21T13:00',end:'2025-03-21T16:00'}] },
    { id:2, segments:[{start:'2025-03-21T22:00',end:'2025-03-22T02:00'}] },
  ]
  const records = [row(1,'2025-03-21T04:45:00Z','2025-03-21T12:20:00Z'),row(2,'2025-03-21T18:20:00Z','2025-03-21T22:45:00Z')]
  const results = compareShifts(shifts, records, afterShifts)
  expect(results).toMatchObject([
    { arrivalMs:15 * 60_000, departureMs:null, coveredMs:225 * 60_000, plannedMs:240 * 60_000 },
    { arrivalMs:null, departureMs:-10 * 60_000, coveredMs:170 * 60_000, plannedMs:180 * 60_000 },
    { coveredMs:240 * 60_000, plannedMs:240 * 60_000 },
  ])
  expect(punctualityTotals(results)).toEqual({ lateIn:900000, earlyIn:600000, lateOut:900000, earlyOut:600000,
    withoutRecord:0, withoutReceipt:0, ambiguousSegments:0 })
})

it('distinguishes ended parts with no receipt, a pending overlap and a void receipt', () => {
  const shifts = [
    { id: 1, segments: [{ start: '2025-03-21T08:00', end: '2025-03-21T12:00' }] },
    { id: 2, segments: [{ start: '2025-03-21T15:00', end: '2025-03-21T18:00' }] },
    { id: 3, segments: [{ start: '2025-03-21T22:00', end: '2025-03-22T02:00' }] },
  ]
  const pending = { ...localReceipt(1, '2025-03-21T12:00', '2025-03-21T17:00'), status: 'pending' as const }
  const voided = { ...localReceipt(2, '2025-03-22T00:05', '2025-03-22T01:55'), status: 'void' as const }
  const result = compareShifts(shifts, [pending, voided], afterShifts)
  expect(result.map(part => part.gap)).toMatchObject([
    { reason: 'no-receipt' }, { reason: 'pending', receipt: { id: 1 } },
    { reason: 'void', receipt: { id: 2, start: voided.start } },
  ])
  expect(result.every(part => part.coveredMs === 0 && part.arrivalMs === null && part.departureMs === null)).toBe(true)
  expect(punctualityTotals(result)).toMatchObject({ withoutRecord: 3, withoutReceipt: 1 })
})

it('reports an open or overdue arrival without projecting it onto a later overnight part', () => {
  const shifts = [
    { id: 1, segments: [{ start: '2025-03-21T22:00', end: '2025-03-22T02:00' }] },
    { id: 2, segments: [{ start: '2025-03-22T02:15', end: '2025-03-22T05:00' }] },
    { id: 3, segments: [{ start: '2025-03-23T02:15', end: '2025-03-23T05:00' }] },
  ]
  const opening = { ...localReceipt(1, '2025-03-21T22:55', '2025-03-22T02:00'), status: 'open' as const, end: null }
  const upcoming = compareShifts(shifts, [opening], instant('2025-03-22T02:10'))
  expect(upcoming.map(part => part.gap)).toMatchObject([{ reason: 'active', receipt: { id: 1 } }, null, null])
  const completed = compareShifts(shifts, [opening], instant('2025-03-23T10:00'))
  expect(completed.map(part => part.gap)).toMatchObject([
    { reason: 'missing-exit', receipt: { id: 1 } },
    { reason: 'needs-match', receipt: { id: 1 } },
    { reason: 'no-receipt' },
  ])
  expect(completed.every(part => part.coveredMs === 0 && !part.attended)).toBe(true)
})

it('retains exact coverage without treating a brief touch of another overnight shift as a definite departure', () => {
  const shifts = [
    { id:1, segments:[{start:'2025-03-21T22:00',end:'2025-03-22T02:00'}] },
    { id:2, segments:[{start:'2025-03-22T02:15',end:'2025-03-22T06:00'}] },
  ]
  const unclear = localReceipt(1,'2025-03-21T22:00','2025-03-22T02:20')
  const results = compareShifts(shifts, [unclear], afterShifts)
  expect(results).toMatchObject([
    { arrivalMs:0, departureMs:null, arrivalAmbiguous:false, departureAmbiguous:false, coveredMs:240 * 60_000 },
    { arrivalMs:null, departureMs:null, arrivalAmbiguous:false, departureAmbiguous:true,
      attended:true, plannedMs:225 * 60_000, coveredMs:5 * 60_000 },
  ])
  expect(punctualityTotals(results)).toMatchObject({ lateOut:0, earlyOut:0, withoutRecord:0, ambiguousSegments:1 })

  const clear = localReceipt(2,'2025-03-22T03:00','2025-03-22T06:05')
  const confirmed = compareShifts(shifts, [unclear,clear], afterShifts)
  expect(confirmed[1]).toMatchObject({ arrivalMs:45 * 60_000, departureMs:5 * 60_000,
    departureAmbiguous:false, coveredMs:185 * 60_000 })
  expect(punctualityTotals(confirmed).ambiguousSegments).toBe(0)
})

it('avoids a false late arrival to a briefly touched earlier shift and keeps any independent punch', () => {
  const shifts = [
    { id:1, segments:[{start:'2025-03-21T08:00',end:'2025-03-21T12:00'}] },
    { id:2, segments:[{start:'2025-03-21T12:15',end:'2025-03-21T16:00'}] },
  ]
  const unclear = localReceipt(2,'2025-03-21T11:55','2025-03-21T16:00')
  const result = compareShifts(shifts, [unclear], afterShifts)
  expect(result).toMatchObject([
    { arrivalMs:null, arrivalAmbiguous:true, departureAmbiguous:false, coveredMs:5 * 60_000 },
    { departureMs:0, departureAmbiguous:false, coveredMs:225 * 60_000 },
  ])
  expect(punctualityTotals(result)).toMatchObject({ lateIn:0, withoutRecord:0, ambiguousSegments:1 })

  const clear = localReceipt(1,'2025-03-21T08:00','2025-03-21T09:00')
  const confirmed = compareShifts(shifts, [unclear,clear], afterShifts)
  expect(confirmed[0]).toMatchObject({ arrivalMs:0, arrivalAmbiguous:false, coveredMs:65 * 60_000 })
  expect(punctualityTotals(confirmed).ambiguousSegments).toBe(0)

  const continuous = localReceipt(3,'2025-03-21T07:57','2025-03-21T16:08')
  expect(punctualityTotals(compareShifts(shifts, [continuous], afterShifts)))
    .toMatchObject({ earlyIn:3 * 60_000, lateOut:8 * 60_000, ambiguousSegments:0 })
})

it('measures a short single-shift receipt and unions overlapping approved minutes within the planned part', () => {
  const shifts = [{ id:1, segments:[{start:'2025-03-21T08:00',end:'2025-03-21T12:00'}] }]
  const short = localReceipt(1,'2025-03-21T09:17','2025-03-21T09:18')
  expect(compareShifts(shifts, [short], afterShifts)[0]).toMatchObject({
    arrivalMs:77 * 60_000, departureMs:-162 * 60_000, arrivalAmbiguous:false, departureAmbiguous:false,
    attended:true, coveredMs:60_000,
  })
  const records = [
    localReceipt(2,'2025-03-21T10:00','2025-03-21T11:00'),
    localReceipt(3,'2025-03-21T07:00','2025-03-21T09:00'),
    localReceipt(4,'2025-03-21T08:30','2025-03-21T09:30'),
    { ...localReceipt(5,'2025-03-21T09:30','2025-03-21T10:00'), status:'pending' as const },
    localReceipt(6,'2025-03-21T12:00','2025-03-21T13:00'),
  ]
  expect(compareShifts(shifts, records, afterShifts)[0]).toMatchObject({
    arrivalMs:-60 * 60_000, departureMs:-60 * 60_000, coveredMs:150 * 60_000, plannedMs:240 * 60_000,
  })
})

describe('«ورود و خروج» as its own room', () => {
  it('sends the clock and the month to /counter/attendance and keeps the calendar in /counter/shifts', async () => {
    const { attendanceHref, shiftWorkspaceHref } = await import('@/modules/counter/rooms/shifts/calendarContext')
    expect(shiftWorkspaceHref(new URLSearchParams({ view: 'clock', day: '2025-03-21' }))).toBe('/counter/attendance?day=2025-03-21')
    expect(shiftWorkspaceHref(new URLSearchParams({ view: 'month', month: '1404-1' }))).toBe('/counter/attendance?view=month&month=1404-1')
    expect(shiftWorkspaceHref(new URLSearchParams({ view: 'mine', span: 'month' }))).toBe('/counter/shifts?view=mine&span=month')
    expect(shiftWorkspaceHref(new URLSearchParams({ day: '2025-03-21' }))).toBe('/counter/shifts?day=2025-03-21')
    expect(attendanceHref(new URLSearchParams())).toBe('/counter/attendance')
  })
})
