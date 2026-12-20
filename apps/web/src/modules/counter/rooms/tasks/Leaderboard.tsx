'use client'

import { useMemo, useState } from 'react'
import { faNum } from '@/lib/persian'
import { Sheet } from '@/ui/Sheet'
import { Avatar } from '../../components/Rail'
import { PersonButton } from '../../people/PersonSheet'
import pp from '../../people/people.module.css'
import kit from '../rooms.module.css'
import { moveRadio } from './radio'
import { buildRanking, uniqueRoles, type RankEntry, type TaskPersonVM } from './taskBoardLogic'
import styles from './tasks.module.css'

const TrophyIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M8 21h8M12 17v4" />
    <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
    <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" />
  </svg>
)

export type LeaderboardPeriod = 'month' | 'all'

/**
 * «جدول امتیازها»: a key at the end of the board's day row (with this month's leader beside it) that opens the
 * table in the counter's sheet. Two periods (this Jalali month, or every point ever earned) and a role filter
 * built from the job titles in «کارکنان», the same roles the composer targets. Ranks are counted again inside
 * the chosen role, so «باریستا» shows who leads among the baristas. Everyone active is listed, zero points
 * included, with tied ranks shown cleanly. Choosing a person filters the task board and closes the sheet.
 */
export function Leaderboard({
  people,
  monthly,
  allTime,
  monthLabel,
  activePersonId,
  onSelectPerson,
}: {
  people: TaskPersonVM[]
  monthly?: readonly RankEntry[]
  allTime?: readonly RankEntry[]
  monthLabel: string
  activePersonId: 'all' | number
  onSelectPerson: (personId: number) => void
}) {
  const [open, setOpen] = useState(false)
  const [period, setPeriod] = useState<LeaderboardPeriod>('month')
  const [role, setRole] = useState('all')
  const roles = useMemo(() => uniqueRoles(people), [people])
  const chosenRole = role !== 'all' && roles.includes(role) ? role : 'all'
  const monthRows = useMemo(() => buildRanking(people, monthly), [people, monthly])
  const rows = useMemo(() => {
    const group = chosenRole === 'all' ? people : people.filter((person) => person.title.trim() === chosenRole)
    return buildRanking(group, period === 'month' ? monthly : allTime)
  }, [people, chosenRole, period, monthly, allTime])
  const totalPoints = rows.reduce((sum, r) => sum + r.points, 0)
  const hasScores = totalPoints > 0
  const monthLeaders = monthRows.some((r) => r.points > 0) ? monthRows.filter((r) => r.rank === 1) : []
  const periodLabel = period === 'month' ? monthLabel : 'همه زمان‌ها'

  return (
    <>
      <button type="button" className={`${styles.shiftBtn} ${styles.rankingKey}`} aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <span className={styles.rankingMark} aria-hidden="true"><TrophyIcon /></span>
        جدول امتیازها
        {monthLeaders.length > 0 && <small className={styles.rankingLeader}>
          {monthLeaders.length === 1 ? monthLeaders[0]!.person.name : `${faNum(monthLeaders.length)} نفر اول`}
        </small>}
      </button>

      <Sheet open={open} onClose={() => setOpen(false)} title="جدول امتیازها" tone="night" focusTitle className={styles.rankingSheet}>
        <div className={styles.repeat} role="radiogroup" aria-label="بازه امتیازها" onKeyDown={moveRadio}>
          {([['month', 'ماه جاری', monthLabel], ['all', 'همه زمان‌ها', 'از نخستین کار']] as const).map(([value, label, hint]) => (
            <button key={value} type="button" role="radio" aria-checked={period === value} tabIndex={period === value ? 0 : -1}
              onClick={() => setPeriod(value)}>
              {label}
              <small>{hint}</small>
            </button>
          ))}
        </div>

        {roles.length > 0 && (
          <div className={styles.filterRow}>
            <span className={styles.filterTag}>نقش</span>
            <div className={kit.chips} role="group" aria-label="نشان دادن فقط یک نقش">
              <button type="button" className={kit.chip} aria-pressed={chosenRole === 'all'} onClick={() => setRole('all')}>همه</button>
              {roles.map((title) => (
                <button key={title} type="button" className={kit.chip} aria-pressed={chosenRole === title} onClick={() => setRole(title)}>
                  {title}
                </button>
              ))}
            </div>
          </div>
        )}

        <p className={styles.rankingSub} aria-live="polite">
          {periodLabel}
          {chosenRole !== 'all' && ` • ${chosenRole}`}
          {rows.length > 0 && ` • ${faNum(rows.length)} نفر`}
          {hasScores && ` • مجموع ${faNum(totalPoints)} امتیاز`}
        </p>
        {!rows.length ? (
          <p className={styles.rankingEmpty}>
            {chosenRole === 'all' ? 'هنوز همکار فعالی برای رتبه‌بندی ثبت نشده است.' : `همکار فعالی با نقش «${chosenRole}» نیست.`}
          </p>
        ) : (
          <>
            {!hasScores && (
              <p className={styles.rankingHint}>
                {period === 'month'
                  ? `هنوز امتیازی در ${monthLabel} ثبت نشده است؛ همه با امتیاز ۰ در جدول هستند تا نخستین کار انجام شود.`
                  : 'هنوز امتیازی ثبت نشده است؛ همه با امتیاز ۰ در جدول هستند تا نخستین کار انجام شود.'}
              </p>
            )}
            <p className={styles.rankingHint}>روی هر نفر بزن تا فقط کارهای او در فهرست بماند؛ روی عکسش، تا پروفایلش باز شود.</p>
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
                    {/* the row filters the board (its key covers the whole row); the face beside it opens the profile */}
                    <div className={styles.rankRow} data-selected={isSelected || undefined}>
                      <span className={styles.rankBadgeWrap} aria-hidden="true">
                        <span className={styles.rankNum} data-leader={isLeader || undefined}>
                          {faNum(row.rank)}
                        </span>
                        {row.tied && <span className={styles.tieTag}>مساوی</span>}
                      </span>

                      <PersonButton person={row.person} className={`${pp.faceKey} ${styles.rankFace}`} label={`پروفایل ${row.person.name}`}>
                        <Avatar me={row.person} size={32} />
                      </PersonButton>

                      <button
                        type="button"
                        className={styles.rankPick}
                        aria-pressed={isSelected}
                        onClick={() => { setOpen(false); onSelectPerson(row.person.id) }}
                        aria-label={`رتبه ${faNum(row.rank)}${row.tied ? ' مساوی' : ''}، ${row.person.name}، ${faNum(row.points)} امتیاز، ${faNum(row.completed)} کار`}
                      >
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
                    </div>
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
