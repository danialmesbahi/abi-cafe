'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { closeIcon, useFold } from '@/modules/menu/components/popFold'
import p from '@/modules/menu/components/popups.module.css'
import { toFaDigits } from '@/lib/persian'
import { noteSitting, sittingUntil, SITTING_EVENT } from './guest'
import { CALL_REASON, CALL_REASONS, type CallReason, type GuestCall, type GuestTable } from './limits'
import styles from './bell.module.css'

const post = (path: string, body: unknown) => fetch(`/api/public/table/${path}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })

const bellIcon = (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z" />
    <path d="M10 21.5h4" />
  </svg>
)

function Line({ call, left, onEnd, onRetry }: { call: GuestCall; left: number; onEnd: () => void; onRetry: () => void }) {
  const r = CALL_REASON[call.reason]
  const again = (
    <button type="button" className="btn" disabled={left > 0} onClick={onRetry}>
      دوباره زنگ بزن{left > 0 && <span className="num"> ({toFaDigits(left)})</span>}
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

/**
 * «صدا زدن»: the key beside the tray, for an hour after a table's QR is scanned. Tap, say why,
 * and the sheet says what is happening: ringing, someone is on the way, or it did not get through.
 */
export function TableBell({ keyClass }: { keyClass: string }) {
  const [until, setUntil] = useState(0)
  const [view, setView] = useState<GuestTable | null>(null)
  const [error, setError] = useState('')
  const [isOpen, setOpen] = useState(false)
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
  const was = useRef<Map<number, GuestCall['state']>>(new Map())
  useFold(ref, isOpen)

  useEffect(() => {
    const read = () => setUntil(sittingUntil())
    read()
    window.addEventListener(SITTING_EVENT, read)
    return () => window.removeEventListener(SITTING_EVENT, read)
  }, [])

  const show = useCallback(() => {
    ref.current?.showModal()
    setOpen(true)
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
          const res = await fetch(`/api/public/table/state?v=${v}`, { cache: 'no-store', signal: ctrl.signal })
          if (res.status === 401 || res.status === 404) {
            noteSitting(0)
            return
          }
          if (res.ok) {
            const next = (await res.json()) as GuestTable
            v = next.v
            pause = 1000
            // the moment the news changes, the sheet comes up by itself and the phone taps the hand
            const news = next.calls.some((c) => was.current.get(c.id) !== c.state && c.state !== 'ringing')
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
        const why = (await res.json().catch(() => null)) as { error?: string } | null
        setError(why?.error === 'soon' ? 'چند ثانیه دیگه دوباره بزنید.' : 'چند بار پشت هم زنگ زدید. لطفاً کمی صبر کنید.')
      }
      else if (!res.ok && res.status !== 409) setError('زنگ فرستاده نشد. لطفاً یه سر به پیشخوان بزنید.')
    } catch {
      setError('اینترنت گوشی وصل نیست، زنگ فرستاده نشد. لطفاً یه سر به پیشخوان بزنید.')
    }
  }
  const end = (id: number) => {
    post('cancel', { id }).catch(() => setError('اینترنت گوشی وصل نیست. لطفاً دوباره بزنید.'))
  }

  if (!until) return null
  const calls = view?.calls ?? []
  const called = new Set(calls.map((c) => c.reason))
  const mood = calls.some((c) => c.state === 'unreached' || c.state === 'unanswered') ? 'failed' : calls.some((c) => c.state === 'ringing') ? 'ringing' : calls.some((c) => c.state === 'coming') ? 'coming' : undefined

  return (
    <>
      <button type="button" className={`btn btn--ghost btn--round ${keyClass} ${styles.key}`} data-mood={mood} onClick={show} aria-haspopup="dialog" aria-label="صدا زدن از میز">
        {bellIcon}
      </button>
      <dialog
        ref={ref}
        className={`${p.pop} ${p.tray}`}
        tabIndex={-1}
        aria-label="صدا زدن از میز"
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close()
        }}
        onClose={() => setOpen(false)}
      >
        <div className={p.cloth} data-cloth>
          <div className={p.bar}>
            <button type="button" className={`btn btn--ghost btn--round ${p.close}`} onClick={() => ref.current?.close()} aria-label="بستن">
              {closeIcon}
            </button>
          </div>
        </div>
        <div className={p.paper}>
          <h2 className={p.title}>چی لازم دارید؟</h2>
          {view && <p className={p.fine}>از {view.table}</p>}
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
                <button key={r.key} type="button" className={`btn ${r.key === 'urgent' ? 'btn--red' : 'btn--cream'}`} disabled={left > 0} onClick={() => void call(r.key)}>
                  {r.label}
                  {left > 0 && <span className="num"> ({toFaDigits(left)})</span>}
                </button>
              )
            })}
          </div>
        </div>
      </dialog>
    </>
  )
}
