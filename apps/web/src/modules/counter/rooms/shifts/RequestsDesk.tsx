'use client'

import { useEffect, useState } from 'react'
import type { Absence, Shift } from '@/modules/shifts/contract'
import type { AbsenceQueue } from '@/modules/shifts/requests'
import { overlaps } from '@/modules/shifts/time'
import { toFaDigits } from '@/lib/persian'
import c from '../../components/counter.module.css'
import { ShiftSheet } from './ShiftSheet'
import { ShiftChevron } from './ShiftChevron'
import { readAbsenceRequestsAction } from './actions'
import { absencePeriod, spanLabel } from './timelineLogic'
import s from './planningDesk.module.css'

type Response = Awaited<ReturnType<typeof readAbsenceRequestsAction>>
type Props = {
  close: () => void
  team: boolean
  readOnly: boolean
  me: number
  create: () => void
  view: (item: Absence, edit?: 'absence' | Shift) => void
}

const queues = [
  { key: 'upcoming', label: 'جاری و آینده', subtitle: 'بازه‌هایی که برای برنامه‌ریزی پیش رو ثبت شده‌اند.', empty: 'برای روزهای پیش رو عدم حضوری ثبت نشده است.' },
  { key: 'conflicts', label: 'تداخل‌ها', subtitle: 'بازه‌هایی که با شیفت یکی از همکاران هم‌زمان‌اند.', empty: 'عدم حضور هم‌زمان با شیفت پیدا نشد.' },
  { key: 'past', label: 'روزهای گذشته', subtitle: 'بازه‌هایی که زمانشان تمام شده است.', empty: 'برای روزهای گذشته عدم حضوری ثبت نشده است.' },
] as const

export function RequestsDesk({ close, team, readOnly, me, create, view }: Props) {
  const [queue, setQueue] = useState<AbsenceQueue>('upcoming')
  const [mine, setMine] = useState(!team)
  const [page, setPage] = useState(1)
  const [retry, setRetry] = useState(0)
  const [response, setResponse] = useState<Response | null>(null)
  const period = queues.find(item => item.key === queue)!
  const history = queue === 'past'

  useEffect(() => {
    let current = true
    async function load() {
      try {
        const result = await readAbsenceRequestsAction(queue, page, mine)
        if (current) setResponse(result)
      } catch {
        if (current) setResponse({ ok: false, error: 'دریافت درخواست‌ها ممکن نشد.' })
      }
    }
    void load()
    return () => { current = false }
  }, [queue, page, mine, retry])

  function select(next: AbsenceQueue, own: boolean, index: number) {
    if (next === queue && own === mine && index === page) return
    setResponse(null)
    setQueue(next)
    setMine(own)
    setPage(index)
  }

  return <ShiftSheet open onClose={close} tone="night" title={team ? 'درخواست‌های تیم' : 'درخواست‌های من'}
    footer={!readOnly && <button type="button" className={c.cBtn + ' ' + s.primary} data-solid data-tone="cream"
      onClick={create}>اعلام عدم حضور من</button>}
    bar={<div className={s.tabs} data-three role="group" aria-label="وضعیت درخواست‌ها">
      {queues.map(({ key, label }) => <button key={key} type="button" aria-pressed={queue === key}
        onClick={() => select(key, mine, 1)}>{label}</button>)}
    </div>}>
    <div className={s.desk} aria-busy={!response}>
      <div className={s.head}>
        <p className={s.muted}>{period.subtitle}</p>
        {team && <label className={s.mine}><input type="checkbox" checked={mine}
          onChange={e => select(queue, e.target.checked, 1)} /> فقط درخواست‌های من</label>}
      </div>
      {!response ? <p role="status" className={s.empty}>در حال دریافت درخواست‌ها…</p> : !response.ok ? <div className={s.empty}>
        <p role="alert">{response.error}</p>
        <button type="button" className={c.cBtn} onClick={() => {
          setResponse(null)
          setRetry(attempt => attempt + 1)
        }}>دریافت دوباره</button>
      </div> : <>
        {response.data.rows.length === 0 && <p className={s.empty}>{period.empty}</p>}
        {response.data.rows.map(({ item, name, shifts }) => {
          const crossed = shifts.length > 0
          const editable = item.personId === me && !item.rejection && item.start > response.data.now && !readOnly
          const state = item.rejection ? 'رد شده' : crossed ? 'تداخل با شیفت' : history ? 'گذشته' : 'عدم حضور ثبت شده'
          return <article key={item.id} className={s.request}>
            <div className={s.head}>
              <h3>{mine ? item.reason : name}</h3>
              <span className={s.badge} data-warning={crossed || !!item.rejection}>{state}</span>
            </div>
            <p className={s.when}>{absencePeriod(item)}</p>
            {!mine && <p>{item.reason}</p>}
            {item.rejection && <div className={s.decision}>
              <b>دلیل رد از طرف {item.rejection.byName}</b>
              <p>{item.rejection.reason}</p>
            </div>}
            {crossed && <div className={s.clashes}>
              {shifts.map(shift => <div className={s.clash} key={shift.id}>
                <span>شیفت هم‌زمان، {shift.segments.filter(part => overlaps(part, item)).map(spanLabel).join('، ')}</span>
                {team && !readOnly && <button type="button" className={c.cBtn} data-tone="cream"
                  onClick={() => view(item, shift)}>بررسی شیفت</button>}
              </div>)}
            </div>}
            {(editable || !item.rejection) && <div className={s.actions}>
              {editable && <button type="button" className={c.cBtn} onClick={() => view(item, 'absence')}>ویرایش عدم حضور</button>}
              {!item.rejection && <button type="button" className={c.cBtn} onClick={() => view(item)}>
                دیدن در برنامه <ShiftChevron direction="next" />
              </button>}
            </div>}
          </article>
        })}
        {(page > 1 || response.data.hasNextPage) && <div className={s.actions}>
          {page > 1 && <button type="button" className={c.cBtn} onClick={() => select(queue, mine, page - 1)}>صفحه قبل</button>}
          <span className={s.muted}>صفحه {toFaDigits(page)}</span>
          {response.data.hasNextPage && <button type="button" className={c.cBtn} onClick={() => select(queue, mine, page + 1)}>صفحه بعد</button>}
        </div>}
      </>}
    </div>
  </ShiftSheet>
}
