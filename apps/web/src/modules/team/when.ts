/** «۰۸:۱۲»، «دیروز ۱۹:۴۰»، «۱۸ مهر، ۰۹:۰۵»: when something happened, in Tehran. Client-safe. */
const TZ = 'Asia/Tehran'
const dayKey = new Intl.DateTimeFormat('en-CA', { timeZone: TZ })
const clock = new Intl.DateTimeFormat('fa-IR', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: TZ })
const date = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', timeZone: TZ })

export function whenFa(iso: string, now: Date = new Date()): string {
  const d = new Date(iso)
  const time = clock.format(d)
  if (dayKey.format(d) === dayKey.format(now)) return time
  if (dayKey.format(d) === dayKey.format(new Date(now.getTime() - 864e5))) return `دیروز ${time}`
  return `${date.format(d)}، ${time}`
}
