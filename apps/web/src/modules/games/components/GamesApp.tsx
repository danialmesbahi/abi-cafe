'use client'

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from 'react'
import { AVATARS, NAME_MAX, avatarSrc, normalizePassCode, type AvatarSlug } from '@abi/contracts/games'
import { toFaDigits } from '@/lib/persian'
import { guestName, needGuest } from '@/modules/members/gate'
import { Icon } from '@/ui/Icon'
import { Button } from '@/ui/Button'
import { Input } from '@/ui/Field'
import { Press } from '@/ui/Press'
import { Card, cardClass } from '@/ui/Card'
import { HallView } from './HallView'
import styles from './games.module.css'

export interface GuestPass {
  id: number
  name: string
  avatar: string
  expiresAt: string
}

/**
 * «بازی‌های آبی»: the door (a pass from the counter), the name and drink a guest plays under,
 * then the hall. Everything happens on this one page, without reloads.
 */
export function GamesApp({ pass: initial, join, url }: { pass: GuestPass | null; join?: boolean; url: string | null }) {
  const [pass, setPass] = useState<GuestPass | null>(initial)
  const [naming, setNaming] = useState(false)
  const [over, setOver] = useState(false)
  const step = !pass || over ? 'door' : !pass.name || naming ? 'name' : 'hall'

  // each step starts at the top of the page, like a new page would
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [step])

  if (step === 'door' || !pass) return <Door join={join} over={over} onIn={(p) => (setOver(false), setPass(p))} />
  if (step === 'name') return <Naming pass={pass} onDone={(p) => (setPass(p), setNaming(false))} onCancel={pass.name ? () => setNaming(false) : undefined} />
  return <HallView pass={pass} url={url} onRename={() => setNaming(true)} onOver={() => setOver(true)} />
}

const ERRORS: Record<string, string> = {
  unknown: 'این کد را نشناختیم. یک بار دیگر از روی بلیت نگاهش کن.',
  used: 'این بلیت قبلاً روی گوشی دیگری باز شده. هر بلیت مال یک نفر است؛ از صندوق بلیت تازه بگیر.',
  expired: 'وقت این بلیت تمام شده. از صندوق بلیت تازه بگیر.',
  revoked: 'این بلیت باطل شده. از صندوق بپرس.',
  rate_limited: 'چند بار پشت هم اشتباه شد. چند دقیقه بعد دوباره امتحان کن.',
  signed_out: 'برای باز شدن بلیت باید وارد شوی. کدت همین‌جا مانده.',
  network: 'به سایت نرسیدیم. اینترنت گوشی یا Wi‑Fi کافه را نگاه کن و دوباره بزن.',
}

async function claim(code: string): Promise<{ pass?: GuestPass; error?: string }> {
  try {
    const res = await fetch('/api/public/games/claim', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ code }) })
    const body = (await res.json().catch(() => ({}))) as { pass?: GuestPass; error?: string }
    return res.ok ? { pass: body.pass } : { error: body.error ?? 'unknown' }
  } catch {
    return { error: 'network' }
  }
}

