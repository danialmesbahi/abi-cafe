import { JALALI_MONTHS, toJalali } from '@/lib/jalali'
import { toFaDigits } from '@/lib/persian'
import { tehranDate } from '@/lib/tehran'
import counterStyles from './counter.module.css'
import styles from './meTaskScore.module.css'

export interface StaffTaskScoreData {
  totalPoints: number
  monthPoints: number
  monthCompleted: number
  recent?: readonly {
    id: number
    title: string
    doneAt: string
    points: number
    mode: 'individual' | 'race'
  }[]
}

const safeInt = (value: number | undefined | null) =>
  typeof value === 'number' && Number.isFinite(value) && value > 0 ? Math.trunc(value) : 0

const faInt = (value: number | undefined | null) => safeInt(value).toLocaleString('fa-IR')

const awardDate = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Tehran',
})

export function formatCurrentMonthLabel(now: Date = new Date()): string {
  const { jy, jm } = toJalali(tehranDate(now))
  return `${JALALI_MONTHS[jm - 1]} ${toFaDigits(String(jy))}`
}

/**
 * «امتیاز کارهای من» on `/counter/me`: a compact night card in the counter's language showing
 * all-time points alongside current Tehran Jalali month points and completed tasks.
 */
export function MeTaskScore({
  score,
  monthLabel = formatCurrentMonthLabel(),
}: {
  score: StaffTaskScoreData
  monthLabel?: string
}) {
  const total = faInt(score.totalPoints)
  const monthPoints = faInt(score.monthPoints)
  const monthCompleted = faInt(score.monthCompleted)
  const recent = score.recent ?? []

  return (
    <section className={`${counterStyles.meBox} ${styles.box}`} aria-labelledby="me-score">
      <div className={styles.head}>
        <h2 id="me-score" className={styles.heading}>
          امتیاز کارهای من
        </h2>
        <span className={styles.monthTag}>{monthLabel}</span>
      </div>

      <div className={styles.totalRow}>
        <span className={styles.totalMark} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 21h8M12 17v4" />
            <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
            <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" />
          </svg>
        </span>
        <div className={styles.totalText}>
          <span className={styles.totalLabel}>امتیاز کل</span>
          <small className={styles.totalHint}>مجموع کارهای فردی و رقابتی</small>
        </div>
        <strong className={styles.totalValue}>
          {total}
          <small>امتیاز</small>
        </strong>
      </div>

      <dl className={styles.monthGrid}>
        <div className={styles.cell}>
          <dt className={styles.cellLabel}>امتیاز ماه جاری</dt>
          <dd className={styles.cellValue} data-tone="gold">
            <strong>{monthPoints}</strong>
            <span>امتیاز</span>
          </dd>
        </div>
        <div className={styles.cell}>
          <dt className={styles.cellLabel}>انجام‌شده ماه جاری</dt>
          <dd className={styles.cellValue} data-tone="teal">
            <strong>{monthCompleted}</strong>
            <span>کار</span>
          </dd>
        </div>
      </dl>
      {recent.length > 0 && (
        <details className={styles.history}>
          <summary className={styles.historyToggle}>آخرین کارهای انجام‌شده</summary>
          <ul className={styles.historyList} role="list">
            {recent.map((award) => (
              <li key={award.id} className={styles.historyRow}>
                <div className={styles.historyText}>
                  <b>{award.title}</b>
                  <small>
                    {award.mode === 'race' ? 'رقابتی' : 'فردی'} •{' '}
                    <time dateTime={award.doneAt}>{awardDate.format(new Date(award.doneAt))}</time>
                  </small>
                </div>
                <span className={styles.historyPoints}>{faInt(award.points)} امتیاز</span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  )
}
