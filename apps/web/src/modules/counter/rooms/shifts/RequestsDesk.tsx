'use client'

import { useEffect, useState } from 'react'
import type { Absence, Shift } from '@/modules/shifts/contract'
import { overlaps } from '@/modules/shifts/time'
import { toFaDigits } from '@/lib/persian'
import c from '../../components/counter.module.css'
import { ShiftSheet } from './ShiftSheet'
import { ShiftChevron } from './ShiftChevron'
import { readAbsenceRequestsAction } from './actions'
import { dateLabel, spanLabel } from './timelineLogic'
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

export function RequestsDesk({ close, team, readOnly, me, create, view }: Props) {
  const [history, setHistory] = useState(false)
  const [page, setPage] = useState(1)
  const [retry, setRetry] = useState(0)
  const [response, setResponse] = useState<Response | null>(null)

  useEffect(() => {
    let current = true
    async function load() {
      try {
        const result = await readAbsenceRequestsAction(history, page)
        if (current) setResponse(result)
      } catch {
        if (current) setResponse({ ok: false, error: 'دریافت درخواست‌ها ممکن نشد.' })
      }
    }
    void load()
    return () => { current = false }
  }, [history, page, retry])

  function select(previous: boolean, index: number) {
    if (previous === history && index === page) return
    setResponse(null)
    setHistory(previous)
    setPage(index)
  }

  return <ShiftSheet open onClose={close} tone="night" title={team ? 'درخواست‌های تیم' : 'درخواست‌های من'}
    bar={<div className={s.tabs} role="group" aria-label="بازه درخواست‌ها">
      <button type="button" aria-pressed={!history} onClick={() => select(false, 1)}>جاری و آینده</button>
      <button type="button" aria-pressed={history} onClick={() => select(true, 1)}>روزهای گذشته</button>
    </div>}>
    <div className={s.desk}>
      <div className={s.head}>
        <p className={s.muted}>{history ? 'درخواست‌هایی که زمانشان گذشته است.'
          : team ? 'زمان‌هایی که همکاران برای کار در دسترس نیستند.' : 'زمان‌هایی که برای کار در دسترس نیستی.'}</p>
        {!readOnly && <button type="button" className={c.cBtn} onClick={create}>اعلام عدم حضور من</button>}
      </div>
      {!response ? <p role="status" className={s.empty}>در حال دریافت درخواست‌ها…</p> : !response.ok ? <div className={s.empty}>
        <p role="alert">{response.error}</p>
        <button type="button" className={c.cBtn} onClick={() => {
          setResponse(null)
          setRetry(attempt => attempt + 1)
        }}>دریافت دوباره</button>
      </div> : <>
        {response.data.rows.length === 0 && <p className={s.empty}>درخواستی در این بازه نیست.</p>}
        {response.data.rows.map(({ item, name, shifts }) => {
          const crossed = shifts.length > 0
          const editable = item.personId === me && !item.rejection && item.start > response.data.now && !readOnly
          const state = item.rejection ? 'رد شده' : crossed ? 'تداخل با شیفت' : history ? 'گذشته' : 'عدم حضور ثبت شده'
          return <article key={item.id} className={s.card}>
            <div className={s.head}>
              <strong>{team ? name : dateLabel(item.start.slice(0, 10))}</strong>
              <span className={s.badge} data-warning={crossed || !!item.rejection}>{state}</span>
            </div>
            <p className={s.when}>{team && <>{dateLabel(item.start.slice(0, 10))} • </>}{spanLabel(item)}</p>
            <p>{item.reason}</p>
            {item.rejection && <div className={s.decision}>
              <b>دلیل رد از طرف {item.rejection.byName}</b>
              <p>{item.rejection.reason}</p>
            </div>}
            {crossed && <div className={s.clashes}>
              {shifts.map(shift => <div className={s.clash} key={shift.id}>
                <span>شیفت هم‌زمان، {shift.segments.filter(part => overlaps(part, item)).map(spanLabel).join('، ')}</span>
                {team && !readOnly && <button type="button" className={c.cBtn} onClick={() => view(item, shift)}>بررسی شیفت</button>}
              </div>)}
            </div>}
            <div className={s.actions}>
              {editable && <button type="button" className={c.cBtn} onClick={() => view(item, 'absence')}>ویرایش عدم حضور</button>}
              {!item.rejection && <button type="button" className={c.cBtn} onClick={() => view(item)}>
                دیدن در برنامه <ShiftChevron direction="next" />
              </button>}
            </div>
          </article>
        })}
        {(page > 1 || response.data.hasNextPage) && <div className={s.actions}>
          {page > 1 && <button type="button" className={c.cBtn} onClick={() => select(history, page - 1)}>صفحه قبل</button>}
          {response.data.hasNextPage && <button type="button" className={c.cBtn} onClick={() => select(history, page + 1)}>صفحه بعد</button>}
        </div>}
      </>}
    </div>
  </ShiftSheet>
}