/** The door: the ticket's code, typed, or read from the QR (it arrives after `#`). */
function Door({ join, over, onIn }: { join?: boolean; over?: boolean; onIn: (p: GuestPass) => void }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(Boolean(join))

  async function go(raw: string) {
    const c = normalizePassCode(raw)
    if (!c) return setError('کد بلیت هشت رقم است.')
    setBusy(true)
    setError(null)
    let r: Awaited<ReturnType<typeof claim>> = { error: 'signed_out' }
    // the ticket opens for a guest with a card; the server may know better than this phone does
    if (await needGuest('game')) {
      r = await claim(c)
      if (r.error === 'signed_out' && (await needGuest('game', { again: true }))) r = await claim(c)
    }
    setBusy(false)
    if (r.pass) {
      if (location.pathname !== '/games') history.replaceState(null, '', '/games')
      onIn(r.pass)
    } else setError(ERRORS[r.error ?? 'unknown'] ?? ERRORS.unknown!)
  }

  // scanned from a ticket: the code is in the address after #, never sent to the server's logs
  useEffect(() => {
    if (!join) return
    const fromQr = decodeURIComponent(location.hash.slice(1))
    history.replaceState(null, '', '/games/join')
    if (fromQr) {
      setCode(toFaDigits(fromQr))
      void go(fromQr)
    } else setBusy(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [join])

  return (
    <div className={styles.page}>
      <header className={styles.top}>
        <h1 className={styles.h1}>بازی‌های آبی</h1>
        <p className={styles.lede}>دوز، و به‌زودی منچ و تخته‌نرد، با بقیه‌ی کسانی که الان در کافه‌اند.</p>
      </header>
      <Card as="section" tone="paper" className={styles.door} aria-labelledby="door-title">
        <div className={styles.doorTicket} aria-hidden="true">
          <span className={styles.doorStub} />
          <span className={styles.doorLines}>
            <i />
            <i />
            <i />
          </span>
        </div>
        <h2 id="door-title" className={styles.doorTitle}>
          {over ? 'وقت بلیتت تمام شد' : 'بلیتت را نشان بده'}
        </h2>
        <p className={styles.doorLine}>
          {over
            ? 'هر بلیت ۲۴ ساعت کار می‌کند. برای بازی دوباره، بعد از سفارش از صندوق بلیت تازه بگیر.'
            : 'بعد از سفارش، صندوق برای هر نفر یک بلیت بازی می‌دهد. QR روی بلیت را با دوربین گوشی اسکن کن، یا کدش را اینجا بزن.'}
        </p>
        <form
          className={styles.codeForm}
          onSubmit={(e) => {
            e.preventDefault()
            void go(code)
          }}
        >
          <label className={styles.field} data-bad={error ? '' : undefined}>
            <span className="sr-only">کد بلیت</span>
            <Icon name="ticket" size={22} />
            <Input bare
              value={code}
              onChange={(e) => (setCode(e.target.value), setError(null))}
              inputMode="numeric"
              autoComplete="one-time-code"
              enterKeyHint="go"
              placeholder="کد هشت‌رقمی بلیت"
              maxLength={12}
              dir="ltr"
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? 'door-error' : undefined}
            />
          </label>
          <Button type="submit" disabled={busy} aria-busy={busy}>
            {busy ? 'یک لحظه…' : 'ورود'}
          </Button>
        </form>
        {error && (
          <p id="door-error" className={styles.bad} role="alert">
            {error}
          </p>
        )}
      </Card>
    </div>
  )
}

/** The name and the drink: who the others see in the hall. */
function Naming({ pass, onDone, onCancel }: { pass: GuestPass; onDone: (p: GuestPass) => void; onCancel?: () => void }) {
  const [name, setName] = useState(pass.name)
  const [avatar, setAvatar] = useState<AvatarSlug>((AVATARS.find((a) => a.slug === pass.avatar)?.slug ?? AVATARS[Math.floor(Math.random() * AVATARS.length)]!.slug) as AvatarSlug)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  // the first time, the name on their card is already written
  useEffect(() => setName((n) => n || guestName()), [])

  async function save(e: React.FormEvent) {
    e.preventDefault()
    const n = name.trim()
    if (n.length < 2) return setError('یک اسم دو حرفی یا بیشتر.')
    setBusy(true)
    try {
      const res = await fetch('/api/public/games/me', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: n, avatar }) })
      const body = (await res.json().catch(() => ({}))) as { pass?: GuestPass; error?: string; issues?: string[] }
      if (res.ok && body.pass) return onDone(body.pass)
      if (body.error === 'no_pass') return setError('وقت بلیتت تمام شده. از صندوق بلیت تازه بگیر.')
      setError(body.issues?.some((i) => i === 'link' || i === 'digits') ? 'اسم بدون لینک و شماره.' : 'این اسم را نتوانستیم بگذاریم. یک اسم کوتاه‌تر امتحان کن.')
    } catch {
      setError(ERRORS.network!)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={styles.page}>
      <header className={styles.top}>
        <h1 className={styles.h1}>{pass.name ? 'اسم و نوشیدنی‌ات' : 'خوش آمدی!'}</h1>
        <p className={styles.lede}>بقیه تو را با این اسم و این نوشیدنی می‌بینند.</p>
      </header>
      <form className={styles.naming} onSubmit={save}>
        <label className={styles.nameLabel} htmlFor="guest-name">
          اسمت چیه؟
        </label>
        <div className={styles.field} data-bad={error ? '' : undefined}>
          <img src={avatarSrc(avatar)} alt="" width={36} height={36} className={styles.fieldAvatar} />
          <Input bare
            id="guest-name"
            value={name}
            onChange={(e) => (setName(e.target.value), setError(null))}
            maxLength={NAME_MAX}
            autoComplete="nickname"
            enterKeyHint="done"
            placeholder="مثلاً سارا"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'name-error' : undefined}
          />
        </div>
        {error && (
          <p id="name-error" className={styles.bad} role="alert">
            {error}
          </p>
        )}
        <fieldset className={styles.drinks}>
          <legend className={styles.nameLabel}>کدام نوشیدنی‌ای؟</legend>
          <div className={styles.drinkGrid}>
            {AVATARS.map((a) => (
              <Press key={a.slug} className={cardClass('paper', styles.drink)} aria-pressed={avatar === a.slug} onClick={() => setAvatar(a.slug)}>
                <img src={avatarSrc(a.slug)} alt="" width={64} height={64} />
                <span>{a.label}</span>
              </Press>
            ))}
          </div>
        </fieldset>
        <div className={styles.namingKeys}>
          <Button type="submit" size="big" disabled={busy} aria-busy={busy}>
            {pass.name ? 'همین باشد' : 'بریم تو'}
          </Button>
          {onCancel && (
            <Button variant="ghost" onClick={onCancel}>
              بی‌خیال
            </Button>
          )}
        </div>
      </form>
    </div>
  )
}
