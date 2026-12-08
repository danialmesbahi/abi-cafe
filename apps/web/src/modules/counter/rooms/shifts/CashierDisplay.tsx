'use client'
import { useEffect, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import { readCashierCodeAction } from './attendanceActions'
import { KeyGlyph } from '../../components/KeyArt'
import c from '../../components/counter.module.css'
import { cashierDisplayDeadline, CASHIER_ROLLOVER_WARNING_SECONDS } from './cashierTiming'
import s from './attendance.module.css'

type Display = { status: 'loading' | 'renewing' } | { status: 'ready'; code: string; seconds: number }
  | { status: 'error'; message: string; stalled?: boolean }

export function CashierDisplay() {
  const [display, setDisplay] = useState<Display>({ status: 'loading' })
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    let active = true
    let expires = 0
    let code = ''
    let busy = false
    let requestedAt = 0
    let retryAt = 0
    let visibility = 0

    function show(now: number) {
      const seconds = Math.ceil((expires - now) / 1000)
      const digits = code
      setDisplay(current => current.status === 'ready' && current.code === digits && current.seconds === seconds
        ? current : { status: 'ready', code: digits, seconds })
    }
    async function tick() {
      if (!active || document.hidden) return
      const now = performance.now()
      if (now < expires) {
        show(now)
        return
      }
      if (code) {
        code = ''
        setDisplay({ status: 'renewing' })
      }
      if (busy) {
        if (now - requestedAt > 7000) {
          setDisplay(current => current.status === 'error' && current.stalled ? current : {
            status: 'error', stalled: true, message: 'دریافت کد طول کشید. اتصال اینترنت دستگاه را بررسی کن.',
          })
        }
        return
      }
      if (now < retryAt) return
      busy = true
      requestedAt = now
      const requesting = visibility
      let delay = 250
      try {
        const result = await readCashierCodeAction()
        if (!active || requesting !== visibility) return
        if (!result.ok) {
          delay = 3000
          setDisplay({ status: 'error', message: result.error })
          return
        }
        const receivedAt = performance.now()
        const deadline = cashierDisplayDeadline(now, result.data)
        if (deadline <= receivedAt) {
          setDisplay({ status: 'renewing' })
          return
        }
        expires = deadline
        code = result.data.code
        show(receivedAt)
      } catch {
        if (active && requesting === visibility) {
          delay = 3000
          setDisplay({ status: 'error', message: 'کد صندوق دریافت نشد. اتصال اینترنت دستگاه را بررسی کن.' })
        }
      } finally {
        busy = false
        retryAt = performance.now() + delay
      }
    }
    function resetAfterHiding() {
      visibility += 1
      expires = 0
      code = ''
      retryAt = 0
      setDisplay({ status: 'renewing' })
      if (!document.hidden) void tick()
    }
    function restoreFromCache(event: PageTransitionEvent) {
      if (event.persisted) resetAfterHiding()
    }
    void tick()
    const timer = window.setInterval(tick, 250)
    document.addEventListener('visibilitychange', resetAfterHiding)
    window.addEventListener('pageshow', restoreFromCache)
    return () => {
      active = false
      clearInterval(timer)
      document.removeEventListener('visibilitychange', resetAfterHiding)
      window.removeEventListener('pageshow', restoreFromCache)
    }
  }, [retry])

  const nearRollover = display.status === 'ready' && display.seconds <= CASHIER_ROLLOVER_WARNING_SECONDS
  return <section className={s.ticket + ' ' + s.terminal} aria-label="نمایشگر صندوق">
    <header><KeyGlyph name="clock-code" size={22} /><b>کد ثبت ورود و خروج</b></header>
    <div className={s.body}>
      <div className={s.cashierFace}>{display.status === 'ready'
        ? <strong className={s.cashierDigits} dir="ltr"><span>{toFaDigits(display.code.slice(0,3))}</span><span>{toFaDigits(display.code.slice(3))}</span></strong>
        : <p role="status">{display.status === 'error' ? display.message :
          display.status === 'renewing' ? 'در حال دریافت کد تازه…' : 'در حال دریافت کد…'}</p>}
      </div>
      <div className={s.cashierValidity}>
        {display.status === 'ready' && <>
          <p>اعتبار • {toFaDigits(display.seconds)} ثانیه</p>
          <progress className={s.codeTimer} max={60} value={display.seconds} aria-label="اعتبار باقی‌مانده کد" />
        </>}
      </div>
      <div className={s.cashierHint}>
        {nearRollover && <p className={s.warn} role="status">اگر هنوز کد را وارد نکردی، منتظر کد تازه بمان.</p>}
        {display.status === 'error' && <button type="button" className={c.cBtn} onClick={() => {
          if (display.stalled) {
            window.location.reload()
            return
          }
          setDisplay({ status: 'loading' })
          setRetry(count => count + 1)
        }}>تلاش دوباره</button>}
      </div>
    </div>
    <footer>کد را در بخش «ورود و خروج» حساب خودت وارد کن.</footer>
  </section>
}
