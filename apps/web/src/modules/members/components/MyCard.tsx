'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { AVATARS, NAME_MAX, avatarSrc, type AvatarSlug } from '@abi/contracts/games'
import { MEMBER_PHOTO, OTP_LENGTH, maskMobile, normalizeMobile, normalizeOtp, type MemberView } from '@abi/contracts/members'
import { toFaDigits } from '@/lib/persian'
import { Postmark } from '@/ui/Postmark'
import { announceCard } from './cardHint'
import styles from './card.module.css'

/**
 * «کارت آبی»: one page that is the whole card. Signed out it is the sign-up, a passenger card of
 * «بندر آبی» that takes three stamps (number, code, name); signed in it is the card itself.
 */
export function MyCard({ initial }: { initial: MemberView | null }) {
  const [member, setMember] = useState<MemberView | null>(initial)
  const [editing, setEditing] = useState(false)
  // each turn of the card starts at the top, like a new page would
  const turn = !member ? 'in' : !member.name || editing ? 'name' : 'card'
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [turn])
  const done = (m: MemberView | null) => {
    setMember(m)
    setEditing(false)
    announceCard()
  }
  if (!member) return <SignIn onIn={done} />
  if (!member.name || editing) return <Profile member={member} first={!member.name} onDone={done} onCancel={member.name ? () => setEditing(false) : undefined} />
  return <CardFace member={member} onEdit={() => setEditing(true)} onOut={() => done(null)} />
}

/* ------------------------------------------------------------------ stamps */

const STEPS = ['شماره', 'کد', 'اسم'] as const

function Stamps({ at }: { at: 0 | 1 | 2 | 3 }) {
  return (
    <ol className={styles.stamps} aria-label={`مرحله‌ی ${toFaDigits(at + 1)} از ۳`}>
      {STEPS.map((s, i) => (
        <li key={s} className={styles.stampSpot} data-state={i < at ? 'done' : i === at ? 'now' : 'next'} aria-current={i === at ? 'step' : undefined}>
          <span className={styles.stampInk}>{s}</span>
        </li>
      ))}
    </ol>
  )
}

function Ticket({ at, title, children }: { at: 0 | 1 | 2; title: string; children: React.ReactNode }) {
  return (
    <div className={styles.page}>
      <article className={styles.ticket}>
        <header className={styles.ticketHead}>
          <span className={`display ${styles.ticketBrand}`}>کارت آبی</span>
          <span className={styles.ticketPort}>بندر آبی ✦ بوشهر</span>
        </header>
        <div className={styles.ticketBody}>
          <h1 className={`display ${styles.h1}`}>{title}</h1>
          {children}
        </div>
        <footer className={styles.ticketStub}>
          <Stamps at={at} />
        </footer>
      </article>
    </div>
  )
}

/* ----------------------------------------------------------------- sign in */

