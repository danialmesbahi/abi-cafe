'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { OTP_LENGTH, maskMobile, normalizeMobile, normalizeOtp, type MemberView } from '@abi/contracts/members'
import { toFaDigits } from '@/lib/persian'
import type { MemberCard } from '../card'
import { CardFront } from './CardFront'
import { announceCard } from './cardHint'
import { ProfileForm } from './ProfileForm'
import { ProfileHome, type TabId } from './ProfileHome'
import s from './profile.module.css'

/** «کارت من»: signing in (number, code, a name) until there is a card, and the profile after that. */
export function MyCard({ initial, card, startTab }: { initial: MemberView | null; card: MemberCard | null; startTab: TabId | null }) {
  const [member, setMember] = useState<MemberView | null>(initial)
  // an old card signing in on a new phone goes straight home, and is told so
  const [welcome, setWelcome] = useState(false)
  const turn = !member ? 'in' : !member.name ? 'name' : 'home'
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [turn])
  const done = (m: MemberView | null) => {
    setMember(m)
    announceCard()
  }
  if (!member)
    return (
      <SignIn
        onIn={(m) => {
          setWelcome(Boolean(m.name))
          done(m)
        }}
      />
    )
  if (!member.name)
    return (
      <Step at={2} title="اسمت روی کارت">
        <p className={s.fine}>این اسم و این چهره زیر صداهایت و سر میز بازی دیده می‌شود.</p>
        <ProfileForm member={member} onDone={done} />
      </Step>
    )
  return <ProfileHome member={member} initial={card} startTab={startTab} welcome={welcome} onSaved={done} onOut={() => done(null)} />
}

const STEPS = ['شماره', 'کد', 'اسم']

/** Signing in is one sheet: three named steps, and beside it on a wide screen what the card is. */
function Step({ at, title, children }: { at: 0 | 1 | 2; title: string; children: React.ReactNode }) {
  return (
    <div className={s.signin}>
      <div className={s.signinSheet}>
        <header className={s.signinHead}>
          <span className="kicker">کارت آبی</span>
          <h1 className={`display ${s.title}`}>{title}</h1>
          <ol className={s.steps} aria-label={`مرحله ${toFaDigits(at + 1)} از ۳`}>
            {STEPS.map((name, i) => (
              <li key={name} data-on={i === at || undefined} data-done={i < at || undefined} aria-current={i === at ? 'step' : undefined}>
                <i aria-hidden="true">{i < at ? '✓' : toFaDigits(i + 1)}</i>
                <span>{name}</span>
              </li>
            ))}
          </ol>
        </header>
        <div className={s.card}>{children}</div>
      </div>
      <aside className={s.signinSide} aria-label="کارت آبی چیست">
        <CardFront tier={0} name="اسم تو" no={null} seat={null} seats={0} sizes="440px" />
        <ol className={s.teach}>
          <li>
            <i className={`display ${s.teachNo}`} aria-hidden="true">۱</i>
            <span className={s.rowText}>
              <b>کد را سر صندوق نشان بده</b>
              <small>کد کارتت همیشه همان است.</small>
            </span>
          </li>
          <li>
            <i className={`display ${s.teachNo}`} aria-hidden="true">۲</i>
            <span className={s.rowText}>
              <b>امتیاز بگیر</b>
              <small>با هر خرید، مهر می‌خورد.</small>
            </span>
          </li>
          <li>
            <i className={`display ${s.teachNo}`} aria-hidden="true">۳</i>
            <span className={s.rowText}>
              <b>کارتت بالا می‌رود</b>
              <small>از موج تا نهنگ.</small>
            </span>
          </li>
        </ol>
      </aside>
    </div>
  )
}

