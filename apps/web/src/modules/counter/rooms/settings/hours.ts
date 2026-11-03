import { toFaDigits } from '@/lib/persian'
import { DAY_FA, WEEK, type Day, type Shift } from './week'

/**
 * The café's week as numbers: minutes since midnight, the lines guests read on the site, and
 * whether the café is open right now. Plain functions, shared by the room and its tests.
 */

/** «09:30» → 570 */
export const toMin = (t: string) => {
  const [h, m] = t.split(':').map(Number)
  return (h ?? 0) * 60 + (m ?? 0)
}
/** 570 → «09:30» (1440 is written as «00:00», the site's midnight) */
export const toClock = (min: number) => {
  const m = ((Math.round(min) % 1440) + 1440) % 1440
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
}
/** a shift that closes at or before it opens runs past midnight */
export const shiftEnd = (s: Shift) => {
  const o = toMin(s.opens)
  const c = toMin(s.closes)
  return c <= o ? c + 1440 : c
}
/** short, for the bars: «۹» or «۹:۳۰» */
export const faShort = (t: string) => {
  const [h, m] = t.split(':')
  return toFaDigits(m === '00' ? String(Number(h)) : `${Number(h)}:${m}`)
}

/** «شنبه تا چهارشنبه: ۰۹:۰۰ تا ۲۳:۰۰»: the week as guests will read it on the site */
export function weekLines(week: Record<Day, Shift[]>) {
  const lines: { days: Day[]; text: string }[] = []
  for (const d of WEEK) {
    const text = week[d].length ? week[d].map((s) => `${toFaDigits(s.opens)} تا ${toFaDigits(s.closes)}`).join(' و ') : 'تعطیل'
    const last = lines[lines.length - 1]
    if (last && last.text === text) last.days.push(d)
    else lines.push({ days: [d], text })
  }
  return lines.map((l) => ({
    label: l.days.length > 2 ? `${DAY_FA[l.days[0]!]} تا ${DAY_FA[l.days[l.days.length - 1]!]}` : l.days.map((d) => DAY_FA[d]).join(' و '),
    text: l.text,
  }))
}

/** what a day and a minute are in Tehran (Bushehr keeps Tehran time) */
export function tehranNow(d: Date): { day: Day; min: number } {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Tehran', weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(d)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  return { day: get('weekday') as Day, min: Number(get('hour')) * 60 + Number(get('minute')) }
}

export type OpenState = { open: true; until: string } | { open: false; from: string | null }

/** Open right now (and until when), or closed (and from when today, if at all). */
export function openState(week: Record<Day, Shift[]>, day: Day, min: number): OpenState {
  const i = WEEK.indexOf(day)
  const yesterday = WEEK[(i + 6) % 7]!
  // last night's shift that runs past midnight
  for (const s of week[yesterday] ?? []) if (shiftEnd(s) > 1440 && min < shiftEnd(s) - 1440) return { open: true, until: s.closes }
  const today = [...(week[day] ?? [])].sort((a, b) => toMin(a.opens) - toMin(b.opens))
  for (const s of today) if (min >= toMin(s.opens) && min < shiftEnd(s)) return { open: true, until: s.closes }
  const next = today.find((s) => toMin(s.opens) > min)
  return { open: false, from: next?.opens ?? null }
}
