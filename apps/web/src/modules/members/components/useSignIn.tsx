'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type RefObject } from 'react'
import { OTP_LENGTH, maskMobile, normalizeMobile, normalizeOtp, type MemberView } from '@abi/contracts/members'
import { toFaDigits } from '@/lib/persian'
import { Button } from '@/ui/Button'
import { Field, Input, SearchField } from '@/ui/Field'
import { Notice } from '@/ui/Notice'
import { Press } from '@/ui/Press'
import s from './profile.module.css'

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

/** The server refuses a form sent sooner after its token than this (a phone's autofill can be that quick). */
const TOKEN_AGE_MS = 900
type CodeAnswer = { ok?: boolean; devCode?: string; resendIn?: number; error?: string; retryAfter?: number }

function ErrorLine({ text }: { text: string | null }) {
  return (
    <div id="card-error" className={s.said} role="alert">
      {text && <Notice tone="error">{text}</Notice>}
    </div>
  )
}

/**
 * Signing in, once for the whole site: the number, then the code from the SMS. It hands back the
 * step, its form and (for the code) the line that says where the code went; the page «کارت من» and
 * the sheet over any other page (SignInSheet.tsx) each set them on their own paper.
 * `onClosed`: cards were switched off meanwhile, so nobody can sign in.
 */
export function useSignIn({ onIn, onClosed, firstField }: { onIn: (m: MemberView) => void; onClosed?: () => void; firstField?: RefObject<HTMLInputElement | null> }) {
  const [step, setStep] = useState<'phone' | 'code'>('phone')
  const [phone, setPhone] = useState('')
  const [mobile, setMobile] = useState<string | null>(null)
  const [code, setCode] = useState('')
  const [devCode, setDevCode] = useState<string | null>(null)
  const [resendAt, setResendAt] = useState(0)
  const [now, setNow] = useState(() => Date.now())
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const token = useRef({ value: '', at: 0 })
  const codeInput = useRef<HTMLInputElement>(null)
  const checking = useRef(false)
  const queued = useRef<string | null>(null)

  async function newToken() {
    const b = (await fetch('/api/public/token?for=member', { cache: 'no-store' }).then((r) => r.json())) as { token?: string }
    token.current = { value: b.token ?? '', at: Date.now() }
  }
  useEffect(() => {
    newToken().catch(() => undefined)
  }, [])
  useEffect(() => {
    if (step !== 'code') return
    codeInput.current?.focus({ preventScroll: true })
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

  /** Ask for a code; a token that is missing, too young or worn out is put right without a word. */
  async function ask(m: string) {
    if (!token.current.value) await newToken()
    for (let last = false; ; last = true) {
      const young = token.current.at + TOKEN_AGE_MS - Date.now()
      if (young > 0) await new Promise((r) => setTimeout(r, young))
      const r = await post<CodeAnswer>('/api/public/members/code', { phone: m, token: token.current.value })
      if (r.body.error !== 'token' || last) return r
      await newToken()
    }
  }

  async function send(e?: React.FormEvent) {
    e?.preventDefault()
    const m = normalizeMobile(phone)
    if (!m) return setError(ERRORS.phone!)
    setBusy(true)
    setError(null)
    try {
      const r = await ask(m)
      if (r.ok) {
        setMobile(m)
        setDevCode(r.body.devCode ?? null)
        setResendAt(Date.now() + (r.body.resendIn ?? 60) * 1000)
        setCode('')
        setStep('code')
      } else if (r.body.error === 'wait') {
        setError(`یک کد همین الان فرستادیم. ${toFaDigits(r.body.retryAfter ?? 60)} ثانیه دیگر می‌شود دوباره خواست.`)
        if (mobile === m) setStep('code')
      } else if (onClosed && (r.status === 404 || r.status === 503)) onClosed()
      else setError(ERRORS[r.body.error ?? ''] ?? 'نشد. دوباره امتحان کن.')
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

  const wait = Math.max(0, Math.ceil((resendAt - now) / 1000))
  const sent = (
    <>
      کد {toFaDigits(OTP_LENGTH)} رقمی به{' '}
      <span className="num" dir="ltr">
        {toFaDigits(maskMobile(mobile ?? ''))}
      </span>{' '}
      پیامک شد.{' '}
      <Press className={`link-ink ${s.inlineKey}`} onClick={() => (setStep('phone'), setError(null))}>
        شماره را عوض کن
      </Press>
    </>
  )
  const form =
    step === 'phone' ? (
      <form className={s.form} onSubmit={send} noValidate>
        <Field>
          <label htmlFor="card-phone">شماره موبایل</label>
          <SearchField>
            <Input
              bare
              id="card-phone"
              ref={firstField}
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
          فقط برای ورود؛ پیامک تبلیغاتی نمی‌فرستیم. با گرفتن کد،{' '}
          <Link href="/privacy#card" className="link-ink">
            حریم خصوصی آبی
          </Link>{' '}
          را می‌پذیری.
        </p>
      </form>
    ) : (
      <>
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
              <Input
                bare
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
      </>
    )
  return { step, sent, form }
}