const ERRORS: Record<string, string> = {
  phone: 'این شماره موبایل ایران نیست. مثل ۰۹۱۲۳۴۵۶۷۸۹ بنویس.',
  daily: 'امروز به اندازه‌ی کافی کد فرستادیم. فردا دوباره امتحان کن.',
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
        setError(`یک کد همین الان فرستادیم. ${toFaDigits(r.body.retryAfter ?? 60)} ثانیه‌ی دیگر می‌شود دوباره خواست.`)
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
      <Ticket at={0} title="کارت آبی بگیر">
        <p className={styles.lede}>با کارت، اسمت زیر صداهایت می‌آید و سر میز بازی با اسم خودت می‌نشینی. بدون کارت هم همه‌جای آبی باز است.</p>
        <form className={styles.form} onSubmit={send} noValidate>
          <label className={styles.label} htmlFor="card-phone">
            شماره موبایلت
          </label>
          <input
            id="card-phone"
            className={`input input--slot ${styles.phone}`}
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            dir="ltr"
            placeholder="۰۹۱۲ ۳۴۵ ۶۷۸۹"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(error) || undefined}
            aria-describedby="card-consent card-error"
          />
          <p id="card-consent" className={styles.fine}>
            شماره‌ات فقط برای ورود است: پیامک تبلیغاتی نمی‌فرستیم و به کسی نمی‌دهیم. با گرفتن کد، <Link href="/privacy" className="link-ink">حریم خصوصی آبی</Link> را می‌پذیری.
          </p>
          <p id="card-error" className={styles.error} role="alert">
            {error}
          </p>
          <button className="btn btn--big" type="submit" disabled={busy}>
            {busy ? 'در حال فرستادن…' : 'کد را بفرست'}
          </button>
        </form>
      </Ticket>
    )

  const wait = Math.max(0, Math.ceil((resendAt - now) / 1000))
  return (
    <Ticket at={1} title="کد را بزن">
      <p className={styles.lede}>
        یک کد {toFaDigits(OTP_LENGTH)} رقمی به <span className="num" dir="ltr">{toFaDigits(maskMobile(mobile ?? ''))}</span> فرستادیم.
      </p>
      {devCode && (
        <p className={styles.devCode}>
          کد آزمایشی (فقط روی نسخه‌ی توسعه، پیامکی نرفته): <b className="num">{toFaDigits(devCode)}</b>
        </p>
      )}
      <form
        className={styles.form}
        onSubmit={(e) => {
          e.preventDefault()
          void verify()
        }}
        noValidate
      >
        <label className={styles.label} htmlFor="card-code">
          کد پیامک
        </label>
        <input
          id="card-code"
          ref={codeInput}
          className={`input input--slot ${styles.code}`}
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
        <p id="card-error" className={styles.error} role="alert">
          {error}
        </p>
        <button className="btn btn--big" type="submit" disabled={busy || !normalizeOtp(code)}>
          {busy ? 'در حال بررسی…' : 'ورود'}
        </button>
        <div className={styles.row}>
          <button className="btn btn--ghost" type="button" onClick={() => (setStep('phone'), setError(null))}>
            شماره را عوض کن
          </button>
          <button className="btn btn--ghost" type="button" disabled={wait > 0 || busy} onClick={() => void send()}>
            {wait > 0 ? `کد تازه تا ${toFaDigits(wait)} ثانیه` : 'کد تازه بفرست'}
          </button>
        </div>
      </form>
    </Ticket>
  )
}

/* ----------------------------------------------------------------- profile */

/** Crop the photo square and shrink it in the browser: quicker to send, and its EXIF/GPS is gone. */
async function squarePhoto(file: File): Promise<Blob> {
  let source: CanvasImageSource & { width: number; height: number }
  try {
    source = await createImageBitmap(file, { imageOrientation: 'from-image' })
  } catch {
    const img = new Image()
    img.src = URL.createObjectURL(file)
    await img.decode()
    source = img
  }
  const s = Math.min(source.width, source.height)
  const side = Math.min(MEMBER_PHOTO.side, s)
  const canvas = document.createElement('canvas')
  canvas.width = side
  canvas.height = side
  const ctx = canvas.getContext('2d')!
  // a see-through picture sits on the card's paper, not on black
  ctx.fillStyle = '#f8f1df'
  ctx.fillRect(0, 0, side, side)
  ctx.drawImage(source, (source.width - s) / 2, (source.height - s) / 2, s, s, 0, 0, side, side)
  return new Promise<Blob>((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error('encode'))), 'image/jpeg', 0.86))
}

