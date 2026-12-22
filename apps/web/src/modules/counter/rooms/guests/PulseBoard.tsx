'use client'

import { useState } from 'react'
import { faMoney, faNum } from '@/lib/persian'
import type { Pulse } from '@/modules/members/book'
import { onDay } from '@/modules/members/components/memberDates'
import { Card } from '@/ui/Card'
import { Delta, Kpi } from '@/ui/Kpi'
import { Press } from '@/ui/Press'
import styles from './guests.module.css'

const VS = '۳۰ روز قبلش'

/** Large sums as they are said: «۱۲٫۴ میلیون». */
function sum(n: number): { value: string; unit: string } {
  if (n >= 10_000_000) return { value: (n / 1_000_000).toLocaleString('fa-IR', { maximumFractionDigits: 1 }), unit: 'میلیون تومان' }
  return { value: faMoney(n), unit: 'تومان' }
}

/** The café's own pulse over its card holders: this month against the one before, and who came each week. */
export function PulseBoard({ pulse }: { pulse: Pulse }) {
  const last = pulse.weeks.length - 1
  const [at, setAt] = useState(last)
  const top = Math.max(1, ...pulse.weeks.map((w) => w.first + w.back))
  const w = pulse.weeks[at]!
  const spend = sum(pulse.spend[0])
  return (
    <section className={styles.pulse} aria-label="مهمان‌ها در ۳۰ روز گذشته">
      <div className={styles.kpis}>
        <Kpi label="مهمان این ۳۰ روز" value={faNum(pulse.came[0])} hint={`از ${faNum(pulse.cards)} کارت`}>
          <Delta now={pulse.came[0]} prev={pulse.came[1]} vs={VS} />
        </Kpi>
        <Kpi label="کارت تازه" value={faNum(pulse.fresh[0])} hint="۳۰ روز گذشته">
          <Delta now={pulse.fresh[0]} prev={pulse.fresh[1]} vs={VS} />
        </Kpi>
        <Kpi label="خرید مهرشده" value={spend.value} unit={spend.unit}>
          <Delta now={pulse.spend[0]} prev={pulse.spend[1]} vs={VS} />
        </Kpi>
        <Kpi label="میانگین فاکتور" value={pulse.bill[0] ? faMoney(pulse.bill[0]) : '—'} unit={pulse.bill[0] ? 'تومان' : undefined}>
          <Delta now={pulse.bill[0]} prev={pulse.bill[1]} vs={VS} />
        </Kpi>
      </div>
      <Card className={styles.weeks}>
        <header className={styles.weeksHead}>
          <h2>چه کسانی آمدند، هفته به هفته</h2>
          <p aria-live="polite">
            <b>{at === last ? 'این هفته' : `هفته ${onDay(w.start)}`}</b>
            <span className={styles.key} data-k="back">
              {faNum(w.back)} نفر دوباره
            </span>
            <span className={styles.key} data-k="first">
              {faNum(w.first)} نفر بار اول
            </span>
          </p>
        </header>
        <div className={styles.bars} role="group" aria-label="مهمان‌های ۱۲ هفته گذشته">
          {pulse.weeks.map((x, i) => (
            <Press key={x.start} className={styles.barKey} aria-pressed={i === at} onClick={() => setAt(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && setAt(i)} onFocus={() => setAt(i)} aria-label={`${i === last ? 'این هفته' : `هفته ${onDay(x.start)}`}: ${faNum(x.back)} نفر دوباره، ${faNum(x.first)} نفر بار اول`}>
              <span className={styles.bar}>
                {x.first > 0 && <i data-k="first" style={{ blockSize: `${(x.first / top) * 100}%` }} />}
                {x.back > 0 && <i data-k="back" style={{ blockSize: `${(x.back / top) * 100}%` }} />}
              </span>
            </Press>
          ))}
        </div>
        <p className={styles.axis} aria-hidden="true">
          <span>{onDay(pulse.weeks[0]!.start)}</span>
          <span>این هفته</span>
        </p>
      </Card>
    </section>
  )
}
