'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { toFaDigits } from '@/lib/persian'
import { Sheet } from '../kit'
import { readClockAction, stampAttendanceAction } from './attendanceActions'
import type { ClockInput, PositionSample } from '@/modules/shifts/attendance/contract'
import { at, dayLabel, elapsed, local, status, verdict, type Clock, type Person } from './attendanceView'
import { duration } from './timelineLogic'
import { AttendanceEntry } from './AttendanceEntry'
import s from './attendance.module.css'

async function onePosition(): Promise<PositionSample> {
  if (!navigator.geolocation) return null
  return new Promise((resolve) => {
    // A browser can leave the permission prompt open before its own timeout starts.
    const timer = window.setTimeout(() => resolve(null), 8500)
    function finish(value: PositionSample) {
      window.clearTimeout(timer)
      resolve(value)
    }
    try {
      navigator.geolocation.getCurrentPosition(
        ({ coords }) =>
          finish({
            latitude: coords.latitude,
            longitude: coords.longitude,
            accuracy: coords.accuracy,
          }),
        () => finish(null),
        { enableHighAccuracy: true, maximumAge: 0, timeout: 8000 },
      )
    } catch {
      finish(null)
    }
  })
}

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
  const [busy, setBusy] = useState(false)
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
    setCode('')
    setIntent({ kind, expected: clock.expected })
  }
  async function submit() {
    if (!intent || lock.current) return
    lock.current = true
    setBusy(true)
    try {
      const position = await onePosition()
      const result = await stampAttendanceAction({ ...intent, position, code })
      if (!result.ok) {
        setError(result.error)
        return
      }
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
        if (fresh.ok) setObserved(fresh.data)
      } catch {
        setError('وضعیت تازه ساعت در دسترس نیست. رسیدها را دوباره بررسی کن.')
      } finally {
        setIntent(null)
        lock.current = false
        setBusy(false)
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
            <p>{clock.open ? 'آخرین ورود • ' + at(clock.open.start) : 'ساعت ثبت به وقت تهران'}</p>
            <h2>{clock.open ? 'در حال کار' : receipts.length ? 'آماده نوبت بعد' : 'آماده ورود'}</h2>
            <p>کارکرد تأییدشده امروز • {elapsed(daily.workedMs)}</p>
            <p>موظفی امروز • {daily.targetMinutes === null ? 'تعیین نشده' : duration(daily.targetMinutes)}</p>
          </div>
          <footer>
            <span className={s.clockFace}>
              ساعت سرور<b dir="ltr">{toFaDigits(face.slice(11))}</b>
            </span>
            {clock.readOnly ? (
              <p>دفتر فقط خواندنی است.</p>
            ) : (
              <>
                <button className={s.punch} disabled={busy} onClick={() => choose(clock.open ? 'out' : 'in')}>
                  {clock.open ? 'ثبت خروج' : 'ثبت ورود'}
                </button>
                {clock.canRestart && <button onClick={() => choose('restart')}>خروج یادم رفت</button>}
              </>
            )}
          </footer>
        </section>
        <section className={s.panel}>
          <h2>رسیدهای امروز</h2>
          {clock.overdue && <p className={s.warn}>از ورودت بیش از ۱۶ ساعت گذشته است. نوبت به بررسی مدیر نیاز دارد.</p>}
          {!receipts.length && <p>اولین ثبت امروزت اینجا می‌آید.</p>}
          {receipts.map((row) => (
            <AttendanceEntry key={row.id} row={row} />
          ))}
        </section>
      </div>
      <p role="status">{feedback}</p>
      {error && <p role="alert">{error}</p>}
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
        <div className={s.form}>
          {intent?.kind === 'restart' && (
            <p>نوبت قبلی با ساعت خروج نامعلوم برای بررسی مدیر می‌ماند. یک ورود تازه با ساعت سرور ثبت می‌شود.</p>
          )}
          <p>
            {clock.configured
              ? 'با اجازه تو، مکان فقط همین یک بار بررسی می‌شود. فقط نتیجه محدوده در رسید می‌ماند.'
              : 'محل کافه هنوز تنظیم نشده است. از مدیر بخواه محدوده ثبت حضور را تعیین کند.'}
          </p>
          <label>کد شش‌رقمی روی نمایشگر صندوق
            <input dir="ltr" inputMode="numeric" autoComplete="off" maxLength={6} value={code}
              onChange={e => setCode(e.target.value)} />
          </label>
          <button className={s.primary} disabled={busy || !clock.configured || !/^[0-9۰-۹٠-٩]{6}$/.test(code)} onClick={() => void submit()}>
            {busy ? 'در حال ثبت…' : 'اجازه مکان و ثبت ساعت'}
          </button>

        </div>
      </Sheet>
    </div>
  )
}
