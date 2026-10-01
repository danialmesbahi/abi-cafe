'use client'

/* eslint-disable @next/next/no-img-element */
import { useRouter } from 'next/navigation'
import { useActionState, useEffect, useRef, useState } from 'react'
import { loginAction, type ActionResult } from '../actions'
import styles from './counter.module.css'

const KeyGlyph = () => (
  <svg viewBox="0 0 48 20" width="38" height="16" aria-hidden="true">
    <circle cx="9" cy="10" r="7.5" fill="none" stroke="currentColor" strokeWidth="2.6" />
    <path d="M16.5 10H45M38 10v6M32 10v4" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
  </svg>
)

/**
 * «در آبی». The café's back door; the sign-in form is the key tag hanging under the keyhole.
 * A good key turns and warm light spills out of the keyhole; a wrong one makes the tag shake.
 */
export function DoorLogin({ art }: { art: string | null }) {
  const router = useRouter()
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(loginAction, null)
  const [open, setOpen] = useState(false)
  const [shake, setShake] = useState(0)
  const [show, setShow] = useState(false)
  const idRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!state) return
    if (state.ok) {
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
      setOpen(true)
      const t = setTimeout(() => router.replace('/counter'), reduce ? 0 : 820)
      return () => clearTimeout(t)
    }
    setShake((n) => n + 1)
    const t = setTimeout(() => setShake(0), 450)
    return () => clearTimeout(t)
  }, [state, router])

  return (
    <main className={styles.door} data-open={open || undefined} data-shake={shake || undefined}>
      {art ? (
        <img src={art} srcSet="/brand/counter/door-640.webp 640w, /brand/counter/door.webp 1024w" sizes="(min-aspect-ratio: 3/4) 67vh, 100vw" alt="" className={styles.doorArt} fetchPriority="high" />
      ) : (
        <span className={styles.doorFallback} aria-hidden="true" />
      )}
      <span className={styles.doorShade} aria-hidden="true" />
      <span className={styles.spill} aria-hidden="true" />

      <header className={styles.doorHead}>
        <h1 className={styles.doorTitle}>پشت پیشخوان</h1>
        <p className={styles.doorLine}>کلیدت را بچرخان و بیا تو.</p>
      </header>

      <div />

      <div className={styles.tagWrap}>
        <span className={styles.string} aria-hidden="true" />
        <form action={action} className={styles.tag} aria-describedby={state && !state.ok ? 'door-error' : undefined}>
          {state && !state.ok && (
            <p id="door-error" className={styles.error} role="alert">
              {state.error}
            </p>
          )}
          <div className={styles.field}>
            <label htmlFor="door-id">نام کاربری</label>
            <input
              ref={idRef}
              id="door-id"
              name="id"
              className={styles.input}
              dir="ltr"
              autoComplete="username"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              inputMode="email"
              required
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="door-pw">رمز</label>
            <div className={styles.pwRow}>
              <input id="door-pw" name="password" type={show ? 'text' : 'password'} className={styles.input} dir="ltr" autoComplete="current-password" required />
              <button type="button" className={styles.pwToggle} onClick={() => setShow((v) => !v)} aria-pressed={show}>
                {show ? 'پنهان' : 'نشان بده'}
              </button>
            </div>
          </div>
          <button type="submit" className={styles.turn} disabled={pending || open} data-turning={pending || open || undefined}>
            <KeyGlyph />
            {open ? 'بفرما تو' : pending ? 'در حال چرخاندن…' : 'بچرخان'}
          </button>
          <p className={styles.hint}>کلید نداری؟ از مدیر کافه بخواه برایت یکی بسازد.</p>
        </form>
      </div>
    </main>
  )
}
