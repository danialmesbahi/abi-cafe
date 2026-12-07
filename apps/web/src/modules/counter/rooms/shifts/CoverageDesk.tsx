'use client'

import { useState, useTransition } from 'react'
import { createPortal } from 'react-dom'
import { useRouter } from 'next/navigation'
import { toFaDigits } from '@/lib/persian'
import { coveragePlan } from '@/modules/shifts/coverage'
import type { ShiftBoard } from '@/modules/shifts/contract'
import c from '../../components/counter.module.css'
import { ShiftSheet } from './ShiftSheet'
import { ClockField } from './ClockField'
import { acceptCoverageAction, coverageNeedAction } from './actions'
import { dayLabel, weekdays } from './attendanceView'
import s from './shifts.module.css'

export function CoverageDesk({ board, since, readOnly }: { board: ShiftBoard; since: string; readOnly: boolean }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [page, setPage] = useState<'needs' | 'plan'>('needs')
  const [message, setMessage] = useState('')
  const [busy, transition] = useTransition()
  const [role, setRole] = useState('')
  const [count, setCount] = useState('1')
  const [from, setFrom] = useState('')
  const [until, setUntil] = useState('')
  const [mask, setMask] = useState(127)
  const { proposals, gaps } = coveragePlan(board, since)
  const roles = [...new Set(board.people.map(p => p.title?.trim()).filter(Boolean))]
  const disabled = readOnly || busy
  const sameHour = !!from && from === until
  const spanText = (start: string, end: string) => dayLabel(start.slice(0, 10)) + ' • ' +
    toFaDigits(start.slice(11)) + ' تا ' + toFaDigits(end.slice(11)) + (start.slice(0, 10) !== end.slice(0, 10) ? ' روز بعد' : '')

  function change(action: () => ReturnType<typeof coverageNeedAction>, notice: string, afterSave?: () => void) {
    setMessage('')
    transition(async () => {
      try {
        const result = await action()
        if (result.ok) afterSave?.()
        setMessage(result.ok ? notice : result.error)
        router.refresh()
      } catch { setMessage('ارتباط برقرار نشد. دفتر را تازه کن.') }
    })
  }

  return <>
    <button type="button" className={c.cBtn} onClick={() => {
      setPage(board.needs?.length ? 'plan' : 'needs')
      setMessage('')
      setOpen(true)
    }}>پیشنهاد چیدمان</button>
    {open && createPortal(<ShiftSheet open title="پوشش نقش‌ها و پیشنهاد چیدمان" tone="night" onClose={() => { if (!busy) setOpen(false) }}
      bar={<div className={s.coverageTabs} role="group" aria-label="بخش‌های چیدمان">
        <button type="button" aria-pressed={page === 'needs'} onClick={() => setPage('needs')}>نیروی لازم</button>
        <button type="button" aria-pressed={page === 'plan'} onClick={() => setPage('plan')}>پیشنهادها</button>
      </div>}>
      <div className={s.coverageDesk}>
        {page === 'needs' ? <>
          <form className={s.coverageCard} onSubmit={e => {
            e.preventDefault()
            if (!from || !until || sameHour || !mask || disabled) return
            change(() => coverageNeedAction({ role, count: Number(count),
              from, until, weekdays: mask }), 'نیروی لازم ثبت شد.', () => setPage('plan'))
          }}>
            <fieldset disabled={disabled}>
              <legend>تعریف بازه</legend>
              <div className={s.coverageRole}>
                <label>عنوان کاری<input name="role" list="shift-roles" maxLength={60} placeholder="مثلاً باریستا" value={role} onChange={event => setRole(event.target.value)} required /></label>
                <datalist id="shift-roles">{roles.map(role => <option key={role} value={role!} />)}</datalist>
                <label>تعداد لازم<input name="count" type="number" inputMode="numeric" min={1} max={99} value={count} onChange={event => setCount(event.target.value)} required /></label>
              </div>
              <div className={s.dates}>
                <ClockField label="از ساعت" value={from} onChange={setFrom} />
                <ClockField label="تا ساعت" value={until} onChange={setUntil} />
              </div>
              <p className={s.fieldHint}>{sameHour ? 'ساعت آغاز و پایان باید متفاوت باشند.'
                : from && until && until < from ? 'پایان این بازه در روز بعد است.'
                : 'مثلاً ۸ برای ۰۸:۰۰ یا ۸۳۰ برای ۰۸:۳۰'}</p>
              <fieldset className={s.weekdaySet}>
                <legend>روزهای تکرار</legend>
                <div className={s.weekdayKeys}>{weekdays.map((name, i) =>
                  <label key={name}>
                    <input type="checkbox" checked={Boolean(mask & (1 << i))} onChange={() => setMask(mask ^ (1 << i))} />
                    <span>{name}</span>
                  </label>)}</div>
              </fieldset>
              <button className={c.cBtn} data-tone="cream" data-solid disabled={disabled || !mask || !from || !until || sameHour}>ذخیره نیاز این بازه</button>
            </fieldset>
          </form>
          {board.needs?.length ? <section className={s.coverageList} aria-label="نیازهای ثبت‌شده">
            <h3>نیازهای ثبت‌شده</h3>
            {board.needs.map(need => <article key={need.id}>
              <div><b>{need.role} • {toFaDigits(need.count)} نفر</b>
                <small>{toFaDigits(need.from)} تا {toFaDigits(need.until)}{need.until < need.from && ' روز بعد'}</small>
                <small>{need.weekdays === 127 ? 'هر روز' : weekdays.filter((_, i) => need.weekdays & (1 << i)).join('، ')}</small>
              </div>
              <button type="button" className={c.cBtn} disabled={disabled}
                onClick={() => change(() => coverageNeedAction(need.id), 'نیاز از برنامه برداشته شد.')}>برداشتن</button>
            </article>)}
          </section> : null}
        </> : <section className={s.coverageList} aria-label="پیشنهاد چیدمان">
          <h3>پیشنهاد همین {board.period === 'week' ? 'هفته' : 'روز'}</h3>
          {proposals.map(item => <article key={item.personId + item.start}>
            <div><b>{board.people.find(person => person.id === item.personId)?.name} • {item.role}</b>
              <small>{spanText(item.start, item.end)}</small></div>
          </article>)}
          {gaps.map(gap => <article data-gap key={gap.role + gap.start}>
            <div><b>کمبود {toFaDigits(gap.count)} {gap.role}</b><small>{spanText(gap.start, gap.end)}</small></div>
          </article>)}
          {!proposals.length && !gaps.length && <p className={s.fieldHint}>
            {(board.needs?.length ?? 0) === 0 ? 'برای دیدن پیشنهاد، ابتدا نیروی لازم را تعریف کن.' : 'برای بازه‌های باقی‌مانده نیروی اضافه لازم نیست.'}
          </p>}
          {!!proposals.length && <button className={c.cBtn} data-solid data-tone="cream" disabled={disabled}
            onClick={() => change(() => acceptCoverageAction(board.days[0], board.period, since, proposals), 'شیفت‌های پیشنهادی وارد تقویم شدند.')}>
            ثبت {toFaDigits(proposals.length)} بازه پیشنهادی در تقویم
          </button>}
        </section>}
        <p className={s.coverageMessage} role="status">{message}</p>
      </div>
    </ShiftSheet>, document.body)}
  </>
}
