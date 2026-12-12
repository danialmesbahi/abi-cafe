import { toFaDigits } from '@/lib/persian'

export interface TaskShiftRoster {
  day: string
  available: boolean
  shifts: { key: string; people: number[] }[]
}

export const ALL_SCHEDULED = 'day'

export function scheduledPeople(roster: TaskShiftRoster | undefined, keys: readonly string[]) {
  return new Set(roster?.shifts.flatMap(({ key, people }) =>
    keys.includes(ALL_SCHEDULED) || keys.includes(key) ? people : []) ?? [])
}

export function shiftLabel(key: string) {
  if (key === ALL_SCHEDULED) return 'همه همکاران شیفت‌دار'
  const [start, end] = key.split('-')
  return `${toFaDigits(start ?? '')} تا ${toFaDigits(end ?? '')}`
}
