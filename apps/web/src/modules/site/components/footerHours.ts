import { toFaDigits } from '@/lib/persian'
import type { SiteSetting } from '@/payload-types'

const DAY_FA: Record<string, string> = {
  Saturday: 'شنبه',
  Sunday: 'یکشنبه',
  Monday: 'دوشنبه',
  Tuesday: 'سه‌شنبه',
  Wednesday: 'چهارشنبه',
  Thursday: 'پنجشنبه',
  Friday: 'جمعه',
}

/** "08:00" → «۸ صبح», "23:00" → «۱۱ شب», "16:30" → «۴:۳۰ بعدازظهر»: how people say it. */
export function clockFa(hhmm: string): string {
  const [h = 0, m = 0] = hhmm.split(':').map(Number)
  const part = h < 12 ? 'صبح' : h === 12 ? 'ظهر' : h < 17 ? 'بعدازظهر' : h < 20 ? 'عصر' : 'شب'
  const h12 = h === 0 ? 12 : h > 12 ? h - 12 : h
  return `${toFaDigits(m ? `${h12}:${String(m).padStart(2, '0')}` : h12)} ${part}`
}

/** The hours as the footer shows them: «هر روز» when one range covers the whole week. */
export function hoursRows(hours: NonNullable<SiteSetting['hours']>) {
  const everyDay = hours.length === 1 && Object.keys(DAY_FA).every((d) => hours[0]!.days?.includes(d as never))
  return hours.map((h) => ({
    days: everyDay ? 'هر روز' : (h.days ?? []).map((d) => DAY_FA[d] ?? d).join('، '),
    time: `${clockFa(h.opens)} تا ${clockFa(h.closes)}`,
  }))
}
