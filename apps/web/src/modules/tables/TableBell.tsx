'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { closeIcon } from '@/modules/menu/components/popFold'
import menu from '@/modules/menu/components/menu.module.css'
import p from '@/modules/menu/components/popups.module.css'
import { toFaDigits } from '@/lib/persian'
import { noteSitting, sittingUntil, SITTING_EVENT } from './guest'
import { CALL_REASON, CALL_REASONS, type CallReason, type GuestCall, type GuestTable } from './limits'
import styles from './bell.module.css'

const post = (path: string, body: unknown) =>
  fetch(`/api/public/table/${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  })

/**
 * The waiter's key: a counter bell in three-quarter view, drawn as the die beside it on the dock
 * (its paper top, its two sky sides, the navy rim and the saffron light, from the die's own
 * colours in menu.module.css), so the keys at the thumb read as one set.
 */
const bellIcon = (
  <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" className={menu.die3d}>
    <path d="M3.6 23.4a12.4 3.9 0 0 0 24.8 0v2.1a12.4 3.9 0 0 1-24.8 0z" className={menu.dieRight} />
    <ellipse cx="16" cy="23.4" rx="12.4" ry="3.9" className={menu.dieLeft} />
    <path d="M6.6 23.2C6.6 15.6 10.6 11 16 11s9.4 4.6 9.4 12.2c-2.6 1-5.7 1.5-9.4 1.5s-6.8-.5-9.4-1.5z" className={menu.dieTop} />
    <path d="M16 11c5.4 0 9.4 4.6 9.4 12.2-1.5.6-3.2 1-5 1.2C20.4 17.4 18.8 12.6 16 11z" className={menu.dieRight} />
    <path d="M10.1 18.6c.4-2.4 1.6-4.3 3.3-5.3" className={menu.dieEdge} />
    <path d="M6.6 23.2C6.6 15.6 10.6 11 16 11s9.4 4.6 9.4 12.2M3.6 23.4a12.4 3.9 0 0 0 24.8 0v2.1a12.4 3.9 0 0 1-24.8 0zM3.6 23.4a12.4 3.9 0 0 1 24.8 0" className={menu.dieRim} />
    <path d="M16 11V8.6" className={menu.dieRim} />
    <ellipse cx="16" cy="7.6" rx="3.3" ry="1.5" className={menu.dieSun} />
    <ellipse cx="16" cy="7.6" rx="3.3" ry="1.5" className={menu.dieRim} />
  </svg>
)

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.9,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const
/** one drawing per reason, in the bell's line */
const REASON_ICON: Record<CallReason, React.ReactNode> = {
  order: (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" {...stroke}>
      <path d="M7 3.5h8l3 3V20a.5.5 0 0 1-.5.5h-10A.5.5 0 0 1 7 20z" />
      <path d="M10 9h5M10 12.5h5M10 16h3" />
    </svg>
  ),
  bill: (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" {...stroke}>
      <path d="M6 3.5h12v17l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4-2 1.4z" />
      <path d="M9 8.5h6M9 12h6M9 15.5h3" />
    </svg>
  ),
  water: (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" {...stroke}>
      <path d="M6.5 4h11l-1.6 15.2a1.5 1.5 0 0 1-1.5 1.3H9.6a1.5 1.5 0 0 1-1.5-1.3z" />
      <path d="M7.4 10c1.6-.9 3.1-.9 4.6 0s3 .9 4.6 0" />
    </svg>
  ),
  other: (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" {...stroke}>
      <path d="M8 13V6.5a1.5 1.5 0 0 1 3 0V12M11 11V4.8a1.5 1.5 0 0 1 3 0V12M14 11.5V6.3a1.5 1.5 0 0 1 3 0V14c0 3.6-2.4 6.5-5.6 6.5-2.3 0-3.6-1-4.9-3l-2-3.2a1.4 1.4 0 0 1 2.3-1.6L8 14" />
    </svg>
  ),
  urgent: (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" {...stroke}>
      <path d="M12 3.5 21 19.5H3z" />
      <path d="M12 9.5v4.5M12 16.8v.2" />
    </svg>
  ),
}

function Line({ call, left, onEnd, onRetry }: { call: GuestCall; left: number; onEnd: () => void; onRetry: () => void }) {
  const r = CALL_REASON[call.reason]
  const again = (
    <button type="button" className="btn" disabled={left > 0} onClick={onRetry}>
      دوباره زنگ بزن
      {left > 0 && <span className="num"> ({toFaDigits(left)})</span>}
    </button>
  )
  if (call.state === 'coming')
    return (
      <div className={styles.state} data-state="coming" role="status">
        <b>{call.who ? `${call.who} داره میاد` : 'الان میان پیشتون'}</b>
        <small>{r.label}</small>
        <button type="button" className="btn" onClick={onEnd}>
          اومد
        </button>
      </div>
    )
  if (call.state === 'ringing')
    return (
      <div className={styles.state} data-state="ringing" role="status">
        <b>داره زنگ می‌خوره…</b>
        <small>{r.label}</small>
        <div className={styles.keys}>
          {again}
          <button type="button" className="btn btn--ghost" onClick={onEnd}>
            منصرف شدم
          </button>
        </div>
      </div>
    )
  return (
    <div className={styles.state} data-state="failed" role="alert">
      <b>{call.state === 'unreached' ? 'زنگ به پیشخوان نرسید' : 'هنوز کسی جواب نداده'}</b>
      <small>لطفاً یه سر به پیشخوان بزنید، یا دوباره زنگ بزنید.</small>
      {again}
    </div>
  )
}

const HINT = 'abi.table.hinted'

/**
 * Where the key stands: on a phone, a round key on the menu's dock beside the tray (as the die and
 * «از نهنگ آبی بپرس»); on a desktop (the menu's own breakpoint), in the tray's bar, the tray's own pill.
 */
const wideQuery = () => window.matchMedia('(min-width: 1000px)')
function usePlace() {
  const wide = useSyncExternalStore(
    (on) => {
      const m = wideQuery()
      m.addEventListener('change', on)
      return () => m.removeEventListener('change', on)
    },
    () => wideQuery().matches,
    () => false,
  )
  const [el, setEl] = useState<HTMLElement | null>(null)
  useEffect(() => setEl(document.getElementById(wide ? 'abi-tray' : 'abi-bell-slot')), [wide])
  return { wide, el }
}

/**
 * «صدا زدن»: for an hour after a table's QR is scanned, a key of its own rises above the menu's
 * dock: the table's name and «صدا زدن گارسون», and once a call is out, what is happening to it
 * (ringing, who is on the way, or that it did not get through), so the guest never has to open
 * anything to know. The first time, a short note says what it is for.
 */
export function TableBell() {
  const [until, setUntil] = useState(0)
  const [view, setView] = useState<GuestTable | null>(null)
  const [error, setError] = useState('')
  // when each reason's key may be pressed again (this phone's clock); the seconds tick while any rests
  const [rest, setRest] = useState<Partial<Record<CallReason, number>>>({})
  const [now, setNow] = useState(0)
  const resting = Object.values(rest).some((t) => (t ?? 0) > now)
  useEffect(() => {
    if (!resting) return
    const t = setInterval(() => setNow(Date.now()), 500)
    return () => clearInterval(t)
  }, [resting])
  const leftOf = (r: CallReason) => Math.max(0, Math.ceil(((rest[r] ?? 0) - now) / 1000))
  const ref = useRef<HTMLDialogElement>(null)
  const was = useRef<Map<number, GuestCall['state']> | null>(null)
  const [hint, setHint] = useState(false)
  const keyRef = useRef<HTMLButtonElement>(null)
  const hintRef = useRef<HTMLSpanElement>(null)
  const place = usePlace()

  useEffect(() => {
    const read = () => setUntil(sittingUntil())
    read()
    window.addEventListener(SITTING_EVENT, read)
    return () => window.removeEventListener(SITTING_EVENT, read)
  }, [])

  const show = useCallback(() => {
    ref.current?.showModal()
  }, [])

  // the long ask: answered at once when anything moves, renewed while the page is in front
  useEffect(() => {
    if (!until) return
    let alive = true
    let v = 0
    let ctrl: AbortController | null = null
    const end = setTimeout(() => noteSitting(0), Math.max(0, until - Date.now()))
    const loop = async () => {
      let pause = 1000
      while (alive && document.visibilityState === 'visible') {
        ctrl = new AbortController()
        const dog = setTimeout(() => ctrl?.abort(), 30_000)
        try {
          const res = await fetch(`/api/public/table/state?v=${v}`, {
            cache: 'no-store',
            signal: ctrl.signal,
          })
          if (res.status === 401 || res.status === 404) {
            noteSitting(0)
            return
          }
          if (res.ok) {
            const next = (await res.json()) as GuestTable
            v = next.v
            pause = 1000
            // the moment the news changes, the sheet comes up by itself and the phone taps the hand
            // (the first answer only says how things stand: it never jumps up at someone just arriving)
            const news = was.current !== null && next.calls.some((c) => was.current!.get(c.id) !== c.state && c.state !== 'ringing')
            was.current = new Map(next.calls.map((c) => [c.id, c.state]))
            if (news) {
              if (!ref.current?.open) show()
              navigator.vibrate?.(180)
            }
            setView(next)
            const at = Date.now()
            setNow(at)
            setRest(Object.fromEntries(Object.entries(next.wait).map(([r, ms]) => [r, at + (ms ?? 0)])))
            setError('')
          } else await new Promise((r) => setTimeout(r, (pause = Math.min(pause * 2, 8000))))
        } catch {
          if (!alive) return
          await new Promise((r) => setTimeout(r, (pause = Math.min(pause * 2, 8000))))
        } finally {
          clearTimeout(dog)
        }
      }
    }
    const wake = () => {
      if (document.visibilityState === 'visible') void loop()
      else ctrl?.abort()
    }
    void loop()
    document.addEventListener('visibilitychange', wake)
    return () => {
      alive = false
      clearTimeout(end)
      ctrl?.abort()
      document.removeEventListener('visibilitychange', wake)
    }
  }, [until, show])

  // the note above the key, once per sitting: what this key is, for someone who just sat down
  useEffect(() => {
    if (!until) return
    let seen = ''
    try {
      seen = localStorage.getItem(HINT) ?? ''
      localStorage.setItem(HINT, String(until))
    } catch {
      // private window: the note shows each time, which does no harm
    }
    if (seen === String(until)) return
    setHint(true)
    // the note's own bar runs out and takes it away (and waits while a finger or mouse is on it);
    // this is only the backstop for a phone that runs no animations
    const t = setTimeout(() => setHint(false), 30_000)
    return () => clearTimeout(t)
  }, [until])

  const call = async (reason: CallReason, retry = false) => {
    setError('')
    const at = Date.now()
    setNow(at)
    setRest((old) => ({ ...old, [reason]: at + 20_000 }))
    try {
      const res = await post('call', { reason, retry })
      if (res.status === 401) {
        noteSitting(0)
        setError('این یک ساعت تموم شده. برای صدا زدن، QR میز را دوباره اسکن کنید.')
      } else if (res.status === 429) {
        const why = (await res.json().catch(() => null)) as {
          error?: string
        } | null
        setError(why?.error === 'soon' ? 'چند ثانیه دیگه دوباره بزنید.' : 'چند بار پشت هم زنگ زدید. لطفاً کمی صبر کنید.')
      } else if (!res.ok && res.status !== 409) setError('زنگ فرستاده نشد. لطفاً یه سر به پیشخوان بزنید.')
    } catch {
      setError('اینترنت گوشی وصل نیست، زنگ فرستاده نشد. لطفاً یه سر به پیشخوان بزنید.')
    }
  }
  const end = (id: number) => {
    post('cancel', { id }).catch(() => setError('اینترنت گوشی وصل نیست. لطفاً دوباره بزنید.'))
  }

  // the note's little point aims at the key, wherever the note itself stands (on a phone it is
  // centred on the screen, the key is one of four on the dock)
  const aim = useCallback(() => {
    const k = keyRef.current?.getBoundingClientRect()
    const h = hintRef.current
    if (!k || !h) return
    const box = h.getBoundingClientRect()
    const centre = k.left + k.width / 2
    const fromStart = getComputedStyle(h).direction === 'rtl' ? box.right - centre : centre - box.left
    h.style.setProperty('--tip', `${Math.min(Math.max(fromStart, 22), box.width - 22)}px`)
  }, [])
  useLayoutEffect(() => {
    if (!hint) return
    aim()
    addEventListener('resize', aim)
    return () => removeEventListener('resize', aim)
  }, [hint, aim, place.el])

  if (!until) return null
  const calls = view?.calls ?? []
  const called = new Set(calls.map((c) => c.reason))
  const failed = calls.find((c) => c.state === 'unreached' || c.state === 'unanswered')
  const ringing = calls.find((c) => c.state === 'ringing')
  const coming = calls.find((c) => c.state === 'coming')
  const mood = failed ? 'failed' : ringing ? 'ringing' : coming ? 'coming' : undefined
  const table = view?.table ?? ''
  // what the key says: the table and the call, or the news of the call when there is one
  const [line, small] = failed
    ? ['زنگ به پیشخوان نرسید', 'بزنید تا دوباره زنگ بزنید']
    : ringing
      ? ['داره زنگ می‌خوره…', CALL_REASON[ringing.reason].label]
      : coming
        ? [coming.who ? `${coming.who} داره میاد` : 'الان میان پیشتون', 'رسید؟ اینجا «اومد» را بزنید']
        : ['صدا زدن گارسون', table]

  const open = () => {
    setHint(false)
    show()
  }
  const note = hint && !mood && (
    <span className={styles.hintLayer}>
      <span className={styles.hint} role="status" ref={hintRef} onAnimationEnd={(e) => e.target === e.currentTarget && aim()}>
        <span className={styles.hintWords}>
          {table ? `پشت ${table} نشستید.` : 'پشت میز نشستید.'} هر وقت کاری داشتید، از اینجا صدامون کنید.
        </span>
        <button type="button" className={styles.hintClose} onClick={() => setHint(false)} aria-label="بستن یادداشت">
          {closeIcon}
        </button>
        <span className={styles.hintTrack} aria-hidden="true">
          <span className={styles.hintTime} onAnimationEnd={() => setHint(false)} />
        </span>
        <span className={styles.hintTip} aria-hidden="true" />
      </span>
    </span>
  )
  const slot = place.wide ? (
    <span className={styles.slot} data-table-key>
      {note}
      <button type="button" ref={keyRef} className={`${menu.trayBtn} ${styles.key}`} data-key data-mood={mood} onClick={open} aria-haspopup="dialog">
        <span className={styles.bell}>{bellIcon}</span>
        <span className={styles.words}>
          <b>{line}</b>
          {small && <small>{small}</small>}
        </span>
      </button>
    </span>
  ) : (
    <span className={`${styles.slot} ${styles.inDock}`} data-table-key>
      {note}
      <button
        type="button"
        ref={keyRef}
        className={`btn btn--ghost btn--round ${menu.dockKey} ${styles.round}`}
        data-mood={mood}
        onClick={open}
        aria-haspopup="dialog"
        aria-label={mood ? `${line}، ${table}` : `صدا زدن گارسون، ${table}`}
      >
        {bellIcon}
        {mood && <span className={styles.dot} aria-hidden="true" />}
      </button>
    </span>
  )

  return (
    <>
      {place.el ? createPortal(slot, place.el) : null}
      <dialog
        ref={ref}
        className={`${p.pop} ${p.tray} ${styles.sheet}`}
        tabIndex={-1}
        aria-label="صدا زدن از میز"
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close()
        }}
      >
        <div className={`${p.paper} ${styles.paper}`}>
          <div className={styles.head}>
            <h2 className={p.title}>چی لازم دارید؟</h2>
            <button type="button" className={`btn btn--ghost btn--round ${p.close}`} onClick={() => ref.current?.close()} aria-label="بستن">
              {closeIcon}
            </button>
          </div>
          {view && <p className={p.fine}>از {view.table}؛ زنگ همان لحظه پشت پیشخوان می‌خورد.</p>}
          {calls.length > 0 && (
            <div className={styles.states}>
              {calls.map((c) => (
                <Line key={c.id} call={c} left={leftOf(c.reason)} onEnd={() => end(c.id)} onRetry={() => void call(c.reason, true)} />
              ))}
            </div>
          )}
          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}
          <div className={styles.reasons}>
            {CALL_REASONS.filter((r) => !called.has(r.key)).map((r) => {
              const left = leftOf(r.key)
              return (
                <button
                  key={r.key}
                  type="button"
                  className={`btn ${r.key === 'urgent' ? 'btn--red' : 'btn--ghost'} ${styles.reason}`}
                  data-urgent={r.key === 'urgent' || undefined}
                  disabled={left > 0}
                  onClick={() => void call(r.key)}
                >
                  {REASON_ICON[r.key]}
                  <span>
                    {r.label}
                    {left > 0 && <span className="num"> ({toFaDigits(left)})</span>}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </dialog>
    </>
  )
}
