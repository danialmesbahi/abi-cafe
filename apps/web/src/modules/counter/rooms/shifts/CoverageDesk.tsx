'use client'

import { useState, useTransition } from 'react'
import { createPortal } from 'react-dom'
import { useRouter } from 'next/navigation'
import { toFaDigits } from '@/lib/persian'
import c from '../../components/counter.module.css'
import { ShiftSheet } from './ShiftSheet'
import { ClockField } from './ClockField'
import { coveragePlan } from '@/modules/shifts/coverage'
import type { ShiftBoard } from '@/modules/shifts/contract'
import { acceptCoverageAction, coverageNeedAction } from './actions'
import { dayLabel, weekdays } from './attendanceView'
import s from './attendance.module.css'

export function CoverageDesk({ board, since, readOnly }: { board: ShiftBoard; since: string; readOnly: boolean }) {
  const router = useRouter()
  const [open,setOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [busy, transition] = useTransition()
  const [from,setFrom] = useState('')
  const [until,setUntil] = useState('')
  const [mask, setMask] = useState(127)
  const { proposals, gaps } = coveragePlan(board, since)
  const roles = [...new Set(board.people.map(p => p.title?.trim()).filter(Boolean))]
  const disabled = readOnly || busy
  const spanText = (start: string, end: string) => dayLabel(start.slice(0, 10)) + ' • ' +
    toFaDigits(start.slice(11)) + ' تا ' + toFaDigits(end.slice(11)) + (start.slice(0, 10) !== end.slice(0, 10) ? ' روز بعد' : '')
  function change(action: () => ReturnType<typeof coverageNeedAction>, notice: string) {
    transition(async () => {
      try { const r = await action(); setMessage(r.ok ? notice : r.error); router.refresh() }
      catch { setMessage('ارتباط برقرار نشد. دفتر را تازه کن.') }
    })
  }
  return <>
    <button type="button" className={c.cBtn} onClick={()=>setOpen(true)}>پیشنهاد چیدمان</button>
    {open && createPortal(<ShiftSheet open title="پوشش نقش‌ها و پیشنهاد چیدمان" tone="night" onClose={()=>{if(!busy) setOpen(false)}}>
    <div className={s.form}>
      <details open={!board.needs?.length}><summary>تنظیم نیروی لازم برای هر شیفت</summary>
      <p>برای هر بازه مشخص کن کافه چند نفر با چه عنوان کاری لازم دارد. عنوان همکار را در اتاق کارکنان تنظیم کن.</p>
      <form className={s.coverageForm + ' ' + s.form} onSubmit={e => {
        e.preventDefault()
        const form = new FormData(e.currentTarget)
        change(() => coverageNeedAction({ role: String(form.get('role')), count: Number(form.get('count')),
          from, until, weekdays: mask }), 'نیروی لازم ثبت شد.')
      }}>
        <label>عنوان کاری<input name="role" list="shift-roles" maxLength={60} placeholder="مثلاً باریستا" required /></label>
        <datalist id="shift-roles">{roles.map(r => <option key={r} value={r!} />)}</datalist>
        <label>تعداد لازم<input name="count" type="number" min={1} max={99} defaultValue={1} required /></label>
        <label>از ساعت<ClockField value={from} onChange={setFrom} /></label>
        <label>تا ساعت<ClockField value={until} onChange={setUntil} /></label>
        <fieldset><legend>روزهای تکرار</legend>{weekdays.map((name, i) =>
          <label key={name}><input type="checkbox" checked={Boolean(mask & (1 << i))} onChange={() => setMask(mask ^ (1 << i))} />{name}</label>)}</fieldset>
        <button className={c.cBtn} data-tone="cream" data-solid disabled={disabled || !mask}>ذخیره نیاز این بازه</button>
      </form>
      {board.needs?.map(n => <div className={s.teamRow} key={n.id}><span>
        <b>{n.role} • {toFaDigits(n.count)} نفر</b><br />{toFaDigits(n.from)} تا {toFaDigits(n.until)} • {weekdays.filter((_, i) => n.weekdays & (1 << i)).join('، ')}
      </span><button disabled={disabled} onClick={() => change(() => coverageNeedAction(n.id), 'نیاز از برنامه برداشته شد.')}>برداشتن</button></div>)}
      </details>
      {!!board.needs?.length && <>
        <h3>پیشنهاد همین {board.period === 'week' ? 'هفته' : 'روز'}</h3>
        {proposals.map(p => <p key={p.personId + p.start}>{board.people.find(m => m.id === p.personId)?.name} • {p.role} • {spanText(p.start, p.end)}</p>)}
        {gaps.map(g => <p className={s.warn} key={g.role + g.start}>کمبود {toFaDigits(g.count)} {g.role} • {spanText(g.start, g.end)}</p>)}
        {!proposals.length && !gaps.length && <p>برای بازه‌های باقی‌مانده این دوره نیروی اضافه لازم نیست.</p>}
        {!!proposals.length && <button className={c.cBtn} data-solid data-tone="brass" disabled={disabled}
          onClick={() => change(() => acceptCoverageAction(board.days[0], board.period, since, proposals), 'شیفت‌های پیشنهادی وارد تقویم شدند.')}>
          ثبت {toFaDigits(proposals.length)} بازه پیشنهادی در تقویم
        </button>}
      </>}
      <p role="status">{message}</p>
    </div>
    </ShiftSheet>, document.body)}
  </>
}
