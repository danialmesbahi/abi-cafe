'use client'

import { useState } from 'react'
import { Avatar } from '../../components/Rail'
import { faNum, Sheet } from '../kit'
import type { RankedPerson } from './taskBoardLogic'
import styles from './tasks.module.css'

const TrophyIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M8 21h8M12 17v4" />
    <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
    <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" />
  </svg>
)

/**
 * Current Jalali month ranking: a key at the end of the board's day row (with this month's leader beside it) that
 * opens the table in the counter's sheet, so it is one tap away instead of under the whole board. Sorted
 * highest to lowest points, always including zero-point team members, with tied ranks shown cleanly.
 * Choosing a person filters the task board and closes the sheet.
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
  const leaders = hasScores ? rows.filter((r) => r.rank === 1) : []

  return (
    <>
      <button type="button" className={`${styles.shiftBtn} ${styles.rankingKey}`} aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <span className={styles.rankingMark} aria-hidden="true"><TrophyIcon /></span>
        رتبه‌بندی ماه
        {leaders.length > 0 && <small className={styles.rankingLeader}>
          {leaders.length === 1 ? leaders[0]!.person.name : `${faNum(leaders.length)} نفر اول`}
        </small>}
      </button>

      <Sheet open={open} onClose={() => setOpen(false)} title="رتبه‌بندی ماه جاری" tone="night" focusTitle className={styles.rankingSheet}>
        <p className={styles.rankingSub}>
          {monthLabel}
          {rows.length > 0 && ` • ${faNum(rows.length)} نفر`}
          {hasScores && ` • مجموع ${faNum(totalPoints)} امتیاز`}
        </p>
        {!rows.length ? (
          <p className={styles.rankingEmpty}>هنوز همکار فعالی برای رتبه‌بندی این ماه ثبت نشده است.</p>
        ) : (
          <>
            {!hasScores && (
              <p className={styles.rankingHint}>
                هنوز امتیازی در {monthLabel} ثبت نشده است؛ همه با امتیاز ۰ در جدول هستند تا نخستین کار انجام شود.
              </p>
            )}
            <p className={styles.rankingHint}>روی هر نفر بزن تا فقط کارهای او در فهرست بماند.</p>
            <ol className={styles.rankList}>
              {rows.map((row) => {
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
                      onClick={() => { setOpen(false); onSelectPerson(row.person.id) }}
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
                        {row.person.title.trim() && <span className={styles.rankMeta}>{row.person.title.trim()}</span>}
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
        )}
      </Sheet>
    </>
  )
}
