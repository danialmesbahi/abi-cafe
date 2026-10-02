/**
 * The café's clock: Bushehr keeps Tehran time. "Today" for the counter is the Tehran date,
 * whatever timezone the server happens to run in.
 */
const TZ = 'Asia/Tehran'

/** YYYY-MM-DD in Tehran (Gregorian), e.g. the day an item was marked «تموم شد». */
export function tehranDate(d: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d)
}

/** «جمعه ۱۰ مهر» */
export function tehranDayLine(d: Date = new Date()): string {
  return new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'long', day: 'numeric', month: 'long', timeZone: TZ }).format(d)
}

export function tehranHour(d: Date = new Date()): number {
  return Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: TZ }).format(d))
}
