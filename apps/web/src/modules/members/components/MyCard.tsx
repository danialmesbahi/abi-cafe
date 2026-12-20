'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { OTP_LENGTH, maskMobile, normalizeMobile, normalizeOtp, type MemberView } from '@abi/contracts/members'
import { Icon } from '@/ui/Icon'
import { formatNumber, toFaDigits } from '@/lib/persian'
import { Button } from '@/ui/Button'
import { Field, Input, SearchField } from '@/ui/Field'
import { Notice } from '@/ui/Notice'
import type { ClubView, MemberCard } from '../card'
import { CardFront } from './CardFront'
import { Leagues } from './Leagues'
import { announceCard } from './cardHint'
import { ProfileForm } from './ProfileForm'
import { ProfileHome } from './ProfileHome'
import { ProfileSheet } from './ProfileParts'
import { SiteSettings } from './SiteSettings'
import type { Openable } from './openable'
import h from './home.module.css'
import s from './profile.module.css'

/** «کارت من»: signing in (number, code, a name) until there is a card, and the profile after that. */
export function MyCard({ initial, card, start, club }: { initial: MemberView | null; card: MemberCard | null; start: Openable | null; club: ClubView }) {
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
        club={club}
        onIn={(m) => {
          setWelcome(Boolean(m.name))
          done(m)
        }}
      />
    )
  if (!member.name)
    return (
      <Step at={2} title="اسمت روی کارت" lead="این اسم و این چهره روی کارتت می‌نشیند. بعدا هم از تنظیمات عوض می‌شود." club={club}>
        <ProfileForm member={member} onDone={done} />
      </Step>
    )
  return <ProfileHome member={member} initial={card} start={start} welcome={welcome} onSaved={done} onOut={() => done(null)} />
}

const STEPS = ['شماره', 'کد', 'اسم'] as const

/**
 * Signing in is one small sheet, one thing at a time: the card, the three named steps, one line
 * on what to do, the field and one key. Beside it (under it on a phone) what a card gives, on the
 * first step only, and two plain keys that need no card: the five leagues and the site's settings.
 */
function Step({ at, title, lead, club, children }: { at: 0 | 1 | 2; title: string; lead: React.ReactNode; club: ClubView; children: React.ReactNode }) {
  const [sheet, setSheet] = useState<'leagues' | 'site' | null>(null)
  return (
    <div className={s.signin}>
      <section className={s.signinBox} aria-labelledby="signin-title">
        <span className={s.signinArt}>
          <CardFront tier={0} name="اسم تو" no={null} seat={null} seats={0} sizes="208px" />
        </span>
        <header className={s.signinHead}>
          <ol className={s.steps} aria-label={`مرحله ${toFaDigits(at + 1)} از ۳`}>
            {STEPS.map((name, i) => (
              <li key={name} data-done={i < at || undefined} aria-current={i === at ? 'step' : undefined}>
                <span aria-hidden="true">{toFaDigits(i + 1)}</span>
                {name}
              </li>
            ))}
          </ol>
          <h1 id="signin-title" className={`display ${s.title}`}>
            {title}
          </h1>
          <p className={s.fine}>{lead}</p>
        </header>
        {children}
      </section>
      <aside className={s.signinAside} aria-label="کارت آبی و سایت">
        {at === 0 && (
          <ul className={s.gives} aria-label="کارت آبی چه می‌دهد">
            <li>
              <Icon name="stamp" size={18} stroke={1.9} />
              <span>
                <b>صدف از هر خرید</b>
                <small>هر {formatNumber(club.rules.tomansPerPoint)} تومان یک صدف؛ کد را سر صندوق نشان بده.</small>
              </span>
            </li>
            <li>
              <Icon name="star" size={18} stroke={1.9} />
              <span>
                <b>پنج لیگ، از موج تا نهنگ</b>
                <small>با صدف‌ها بالا برو؛ هر لیگ مزیت و هدیه خودش را دارد.</small>
              </span>
            </li>
            <li>
              <Icon name="person" size={18} stroke={1.9} />
              <span>
                <b>بدون رمز</b>
                <small>فقط شماره موبایل و یک اسم.</small>
              </span>
            </li>
          </ul>
        )}
        <nav className={h.nav} aria-label="بدون کارت هم">
          <button type="button" onClick={() => setSheet('leagues')}>
            <span className={h.leaguesThumbs} aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <i key={i} data-at={i === 0 || undefined} />
              ))}
            </span>
            <span>پنج لیگ آبی</span>
            <small>خط هر لیگ، مزیت‌ها و قاعده‌ها</small>
            <span aria-hidden="true">‹</span>
          </button>
          <button type="button" onClick={() => setSheet('site')}>
            <Icon name="sun" size={18} stroke={1.9} />
            <span>تنظیمات سایت</span>
            <small>ظاهر روز و شب، روی همین گوشی</small>
            <span aria-hidden="true">‹</span>
          </button>
        </nav>
      </aside>
      <ProfileSheet open={sheet === 'leagues'} title="پنج لیگ آبی" onClose={() => setSheet(null)}>
        <Leagues rules={club.rules} perks={club.perks} missions={club.missions} />
      </ProfileSheet>
      <SiteSettings open={sheet === 'site'} onClose={() => setSheet(null)} />
    </div>
  )
}