function Profile({ member, first, onDone, onCancel }: { member: MemberView; first: boolean; onDone: (m: MemberView) => void; onCancel?: () => void }) {
  const [name, setName] = useState(member.name)
  const [avatar, setAvatar] = useState<AvatarSlug>((AVATARS.find((a) => a.slug === member.avatar)?.slug ?? AVATARS[0]!.slug) as AvatarSlug)
  const [photo, setPhoto] = useState<{ blob: Blob; url: string } | null>(null)
  const [keepPhoto, setKeepPhoto] = useState(Boolean(member.photo))
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const file = useRef<HTMLInputElement>(null)
  const face = photo?.url ?? (keepPhoto ? member.photo : null) ?? avatarSrc(avatar)

  async function pick(f: File | undefined) {
    if (!f) return
    try {
      const blob = await squarePhoto(f)
      setPhoto({ blob, url: URL.createObjectURL(blob) })
      setError(null)
    } catch {
      setError('این عکس باز نشد. یک عکس دیگر امتحان کن.')
    }
  }

  async function save(e: React.FormEvent) {
    e.preventDefault()
    const n = name.trim()
    if (n.length < 2) return setError('یک اسم دو حرفی یا بیشتر.')
    setBusy(true)
    setError(null)
    const form = new FormData()
    form.set('meta', JSON.stringify({ name: n, avatar, removePhoto: !photo && !keepPhoto }))
    if (photo) form.set('photo', photo.blob, 'face.jpg')
    try {
      const res = await fetch('/api/public/members/me', { method: 'POST', body: form })
      const body = (await res.json().catch(() => ({}))) as { member?: MemberView; error?: string; issues?: string[] }
      if (res.ok && body.member) return onDone(body.member)
      if (body.issues?.some((i) => i === 'link' || i === 'digits')) setError('اسم بدون لینک و شماره.')
      else if (body.error === 'photo_too_large' || body.error === 'photo_type') setError('این عکس را نتوانستیم بگذاریم. یک عکس دیگر امتحان کن.')
      else setError('این اسم را نتوانستیم بگذاریم. یک اسم کوتاه‌تر امتحان کن.')
    } catch {
      setError(ERRORS.network!)
    } finally {
      setBusy(false)
    }
  }

  return (
    <Ticket at={2} title={first ? 'اسمت روی کارت' : 'کارتت را عوض کن'}>
      <p className={styles.lede}>این اسم و این چهره زیر صداهایت و سر میز بازی دیده می‌شود.</p>
      <form className={styles.form} onSubmit={save} noValidate>
        <label className={styles.label} htmlFor="card-name">
          اسمت چیه؟
        </label>
        <input
          id="card-name"
          className="input input--slot"
          maxLength={NAME_MAX}
          autoComplete="nickname"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-describedby="card-error"
        />

        <fieldset className={styles.faces}>
          <legend className={styles.label}>چهره‌ات</legend>
          <div className={styles.facePreview}>
            <span className={`stamp ${styles.faceStamp}`}>
              <span className="stamp__inner">
                <img src={face} alt="" width={120} height={120} data-photo={photo || (keepPhoto && member.photo) ? '' : undefined} />
              </span>
            </span>
            <div className={styles.faceKeys}>
              <button className="btn btn--cream" type="button" onClick={() => file.current?.click()}>
                {photo || (keepPhoto && member.photo) ? 'عکس دیگر' : 'عکس خودم'}
              </button>
              {(photo || (keepPhoto && member.photo)) && (
                <button className="btn btn--ghost" type="button" onClick={() => (setPhoto(null), setKeepPhoto(false))}>
                  بدون عکس
                </button>
              )}
              <input ref={file} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => void pick(e.target.files?.[0])} />
            </div>
          </div>
          <p className={styles.fine}>{photo || (keepPhoto && member.photo) ? 'عکست جای نوشیدنی می‌نشیند.' : 'یا یکی از نوشیدنی‌های آبی:'}</p>
          <div className={styles.drinkGrid} role="group" aria-label="نوشیدنی‌ها">
            {AVATARS.map((a) => (
              <button
                key={a.slug}
                type="button"
                className={styles.drink}
                aria-pressed={avatar === a.slug}
                onClick={() => {
                  setAvatar(a.slug)
                  setPhoto(null)
                  setKeepPhoto(false)
                }}
              >
                <img src={avatarSrc(a.slug)} alt="" width={56} height={56} />
                <span>{a.label}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <p id="card-error" className={styles.error} role="alert">
          {error}
        </p>
        <button className="btn btn--big" type="submit" disabled={busy}>
          {busy ? 'در حال مهر زدن…' : first ? 'مهرش کن' : 'ذخیره'}
        </button>
        {onCancel && (
          <button className="btn btn--ghost" type="button" onClick={onCancel}>
            بی‌خیال
          </button>
        )}
      </form>
    </Ticket>
  )
}

/* -------------------------------------------------------------------- card */

const sinceMonth = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { month: 'long', timeZone: 'Asia/Tehran' })
const sinceYear = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric', timeZone: 'Asia/Tehran' })
const since = (iso: string) => `${sinceMonth.format(new Date(iso))} ${sinceYear.format(new Date(iso))}`

function CardFace({ member, onEdit, onOut }: { member: MemberView; onEdit: () => void; onOut: () => void }) {
  const [tearing, setTearing] = useState(false)
  const [busy, setBusy] = useState(false)

  async function leave(how: 'out' | 'tear') {
    setBusy(true)
    try {
      const res = how === 'out' ? await fetch('/api/public/members/logout', { method: 'POST' }) : await fetch('/api/public/members/me', { method: 'DELETE' })
      if (res.ok) onOut()
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={styles.page}>
      <article className={styles.ticket} data-done="">
        <header className={styles.ticketHead}>
          <span className={`display ${styles.ticketBrand}`}>کارت آبی</span>
          <span className={styles.ticketPort}>بندر آبی ✦ بوشهر</span>
        </header>
        <div className={styles.cardBody}>
          <span className={`stamp ${styles.faceStamp}`}>
            <span className="stamp__inner">
              <img src={member.photo ?? avatarSrc(member.avatar)} alt="" width={132} height={132} data-photo={member.photo ? '' : undefined} />
            </span>
          </span>
          <Postmark size={96} className={styles.cardPostmark} />
          <div className={styles.cardWho}>
            <span className={styles.cardLabel}>مسافر</span>
            <h1 className={`display ${styles.cardName}`}>{member.name}</h1>
            <span className={styles.cardLabel}>از {since(member.since)}</span>
          </div>
        </div>
        <footer className={styles.ticketStub}>
          <Stamps at={3} />
        </footer>
      </article>

      <section className={styles.perks} aria-labelledby="perks-h">
        <h2 id="perks-h" className="display">
          کارت به چه کار می‌آید
        </h2>
        <ul>
          <li>
            <Link href="/voices" className="link-ink">
              صداها
            </Link>
            : اسم و چهره‌ات زیر صدایی که می‌گذاری.
          </li>
          <li>
            <Link href="/games" className="link-ink">
              بازی‌های آبی
            </Link>
            : سر میز با اسم خودت.
          </li>
        </ul>
      </section>

      <div className={styles.cardKeys}>
        <button className="btn" type="button" onClick={onEdit}>
          عوض کردن اسم و چهره
        </button>
        <button className="btn btn--ghost" type="button" disabled={busy} onClick={() => void leave('out')}>
          خروج از این گوشی
        </button>
        {tearing ? (
          <div className={styles.tear} role="group" aria-label="پاره کردن کارت">
            <p>کارت، شماره و عکست پاک می‌شود. صداهایت می‌مانند، بی‌نام.</p>
            <button className="btn btn--red" type="button" disabled={busy} onClick={() => void leave('tear')}>
              پاره‌اش کن
            </button>
            <button className="btn btn--ghost" type="button" onClick={() => setTearing(false)}>
              نه، بماند
            </button>
          </div>
        ) : (
          <button className={`link-ink ${styles.tearLink}`} type="button" onClick={() => setTearing(true)}>
            پاره کردن کارت
          </button>
        )}
      </div>
    </div>
  )
}
