import { toFaDigits } from '@/lib/persian'

export interface TaskShiftRoster {
  day: string
  available: boolean
  shifts: { key: string; people: number[] }[]
}

export const ALL_SCHEDULED = 'day'

/**
 * A window of the day the manager types («هر کس از ۰۷:۰۰ تا ۱۴:۰۰ سر کار است»): everyone whose shift on
 * that day overlaps it, whatever the shift's own hours. Stored with the other shift keys as `range:07:00-14:00`.
 */
const RANGE = /^range:([01]\d|2[0-3]):([0-5]\d)-([01]\d|2[0-3]|24):([0-5]\d)$/
export function rangeKey(start: string, end: string) { return `range:${start}-${end}` }
export function parseRange(key: string): { start: string; end: string } | null {
  const m = RANGE.exec(key)
  if (!m) return null
  const start = `${m[1]}:${m[2]}`, end = `${m[3]}:${m[4]}`
  return end > start && end <= '24:00' ? { start, end } : null
}

export function scheduledPeople(roster: TaskShiftRoster | undefined, keys: readonly string[]) {
  const ranges = keys.map(parseRange).filter((r) => r !== null)
  return new Set(roster?.shifts.flatMap(({ key, people }) => {
    if (keys.includes(ALL_SCHEDULED) || keys.includes(key)) return people
    const [start = '', end = ''] = key.split('-')
    return ranges.some((r) => start < r.end && end > r.start) ? people : []
  }) ?? [])
}

export function shiftLabel(key: string) {
  if (key === ALL_SCHEDULED) return 'همه همکاران شیفت‌دار'
  const range = parseRange(key)
  if (range) return `سر کار از ${toFaDigits(range.start)} تا ${toFaDigits(range.end)}`
  const [start, end] = key.split('-')
  return `${toFaDigits(start ?? '')} تا ${toFaDigits(end ?? '')}`
}
