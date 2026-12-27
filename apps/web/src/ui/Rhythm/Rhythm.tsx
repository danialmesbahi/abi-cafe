import type { CSSProperties } from 'react'
import { faNum } from '@/lib/persian'
import s from './rhythm.module.css'

/**
 * «ضرب آمدن»: how often someone comes, as a beat. One bar per week, the oldest first (at the
 * right, as Persian reads) and the running week last; its height is that week's visits, and a week
 * without one is only a dot, so a regular, a gap and a guest who stopped coming are told at a
 * glance. `row` (default) is the small strip of a list; `wide` is the large one on a guest's own
 * page. Colours: `--beat` (a bar), `--beat-now` (the running week), `--beat-off` (the dots).
 */
export function Rhythm({ weeks, look = 'row', className }: { weeks: readonly number[]; look?: 'row' | 'wide'; className?: string }) {
  const came = weeks.filter(Boolean).length
  const top = Math.max(look === 'wide' ? 2 : 3, ...weeks)
  return (
    <span className={[s.beat, s[look], className].filter(Boolean).join(' ')} role="img" aria-label={came ? `${faNum(came)} هفته از ${faNum(weeks.length)} هفته آخر آمده` : `در ${faNum(weeks.length)} هفته آخر نیامده`}>
      {weeks.map((n, i) => (
        <i key={i} data-off={n ? undefined : ''} style={n ? ({ '--h': `${Math.round((n / top) * 100)}%` } as CSSProperties) : undefined} />
      ))}
    </span>
  )
}
