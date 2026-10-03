/**
 * The Persian (Jalali) calendar, the café's own: «فقط تیرماه» is a Jalali month. Pure functions,
 * safe on the server and in the browser. Dates cross the wire as Gregorian `YYYY-MM-DD` (the
 * Tehran day, like `tehranDate()`); people only ever see Jalali.
 *
 * The conversion is the well-known arithmetic of jalaali-js (Borkowski's breaks table), valid
 * for Jalali years -61 … 3177.
 */

export const JALALI_MONTHS = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'] as const

export interface JDate {
  jy: number
  jm: number
  jd: number
}

const BREAKS = [-61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178]
const div = (a: number, b: number) => ~~(a / b)
const mod = (a: number, b: number) => a - ~~(a / b) * b

function jalCal(jy: number) {
  const gy = jy + 621
  let leapJ = -14
  let jp = BREAKS[0]!
  let jump = 0
  if (jy < jp || jy >= BREAKS[BREAKS.length - 1]!) throw new RangeError(`Jalali year out of range: ${jy}`)
  for (let i = 1; i < BREAKS.length; i += 1) {
    const jm = BREAKS[i]!
    jump = jm - jp
    if (jy < jm) break
    leapJ = leapJ + div(jump, 33) * 8 + div(mod(jump, 33), 4)
    jp = jm
  }
  let n = jy - jp
  leapJ = leapJ + div(n, 33) * 8 + div(mod(n, 33) + 3, 4)
  if (mod(jump, 33) === 4 && jump - n === 4) leapJ += 1
  const leapG = div(gy, 4) - div((div(gy, 100) + 1) * 3, 4) - 150
  const march = 20 + leapJ - leapG
  if (jump - n < 6) n = n - jump + div(jump + 4, 33) * 33
  let leap = mod(mod(n + 1, 33) - 1, 4)
  if (leap === -1) leap = 4
  return { leap, gy, march }
}

function g2d(gy: number, gm: number, gd: number) {
  const d = div((gy + div(gm - 8, 6) + 100100) * 1461, 4) + div(153 * mod(gm + 9, 12) + 2, 5) + gd - 34840408
  return d - div(div(gy + 100100 + div(gm - 8, 6), 100) * 3, 4) + 752
}

function d2g(jdn: number) {
  let j = 4 * jdn + 139361631
  j = j + div(div(4 * jdn + 183187720, 146097) * 3, 4) * 4 - 3908
  const i = div(mod(j, 1461), 4) * 5 + 308
  const gd = div(mod(i, 153), 5) + 1
  const gm = mod(div(i, 153), 12) + 1
  const gy = div(j, 1461) - 100100 + div(8 - gm, 6)
  return { gy, gm, gd }
}

function j2d(jy: number, jm: number, jd: number) {
  const r = jalCal(jy)
  return g2d(r.gy, 3, r.march) + (jm - 1) * 31 - div(jm, 7) * (jm - 7) + jd - 1
}

function d2j(jdn: number): JDate {
  const gy = d2g(jdn).gy
  let jy = gy - 621
  const r = jalCal(jy)
  let k = jdn - g2d(gy, 3, r.march)
  if (k >= 0) {
    if (k <= 185) return { jy, jm: 1 + div(k, 31), jd: mod(k, 31) + 1 }
    k -= 186
  } else {
    jy -= 1
    k += 179
    if (r.leap === 1) k += 1
  }
  return { jy, jm: 7 + div(k, 30), jd: mod(k, 30) + 1 }
}

const pad = (n: number) => String(n).padStart(2, '0')

/** `YYYY-MM-DD` (Gregorian) → Jalali. */
export function toJalali(iso: string): JDate {
  const [gy, gm, gd] = iso.split('-').map(Number) as [number, number, number]
  return d2j(g2d(gy, gm, gd))
}

/** Jalali → `YYYY-MM-DD` (Gregorian). */
export function fromJalali({ jy, jm, jd }: JDate): string {
  const { gy, gm, gd } = d2g(j2d(jy, jm, jd))
  return `${gy}-${pad(gm)}-${pad(gd)}`
}

export const isLeapJalali = (jy: number) => jalCal(jy).leap === 0

export function jalaliMonthLength(jy: number, jm: number): number {
  if (jm <= 6) return 31
  if (jm <= 11) return 30
  return isLeapJalali(jy) ? 30 : 29
}

/** Move a Jalali month by `n` months (n may be negative). */
export function addMonths(jy: number, jm: number, n: number): { jy: number; jm: number } {
  const k = jy * 12 + (jm - 1) + n
  return { jy: Math.floor(k / 12), jm: (((k % 12) + 12) % 12) + 1 }
}

/** First and last Tehran day of `count` whole Jalali months starting at (jy, jm). */
export function monthsRange(jy: number, jm: number, count = 1): { start: string; end: string } {
  const last = addMonths(jy, jm, count - 1)
  return { start: fromJalali({ jy, jm, jd: 1 }), end: fromJalali({ jy: last.jy, jm: last.jm, jd: jalaliMonthLength(last.jy, last.jm) }) }
}

/** «۳۱ تیر» (with the year only when asked). Digits stay Latin here; callers wrap with toFaDigits. */
export function jalaliDayMonth(iso: string, withYear = false): string {
  const { jy, jm, jd } = toJalali(iso)
  return `${jd} ${JALALI_MONTHS[jm - 1]}${withYear ? ` ${jy}` : ''}`
}

/** Whole days from `a` to `b` (both `YYYY-MM-DD`). */
export function daysBetween(a: string, b: string): number {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 864e5)
}