const ERRORS: Record<string, string> = {
  phone: 'این شماره موبایل ایران نیست. مثل ۰۹۱۲۳۴۵۶۷۸۹ بنویس.',
  daily: 'امروز به اندازه کافی کد فرستادیم. فردا دوباره امتحان کن.',
  rate_limited: 'کمی صبر کن و دوباره امتحان کن.',
  sms: 'پیامک کد نرفت. چند دقیقه دیگر دوباره امتحان کن.',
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
      {text && <Notice tone="error">{text}</Notice>}
    </div>
  )
}

function SignIn({ onIn, club }: { onIn: (m: MemberView) => void; club: ClubView }) {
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
      <Step at={0} title="کارت آبی بگیر" lead="شماره موبایلت را بزن تا کد ورود را پیامک کنیم." club={club}>
        <form className={s.form} onSubmit={send} noValidate>
          <Field>
            <label htmlFor="card-phone">شماره موبایل</label>
            <SearchField>
            <Input bare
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
            </SearchField>
          </Field>
          <ErrorLine text={error} />
          <Button className={s.wide} type="submit" disabled={busy}>
            {busy ? 'در حال فرستادن…' : 'کد را بفرست'}
          </Button>
          <p id="card-consent" className={s.small}>
            فقط برای ورود؛ پیامک تبلیغاتی نمی‌فرستیم. با گرفتن کد، <Link href="/privacy#card" className="link-ink">حریم خصوصی آبی</Link> را می‌پذیری.
          </p>
        </form>
      </Step>
    )

  const wait = Math.max(0, Math.ceil((resendAt - now) / 1000))
  return (
    <Step
      at={1}
      title="کد را بزن"
      lead={
        <>
          کد {toFaDigits(OTP_LENGTH)} رقمی به <span className="num" dir="ltr">{toFaDigits(maskMobile(mobile ?? ''))}</span> پیامک شد.{' '}
          <button className={`link-ink ${s.inlineKey}`} type="button" onClick={() => (setStep('phone'), setError(null))}>
            شماره را عوض کن
          </button>
        </>
      }
      club={club}
    >
      {devCode && (
        <Notice>
          کد آزمایشی (فقط روی نسخه توسعه، پیامکی نرفته): <b className="num">{toFaDigits(devCode)}</b>
        </Notice>
      )}
      <form
        className={s.form}
        onSubmit={(e) => {
          e.preventDefault()
          void verify()
        }}
        noValidate
      >
        <Field>
          <label htmlFor="card-code">کد پیامک</label>
          <SearchField>
          <Input bare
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
          </SearchField>
        </Field>
        <ErrorLine text={error} />
        <Button className={s.wide} type="submit" disabled={busy || !normalizeOtp(code)}>
          {busy ? 'در حال بررسی…' : 'ورود'}
        </Button>
        <Button variant="ghost" size="small" className={s.center} disabled={wait > 0 || busy} onClick={() => void send()}>
          {wait > 0 ? `کد نرسید؟ ${toFaDigits(wait)} ثانیه دیگر دوباره بفرست` : 'کد نرسید؟ دوباره بفرست'}
        </Button>
      </form>
    </Step>
  )
}
