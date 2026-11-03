'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { formatDuration } from '@/lib/persian'
import { Waveform } from '@/ui/Waveform'
import { Cassette } from '@/modules/voices/components/Cassette'
import { MOOD_LABELS, THEME_LABELS } from '@/modules/voices/constants'
import { faNum, useDialog } from '../kit'
import kit from '../rooms.module.css'
import type { VoiceAudio } from './audio'
import { Back, type Details, type Tab } from './Back'
import type { BoothVoice, VoiceStatus } from './data'
import { fullDay, hour, inkOf, KEYS, nameOf } from './words'
import styles from './booth.module.css'
import deck from './deck.module.css'

/** Where a throw is heading: the wall to the right, out to the left (up and down read the tape). */
const towards = (dx: number): VoiceStatus => (dx > 0 ? 'approved' : 'rejected')
const FAR = 110
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const quiet = (t: EventTarget | null) => t instanceof Element && Boolean(t.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])'))

/**
 * «دسته نوار»: the open voices as a deck of tapes in a sheet. The top tape carries everything the
 * room knows about its voice, as the drawer did (who, what, when, the transport, the numbers, the
 * details, the words), and scrolls up and down to read it. Thrown sideways it decides (right: the
 * wall, left: out) and its stamp lands on it while it moves; the chosen ones, «فقط ما» and taking
 * back the last decision are keys. On a desktop the arrows throw it. The sheet is the counter's
 * own (pulled down from its head, it goes away; the page holds still).
 */
