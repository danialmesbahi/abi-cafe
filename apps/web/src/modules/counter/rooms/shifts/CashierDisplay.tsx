'use client'
import { useEffect, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import { readCashierCodeAction } from './attendanceActions'
import { KeyGlyph } from '../../components/KeyArt'
import s from './attendance.module.css'

export function CashierDisplay() {
  const [code, setCode] = useState('')
  const [seconds, setSeconds] = useState(0)
  const [message, setMessage] = useState('در حال دریافت کد…')
  useEffect(() => {
    let active = true, expires = 0, busy = false, retryAt = 0
    async function tick() {
      if (!active || document.hidden) return
      const now = Date.now()
      setSeconds(Math.max(0, Math.ceil((expires - now) / 1000)))
      if (now < expires) return
      setCode('')
      if (busy || now < retryAt) return
      busy = true
      try {
        const result = await readCashierCodeAction()
        if (!active) return
        if (result.ok && result.data.expires > Date.now()) {
          expires = result.data.expires
          setSeconds(Math.ceil((expires - Date.now()) / 1000))
          setCode(result.data.code)
        } else setMessage(result.ok ? 'ساعت دستگاه را بررسی کن.' : result.error)
      } catch { if (active) setMessage('ارتباط با صندوق قطع است.') }
      finally { busy = false; retryAt = Date.now() + 2000 }
    }
    void tick()
    const timer = window.setInterval(tick, 500)
    document.addEventListener('visibilitychange', tick)
    return () => { active = false; clearInterval(timer); document.removeEventListener('visibilitychange', tick) }
  }, [])
  return <section className={s.ticket + ' ' + s.terminal} aria-label="نمایشگر صندوق">
    <header><KeyGlyph name="clock-code" size={22} /><b>کد حضور این دقیقه</b></header>
    <div className={s.body}>{code ? <><strong className={s.cashierDigits} dir="ltr"><span>{toFaDigits(code.slice(0,3))}</span><span>{toFaDigits(code.slice(3))}</span></strong>
      <p>اعتبار • {toFaDigits(seconds)} ثانیه</p><progress className={s.codeTimer} max={60} value={seconds} aria-label="اعتبار باقی‌مانده کد" /></> : <p role="status">{message}</p>}</div>
    <footer>هر همکار این کد را در «ثبت حضور من» وارد می‌کند. کد هر دقیقه عوض می‌شود.</footer>
  </section>
}
