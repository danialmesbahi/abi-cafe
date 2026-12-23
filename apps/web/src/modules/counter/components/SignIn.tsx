'use client'

/* eslint-disable @next/next/no-img-element */
import { useActionState, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { Button } from '@/ui/Button'
import { Input } from '@/ui/Field'
import { Icon } from '@/ui/Icon'
import { loginAction, type LoginResult } from '../actions'
import { JsFlag } from './JsFlag'
import { NightField, PasswordInput } from './NightField'
import styles from './counter.module.css'

type FieldName = 'id' | 'password'
type Notice = { title: string; text: string }

/**
 * The way in to «پشت پیشخوان», in the staff space's own night: one quiet card with a hairline
 * edge on the night wall, the café's mark, a greeting for this hour beside a small window on the
 * sky (the same window as the side panel's), and the site's own fields and cream button (`.field`,
 * `.input`, `.btn`).
 *
 * Every answer has one place: a missing field is said under that field (and focused); an answer
 * about the whole try (a wrong password, a locked or retired account, too many tries, no
 * connection) is a notice above the fields with a title and one line on what to do next. A wrong
 * try also nudges the card and puts the cursor back in the password. Caps Lock is pointed out
 * before it causes a wrong try. Works without JavaScript too (the server checks and answers).
 */
export function SignIn({ greet, next = '/counter' }: { greet: { hello: string; date: string; part: string }; next?: string }) {
  const [state, action, pending] = useActionState<LoginResult | null, FormData>(loginAction, null)
  const [done, setDone] = useState(false)
  const [nudge, setNudge] = useState(0)
  const [awake, setAwake] = useState(false)
  // kept across a wrong try: a form action resets its fields to their defaults, and the name
  // just sent becomes the default (the field itself stays free, so nothing typed early is lost)
  const [id, setId] = useState('')
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({})
  const [notice, setNotice] = useState<Notice | null>(null)
  const [caps, setCaps] = useState(false)
  const idRef = useRef<HTMLInputElement>(null)
  const pwRef = useRef<HTMLInputElement>(null)

  useEffect(() => setAwake(true), [])

  useEffect(() => {
    if (!state) return
    if (state.ok) {
      setDone(true)
      // one clean load into the staff space: its frame is drawn for whoever just came in
      window.location.replace(next)
      return
    }
    if (state.field) {
      setErrors({ [state.field]: state.error })
      ;(state.field === 'id' ? idRef : pwRef).current?.focus()
    } else {
      setNotice({ title: state.title ?? 'ورود انجام نشد', text: state.error })
      pwRef.current?.focus()
    }
    setNudge((n) => n + 1)
    const t = setTimeout(() => setNudge(0), 450)
    return () => clearTimeout(t)
  }, [state, next])

  // checked here first, so an empty field is said under it at once, without a trip to the server
  function check(e: FormEvent<HTMLFormElement>) {
    const form = new FormData(e.currentTarget)
    const found: Partial<Record<FieldName, string>> = {}
    if (!String(form.get('id') ?? '').trim()) found.id = 'نام کاربری را بنویس.'
    if (!String(form.get('password') ?? '')) found.password = 'رمز را بنویس.'
    setNotice(null)
    setId(String(form.get('id') ?? ''))
    if (found.id || found.password) {
      e.preventDefault()
      setErrors(found)
      ;(found.id ? idRef : pwRef).current?.focus()
      return
    }
    if (!navigator.onLine) {
      e.preventDefault()
      setNotice({ title: 'اینترنت وصل نیست', text: 'اتصال گوشی یا کامپیوتر را نگاه کن و دوباره «ورود» را بزن.' })
      return
    }
    setErrors({})
  }

  function clear(name: FieldName) {
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }))
  }

  function capsOf(e: KeyboardEvent<HTMLInputElement>) {
    setCaps(e.getModifierState?.('CapsLock') ?? false)
  }

  return (
    <main className={styles.signIn}>
      <form
        action={action}
        onSubmit={check}
        noValidate={awake}
        className={styles.siCard}
        data-nudge={nudge || undefined}
        data-done={done || undefined}
        aria-labelledby="si-title"
        aria-describedby={notice ? 'login-error' : undefined}
      >
        <img src="/brand/logo-mark-paper.svg" alt="" width={40} height={43} className={styles.siMark} />
        <h1 id="si-title" className={styles.siTitle}>
          پشت پیشخوان
        </h1>
        <p className={styles.siLine}>
          <span className={styles.siSky} data-part={greet.part} aria-hidden="true">
            <i />
          </span>
          {greet.hello} • {greet.date}
        </p>

        <JsFlag />
        <input type="hidden" name="next" value={next} />

        <div className={styles.siNotice} aria-live="assertive">
          {notice && (
            <div id="login-error" className={styles.siAlert} role="alert">
              <span className={styles.siAlertMark} aria-hidden="true">
                !
              </span>
              <span>
                <strong>{notice.title}</strong>
                {notice.text}
              </span>
            </div>
          )}
        </div>

        <NightField id="si-id" label="نام کاربری" error={errors.id} icon={<Icon name="person" size={20} stroke={1.8} />}>
          <Input bare
            ref={idRef}
            id="si-id"
            name="id"
            className={styles.nightInput}
            defaultValue={id}
            onChange={() => clear('id')}
            dir="ltr"
            autoComplete="username"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            required
            aria-invalid={errors.id ? true : undefined}
            aria-describedby={errors.id ? 'si-id-msg' : undefined}
          />
        </NightField>

        <NightField
          id="si-pw"
          label="رمز"
          error={errors.password}
          info={caps && !errors.password ? 'Caps Lock روشن است؛ حروف بزرگ نوشته می‌شوند.' : undefined}
          icon={<Icon name="lock" size={20} stroke={1.8} />}
          eye
        >
          <PasswordInput
            ref={pwRef}
            id="si-pw"
            name="password"
            autoComplete="current-password"
            required
            onChange={() => clear('password')}
            onKeyUp={capsOf}
            onKeyDown={capsOf}
            onBlur={() => setCaps(false)}
            invalid={Boolean(errors.password)}
            described={Boolean(errors.password || caps)}
          />
        </NightField>

        <Button type="submit" variant="cream" className={styles.siGo} disabled={pending || done} aria-busy={pending || undefined}>
          {pending && <span className={styles.siSpin} aria-hidden="true" />}
          {done ? 'خوش آمدی' : pending ? 'در حال ورود' : 'ورود'}
        </Button>
        <p className={styles.siHint}>رمز را فراموش کردی یا حساب نداری؟ مدیر کافه یک رمز تازه برایت می‌سازد.</p>
      </form>
    </main>
  )
}
