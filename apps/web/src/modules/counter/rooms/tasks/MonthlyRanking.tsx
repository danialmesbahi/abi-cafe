'use client'

import { useState } from 'react'
import { Avatar } from '../../components/Rail'
import { faNum } from '../kit'
import { normalizeShifts, SHIFT_LABELS, type RankedPerson } from './taskBoardLogic'
import styles from './tasks.module.css'

const TrophyIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M8 21h8M12 17v4" />
    <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
    <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" />
  </svg>
)

const ChevronIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
)

/**
 * Current Jalali month ranking card: sorted highest to lowest points, always including zero-point
 * team members, showing tied ranks cleanly. Selecting a person filters the task board below.
 */
export function MonthlyRanking({
  rows,
  monthLabel,
  activePersonId,
  onSelectPerson,
}: {
  rows: RankedPerson[]
  monthLabel: string
  activePersonId: 'all' | number
  onSelectPerson: (personId: number) => void
}) {
  const [open, setOpen] = useState(false)
  const totalPoints = rows.reduce((sum, r) => sum + r.points, 0)
  const hasScores = totalPoints > 0

  return (
    <section className={styles.ranking} aria-labelledby="monthly-ranking-title">
      <div className={styles.rankingHead}>
        <div className={styles.rankingTitleWrap}>
          <span className={styles.rankingMark} aria-hidden="true">
            <TrophyIcon />
          </span>
          <div className={styles.rankingTitles}>
            <h2 id="monthly-ranking-title" className={styles.listTitle}>
              رتبه‌بندی ماه جاری
            </h2>
            <p className={styles.rankingSub}>
              {monthLabel}
              {rows.length > 0 && ` • ${faNum(rows.length)} نفر`}
              {hasScores && ` • مجموع ${faNum(totalPoints)} امتیاز`}
            </p>
          </div>
        </div>
        {rows.length > 0 && (
          <button
            type="button"
            className={styles.rankingToggle}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span>{open ? 'جمع کردن' : 'نمایش جدول'}</span>
            <span className={styles.rankingChevron} data-open={open || undefined}>
              <ChevronIcon />
            </span>
          </button>
        )}
      </div>

      {!rows.length ? (
        <p className={styles.rankingEmpty}>هنوز همکار فعالی برای رتبه‌بندی این ماه ثبت نشده است.</p>
      ) : (
        open && (
          <>
            {!hasScores && (
              <p className={styles.rankingHint}>
                هنوز امتیازی در {monthLabel} ثبت نشده است؛ همه با امتیاز ۰ در جدول هستند تا نخستین کار انجام شود.
              </p>
            )}
            <ol className={styles.rankList}>
              {rows.map((row) => {
                const shifts = normalizeShifts(row.person.shifts)
                const isLeader = hasScores && row.rank === 1
                const isSelected = activePersonId === row.person.id
                return (
                  <li
                    key={row.person.id}
                    className={styles.rankItem}
                    data-leader={isLeader || undefined}
                    data-zero={row.points === 0 || undefined}
                  >
                    <button
                      type="button"
                      className={styles.rankRow}
                      aria-pressed={isSelected}
                      onClick={() => onSelectPerson(row.person.id)}
                      aria-label={`رتبه ${faNum(row.rank)}${row.tied ? ' مساوی' : ''}، ${row.person.name}، ${faNum(row.points)} امتیاز، ${faNum(row.completed)} کار`}
                    >
                      <span className={styles.rankBadgeWrap}>
                        <span className={styles.rankNum} data-leader={isLeader || undefined}>
                          {faNum(row.rank)}
                        </span>
                        {row.tied && <span className={styles.tieTag}>مساوی</span>}
                      </span>

                      <Avatar me={row.person} size={32} />

                      <span className={styles.rankInfo}>
                        <span className={styles.rankName}>{row.person.name}</span>
                        {(row.person.title.trim() || shifts.length > 0) && (
                          <span className={styles.rankMeta}>
                            {row.person.title.trim()}
                            {row.person.title.trim() && shifts.length > 0 ? ' • ' : ''}
                            {shifts.map((s) => SHIFT_LABELS[s]).join('، ')}
                          </span>
                        )}
                      </span>

                      <span className={styles.rankScore}>
                        <b className={styles.rankPoints} data-zero={row.points === 0 || undefined}>
                          {faNum(row.points)} امتیاز
                        </b>
                        <small className={styles.rankCompleted}>{faNum(row.completed)} کار</small>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </>
        )
      )}
    </section>
  )
}