const ERRORS: Record<string, string> = {
  phone: 'این شماره موبایل ایران نیست. مثل ۰۹۱۲۳۴۵۶۷۸۹ بنویس.',
  daily: 'امروز به اندازه کافی کد فرستادیم. فردا دوباره امتحان کن.',
  rate_limited: 'کمی صبر کن و دوباره امتحان کن.',
  off: 'کارت آبی هنوز باز نشده.',
  expired: 'وقت این کد تمام شد. یک کد تازه بگیر.',
  spent: 'این کد چند بار اشتباه زده شد. یک کد تازه بگیر.',
  blocked: 'این کارت بسته شده. اگر فکر می‌کنی اشتباهی شده، به صندوق کافه بگو.',
  network: 'به اینترنت وصل نشدیم. دوباره امتحان کن.',
}

async function post<T>(url: string, body: unknown): Promise<{ ok: boolean; status: number; body: T }> {
  const res = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
  return { ok: res.ok, status: res.status, body: (await res.json().catch(() => ({}))) as T }
}

function ErrorLine({ text }: { text: string | null }) {
  return (
    <div id="card-error" role="alert">
      {text && <p className="notice notice--error">{text}</p>}
    </div>
  )
}

function SignIn({ onIn }: { onIn: (m: MemberView) => void }) {
  const [step, setStep] = useState<'phone' | 'code'>('phone')
  const [phone, setPhone] = useState('')
  const [mobile, setMobile] = useState<string | null>(null)
  const [code, setCode] = useState('')
  const [devCode, setDevCode] = useState<string | null>(null)
  const [resendAt, setResendAt] = useState(0)
  const [now, setNow] = useState(() => Date.now())
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const token = useRef<string>('')
  const codeInput = useRef<HTMLInputElement>(null)
  const checking = useRef(false)
  const queued = useRef<string | null>(null)

  useEffect(() => {
    fetch('/api/public/token?for=member')
      .then((r) => r.json())
      .then((b: { token?: string }) => void (token.current = b.token ?? ''))
      .catch(() => undefined)
  }, [])
  useEffect(() => {
    if (step !== 'code') return
    const t = window.setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [step])

  // Android reads the code straight from the SMS (Web OTP); iPhone offers it above the keyboard
  useEffect(() => {
    if (step !== 'code' || !('OTPCredential' in window)) return
    const ac = new AbortController()
    ;(navigator.credentials.get({ otp: { transport: ['sms'] }, signal: ac.signal } as CredentialRequestOptions) as Promise<(Credential & { code?: string }) | null>)
      .then((c) => c?.code && setCode(c.code))
      .catch(() => undefined)
    return () => ac.abort()
  }, [step])

  async function send(e?: React.FormEvent) {
    e?.preventDefault()
    const m = normalizeMobile(phone)
    if (!m) return setError(ERRORS.phone!)
    setBusy(true)
    setError(null)
    try {
      const r = await post<{ ok?: boolean; devCode?: string; resendIn?: number; error?: string; retryAfter?: number }>('/api/public/members/code', { phone: m, token: token.current })
      if (r.ok) {
        setMobile(m)
        setDevCode(r.body.devCode ?? null)
        setResendAt(Date.now() + (r.body.resendIn ?? 60) * 1000)
        setCode('')
        setStep('code')
        requestAnimationFrame(() => codeInput.current?.focus())
      } else if (r.body.error === 'wait') {
        setError(`یک کد همین الان فرستادیم. ${toFaDigits(r.body.retryAfter ?? 60)} ثانیه دیگر می‌شود دوباره خواست.`)
        if (mobile === m) setStep('code')
      } else setError(ERRORS[r.body.error ?? ''] ?? 'نشد. دوباره امتحان کن.')
    } catch {
      setError(ERRORS.network!)
    } finally {
      setBusy(false)
    }
  }

  async function verify(value = code) {
    const c = normalizeOtp(value)
    if (!c || !mobile) return
    // a code that arrives while another is being checked (autofill after a typo) goes next
    if (checking.current) return void (queued.current = c)
    checking.current = true
    setBusy(true)
    setError(null)
    try {
      const r = await post<{ ok?: boolean; member?: MemberView; error?: string; triesLeft?: number }>('/api/public/members/verify', { phone: mobile, code: c })
      if (r.ok && r.body.member) return onIn(r.body.member)
      if (r.body.error === 'wrong') {
        setError(`کد درست نبود. ${toFaDigits(r.body.triesLeft ?? 0)} بار دیگر می‌شود امتحان کرد.`)
        if (!queued.current) setCode('')
        codeInput.current?.focus()
      } else setError(ERRORS[r.body.error ?? ''] ?? 'نشد. دوباره امتحان کن.')
    } catch {
      setError(ERRORS.network!)
    } finally {
      checking.current = false
      setBusy(false)
    }
    const next = queued.current
    queued.current = null
    if (next && next !== c) void verify(next)
  }

  if (step === 'phone')
    return (
      <Step at={0} title="کارت آبی بگیر">
        <p className={s.fine}>با کارت، اسمت زیر صداهایت می‌آید و سر میز بازی با اسم خودت می‌نشینی. بدون کارت هم همه‌جای آبی باز است.</p>
        <form className={s.form} onSubmit={send} noValidate>
          <div className="field">
            <label htmlFor="card-phone">شماره موبایلت</label>
            <div className="searchfield">
            <input
              id="card-phone"
              className={s.ltr}
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              dir="ltr"
              placeholder="۰۹۱۲ ۳۴۵ ۶۷۸۹"
              enterKeyHint="send"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={Boolean(error) || undefined}
              aria-describedby="card-consent card-error"
            />
            </div>
          </div>
          <p id="card-consent" className={s.fine}>
            شماره‌ات فقط برای ورود است: پیامک تبلیغاتی نمی‌فرستیم و به کسی نمی‌دهیم. با گرفتن کد، <Link href="/privacy" className="link-ink">حریم خصوصی آبی</Link> را می‌پذیری.
          </p>
          <ErrorLine text={error} />
          <div className={s.keys}>
            <button className="btn" type="submit" disabled={busy}>
              {busy ? 'در حال فرستادن…' : 'کد را بفرست'}
            </button>
          </div>
        </form>
      </Step>
    )

  const wait = Math.max(0, Math.ceil((resendAt - now) / 1000))
  return (
    <Step at={1} title="کد را بزن">
      <p className={s.fine}>
        یک کد {toFaDigits(OTP_LENGTH)} رقمی به <span className="num" dir="ltr">{toFaDigits(maskMobile(mobile ?? ''))}</span> فرستادیم.
      </p>
      {devCode && (
        <p className="notice">
          کد آزمایشی (فقط روی نسخه توسعه، پیامکی نرفته): <b className="num">{toFaDigits(devCode)}</b>
        </p>
      )}
      <form
        className={s.form}
        onSubmit={(e) => {
          e.preventDefault()
          void verify()
        }}
        noValidate
      >
        <div className="field">
          <label htmlFor="card-code">کد پیامک</label>
          <div className="searchfield">
          <input
            id="card-code"
            ref={codeInput}
            className={s.ltr}
            inputMode="numeric"
            autoComplete="one-time-code"
            dir="ltr"
            maxLength={OTP_LENGTH + 4}
            value={code}
            onChange={(e) => {
              setCode(e.target.value)
              if (normalizeOtp(e.target.value)) void verify(e.target.value)
            }}
            aria-invalid={Boolean(error) || undefined}
            aria-describedby="card-error"
          />
          </div>
        </div>
        <ErrorLine text={error} />
        <div className={s.keys}>
          <button className="btn" type="submit" disabled={busy || !normalizeOtp(code)}>
            {busy ? 'در حال بررسی…' : 'ورود'}
          </button>
          <button className="btn btn--ghost" type="button" disabled={wait > 0 || busy} onClick={() => void send()}>
            {wait > 0 ? `کد تازه تا ${toFaDigits(wait)} ثانیه` : 'کد تازه بفرست'}
          </button>
        </div>
        <button className={`link-ink ${s.linkKey}`} type="button" onClick={() => (setStep('phone'), setError(null))}>
          شماره را عوض کن
        </button>
      </form>
    </Step>
  )
}
