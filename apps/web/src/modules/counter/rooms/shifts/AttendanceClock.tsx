'use client'

import { useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { toFaDigits, toLatinDigits } from '@/lib/persian'
import type { ReceiptPointer } from '@/modules/shifts/attendance/contract'
import { overdue } from '@/modules/shifts/attendance/recordState'
import c from '../../components/counter.module.css'
import { ShiftSheet } from './ShiftSheet'
import { readClockAction, stampAttendanceAction } from './attendanceActions'
import { at, dayLabel, local, type Clock, type ClockDay } from './attendanceView'
import { onePosition, positionMessage, positionPrerequisite } from './position'
import { clock as timeLabel, offset } from './timelineLogic'
import { AttendanceEntry } from './AttendanceEntry'
import { attendanceReceiptHref } from './attendanceRoute'
import { carryCalendarContext, shiftWorkspaceHref } from './calendarContext'
import { ShiftChevron } from './ShiftChevron'
import s from './attendance.module.css'

type PunchFeedback = { message: string; followUp?: { receipt: ReceiptPointer; label: string } }
type PunchError = { message: string; issue?: 'cashier-code' }

function UpcomingShift({ part, today, personId }: { part: ClockDay['shifts'][number]; today: string; personId: number }) {
  const day = part.start.slice(0, 10)
  const endDay = part.end.slice(0, 10)
  const href = shiftWorkspaceHref(new URLSearchParams({
    day, person: String(personId), focusMinute: String(offset(day, part.start)),
  }))
  return <Link className={s.upcomingShift} href={href}>
    <span><strong>شیفت بعدی</strong>{day !== today && <small>{dayLabel(day)}</small>}</span>
    <span><b>{timeLabel(part.start)} تا {timeLabel(part.end)}</b>
      {day !== endDay && <small>{day === today ? 'پایان فردا، ' : 'پایان '}{dayLabel(endDay)}</small>}
    </span>
    <ShiftChevron direction="next" />
  </Link>
}

export function AttendanceClock({
  clock: initialClock, schedule, name, today, serverTime,
}: { clock: Clock; schedule: ClockDay; name: string; today: string; serverTime: string }) {
  const router = useRouter()
  const currentQuery = useSearchParams()
  const report = carryCalendarContext(new URLSearchParams({ view: 'month' }), currentQuery, 'clock', 'month')
  const reportHref = shiftWorkspaceHref(report)
  report.set('setup', 'location')
  const locationHref = shiftWorkspaceHref(report)
  const [observed, setObserved] = useState<Clock | null>(null)
  // An action result can be ahead of the server-rendered page.
  const later = observed?.expected
  const prior = initialClock.expected
  const clock =
    observed && later && (!prior || later.id > prior.id || (later.id === prior.id && later.revision > prior.revision))
      ? observed
      : initialClock
  const [restart, setRestart] = useState(false)
  const [stage, setStage] = useState<'location' | 'saving' | null>(null)
  const [saveTakingLong, setSaveTakingLong] = useState(false)
  const lock = useRef(false)
  const [feedback, setFeedback] = useState<PunchFeedback | null>(null)
  const feedbackLink = useRef<HTMLAnchorElement>(null)
  const [code, setCode] = useState('')
  const codeInput = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<PunchError | null>(null)
  const [missingLocation, setMissingLocation] = useState<ReturnType<typeof positionPrerequisite>>()
  const [estimatedClock, setEstimatedClock] = useState<{ source: string; time: number }>()
  const hintId = useId()
  const errorId = useId()
  const busy = stage !== null

  useEffect(() => setMissingLocation(positionPrerequisite()), [])

  useEffect(() => {
    if (stage !== 'saving') return
    const timer = window.setTimeout(() => setSaveTakingLong(true), 8000)
    return () => window.clearTimeout(timer)
  }, [stage])

  useEffect(() => {
    const baseline = performance.now()
    const initialTime = Date.parse(serverTime)
    const timer = window.setInterval(() => {
      const time = initialTime + performance.now() - baseline
      if (!local(new Date(time).toISOString()).startsWith(today)) router.refresh()
      else setEstimatedClock({ source: serverTime, time })
    }, 15000)
    const refresh = () => {
      if (document.visibilityState === 'visible') router.refresh()
    }
    document.addEventListener('visibilitychange', refresh)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [serverTime, today, router])

  useEffect(() => {
    if (!busy && !restart && feedback?.followUp) feedbackLink.current?.focus({ preventScroll: true })
  }, [busy, feedback, restart])

  useEffect(() => {
    if (!busy && error?.issue === 'cashier-code') codeInput.current?.focus({ preventScroll: true })
  }, [busy, error])

  const { shifts, afterToday, receipts, priorPending } = schedule
  const asOf = estimatedClock?.source === serverTime ? estimatedClock.time : Date.parse(serverTime)
  const now = local(new Date(asOf).toISOString())
  const needsCheckoutReview = !!clock.open && overdue(clock.open, asOf)
  const upcomingToday = shifts.find(part => part.start > now)
  const calendarHref = shiftWorkspaceHref(new URLSearchParams({ day: today, person: String(clock.meId) }))
  const receiptHref = (row: ReceiptPointer) => attendanceReceiptHref(currentQuery, row, today, { manager: clock.canManage })
  const kind = restart ? 'restart' : clock.open ? 'out' : 'in'
  const command = kind === 'restart' ? 'ثبت ورود تازه' : clock.open ? 'ثبت خروج' : 'ثبت ورود'

  function changeMode(next: boolean) {
    if (lock.current) return
    setRestart(next)
    setCode('')
    setError(null)
  }

  async function submit() {
    if (lock.current || !clock.configured || clock.readOnly || missingLocation !== null || code.length !== 6) return
    const expected = clock.expected
    const previous = kind === 'restart' ? clock.open : null
    lock.current = true
    setStage('location')
    setSaveTakingLong(false)
    setError(null)
    setFeedback(null)
    let saved = false
    let sent = false
    try {
      const position = await onePosition()
      if (!position.ok) {
        setError({ message: positionMessage[position.error] })
        return
      }
      setStage('saving')
      sent = true
      const result = await stampAttendanceAction({ kind, expected, position: position.sample, code })
      if (!result.ok) {
        setError({ message: result.error, issue: result.issue })
        if (result.issue === 'cashier-code') setCode('')
        return
      }
      saved = true
      const row = result.data
      const out = kind === 'out'
      setObserved({
        ...clock, expected: { id: row.id, revision: row.revision },
        open: out ? null : row, canRestart: !out, overdue: false,
      })
      const time = at(row.end ?? row.start)
      if (previous) {
        setFeedback({ message: 'ورود تازه ثبت شد، ' + time + '. نوبت قبلی برای بررسی مدیر فرستاده شد.',
          followUp: { receipt: previous, label: 'دیدن رسید قبلی' } })
      } else {
        const message = (out ? 'خروج' : 'ورود') + ' ثبت شد، ' + time
        setFeedback(row.status === 'pending' ? {
          message: message + ' • منتظر بررسی مدیر', followUp: { receipt: row, label: 'دیدن رسید خروج' },
        } : { message })
      }
    } catch {
      setError({ message: 'پاسخ ثبت نرسید. پیش از تلاش دوباره آخرین رسیدت را ببین.' })
    } finally {
      try {
        if (sent && !saved) {
          const fresh = await readClockAction()
          if (fresh.ok) {
            setObserved(fresh.data)
            if (fresh.data.expected?.id !== expected?.id || fresh.data.expected?.revision !== expected?.revision) {
              setRestart(false)
              setCode('')
              setError({ message: 'وضعیت حضورت تغییر کرده. آخرین رسیدت را ببین.' })
            }
          }
        }
      } catch {
        if (!saved) setError(current => current ?? { message: 'ارتباط برقرار نشد. پیش از تلاش دوباره آخرین رسیدت را ببین.' })
      } finally {
        if (saved) {
          setRestart(false)
          setCode('')
        }
        lock.current = false
        setStage(null)
        if (sent) router.refresh()
      }
    }
  }

  const slowSave = stage === 'saving' && saveTakingLong
  const helper = slowSave ? 'بررسی وضعیت ثبت طول کشید. پیش از تلاش دوباره، آخرین رسیدت را بررسی کن.'
    : stage === 'location' ? 'اگر گوشی اجازه دسترسی به مکان خواست، تأیید کن.'
    : stage === 'saving' ? 'چند لحظه صبر کن تا ساعت ثبت شود.'
      : 'اگر اعتبار کد رو به پایان است، منتظر کد تازه بمان. هنگام ثبت، گوشی موقعیتت را در کافه بررسی می‌کند.'
  const codeForm = <form className={s.punchForm} aria-label="ثبت با کد صندوق" onSubmit={event => {
    event.preventDefault()
    void submit()
  }}>
    <label>
      کد شش‌رقمی روی نمایشگر صندوق
      <input ref={codeInput} dir="ltr" inputMode="numeric" autoComplete="off" spellCheck={false}
        aria-invalid={error?.issue === 'cashier-code' || undefined}
        aria-describedby={error ? hintId + ' ' + errorId : hintId}
        value={code} readOnly={busy} onChange={event => {
          setCode(toFaDigits(toLatinDigits(event.target.value).replace(/[^0-9]/g, '').slice(0, 6)))
          setError(null)
        }} />
    </label>
    <small id={hintId} role="status">{helper}</small>
    {error && <p className={s.punchError} id={errorId} role="alert">{error.message}</p>}
    <button type="submit" className={c.cBtn} data-solid data-tone="cream" disabled={busy || code.length !== 6}>
      {stage === 'location' ? 'در حال بررسی مکان…' : stage === 'saving' ? 'در حال ثبت ساعت…' : command}
    </button>
    {slowSave && <button type="button" className={s.clockLink} onClick={() => window.location.reload()}>
      بازخوانی و بررسی رسید
    </button>}
  </form>

  return <div className={s.clockRoom}>
    <section className={s.punchCard} aria-labelledby="clock-task">
      <header className={s.punchHeader}>
        <div className={s.clockMeta}><span>{name}</span><span>{dayLabel(today)}</span></div>
        {(clock.open || (clock.configured && !clock.readOnly)) && <div className={s.presence} data-working={!!clock.open && !needsCheckoutReview}>
          {needsCheckoutReview ? 'خروج ثبت نشده' : clock.open ? 'در حال کار' : 'نوبت فعالی نداری'}
        </div>}
        <h2 id="clock-task">{clock.readOnly ? 'ثبت حضور فعلاً بسته است' : !clock.configured
          ? 'ثبت حضور هنوز فعال نیست' : missingLocation ? 'برای ثبت حضور، مکان‌یابی لازم است'
            : needsCheckoutReview ? 'خروج نوبت قبلی را مشخص کن' : clock.open ? 'پایان کار؟ خروجت را ثبت کن' : 'شروع کار؟ ورودت را ثبت کن'}</h2>
        {clock.open && <p>ساعت ورود • {at(clock.open.start)}</p>}
      </header>

      <div className={s.punchBody}>
        <div className={s.punchSuccess} data-visible={!!feedback}>
          <p role="status">{feedback?.message}</p>
          {feedback?.followUp && <Link className={s.clockLink} ref={feedbackLink} href={receiptHref(feedback.followUp.receipt)}>
            {feedback.followUp.label}
          </Link>}
        </div>
        {clock.readOnly ? <p>رسیدهای قبلی را همچنان می‌توانی ببینی.</p> : !clock.configured ? <>
          <p>{clock.canManage ? 'برای فعال شدن ثبت، محدوده محل کافه را مشخص کن.' : 'از مدیر بخواه محدوده کافه را تنظیم کند.'}</p>
          {clock.canManage && <Link className={c.cBtn} data-solid data-tone="cream" href={locationHref}>
            تنظیم محدوده کافه
          </Link>}
        </> : missingLocation === undefined ? <p role="status">در حال آماده‌سازی ثبت حضور…</p>
        : missingLocation ? <div className={s.locationBlock} role="status">
          <p>{positionMessage[missingLocation]}</p>
          <small>بعد از باز کردن صفحه در مرورگر، کد همان لحظه را از صندوق بگیر.</small>
        </div> : <>
          {needsCheckoutReview && <p className={s.warn}>از آخرین ورود بیش از ۱۶ ساعت گذشته. مدیر این نوبت را بررسی می‌کند.</p>}
          {!restart && codeForm}
          {clock.canRestart && <button type="button" className={s.clockLink} disabled={busy}
            onClick={() => changeMode(true)}>خروج قبلی را فراموش کردی؟</button>}
        </>}
      </div>
    </section>

    <div className={s.clockSummary}>
      {priorPending && priorPending.id !== feedback?.followUp?.receipt.id && <section className={s.clockLog} aria-labelledby="clock-follow-up">
        <h2 id="clock-follow-up">پیگیری نوبت قبلی</h2>
        <p>منتظر بررسی مدیر • ورود {at(priorPending.start)}</p>
        <Link className={s.clockLink} href={receiptHref(priorPending)}>دیدن رسید قبلی</Link>
      </section>}
      <section className={s.clockLog} aria-labelledby="clock-schedule">
        <h2 id="clock-schedule">برنامه امروز</h2>
        {!shifts.length ? <p>{afterToday ? 'شیفتی برای امروز ثبت نشده.' : 'شیفتی از امروز به بعد ثبت نشده.'}</p> : <ul className={s.clockShifts} role="list">
          {shifts.map(part => {
            const carriedIn = part.start.slice(0, 10) < today
            const endsTomorrow = part.end.slice(0, 10) > today
            if (part === upcomingToday) return <li key={part.shiftId + '/' + part.start}>
              <UpcomingShift part={part} today={today} personId={clock.meId} />
            </li>
            return <li key={part.shiftId + '/' + part.start}>
              <span>{timeLabel(carriedIn ? today + 'T00:00' : part.start)} تا {timeLabel(part.end)}</span>
              {carriedIn && <small>ادامه از دیروز</small>}
              {endsTomorrow && <small>پایان فردا</small>}
            </li>
          })}
        </ul>}
        {!upcomingToday && (afterToday
          ? <UpcomingShift part={afterToday} today={today} personId={clock.meId} />
          : <p>{shifts.length > 0 && 'شیفت بعدی هنوز در برنامه نیست. '}<Link className={s.clockLink} href={calendarHref}>دیدن تقویم</Link></p>)}
      </section>
      <section className={s.clockLog} aria-labelledby="clock-receipts">
        <header><h2 id="clock-receipts">رسیدهای امروز</h2><Link className={s.clockLink} href={reportHref}>کارکرد این ماه</Link></header>
        {!receipts.length ? <p>هنوز ورود یا خروجی برای امروز ثبت نشده.</p> : receipts.map(row =>
          <AttendanceEntry key={row.id} row={row} asOf={asOf} />)}
      </section>
    </div>

    <ShiftSheet open={restart} tone="night" title="ورود تازه بعد از خروج فراموش‌شده" onClose={() => changeMode(false)}>
      <p>مدیر ساعت خروج نوبت قبلی را تکمیل می‌کند. ورود تازه با ساعت همین لحظه ثبت می‌شود.</p>
      {restart && codeForm}
    </ShiftSheet>
  </div>
}
