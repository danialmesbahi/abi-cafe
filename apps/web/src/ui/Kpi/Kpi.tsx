import type { ReactNode } from 'react'
import { Card } from '@/ui/Card'
import { Icon } from '@/ui/Icon'
import s from './kpi.module.css'

/**
 * One number a room is run by, on its own night tile: its name, the number large, what it is
 * measured against (a `Delta`) and a quiet line. `value` is already written in Persian digits;
 * `unit` is the small word after it («تومان»). `tone="voice"` is the red of the voices.
 */
export function Kpi({ label, value, unit, hint, children, tone }: { label: string; value: ReactNode; unit?: string; hint?: ReactNode; children?: ReactNode; tone?: 'voice' }) {
  return (
    <Card className={s.kpi} data-tone={tone}>
      <span className={s.label}>{label}</span>
      <b className={s.value}>
        {value}
        {unit && <small> {unit}</small>}
      </b>
      {children}
      {hint && <span className={s.hint}>{hint}</span>}
    </Card>
  )
}

const fa = (n: number) => Math.round(n).toLocaleString('fa-IR')
const fa1 = (n: number) => n.toLocaleString('fa-IR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

/**
 * How a number moved since the time before: an arrow, how much, and green when that is good.
 * `count` compares in percent, `rate` (0…1) in points, `score` as it is; `vs` is what a screen
 * reader hears it measured against («۳۰ روز قبلش»). Null means there was nothing to measure.
 */
export function Delta({ now, prev, kind = 'count', better = 'up', vs }: { now: number | null; prev: number | null; kind?: 'count' | 'rate' | 'score'; better?: 'up' | 'down'; vs: string }) {
  if (now == null || prev == null || (kind === 'count' && now === 0 && prev === 0)) return <span className={s.delta} data-flat="">{now == null ? 'بی‌داده' : 'بدون تغییر'}</span>
  if (kind === 'count' && prev === 0) return <span className={s.delta} data-good="">تازه</span>
  const diff = kind === 'count' ? (now - prev) / prev : now - prev
  const size = kind === 'score' ? Math.abs(diff) : Math.abs(diff) * 100
  if (kind === 'score' ? size < 0.05 : size < 0.5) return <span className={s.delta} data-flat="">بدون تغییر</span>
  const up = diff > 0
  return (
    <span className={s.delta} data-good={up === (better === 'up') ? '' : undefined}>
      <Icon name="caret" size={10} className={up ? undefined : s.down} />
      <span className="sr-only">
        {up ? 'بیشتر از' : 'کمتر از'} {vs}:{' '}
      </span>
      {kind === 'score' ? fa1(size) : fa(size)}
      {kind === 'count' ? '٪' : kind === 'rate' ? ' واحد' : ''}
    </span>
  )
}
