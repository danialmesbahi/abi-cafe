'use client'

import { useId, useRef, useState, useTransition } from 'react'
import { createPortal } from 'react-dom'
import { useRouter } from 'next/navigation'
import { toFaDigits, toLatinDigits } from '@/lib/persian'
import { coveragePlan } from '@/modules/shifts/coverage'
import c from '../../components/counter.module.css'
import { Dropdown } from '../menu/Dropdown'
import { ShiftSheet } from './ShiftSheet'
import { ClockField } from './ClockField'
import { acceptCoverageAction, coverageNeedAction, readCoverageAction } from './actions'
import { weekdays } from './attendanceView'
import { dateLabel, spanLabel } from './timelineLogic'
import s from './planningDesk.module.css'

type Response = Awaited<ReturnType<typeof readCoverageAction>>
type Message = { text: string; error: boolean }

export function CoverageDesk({ day, readOnly }: { day: string; readOnly: boolean }) {
  const router = useRouter()
  const formId = useId()
  const roleHintId = formId + '-role'
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState<'needs' | 'plan'>('plan')
  const [message, setMessage] = useState<Message | null>(null)
  const readId = useRef(0)
  const [reading, setReading] = useState(false)
  const [response, setResponse] = useState<Response | null>(null)
  const [busy, transition] = useTransition()
  const [roleChoice, setRoleChoice] = useState('')
  const [otherRole, setOtherRole] = useState('')
  const [count, setCount] = useState('1')
  const [from, setFrom] = useState('')
  const [until, setUntil] = useState('')
  const [mask, setMask] = useState(127)
  const [remove, setRemove] = useState<number | null>(null)
  const snapshot = response?.ok ? response.data : null
  const board = snapshot?.board
  const needs = board?.needs ?? []
  const roleCounts = new Map<string, number>()
  for (const person of board?.people ?? []) {
    const title = person.title?.trim()
    if (title) roleCounts.set(title, (roleCounts.get(title) ?? 0) + 1)
  }
  const roles = [...new Set([...roleCounts.keys(), ...needs.map(need => need.role)])]
  const customRole = !roles.length || roleChoice === 'other'
  const role = customRole ? otherRole.trim() : roleChoice.slice('title:'.length)
  const roleCount = roleCounts.get(role) ?? 0
  const { proposals, gaps } = snapshot ? coveragePlan(snapshot.board, snapshot.since) : { proposals: [], gaps: [] }
  const disabled = readOnly || busy || reading
  const sameHour = !!from && from === until
  const invalid = !mask || !role.trim() || !from || !until || sameHour || !Number.isInteger(Number(count)) || Number(count) < 1 || Number(count) > 99

  async function load() {
    const id = ++readId.current
    setReading(true)
    try {
      const result = await readCoverageAction(day)
      if (id === readId.current) setResponse(result)
      return id === readId.current ? result : null
    } catch {
      const error = { ok: false as const, error: 'دریافت چیدمان ممکن نشد. دوباره تلاش کن.' }
      if (id === readId.current) setResponse(error)
      return error
    } finally {
      if (id === readId.current) setReading(false)
    }
  }

  function change(action: () => ReturnType<typeof coverageNeedAction>, notice: string, onSaved?: () => void) {
    if (disabled) return
    setMessage(null)
    transition(async () => {
      try {
        const result = await action()
        setMessage({ text: result.ok ? notice : result.error, error: !result.ok })
        if (result.ok) {
          onSaved?.()
          router.refresh()
        }
        await load()
      } catch {
        setMessage({ text: 'پاسخ ثبت نرسید. پیشنهاد روز را دوباره بررسی کن.', error: true })
        await load()
      }
    })
  }

  function start() {
    setTab('plan')
    setResponse(null)
    setMessage(null)
    setRemove(null)
    setOpen(true)
    void load().then(result => {
      if (result?.ok && !result.data.board.needs?.length && !readOnly) setTab('needs')
    })
  }

  const footer = snapshot && !readOnly && (tab === 'needs'
    ? <button className={c.cBtn + ' ' + s.primary} form={formId} type="submit" data-tone="cream" data-solid disabled={invalid || disabled}>
      ذخیره نیاز این بازه
    </button>
    : proposals.length > 0 && <button type="button" className={c.cBtn + ' ' + s.primary} data-solid data-tone="cream" disabled={disabled}
      onClick={() => change(() => acceptCoverageAction(day, 'day', snapshot.since, proposals), 'شیفت‌های پیشنهادی وارد تقویم شدند.')}>
      ثبت {toFaDigits(proposals.length)} بازه پیشنهادی در تقویم
    </button>)

  return <>
    <button type="button" className={c.cBtn} onClick={start}>پیشنهاد چیدمان</button>
    {open && createPortal(<ShiftSheet open onClose={() => {
      if (busy) return
      readId.current++
      setOpen(false)
    }} title="پیشنهاد چیدمان" tone="night" footer={footer}
      bar={<div className={s.tabs} role="group" aria-label="بخش‌های چیدمان">
        <button type="button" disabled={reading || busy} aria-pressed={tab === 'plan'} onClick={() => setTab('plan')}>پیشنهادها</button>
        <button type="button" disabled={reading || busy} aria-pressed={tab === 'needs'} onClick={() => setTab('needs')}>نیروی لازم</button>
      </div>}>
      <div className={s.desk}>
        {message && <p className={s.message} role={message.error ? 'alert' : 'status'}>{message.text}</p>}
        {!snapshot && reading && <p role="status" className={s.empty}>در حال دریافت برنامه…</p>}
        {response && !response.ok && <div className={s.empty}>
          <p role="alert">{response.error}</p>
          <button type="button" className={c.cBtn} disabled={reading} onClick={() => void load()}>دریافت دوباره</button>
        </div>}
        {snapshot && tab === 'needs' && <>
          {!readOnly && <form id={formId} className={s.card + ' ' + s.needForm} onSubmit={event => {
            event.preventDefault()
            if (invalid || disabled) return
            change(() => coverageNeedAction({ role, count: Number(count), from, until, weekdays: mask }),
              'نیروی لازم ثبت شد.', () => {
                setRoleChoice('')
                setOtherRole('')
                setTab('plan')
              })
          }}>
            <fieldset disabled={disabled}>
              <legend>نیروی لازم در هر بازه</legend>
              <div className={s.needFields}>
                <div className={s.roleFields}>
                  {roles.length > 0 && <div className={s.roleSelect}>
                    <span className={s.roleCaption}>عنوان کاری</span>
                    <Dropdown label="عنوان کاری" value={roleChoice} onChange={setRoleChoice}
                      all="انتخاب کن" describedBy={roleHintId}
                      options={[...roles.map(title => ({ k: 'title:' + title, label: title })),
                        { k: 'other', label: 'عنوان دیگری وارد کن' }]} />
                  </div>}
                  {customRole && <label>{roles.length ? 'نام عنوان دیگر' : 'عنوان کاری'}
                    <input value={otherRole} onChange={event => setOtherRole(event.target.value)}
                      maxLength={60} placeholder="مثلاً باریستا" aria-describedby={roleHintId} required />
                  </label>}
                </div>
                <label>تعداد نفرات<input name="count" inputMode="numeric" value={toFaDigits(count)}
                  onChange={event => setCount(toLatinDigits(event.target.value).replace(/[^0-9]/g, '').slice(0, 2))} required /></label>
                <p id={roleHintId} className={role && !roleCount ? s.needWarning : s.muted}>
                  {!role ? 'پیشنهادها بر اساس عنوان کاری همکارها در اتاق کارکنان ساخته می‌شوند.' : roleCount
                    ? 'همکارهای دارای این عنوان در فهرست کارکنان • ' + toFaDigits(roleCount) + ' نفر'
                    : 'همکاری با این عنوان ثبت نشده است. این نیاز در چیدمان به‌صورت کمبود نیرو دیده می‌شود.'}
                </p>
              </div>
              <div className={s.timeFields}>
                <ClockField label="از ساعت" placeholder="۰۸:۰۰" value={from} onChange={setFrom} />
                <ClockField label="تا ساعت" placeholder="۱۴:۰۰" value={until} onChange={setUntil} />
              </div>
              <p className={s.muted}>{sameHour ? 'ساعت آغاز و پایان باید متفاوت باشند.'
                : from && until && until < from ? 'پایان این بازه در روز بعد است.'
                : 'مثلاً ۸ برای ۰۸:۰۰ یا ۸۳۰ برای ۰۸:۳۰'}</p>
              <fieldset className={s.weekdays}>
                <legend>تکرار در روزهای هفته</legend>
                <div>{weekdays.map((name, index) => <label key={name}>
                  <input type="checkbox" checked={Boolean(mask & (1 << index))} onChange={() => setMask(mask ^ (1 << index))} />
                  <span>{name}</span>
                </label>)}</div>
                {!mask && <p className={s.needWarning}>حداقل یک روز را انتخاب کن.</p>}
              </fieldset>
            </fieldset>
          </form>}
          {needs.length > 0 && <section className={s.list} aria-label="نیازهای ثبت‌شده">
            <h3>نیازهای ثبت‌شده</h3>
            {needs.map(need => <article key={need.id} className={s.card}>
              <div className={s.head}>
                <b><bdi>{need.role}</bdi> • {toFaDigits(need.count)} نفر</b>
                {!readOnly && remove !== need.id && <button type="button" className={c.cBtn} disabled={disabled}
                  onClick={() => setRemove(need.id)}>برداشتن</button>}
              </div>
              <p className={s.when}>{toFaDigits(need.from)} تا {toFaDigits(need.until)}{need.until < need.from && ' روز بعد'}</p>
              <p className={s.muted}>{need.weekdays === 127 ? 'هر روز' : weekdays.filter((_, index) => need.weekdays & (1 << index)).join('، ')}</p>
              {!roleCounts.has(need.role) && <p className={s.needWarning}>همکاری با این عنوان ثبت نشده است.</p>}
              {remove === need.id && <div className={s.decision}>
                <p>این نیاز از روزهای تکرار برداشته می‌شود.</p>
                <div className={s.actions}>
                  <button type="button" className={c.cBtn} disabled={disabled} onClick={() => {
                    change(() => coverageNeedAction(need.id), 'نیاز برداشته شد.')
                    setRemove(null)
                  }}>تأیید برداشتن</button>
                  <button type="button" className={c.cBtn} onClick={() => setRemove(null)}>لغو</button>
                </div>
              </div>}
            </article>)}
          </section>}
          {readOnly && needs.length === 0 && <p className={s.empty}>نیازی ثبت نشده است.</p>}
        </>}
        {snapshot && tab === 'plan' && <>
          <header className={s.planHead}>
            <h3>{dateLabel(day)}</h3>
            <p>{day < snapshot.since.slice(0, 10) ? 'این روز گذشته است.' : 'پیشنهاد برای همین روز و بر اساس برنامه و عدم حضور همکاران است.'}</p>
          </header>
          {!!proposals.length && <section className={s.list} aria-label="شیفت‌های پیشنهادی">
            <h3>شیفت‌های پیشنهادی <small>{toFaDigits(proposals.length)} بازه</small></h3>
            {proposals.map(item => <article className={s.result} key={item.personId + item.start}>
              <strong><bdi>{board?.people.find(person => person.id === item.personId)?.name}</bdi></strong>
              <span>{item.role}</span>
              <b>{spanLabel(item)}</b>
            </article>)}
          </section>}
          {!!gaps.length && <section className={s.list} aria-label="بازه‌های بدون نیروی کافی">
            <h3>بازه‌های بدون نیروی کافی</h3>
            {gaps.map(gap => <article className={s.result} data-gap key={gap.role + gap.start}>
              <strong>کمبود {toFaDigits(gap.count)} {gap.role}</strong><b>{spanLabel(gap)}</b>
            </article>)}
          </section>}
          {!proposals.length && !gaps.length && <div className={s.empty}>
            <p>{needs.length ? 'شیفت تازه‌ای برای این روز پیشنهاد نشده است.' : 'برای دیدن پیشنهاد، نقش، تعداد و ساعت نیروی لازم را مشخص کن.'}</p>
            {!needs.length && !readOnly && <button type="button" className={c.cBtn} onClick={() => setTab('needs')}>تعریف نیروی لازم</button>}
          </div>}
        </>}
      </div>
    </ShiftSheet>, document.body)}
  </>
}
