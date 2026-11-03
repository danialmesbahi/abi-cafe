/** The hour in Bushehr as the harbour's sky shows it (HarborHero; FooterLive keeps the same hours). */
export type Daypart = 'dawn' | 'day' | 'golden' | 'night'

export const DAYPARTS: readonly Daypart[] = ['dawn', 'day', 'golden', 'night']

export function daypartNow(now = new Date()): Daypart {
  const h = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Asia/Tehran' }).format(now))
  if (h >= 5 && h < 8) return 'dawn'
  if (h >= 8 && h < 16) return 'day'
  if (h >= 16 && h < 19) return 'golden'
  return 'night'
}
