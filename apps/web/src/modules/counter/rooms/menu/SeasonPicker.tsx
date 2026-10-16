'use client'

import { JALALI_MONTHS, addMonths, daysBetween, jalaliDayMonth, monthsRange, toJalali } from '@/lib/jalali'
import { toFaDigits } from '@/lib/persian'
import { tehranDate } from '@/lib/tehran'
import { SeasonMini } from '@/modules/menu/components/SeasonLayer'
import t from '@/modules/menu/components/seasonThemes.module.css'
import { seasonAutoLabel, seasonPhase, seasonTheme, seasonThemeName } from '@/modules/menu/season'
import kit from '../rooms.module.css'
import styles from './menudesk.module.css'
import L from './ledger.module.css'

export interface SeasonDraft {
  seasonal: boolean
  seasonStart: string
  seasonEnd: string
  seasonLabel: string
  seasonNote: string
}

const LENGTHS = [
  { n: 1, label: 'یک ماه' },
  { n: 2, label: 'دو ماه' },
  { n: 3, label: 'یک فصل' },
] as const

const fa = (s: string | number) => toFaDigits(s)

/**
 * «فقط تیرماه»: the next twelve months hang as a wall calendar; tap the month it starts, pick
 * how long it lasts. Before its first day the item stays off the menu by itself; after its last
 * day it is gone for good.
 */
export function SeasonPicker({ d, onChange }: { d: SeasonDraft; onChange: (patch: Partial<SeasonDraft>) => void }) {
  const today = tehranDate()
  const now = toJalali(today)
  const months = Array.from({ length: 12 }, (_, i) => addMonths(now.jy, now.jm, i))
  const start = d.seasonStart ? toJalali(d.seasonStart) : null
  const end = d.seasonEnd ? toJalali(d.seasonEnd) : null
  const span = start && end ? end.jy * 12 + end.jm - (start.jy * 12 + start.jm) + 1 : 0
  const key = (m: { jy: number; jm: number }) => m.jy * 12 + m.jm
  const inRange = (m: { jy: number; jm: number }) => Boolean(start && end && key(m) >= key(start) && key(m) <= key(end))

  const pick = (m: { jy: number; jm: number }, n = Math.min(Math.max(span, 1), 3)) => {
    const r = monthsRange(m.jy, m.jm, n)
    onChange({ seasonal: true, seasonStart: r.start, seasonEnd: r.end })
  }

  const phase = seasonPhase(d, today)
  const auto = d.seasonStart && d.seasonEnd ? seasonAutoLabel(d.seasonStart, d.seasonEnd) : ''
  const theme = d.seasonStart && d.seasonEnd ? seasonTheme(d.seasonStart, d.seasonEnd) : null

  return (
    <div className={styles.pane}>
      <button type="button" role="checkbox" aria-checked={d.seasonal} className={L.check} onClick={() => onChange({ seasonal: !d.seasonal })}>
        <span className={L.checkBox} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 12 5 5 9-10" />
          </svg>
        </span>
        <span className={L.checkText}>
          آیتم فصلی
          <small>فقط در یک بازه سرو می‌شود و بعد از آن دیگر هرگز؛ روی صفحه‌ی اول با شمارش معکوس می‌آید.</small>
        </span>
      </button>

      {d.seasonal && (
        <>
          <div className={kit.field}>
            <span className={kit.label}>از چه ماهی؟</span>
            <div className={styles.months} role="group" aria-label="ماه شروع">
              {months.map((m) => {
                const on = inRange(m)
                const first = start ? key(m) === key(start) : false
                return (
                  <button
                    key={key(m)}
                    type="button"
                    className={styles.month}
                    aria-pressed={on}
                    data-first={first || undefined}
                    onClick={() => pick(m)}
                    aria-label={`${JALALI_MONTHS[m.jm - 1]} ${fa(m.jy)}`}
                  >
                    <span className={styles.monthBand}>{JALALI_MONTHS[m.jm - 1]}</span>
                    <span className={styles.monthYear}>{fa(m.jy)}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className={kit.field}>
            <span className={kit.label}>چقدر؟</span>
            <div className={styles.lengths} role="radiogroup" aria-label="مدت">
              {LENGTHS.map((l) => (
                <button
                  key={l.n}
                  type="button"
                  role="radio"
                  aria-checked={span === l.n}
                  className={styles.lengthBtn}
                  disabled={!start}
                  onClick={() => start && pick({ jy: start.jy, jm: start.jm }, l.n)}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {d.seasonStart && d.seasonEnd ? (
            <p className={styles.seasonSum} data-phase={phase}>
              <strong>
                از {fa(jalaliDayMonth(d.seasonStart, true))} تا {fa(jalaliDayMonth(d.seasonEnd, true))}
              </strong>
              <span>
                {phase === 'soon'
                  ? `هنوز نرسیده: ${fa(daysBetween(today, d.seasonStart))} روز دیگر خودش روی منو می‌آید.`
                  : phase === 'live'
                    ? `الان روی منوست؛ ${fa(daysBetween(today, d.seasonEnd) + 1)} روز مانده.`
                    : 'فصلش تمام شده؛ دیگر روی منو نمی‌آید.'}
              </span>
            </p>
          ) : (
            <p className={kit.hint}>یک ماه را بزن.</p>
          )}

          {/* the card's design follows the dates: the month's decorations, or the season's */}
          {theme && (
            <div className={`${styles.seasonTheme} ${t.theme}`} data-theme={theme}>
              <SeasonMini theme={theme} />
              <span>
                <strong>طرح کارت: {seasonThemeName(theme)}</strong>
                <small>خودکار از روی تاریخ‌ها؛ روی صفحه‌ی اول همین طرح دور کارت می‌آید.</small>
              </span>
            </div>
          )}

          <label className={kit.field}>
            <span className={kit.label}>برچسب روی کارت</span>
            <input className={kit.input} value={d.seasonLabel} maxLength={40} onChange={(e) => onChange({ seasonLabel: e.target.value })} placeholder={auto || 'مثلاً فقط تیرماه'} />
            <span className={kit.hint}>خالی بماند تا خودش بنویسد{auto ? `: «${auto}»` : ''}.</span>
          </label>
          <label className={kit.field}>
            <span className={kit.label}>قصه‌اش: چرا فقط همین فصل؟</span>
            <textarea className={kit.textarea} value={d.seasonNote} maxLength={160} rows={2} onChange={(e) => onChange({ seasonNote: e.target.value })} placeholder="مثلاً میوه‌اش فقط همین ماه تازه می‌رسد." />
            <span className={kit.hint}>{fa(d.seasonNote.length)}/۱۶۰</span>
          </label>
        </>
      )}
    </div>
  )
}