export function Deck({
  open,
  list,
  v,
  label,
  waiting,
  audio,
  canErase,
  canUndo,
  toast,
  onClose,
  onGo,
  onDecide,
  onUndo,
  onWords,
  onPhotoShown,
  onDetails,
  onErased,
  onError,
}: {
  open: boolean
  /** the shelf's voices, in the list's order */
  list: BoothVoice[]
  /** the top tape (null: the deck is done) */
  v: BoothVoice | null
  label: string
  waiting: boolean
  audio: VoiceAudio
  canErase: boolean
  canUndo: boolean
  toast: React.ReactNode
  onClose: () => void
  onGo: (id: number) => void
  onDecide: (v: BoothVoice, s: VoiceStatus) => void
  onUndo: () => void
  onWords: (v: BoothVoice, caption: string, notes: string) => void
  onPhotoShown: (v: BoothVoice, shown: boolean) => void
  onDetails: (v: BoothVoice, d: Details) => void
  onErased: (v: BoothVoice) => void
  onError: (t: string) => void
}) {
  const dialog = useDialog(open, onClose)
  const titleId = useId()
  const [tab, setTab] = useState<Tab>('stats')
  const card = useRef<HTMLElement>(null)
  const busy = useRef(false)
  const drag = useRef<{ x0: number; y0: number; dx: number; dy: number; t: number; moved: boolean; pid: number } | null>(null)

  const at = v ? list.findIndex((x) => x.id === v.id) : -1
  const prev = at > 0 ? list[at - 1] : undefined
  const next = at >= 0 ? list[at + 1] : undefined
  const under = at >= 0 ? list.slice(at + 1, at + 3) : []

  const put = (x: number, y: number, ms = 0) => {
    const el = card.current
    if (!el) return
    el.style.transition = ms ? `transform ${ms}ms cubic-bezier(0.3, 0.6, 0.4, 1), opacity ${ms}ms` : 'none'
    el.style.transform = x || y ? `translate3d(${x}px, ${y}px, 0) rotate(${x / 18}deg)` : ''
  }
  const lean = (s: VoiceStatus | null, pull: number) => {
    const el = card.current
    if (!el) return
    if (s) el.dataset.toward = s
    else delete el.dataset.toward
    el.style.setProperty('--pull', String(Math.min(1, pull)))
  }
  const rest = () => {
    if (!reduced()) put(0, 0, 260)
    else put(0, 0)
    lean(null, 0)
  }

  /** Throw the top tape for a decision (or set it aside, for «فقط ما»), then decide. */
  function take(s: VoiceStatus) {
    if (!v || busy.current) return
    const k = KEYS.find((x) => x.status === s)
    if (k?.needsConsent && !v.consent) {
      rest()
      card.current?.animate?.([{ translate: '0' }, { translate: '-8px' }, { translate: '8px' }, { translate: '0' }], { duration: reduced() ? 0 : 260 })
      return onError('فرستنده اجازه انتشار نداده؛ این صدا فقط می‌تواند پیش خودمان بماند.')
    }
    if (reduced() || !card.current) return onDecide(v, s)
    busy.current = true
    lean(s, 1)
    const w = innerWidth
    const h = innerHeight
    const d = drag.current
    if (s === 'approved') put(w, (d?.dy ?? 0) / 4, 240)
    else if (s === 'rejected') put(-w, (d?.dy ?? 0) / 4, 240)
    else if (s === 'featured') put(0, -h, 240)
    else {
      // set aside: down into the counter, a little smaller
      const el = card.current
      el.style.transition = 'transform 240ms ease-in, opacity 240ms ease-in'
      el.style.transform = 'translate3d(0, 40%, 0) scale(0.85)'
      el.style.opacity = '0'
    }
    setTimeout(() => {
      busy.current = false
      onDecide(v, s)
    }, 220)
  }

  function goTo(x: BoothVoice | undefined) {
    if (!x || busy.current) return
    onGo(x.id)
  }

  /* ---- the throw: sideways only, and not from the transport (its wave seeks), the tabs or a field */
  const down = (e: React.PointerEvent) => {
    if (busy.current || e.button !== 0) return
    if ((e.target as Element).closest('[data-no-drag], [role="tab"], input, textarea, select, a')) return
    drag.current = { x0: e.clientX, y0: e.clientY, dx: 0, dy: 0, t: e.timeStamp, moved: false, pid: e.pointerId }
  }
  const move = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d || d.pid !== e.pointerId) return
    d.dx = e.clientX - d.x0
    d.dy = e.clientY - d.y0
    if (!d.moved) {
      if (Math.hypot(d.dx, d.dy) < 8) return
      // up or down: reading on, not a throw
      if (Math.abs(d.dy) > Math.abs(d.dx)) return void (drag.current = null)
      d.moved = true
      card.current?.setPointerCapture(e.pointerId)
    }
    put(d.dx, d.dy / 4)
    lean(towards(d.dx), Math.abs(d.dx) / FAR)
  }
  const up = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d || d.pid !== e.pointerId) return
    if (!d.moved) return void (drag.current = null)
    const dist = Math.abs(d.dx)
    const speed = dist / Math.max(1, e.timeStamp - d.t)
    if (dist >= FAR || (dist > 40 && speed > 0.6)) take(towards(d.dx))
    else rest()
    // the click that ends a throw is not a press on the tape
    setTimeout(() => (drag.current = null), 0)
  }

  // the desktop: the arrows throw, H sets aside, Z takes back, the space bar plays
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (quiet(e.target) || e.metaKey || e.ctrlKey || e.altKey) return
      const onKeyEl = (e.target as Element | null)?.closest?.('button, a, [role="tab"]')
      const act = (f: () => void) => (e.preventDefault(), f())
      if (e.key === 'ArrowRight' && v) return act(() => take('approved'))
      if (e.key === 'ArrowLeft' && v) return act(() => take('rejected'))
      if (e.key === 'ArrowUp' && v) return act(() => take('featured'))
      if (e.key === 'ArrowDown') return act(() => goTo(e.shiftKey ? prev : next))
      if (e.code === 'KeyH' && v) return act(() => take('hidden'))
      if (e.code === 'KeyZ' && canUndo) return act(onUndo)
      if (e.key === ' ' && v && !onKeyEl) return act(() => audio.toggle(v))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const mine = v && audio.id === v.id
  const playing = Boolean(mine && audio.playing)
  const progress = mine ? audio.progress : 0
  const ink = v ? inkOf(v) : 'var(--abi-400)'
  const count = !v ? '' : waiting ? `${faNum(list.length - at)} نوار مانده` : `${faNum(at + 1)} از ${faNum(list.length)}`

  return (
    <dialog className={`${kit.sheet} ${deck.sheet}`} data-tone="night" {...dialog} aria-labelledby={titleId}>
      {open && (
        <>
          <div className={deck.head}>
            <h2 id={titleId} className={deck.where}>
              {label}
              {count && <span className={deck.count}>{count}</span>}
            </h2>
            <div className={deck.steps}>
              <button type="button" className={deck.step} onClick={() => goTo(prev)} disabled={!prev} aria-label="صدای قبلی">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </button>
              <button type="button" className={deck.step} onClick={() => goTo(next)} disabled={!next} aria-label="صدای بعدی">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m15 6-6 6 6 6" />
                </svg>
              </button>
              <button type="button" className={deck.step} onClick={onClose} aria-label="بستن">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
          </div>

          {v ? (
            <>
              <div className={deck.stage}>
                {under
                  .slice()
                  .reverse()
                  .map((u, i, all) => (
                    <div key={u.id} className={deck.under} data-depth={all.length - i} style={{ '--mood': inkOf(u) } as React.CSSProperties} aria-hidden="true" />
                  ))}
                <section
                  key={v.id}
                  ref={card}
                  className={deck.card}
                  aria-label={nameOf(v)}
                  style={{ '--mood': ink } as React.CSSProperties}
                  onPointerDown={down}
                  onPointerMove={move}
                  onPointerUp={up}
                  onPointerCancel={() => (drag.current = null, rest())}
                >
                  {/* the stamps a throw lands (each shows as the tape leans its way) */}
                  {(['approved', 'rejected', 'featured', 'hidden'] as const).map((s) => (
                    <span key={s} className={deck.stamp} data-s={s} data-locked={(KEYS.find((k) => k.status === s)?.needsConsent && !v.consent) || undefined} aria-hidden="true">
                      {KEYS.find((k) => k.status === s)?.needsConsent && !v.consent ? 'اجازه ندارد' : KEYS.find((k) => k.status === s)!.label}
                    </span>
                  ))}

                  {/* the open voice, as the drawer was: who, what and when beside the tape, the transport, then its tabs */}
                  <div className={deck.body}>
                    <header className={styles.top}>
                      <div className={`${styles.topTape} ${deck.tape}`}>
                        <Cassette shell={ink} title={v.title || undefined} name={v.name || undefined} photo={v.photo ?? undefined} playing={playing} progress={progress} />
                        <button
                          type="button"
                          className={deck.tapeHit}
                          onClick={() => !drag.current?.moved && audio.toggle(v)}
                          aria-pressed={playing}
                          aria-label={`${playing ? 'توقف' : 'پخش'} ${nameOf(v)}`}
                        />
                      </div>
                      <div className={styles.topText}>
                        <h3 className={styles.detailTitle}>{nameOf(v)}</h3>
                        <dl className={styles.about}>
                          <div>
                            <dt>موضوع</dt>
                            <dd>{THEME_LABELS[v.theme as keyof typeof THEME_LABELS] ?? v.theme}</dd>
                          </div>
                          <div>
                            <dt>از</dt>
                            <dd>{v.name || <span className={styles.muted}>بی‌نام</span>}</dd>
                          </div>
                          <div>
                            <dt>حس</dt>
                            <dd>
                              <span className={styles.swatch} aria-hidden="true" />
                              {MOOD_LABELS[v.mood as keyof typeof MOOD_LABELS] ?? v.mood}
                            </dd>
                          </div>
                        </dl>
                        <p className={styles.sent} suppressHydrationWarning>
                          <time dateTime={v.at}>{fullDay(new Date(v.at))}</time>، ساعت {hour.format(new Date(v.at))}
                        </p>
                      </div>
                    </header>

                    <div className={`${styles.player} ${deck.player}`} data-no-drag>
                      <button type="button" className={styles.playBig} onClick={() => audio.toggle(v)} aria-pressed={playing} aria-label={playing ? 'توقف' : 'پخش'}>
                        {playing ? (
                          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                            <rect x="6" y="5" width="4" height="14" rx="1.5" fill="currentColor" />
                            <rect x="14" y="5" width="4" height="14" rx="1.5" fill="currentColor" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                            <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
                          </svg>
                        )}
                      </button>
                      <div
                        className={styles.wave}
                        dir="ltr"
                        onPointerDown={(e) => {
                          const x = (e.clientX - e.currentTarget.getBoundingClientRect().left) / e.currentTarget.clientWidth
                          if (mine) audio.seek(x)
                          else audio.toggle(v, x)
                        }}
                      >
                        <Waveform peaks={v.peaks} progress={progress} color={ink} rest={`color-mix(in oklab, ${ink} 30%, transparent)`} height={40} />
                        {/* how far listeners stayed, along the foot of the wave */}
                        {v.stats.curve.length > 0 && v.stats.reaches >= 3 && (
                          <svg className={styles.retention} viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
                            <path d={`M0 20 ${v.stats.curve.map((c, i) => `L${i * 5} ${20 - c * 18}`).join(' ')} L100 20Z`} />
                          </svg>
                        )}
                      </div>
                      <span className={styles.clock}>
                        <span className="num">{formatDuration(progress * v.durationMs)}</span>
                        <span className={styles.clockOf}> از </span>
                        <span className="num">{formatDuration(v.durationMs)}</span>
                      </span>
                      <button type="button" className={styles.speed} onClick={audio.nextRate} aria-label={`سرعت پخش ${faNum(audio.rate)} برابر`}>
                        <span className="num">{faNum(audio.rate)}</span>×
                      </button>
                    </div>

                      <p className={`${styles.consent}`} data-ok={v.consent || undefined}>
                        <span className={styles.consentMark} aria-hidden="true">
                          {v.consent ? (
                            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                              <path d="m5 12.5 4.5 4.5L19 7.5" />
                            </svg>
                          ) : (
                            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="5" y="11" width="14" height="9" rx="2" />
                              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                            </svg>
                          )}
                        </span>
                        {v.consent ? 'فرستنده اجازه انتشار داده' : 'فقط برای کافه؛ روی دیوار نمی‌رود'}
                      </p>

                    <Back
                      key={v.id}
                      v={v}
                      canErase={canErase}
                      tab={tab}
                      onTab={setTab}
                      onRequeue={() => onDecide(v, 'pending')}
                      onWords={onWords}
                      onPhotoShown={onPhotoShown}
                      onDetails={onDetails}
                      onErased={() => onErased(v)}
                      onError={onError}
                    />
                  </div>
                </section>
              </div>

              <div className={deck.keys} role="group" aria-label="تصمیم">
                {KEYS.map((k) => (
                  <button
                    key={k.status}
                    type="button"
                    className={deck.key}
                    data-s={k.status}
                    aria-pressed={v.status === k.status}
                    // without the sender's consent it stays pressable, to say why it cannot go up
                    aria-disabled={(k.needsConsent && !v.consent) || undefined}
                    onClick={() => take(k.status)}
                  >
                    <span className={deck.keyFace} aria-hidden="true">
                      <KeyIcon s={k.status} />
                      {k.needsConsent && !v.consent && (
                        <span className={deck.keyLock}>
                          <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="5" y="11" width="14" height="9" rx="2" />
                            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                          </svg>
                        </span>
                      )}
                    </span>
                    {k.label}
                  </button>
                ))}
                <button type="button" className={deck.key} data-s="undo" disabled={!canUndo} onClick={onUndo}>
                  <span className={deck.keyFace} aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 14 4 9l5-5" />
                      <path d="M4 9h10a6 6 0 0 1 0 12h-3" />
                    </svg>
                  </span>
                  برگردان
                </button>
              </div>
              <p className={deck.tips}>
                <kbd>→</kbd> روی دیوار • <kbd>←</kbd> رد • <kbd>↑</kbd> برگزیده • <kbd>H</kbd> فقط ما • <kbd>Z</kbd> برگردان • <kbd>↓</kbd> بعدی • <kbd>فاصله</kbd> پخش
              </p>
            </>
          ) : (
            <div className={deck.done}>
              <svg viewBox="0 0 120 90" width="120" aria-hidden="true">
                <path d="M20 58c0-18 18-30 40-30s40 12 40 30v8H20z" fill="var(--red-lit)" />
                <path d="M30 40c-10-14 6-30 30-30s40 16 30 30" fill="none" stroke="var(--red-lit)" strokeWidth="9" strokeLinecap="round" />
                <circle cx="60" cy="56" r="13" fill="var(--abi-950)" />
                <circle cx="60" cy="56" r="4" fill="var(--red-lit)" />
              </svg>
              <p>{waiting ? 'صف تمام شد؛ همه صداها شنیده شدند.' : 'به ته این قفسه رسیدی.'}</p>
              <div className={deck.doneKeys}>
                {canUndo && (
                  <button type="button" className={kit.btnGhost} onClick={onUndo}>
                    برگرداندن آخری
                  </button>
                )}
                <button type="button" className={kit.btnCream} onClick={onClose}>
                  بستن
                </button>
              </div>
            </div>
          )}
          {toast && <div className={deck.toast}>{toast}</div>}
        </>
      )}
    </dialog>
  )
}

function KeyIcon({ s }: { s: VoiceStatus }) {
  const p = { viewBox: '0 0 24 24', width: 22, height: 22, fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  if (s === 'approved')
    return (
      <svg {...p}>
        <path d="m5 12.5 4.5 4.5L19 7.5" />
      </svg>
    )
  if (s === 'featured')
    return (
      <svg {...p}>
        <path d="m12 4 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4-3.9-3.8 5.4-.8z" />
      </svg>
    )
  if (s === 'hidden')
    return (
      <svg {...p}>
        <rect x="5" y="11" width="14" height="9" rx="2" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      </svg>
    )
  return (
    <svg {...p}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}
