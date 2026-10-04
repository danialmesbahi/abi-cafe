'use client'

/* eslint-disable @next/next/no-img-element */
import { useRouter } from 'next/navigation'
import { useActionState, useEffect, useState } from 'react'
import { loginAction, type ActionResult } from '../actions'
import { Eye } from './Eye'
import { JsFlag } from './JsFlag'
import styles from './counter.module.css'

const UserGlyph = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="8.5" r="3.6" />
    <path d="M5 20c1-4 3.8-6 7-6s6 2 7 6" />
  </svg>
)
const LockGlyph = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
    <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
    <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5M12 14.5v2" />
  </svg>
)

/**
 * «در آبی». The café's back door: the lamp breathes, dust floats in its light, a warm line
 * shines under the door. The sign-in form is a key tag hanging from the keyhole; typing warms
 * the keyhole, a good key turns and light pours out, a wrong one shakes the tag.
 * Works without JavaScript too (the server simply opens the door).
 */
export function DoorLogin({ art, next = '/counter' }: { art: string | null; next?: string }) {
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(loginAction, null)
  const [open, setOpen] = useState(false)
  const [shake, setShake] = useState(0)
  const [show, setShow] = useState(false)
  const [filled, setFilled] = useState({ id: false, pw: false })
  const router = useRouter()

  useEffect(() => {
    if (!state) return
    if (state.ok) {
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
      setOpen(true)
      // In-app: the room is fetched while the door is still swinging open (the fresh session
      // cookie travels with it), so the light pours out straight into «امروز», no reload.
      // The raw panel is another app: that one is a plain page load.
      const go = () => (next.startsWith('/admin') ? window.location.assign(next) : router.replace(next))
      const t = setTimeout(go, reduce ? 0 : 560)
      return () => clearTimeout(t)
    }
    setShake((n) => n + 1)
    const t = setTimeout(() => setShake(0), 450)
    return () => clearTimeout(t)
  }, [state, next, router])

  const ready = filled.id && filled.pw

  return (
    <main className={styles.door} data-open={open || undefined} data-shake={shake || undefined} data-ready={ready || undefined}>
      <div className={styles.artBox} aria-hidden="true">
        {art ? (
          <img src={art} srcSet="/brand/counter/door-640.webp 640w, /brand/counter/door.webp 1024w" sizes="(min-aspect-ratio: 3/4) 67vh, 100vw" alt="" className={styles.doorArt} fetchPriority="high" />
        ) : (
          <span className={styles.doorFallback} />
        )}
        <span className={styles.lampGlow} />
        <span className={styles.motes}>
          {Array.from({ length: 7 }, (_, i) => (
            <i key={i} style={{ '--m': i } as React.CSSProperties} />
          ))}
        </span>
        <span className={styles.gapLight} />
        <span className={styles.keyGlow} />
        <span className={styles.spill} />
      </div>
      <span className={styles.doorShade} aria-hidden="true" />

      <header className={styles.doorHead}>
        <h1 className={styles.doorTitle}>پشت پیشخوان</h1>
        <p className={styles.doorLine}>کلیدت را بچرخان و بیا تو.</p>
      </header>

      <div className={styles.tagWrap}>
        <span className={styles.string} aria-hidden="true" />
        <form
          action={action}
          className={styles.tag}
          aria-describedby={state && !state.ok ? 'door-error' : undefined}
          onInput={(e) => {
            const f = e.currentTarget
            setFilled({ id: Boolean((f.elements.namedItem('id') as HTMLInputElement)?.value), pw: Boolean((f.elements.namedItem('password') as HTMLInputElement)?.value) })
          }}
        >
          <JsFlag />
          <input type="hidden" name="next" value={next} />
          {state && !state.ok && (
            <p id="door-error" className={styles.error} role="alert">
              {state.error}
            </p>
          )}
          <div className={styles.field}>
            <label htmlFor="door-id">نام کاربری</label>
            <div className={styles.box}>
              <span className={styles.boxIcon}>
                <UserGlyph />
              </span>
              <input id="door-id" name="id" className={styles.boxInput} dir="ltr" autoComplete="username" autoCapitalize="none" autoCorrect="off" spellCheck={false} required />
            </div>
          </div>
          <div className={styles.field}>
            <label htmlFor="door-pw">رمز</label>
            <div className={styles.box}>
              <span className={styles.boxIcon}>
                <LockGlyph />
              </span>
              <input id="door-pw" name="password" type={show ? 'text' : 'password'} className={styles.boxInput} dir="ltr" autoComplete="current-password" required />
              <button type="button" className={styles.eyeBtn} onClick={() => setShow((v) => !v)} aria-pressed={show} aria-label={show ? 'پنهان کردن رمز' : 'نمایش رمز'} title={show ? 'پنهان کردن رمز' : 'نمایش رمز'}>
                <Eye open={show} />
              </button>
            </div>
          </div>
          <button type="submit" className={styles.turn} disabled={pending || open} data-turning={pending || open || undefined}>
            <span className={styles.plate} aria-hidden="true">
              <svg viewBox="0 0 48 20" width="34" height="14" className={styles.turnKey}>
                <circle cx="9" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="2.6" />
                <path d="M16 10h29M38 10v6M32 10v4" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
              </svg>
            </span>
            <span className={styles.turnText}>{open ? 'بفرما تو' : pending ? 'در حال چرخاندن…' : 'بچرخان'}</span>
          </button>
          <p className={styles.hint}>کلید نداری؟ از مدیر کافه بخواه برایت یکی بسازد.</p>
        </form>
      </div>
    </main>
  )
}
