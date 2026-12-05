'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { toFaDigits } from '@/lib/persian'
import c from '../../components/counter.module.css'
import { Sheet } from '../kit'
import { readClockAction, stampAttendanceAction } from './attendanceActions'
import type { ClockInput } from '@/modules/shifts/attendance/contract'
import { at, dayLabel, elapsed, local, status, verdict, type Clock, type Person } from './attendanceView'
import { onePosition } from './position'
import { duration } from './timelineLogic'
import { AttendanceEntry } from './AttendanceEntry'
import s from './attendance.module.css'

export function AttendanceClock({
  clock: initialClock,
  person,
  today,
  serverTime,
}: {
  clock: Clock
  person: Person
  today: string
  serverTime: string
}) {
  const router = useRouter()
  const [observed, setObserved] = useState<Clock | null>(null)
  // The refresh can arrive after the sheet closes, especially for two consecutive open shifts.
  // A newer action response is authoritative until the server-rendered clock catches up.
  const later = observed?.expected
  const prior = initialClock.expected
  const clock =
    observed && later && (!prior || later.id > prior.id || (later.id === prior.id && later.revision > prior.revision))
      ? observed
      : initialClock
  const [intent, setIntent] = useState<Pick<ClockInput, 'kind' | 'expected'> | null>(null)
  const [stage, setStage] = useState<'location' | 'saving' | null>(null)
  const busy = stage !== null
  const lock = useRef(false)
  const [feedback, setFeedback] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [face, setFace] = useState(local(serverTime))
  useEffect(() => {
    const baseline = performance.now()
    function tick() {
      const time = local(new Date(Date.parse(serverTime) + performance.now() - baseline).toISOString())
      setFace(time)
      if (!time.startsWith(today)) router.refresh()
    }
    tick()
    const timer = window.setInterval(tick, 15000)
    const refresh = () => {
      if (document.visibilityState === 'visible') router.refresh()
    }
    document.addEventListener('visibilitychange', refresh)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [serverTime, today, router])
  const daily = person.daily.at(-1)!
  const receipts = person.entries
    .filter((e) => local(e.start).startsWith(today) || (e.end && local(e.end).startsWith(today)))
    .reverse()
  function choose(kind: ClockInput['kind']) {
    setError('')
    setFeedback('')
    setCode('')
    setIntent({ kind, expected: clock.expected })
  }
  async function submit() {
    if (!intent || lock.current) return
    lock.current = true
    setStage('location')
    setError('')
    let saved = false
    try {
      const position = await onePosition()
      setStage('saving')
      const result = await stampAttendanceAction({ ...intent, position, code })
      if (!result.ok) {
        setError(result.error)
        return
      }
      saved = true
      const row = result.data
      const out = intent.kind === 'out'
      setFeedback(
        (out ? 'خروج' : 'ورود') +
          ' ثبت شد • ' +
          at(out ? row.end! : row.start) +
          ' • ' +
          verdict[(out ? row.departure : row.arrival)!] +
          ' • ' +
          status[row.status],
      )
    } catch {
      setError('پاسخ ثبت نرسید. رسیدها را بررسی کن.')
    } finally {
      try {
        const fresh = await readClockAction()
        if (fresh.ok) {
          setObserved(fresh.data)
          if (!saved && (fresh.data.expected?.id !== intent.expected?.id || fresh.data.expected?.revision !== intent.expected?.revision)) {
            setIntent(null)
            setError('وضعیت کارت عوض شده است. آخرین رسید را بررسی کن.')
          }
        }
      } catch {
        if (!saved) setError('ارتباط برقرار نشد. قبل از تلاش دوباره، آخرین رسید را بررسی کن.')
      } finally {
        if (saved) setIntent(null)
        lock.current = false
        setStage(null)
        router.refresh()
      }
    }
  }
  return (
    <div className={s.desk}>
      <div className={s.grid}>
        <section className={s.ticket}>
          <header>
            <b>
              <i className={s.mark} aria-hidden="true">
                {person.name.slice(0, 1)}
              </i>
              کارت حضور {person.name}
            </b>
            <span>{dayLabel(today)}</span>
          </header>
          <div className={s.body}>
            <div className={s.clockHead}>
              <div><span className={s.clockLabel}>وضعیت حضور</span>
                <h2 className={s.clockState}>{clock.open ? 'در حال کار' : clock.readOnly ? 'ثبت حضور بسته است' : !clock.configured ? 'محل کافه تنظیم نشده' : 'آماده ثبت ورود'}</h2></div>
              <div className={s.dial}><b dir="ltr">{toFaDigits(face.slice(11))}</b><span>ساعت تهران</span></div>
            </div>
            {daily.shifts.length > 0 && <div className={s.shiftToday}><b>شروع شیفت‌های امروز</b>
              {daily.shifts.map(part=><span key={part.start}>{toFaDigits(part.start.slice(11))} تا {toFaDigits(part.end.slice(11))}{part.end.slice(0,10)!==today && ' روز بعد'}</span>)}
            </div>}
            {clock.open && <p>آخرین ورود • {at(clock.open.start)}</p>}
            <div className={s.pair}>
              <div>کارکرد تأییدشده امروز<b>{elapsed(daily.workedMs)}</b></div>
              <div>موظفی امروز<b>{daily.targetMinutes === null ? 'تعیین نشده' : duration(daily.targetMinutes)}</b></div>
            </div>
          </div>
          <footer>
            {clock.readOnly ? <p>دفتر فقط خواندنی است.</p> : !clock.configured ? <>
              <p>{clock.canManage ? 'برای شروع ثبت ورود و خروج، محدوده کافه را مشخص کن.' : 'مدیر باید محدوده کافه را مشخص کند تا ثبت حضور باز شود.'}</p>
              {clock.canManage && <Link className={c.cBtn} data-solid data-tone="cream" href="/counter/shifts?view=month&setup=location">تنظیم محدوده کافه</Link>}
            </> : <>
              <p>کد روی صندوق را آماده کن و به گوشی اجازه دسترسی به مکان بده.</p>
              <button className={c.cBtn} data-solid data-tone="cream" disabled={busy} onClick={() => choose(clock.open ? 'out' : 'in')}>
                {clock.open ? 'ثبت خروج' : 'ثبت ورود'}
              </button>
              {clock.canRestart && <button onClick={() => choose('restart')}>خروج یادم رفت</button>}
            </>}
          </footer>
        </section>
        <section className={s.panel}>
          <h2>رسیدهای امروز</h2>
          {clock.overdue && <p className={s.warn}>از ورودت بیش از ۱۶ ساعت گذشته است. نوبت به بررسی مدیر نیاز دارد.</p>}
          <p className={s.message} role="status">{feedback}</p>
          {error && !intent && <p role="alert">{error}</p>}
          {!receipts.length && <p>اولین ثبت امروزت اینجا می‌آید.</p>}
          {receipts.map((row) => (
            <AttendanceEntry key={row.id} row={row} />
          ))}
        </section>
      </div>

      <Sheet
        open={!!intent}
        tone="night"
        title={
          intent?.kind === 'restart'
            ? 'شروع بعد از خروج جامانده'
            : intent?.kind === 'out'
              ? 'ثبت خروج من'
              : 'ثبت ورود من'
        }
        onClose={() => {
          if (!lock.current) setIntent(null)
        }}
      >
        <form className={s.form} onSubmit={e => {e.preventDefault(); void submit()}}>
          {intent?.kind === 'restart' && (
            <p>نوبت قبلی با ساعت خروج نامعلوم برای بررسی مدیر می‌ماند. یک ورود تازه با ساعت سرور ثبت می‌شود.</p>
          )}
          <p>
            {clock.configured
              ? 'با اجازه تو، مکان فقط همین یک بار بررسی می‌شود. فقط نتیجه محدوده در رسید می‌ماند.'
              : 'محل کافه هنوز تنظیم نشده است. از مدیر بخواه محدوده ثبت حضور را تعیین کند.'}
          </p>
          <label>کد شش‌رقمی روی نمایشگر صندوق
            <input dir="ltr" inputMode="numeric" autoComplete="off" maxLength={6} required pattern="[0-9۰-۹٠-٩]{6}" value={code}
              onChange={e => {setCode(e.target.value); setError('')}} />
          </label>
          {error && <p role="alert">{error}</p>}
          <button type="submit" className={c.cBtn} data-solid data-tone="brass" disabled={busy || !clock.configured || !/^[0-9۰-۹٠-٩]{6}$/.test(code)}>
            {busy ? (stage === 'location' ? 'در حال بررسی مکان…' : 'در حال ثبت ساعت…') : 'اجازه مکان و ثبت ساعت'}
          </button>

        </form>
      </Sheet>
    </div>
  )
}
