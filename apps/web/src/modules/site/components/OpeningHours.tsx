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

export function OpeningHours({ hours }: { hours: NonNullable<SiteSetting['hours']> }) {
  if (!hours.length) return <p>ساعت کار به‌زودی اینجا اعلام می‌شود؛ تا آن موقع در اینستاگرام بپرسید.</p>
  return (
    <dl style={{ display: 'grid', gridTemplateColumns: 'auto auto', gap: '0.2rem 1.2rem', margin: 0 }}>
      {hours.map((h, i) => (
        <div key={i} style={{ display: 'contents' }}>
          <dt>{(h.days ?? []).map((d) => DAY_FA[d] ?? d).join('، ')}</dt>
          <dd className="num" style={{ margin: 0 }}>
            {toFaDigits(h.opens)} تا {toFaDigits(h.closes)}
          </dd>
        </div>
      ))}
    </dl>
  )
}
