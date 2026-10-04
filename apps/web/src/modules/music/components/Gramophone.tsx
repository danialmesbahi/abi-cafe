'use client'

/* eslint-disable @next/next/no-img-element */
import { memo, useEffect, useRef, useState } from 'react'
import { formatDuration, toFaDigits } from '@/lib/persian'
import {
  elapsed,
  getAnalyser,
  pauseAudio,
  seekAudio,
  setQueue,
  toggleAudio,
  unlockAudio,
  usePlayer,
  type Playable,
} from '@/modules/voices/components/player'
import type { RecordVM } from '../queries'
import { Bars, ChevronEnd, ChevronStart, CloseIcon, GridIcon, NextIcon, PauseIcon, PlayIcon, PrevIcon } from './icons'
import styles from './gramophone.module.css'

/*
 * Geometry of the illustrated gramophone (public/brand/gramophone.webp, drawn on 1400×1400 units).
 * Measured from the drawing: the platter's centre (803, 888), rx 226, ry/rx 0.263; the bell's
 * rim is leftmost at about (232, 530) and opens a little upward.
 */
const PLATTER = { cx: 803, cy: 888, r: 212, squash: 0.263 }
/** The tonearm pivots at the horn's bracket; its needle lands on the outer grooves (≈0.7 r). */
const ARM = { px: 1046, py: 848, len: 165, playDeg: 155, restDeg: 192 }
/** The horn: its neck (x, y), the angle of its axis toward the mouth, how far the bell's rim
 *  reaches from the neck (a little beyond it), and the half-angle the mouth spans. */
const HORN = { x: 949, y: 617, axis: 189, reach: 745, spread: 25 }
/** One sound arc just outside the bell's rim, ±spread° around the horn's axis (local +x). */
const WAVE = (() => {
  const a = (HORN.spread * Math.PI) / 180
  const x = Math.round(HORN.reach * Math.cos(a))
  const y = Math.round(HORN.reach * Math.sin(a))
  return `M${x} ${-y} A${HORN.reach} ${HORN.reach} 0 0 1 ${x} ${y}`
})()

const TONE: Record<RecordVM['tone'], { label: string; ink: string }> = {
  sky: { label: '#6fa5d4', ink: '#1b2563' },
  cream: { label: '#f4e5bf', ink: '#1b2563' },
  navy: { label: '#1b2563', ink: '#f4e5bf' },
  red: { label: '#d8412f', ink: '#fbf9f4' },
  palm: { label: '#4c6b58', ink: '#f4e5bf' },
  sand: { label: '#efe7d6', ink: '#1b2563' },
}

const toPlayable = (rec: RecordVM): Playable => ({
  id: rec.id,
  url: rec.url,
  kind: 'track',
  title: rec.title,
  artist: rec.artist,
  artwork: rec.sleeve?.src,
})
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

/**
 * «گرامافون آبی». Pick a record from the crate: it flies onto the platter, the tonearm swings
 * over and drops, and the café's own music plays while sound leaves the horn. One audio channel
 * for the whole site, so a voice and a song never overlap; nothing plays until someone chooses.
 * The records line up as a queue: next / previous work here and in the mini player, and when
 * a record ends the next one goes on.
 */
export function Gramophone({ records }: { records: RecordVM[] }) {
  const p = usePlayer()
  const [placed, setPlaced] = useState<string | null>(null)
  const [cue, setCue] = useState<string | null>(null)
  const busy = useRef(false)
  const stageRef = useRef<HTMLDivElement>(null)
  const platterRef = useRef<SVGEllipseElement>(null)
  const crateRef = useRef<HTMLUListElement>(null)
  const wavesRef = useRef<SVGGElement>(null)
  const rafRef = useRef(0)
  // the stage is on screen (or nearly): only then do its record turn, its horn breathe and the
  // analyser run; scrolled away, the music plays on and the drawing rests (phones stay cool)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setNear(Boolean(e?.isIntersecting)), { rootMargin: '120px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => setQueue(records.map(toPlayable)), [records])

  const index = records.findIndex((r) => r.id === placed)
  const current = index >= 0 ? records[index]! : null
  const isCurrent = p.kind === 'track' && p.id === placed
  const playing = isCurrent && p.playing
  const loading = isCurrent && p.loading
  const arm = !current ? 'rest' : cue === placed ? 'cue' : playing || loading ? 'down' : isCurrent ? 'up' : 'rest'

  // The mini player (or the end of a record) changed the track: the platter follows.
  useEffect(() => {
    if (busy.current) return
    if (p.kind === 'track' && p.id && p.id !== placed && records.some((r) => r.id === p.id)) setPlaced(p.id)
  }, [p.kind, p.id, placed, records])

  // The horn breathes: read the analyser every other frame and write one CSS variable on the
  // waves alone (no re-render, nothing else restyled); only while the stage is in sight.
  useEffect(() => {
    const waves = wavesRef.current
    if (!waves) return
    cancelAnimationFrame(rafRef.current)
    if (!playing || !near || reduced()) {
      waves.style.setProperty('--amp', '0')
      return
    }
    const an = getAnalyser()
    if (!an) return
    const data = new Uint8Array(an.frequencyBinCount)
    let smooth = 0
    let odd = false
    let last = ''
    const loop = () => {
      rafRef.current = requestAnimationFrame(loop)
      if ((odd = !odd)) return
      an.getByteFrequencyData(data)
      let sum = 0
      for (let i = 2; i < 40; i++) sum += data[i]!
      smooth = smooth * 0.7 + (sum / 38 / 255) * 0.3
      const v = smooth.toFixed(2)
      if (v !== last) waves.style.setProperty('--amp', (last = v))
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [playing, near])

  /** On a phone the crate sits below the gramophone: bring the platter into view first. */
  const showStage = async () => {
    const st = stageRef.current?.getBoundingClientRect()
    if (!st) return
    const header = 76
    const hidden = st.top < header - st.height * 0.35 || st.bottom > innerHeight + st.height * 0.35
    if (!hidden) return
    window.scrollBy({ top: st.top - header, behavior: reduced() ? 'auto' : 'smooth' })
    await wait(reduced() ? 0 : 450)
  }

  const flyFrom = async (from: HTMLElement, rec: RecordVM) => {
    const target = platterRef.current?.getBoundingClientRect()
    const src = from.getBoundingClientRect()
    if (!target || reduced() || src.width === 0) return
    const disc = document.createElement('div')
    disc.className = styles.flyingDisc!
    const label = document.createElement('span')
    label.className = styles.flyLabel!
    label.style.setProperty('--label', TONE[rec.tone].label)
    if (rec.sleeve) label.style.backgroundImage = `url("${rec.sleeve.src}")`
    disc.appendChild(label)
    document.body.appendChild(disc)
    const size = Math.min(src.width, src.height) * 0.92
    const toW = target.width * (PLATTER.r / 226)
    const s1 = toW / size
    const x0 = src.left + src.width / 2 - size / 2
    const y0 = src.top + src.height / 2 - size / 2
    const x1 = target.left + target.width / 2 - size / 2
    const y1 = target.top + target.height / 2 - size / 2
    Object.assign(disc.style, { width: `${size}px`, height: `${size}px` })
    const anim = disc.animate(
      [
        { transform: `translate(${x0}px, ${y0}px) rotate(0deg) scale(1, 1)` },
        {
          transform: `translate(${(x0 + x1) / 2}px, ${Math.min(y0, y1) - 80}px) rotate(200deg) scale(${(1 + s1) / 2}, ${(1 + s1 * PLATTER.squash) / 2})`,
          offset: 0.55,
        },
        { transform: `translate(${x1}px, ${y1}px) rotate(360deg) scale(${s1}, ${s1 * PLATTER.squash})` },
      ],
      { duration: 720, easing: 'cubic-bezier(.3,.7,.2,1)' },
    )
    await anim.finished.catch(() => undefined)
    disc.remove()
  }

  /** The sleeve of a record, if it is in sight in the crate (the flight starts there). */
  const sleeveInSight = (id: string): HTMLElement | null => {
    const list = crateRef.current
    const el = list?.querySelector<HTMLElement>(`[data-record="${id}"]`)
    if (!list || !el) return null
    const l = list.getBoundingClientRect()
    const r = el.getBoundingClientRect()
    return r.right > l.left + 8 && r.left < l.right - 8 ? el : null
  }

  const choose = async (rec: RecordVM, from?: HTMLElement | null) => {
    if (busy.current) return
    getAnalyser() // create the audio graph inside the user gesture
    unlockAudio() // …and let the record start after its flight (Safari asks for the gesture)
    if (placed === rec.id) {
      toggleAudio(toPlayable(rec))
      return
    }
    busy.current = true
    try {
      pauseAudio()
      await showStage()
      setPlaced(null)
      const src = sleeveInSight(rec.id) ?? from
      if (src) await flyFrom(src, rec)
      setPlaced(rec.id)
      setCue(rec.id) // the arm swings over and drops…
      await wait(reduced() ? 0 : 480)
      toggleAudio(toPlayable(rec)) // …and the needle meets the groove
    } finally {
      setCue(null)
      busy.current = false
    }
  }

  // one function for the crate's whole life (it is memoised: the time ticking on the deck
  // does not re-render the sleeves); it always calls the latest choose
  const chooseRef = useRef(choose)
  chooseRef.current = choose
  const [onChoose] = useState(() => (rec: RecordVM, el: HTMLElement) => void chooseRef.current(rec, el))

  const n = records.length
  const play = (e: React.MouseEvent<HTMLElement>) => {
    if (current) {
      getAnalyser()
      toggleAudio(toPlayable(current))
    } else if (records[0]) void choose(records[0], e.currentTarget)
  }
  const next = (e: React.MouseEvent<HTMLElement>) => {
    const rec = records[(index + 1) % n]
    if (rec) void choose(rec, e.currentTarget)
  }
  const prev = (e: React.MouseEvent<HTMLElement>) => {
    if (current && isCurrent && elapsed() > 3) return seekAudio(current.id, 0)
    const rec = records[index < 0 ? n - 1 : (index - 1 + n) % n]
    if (rec) void choose(rec, e.currentTarget)
  }

  const tone = current ? TONE[current.tone] : TONE.sky
  const state = !current ? 'empty' : playing ? 'playing' : 'paused'
  const kicker = !current
    ? 'گرامافون آماده است'
    : playing
      ? 'در حال پخش'
      : loading || cue
        ? 'سوزن روی صفحه…'
        : 'روی گرامافون، مکث'
  const played = isCurrent && p.duration ? p.progress * p.duration * 1000 : 0

  return (
    <div className={styles.gramophone}>
      <div className={styles.stage} ref={stageRef} data-playing={playing || undefined} data-away={!near || undefined}>
        <img className={styles.body} src="/brand/gramophone.webp" alt="گرامافون کافه آبی: جعبه چوبی و بوق آبی" width={760} height={760} loading="lazy" decoding="async" />
        <svg className={styles.overlay} viewBox="0 0 1400 1400" aria-hidden="true">
          <defs>
            <clipPath id="gr-label">
              <circle r="86" />
            </clipPath>
            <radialGradient id="gr-vinyl" r="0.5">
              <stop offset="0.3" stopColor="#222236" />
              <stop offset="0.72" stopColor="#101022" />
              <stop offset="1" stopColor="#1c1c30" />
            </radialGradient>
          </defs>

          {/* sound leaving the horn's mouth: arcs centred on the horn's neck, along its axis, as
              wide as the mouth; each one widens out of the bell and fades (scaled from the neck) */}
          <g transform={`translate(${HORN.x} ${HORN.y}) rotate(${HORN.axis})`}>
            <g className={styles.waves} ref={wavesRef}>
              {[0, 1, 2].map((i) => (
                <path key={i} className={styles.wave} d={WAVE} />
              ))}
            </g>
          </g>

          {/* target ellipse (for the flight) */}
          <ellipse ref={platterRef} cx={PLATTER.cx} cy={PLATTER.cy} rx={226} ry={59.5} fill="none" />

          {current && (
            <g transform={`translate(${PLATTER.cx} ${PLATTER.cy}) scale(1 ${PLATTER.squash})`} className={styles.recordIn} key={current.id}>
              <circle r={PLATTER.r} cy={20} fill="rgb(14 18 56 / .35)" />
              <g className={styles.spin} data-on={playing || undefined}>
                <circle r={PLATTER.r} fill="url(#gr-vinyl)" />
                {[198, 182, 166, 150, 134, 118, 102].map((r) => (
                  <circle key={r} r={r} fill="none" stroke="rgb(255 255 255 / .07)" strokeWidth="2" />
                ))}
                <circle r="88" fill={tone.label} />
                {current.sleeve ? (
                  <image href={current.sleeve.src} x={-86} y={-86} width={172} height={172} clipPath="url(#gr-label)" preserveAspectRatio="xMidYMid slice" />
                ) : (
                  <>
                    <circle r="34" fill="none" stroke={tone.ink} strokeWidth="4" />
                    <circle cy="-62" r="8" fill={tone.ink} />
                  </>
                )}
              </g>
              {/* the light stays where it is while the record turns under it */}
              <path
                d={`M${-PLATTER.r * 0.82} ${-PLATTER.r * 0.28} A ${PLATTER.r * 0.88} ${PLATTER.r * 0.88} 0 0 1 ${-PLATTER.r * 0.28} ${-PLATTER.r * 0.82}`}
                stroke="rgb(255 255 255 / .2)"
                strokeWidth="12"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d={`M${PLATTER.r * 0.8} ${PLATTER.r * 0.32} A ${PLATTER.r * 0.86} ${PLATTER.r * 0.86} 0 0 1 ${PLATTER.r * 0.4} ${PLATTER.r * 0.74}`}
                stroke="rgb(255 255 255 / .1)"
                strokeWidth="8"
                fill="none"
                strokeLinecap="round"
              />
              <circle r="9" fill="#f4e5bf" stroke="#1b2563" strokeWidth="4" />
            </g>
          )}

          {/* tonearm and sound box: swings over the record, then drops onto it */}
          <g transform={`translate(${ARM.px} ${ARM.py})`}>
            <g className={styles.arm} data-arm={arm}>
              {/* invisible disc centred on the pivot: makes fill-box centre == pivot */}
              <circle r={ARM.len + 90} fill="none" />
              <g transform={`rotate(${ARM.playDeg})`}>
                <path className={styles.armShadow} d={`M0 4 L${ARM.len} 22`} stroke="rgb(6 8 28 / .55)" strokeWidth="16" strokeLinecap="round" />
              </g>
              <g className={styles.lift}>
                <g transform={`rotate(${ARM.playDeg})`}>
                  <path
                    d={`M0 -14 L${ARM.len - 24} -8 Q${ARM.len - 14} -8 ${ARM.len - 14} 0 Q${ARM.len - 14} 8 ${ARM.len - 24} 8 L0 14 Z`}
                    fill="#f4e5bf"
                    stroke="#1b2563"
                    strokeWidth="5"
                    strokeLinejoin="round"
                  />
                  <rect x="34" y="-14" width="12" height="28" rx="4" fill="#e6b43f" stroke="#1b2563" strokeWidth="4" />
                  <g transform={`translate(${ARM.len} 0) rotate(${-ARM.playDeg})`}>
                    <path d="M0 20 L-3 40" stroke="#1b2563" strokeWidth="5" strokeLinecap="round" />
                    <ellipse rx="31" ry="25" fill="#6fa5d4" stroke="#1b2563" strokeWidth="5" />
                    <ellipse rx="17" ry="13" fill="#f4e5bf" stroke="#1b2563" strokeWidth="3.5" />
                    <circle r="4.5" fill="#1b2563" />
                  </g>
                </g>
              </g>
              <circle r="21" fill="#7a4a2a" stroke="#1b2563" strokeWidth="5" />
              <circle r="9" fill="#d8412f" stroke="#1b2563" strokeWidth="3" />
            </g>
          </g>
        </svg>
      </div>

      <div className={styles.side}>
        <section className={styles.deck} data-state={state} aria-label="روی گرامافون">
          <div className={styles.plate} aria-live="polite">
            <p className={styles.kicker}>
              <span className={styles.dot} aria-hidden="true" />
              {kicker}
              {current && n > 1 && (
                <span className={styles.pos}>
                  {' • '}صفحه {toFaDigits(index + 1)} از {toFaDigits(n)}
                </span>
              )}
            </p>
            <h3 className={styles.title}>{current ? current.title : 'صفحه‌ای روی گرامافون نیست'}</h3>
            <p className={styles.artist}>
              {current ? current.artist || 'موسیقی آبی' : 'یکی از جعبه بردار، یا پخش را بزن.'}
            </p>
            {current?.note && <p className={styles.note}>{current.note}</p>}
          </div>

          {/* playback controls read left to right in every language */}
          <div className={styles.player} dir="ltr">
            <input
              className={styles.progress}
              type="range"
              min={0}
              max={1000}
              value={isCurrent ? Math.round(p.progress * 1000) : 0}
              onChange={(e) => current && seekAudio(current.id, Number(e.target.value) / 1000)}
              disabled={!isCurrent || !p.duration}
              aria-label="جای پخش"
              aria-valuetext={isCurrent && p.duration ? `${formatDuration(played)} از ${formatDuration(p.duration * 1000)}` : 'هنوز پخش نشده'}
              style={{ '--pct': `${isCurrent ? p.progress * 100 : 0}%` } as React.CSSProperties}
            />
            <span className={`num ${styles.time}`} data-at="played" aria-hidden="true">
              {formatDuration(played)}
            </span>
            <span className={`num ${styles.time}`} data-at="total" aria-hidden="true">
              {isCurrent && p.duration ? formatDuration(p.duration * 1000) : '–:––'}
            </span>
            <div className={styles.transport}>
              <Key label="صفحه قبلی" onClick={prev} disabled={n < 2}>
                <PrevIcon size={22} />
              </Key>
              <Key label={playing ? 'توقف' : 'پخش'} onClick={play} big>
                {loading || cue ? <span className={styles.loader} aria-hidden="true" /> : playing ? <PauseIcon size={28} /> : <PlayIcon size={28} />}
              </Key>
              <Key label="صفحه بعدی" onClick={next} disabled={n < 2}>
                <NextIcon size={22} />
              </Key>
            </div>
          </div>
          {isCurrent && p.error && (
            <p className={styles.error} role="alert">
              {p.error}
            </p>
          )}
        </section>

        <Crate records={records} placed={placed} playing={playing} listRef={crateRef} onChoose={onChoose} />
      </div>
    </div>
  )
}

/** A round key on its own base, like the hero's keys: it sinks onto the base when pressed. */
function Key({
  label,
  big,
  disabled,
  onClick,
  children,
}: {
  label: string
  big?: boolean
  disabled?: boolean
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void
  children: React.ReactNode
}) {
  return (
    <button type="button" className={styles.key} data-key data-big={big || undefined} aria-label={label} disabled={disabled} onClick={onClick}>
      <span className={styles.keyBase} aria-hidden="true" />
      <span className={styles.keyFace}>{children}</span>
    </button>
  )
}

/**
 * The crate: sleeves with their records peeking out of the top (the one on the platter is an
 * empty sleeve). One row of whole sleeves to flip through (swipe, drag with a mouse, the arrows,
 * or the arrow keys). At its two ends the rest of the crate stands in stacks, with how many
 * each holds: sleeves rise out of the coming stack and sink into the other as the row moves,
 * so it is plain there is more (a tap on a stack flips that way). «همه» opens the whole crate in a
 * panel over the page (nothing below moves); picking a record there puts it on.
 * The record on the platter stays in sight and wears the dancing bars.
 */
const Crate = memo(function Crate({
  records,
  placed,
  playing,
  listRef,
  onChoose,
}: {
  records: RecordVM[]
  placed: string | null
  playing: boolean
  listRef: React.RefObject<HTMLUListElement | null>
  onChoose: (rec: RecordVM, el: HTMLElement) => void
}) {
  const [open, setOpen] = useState(false)
  const sheet = useRef<HTMLDialogElement>(null)
  const [view, setView] = useState({ start: true, end: true, before: 0, after: 0, top: 0, h: 0 })
  const meterRef = useRef<HTMLSpanElement>(null)
  const count = records.length

  // Which part of the row is in sight (arrows, the stacks' counts and the little meter follow it),
  // and the two stacks at its ends: a sleeve that leaves the row slides under its neighbour into
  // a stack at the row's edge (each one deeper in the stack a little lower, smaller and darker);
  // swiping on, the sleeve on top of the coming stack rises into the row. The sleeves only move
  // (transforms on the button; the row's own layout and scrolling stay native).
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    let frame = 0
    const read = () => {
      frame = 0
      // RTL: scrollLeft runs from 0 (start, right edge) to negative values (end)
      const pos = Math.abs(list.scrollLeft)
      const w = list.scrollWidth || 1
      const box = list.getBoundingClientRect()
      const cs = getComputedStyle(list)
      const gutter = parseFloat(cs.paddingLeft) || 0
      const gap = parseFloat(cs.columnGap) || 0
      const wl = box.left + gutter
      const wr = box.right - gutter
      const rtl = cs.direction === 'rtl'
      let left = 0
      let right = 0
      for (const li of Array.from(list.children) as HTMLElement[]) {
        const r = li.getBoundingClientRect()
        const step = r.width + gap
        const outL = wl - r.left
        const outR = r.right - wr
        const out = outL > 0.5 ? outL : outR > 0.5 ? outR : 0
        const d = out / step
        if (d > 0.5) outL > 0.5 ? left++ : right++
        const sink = 6 * Math.min(d, 4)
        const tx = out === 0 ? 0 : outL > 0.5 ? outL - sink : -(outR - sink)
        const was = li.dataset.out !== undefined
        if (d === 0 && !was) continue // in the row, and it was already: nothing to touch
        li.toggleAttribute('data-out', d > 0)
        li.style.setProperty('--d', d.toFixed(3))
        li.style.setProperty('--tx', `${tx.toFixed(1)}px`)
        li.style.setProperty('--o', outL > 0.5 ? 'left' : 'right')
        li.style.zIndex = String(10 - Math.ceil(d))
        li.toggleAttribute('data-stacked', d > 0.35)
        li.style.visibility = d > 5 ? 'hidden' : ''
      }
      const cover = list.querySelector<HTMLElement>('[data-cover]')
      // the little meter moves with the row directly; React hears only when something it shows
      // changes (an arrow, a stack's count), not on every frame of a swipe
      const m = meterRef.current
      if (m) {
        m.style.insetInlineStart = `${(pos / w) * 100}%`
        m.style.width = `${Math.min(100, (list.clientWidth / w) * 100)}%`
      }
      const next = {
        start: pos < 4,
        end: pos + list.clientWidth >= list.scrollWidth - 4,
        before: rtl ? right : left,
        after: rtl ? left : right,
        top: Math.round(cover ? cover.getBoundingClientRect().top - box.top : 0),
        h: cover?.offsetHeight ?? 0,
      }
      setView((v) => ((Object.keys(next) as (keyof typeof next)[]).every((k) => v[k] === next[k]) ? v : next))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }
    read()
    list.addEventListener('scroll', onScroll, { passive: true })
    const ro = new ResizeObserver(onScroll)
    ro.observe(list)
    return () => {
      list.removeEventListener('scroll', onScroll)
      ro.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [count, listRef])

  // Keep the record on the platter in sight (next / previous / the end of a record move it).
  useEffect(() => {
    const list = listRef.current
    if (!list || !placed) return
    const el = list.querySelector(`[data-record="${placed}"]`)?.closest('li')
    if (!el) return
    const l = list.getBoundingClientRect()
    const r = el.getBoundingClientRect()
    const behavior = reduced() ? 'auto' : 'smooth'
    if (r.right > l.right) list.scrollBy({ left: r.right - l.right + 4, behavior })
    else if (r.left < l.left) list.scrollBy({ left: r.left - l.left - 4, behavior })
  }, [placed, listRef])

  // With a mouse, the row can be dragged like a crate being flipped through.
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    let id = -1
    let x0 = 0
    let s0 = 0
    let moved = false
    const swallow = (e: Event) => {
      e.stopPropagation()
      e.preventDefault()
    }
    const down = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      id = e.pointerId
      x0 = e.clientX
      s0 = list.scrollLeft
      moved = false
    }
    const move = (e: PointerEvent) => {
      if (e.pointerId !== id) return
      const dx = e.clientX - x0
      if (!moved && Math.abs(dx) > 6) {
        moved = true
        list.setPointerCapture(id)
        list.dataset.drag = ''
      }
      if (moved) list.scrollLeft = s0 - dx
    }
    const up = (e: PointerEvent) => {
      if (e.pointerId !== id) return
      id = -1
      if (!moved) return
      delete list.dataset.drag
      // the click that ends a drag must not put a record on
      list.addEventListener('click', swallow, { capture: true, once: true })
      setTimeout(() => list.removeEventListener('click', swallow, { capture: true }), 0)
    }
    list.addEventListener('pointerdown', down)
    list.addEventListener('pointermove', move)
    list.addEventListener('pointerup', up)
    list.addEventListener('pointercancel', up)
    return () => {
      list.removeEventListener('pointerdown', down)
      list.removeEventListener('pointermove', move)
      list.removeEventListener('pointerup', up)
      list.removeEventListener('pointercancel', up)
    }
  }, [listRef])

  // the whole crate, in its own panel (a modal dialog: Escape and a tap outside close it)
  // The panel itself takes focus when it opens (Tab then reaches the close key), and a tap that
  // closes it leaves no focus ring behind on «همه»; Escape still hands focus back to it.
  const byPointer = useRef(false)
  useEffect(() => {
    const d = sheet.current
    if (!d) return
    if (open && !d.open) {
      d.showModal()
      d.focus({ preventScroll: true })
    }
    if (!open && d.open) d.close()
    if (!open && byPointer.current) {
      byPointer.current = false
      ;(document.activeElement as HTMLElement | null)?.blur()
    }
  }, [open])
  const pickFromSheet = (rec: RecordVM) => {
    setOpen(false)
    const btn = listRef.current?.querySelector<HTMLElement>(`[data-record="${rec.id}"]`)
    if (!btn) return
    // bring its sleeve into the row first, so it flies onto the platter from where it stands
    const list = listRef.current!
    const l = list.getBoundingClientRect()
    const r = btn.getBoundingClientRect()
    if (r.right > l.right) list.scrollBy({ left: r.right - l.right + 4 })
    else if (r.left < l.left) list.scrollBy({ left: r.left - l.left - 4 })
    requestAnimationFrame(() => onChoose(rec, btn))
  }

  const flip = (dir: 1 | -1) => {
    const list = listRef.current
    if (list) list.scrollBy({ left: -dir * list.clientWidth * 0.8, behavior: reduced() ? 'auto' : 'smooth' })
  }

  // Arrow keys walk the sleeves in reading order (RTL: ← is the next one).
  const onKey = (e: React.KeyboardEvent<HTMLUListElement>) => {
    const list = listRef.current
    if (!list) return
    const btns = [...list.querySelectorAll<HTMLButtonElement>('[data-record]')]
    const i = btns.indexOf(document.activeElement as HTMLButtonElement)
    if (i < 0) return
    const rtl = getComputedStyle(list).direction === 'rtl'
    const keys: Record<string, number> = {
      ArrowLeft: rtl ? i + 1 : i - 1,
      ArrowRight: rtl ? i - 1 : i + 1,
      Home: 0,
      End: btns.length - 1,
    }
    const j = keys[e.key]
    if (j === undefined) return
    e.preventDefault()
    btns[Math.max(0, Math.min(btns.length - 1, j))]?.focus()
  }

  const overflow = !(view.start && view.end)
  return (
    <div className={styles.crate} data-start={view.start || undefined} data-end={view.end || undefined}>
      <div className={styles.crateHead}>
        <p className={styles.crateTitle}>
          جعبه صفحه‌ها <span className={styles.crateCount}>• {toFaDigits(count)} صفحه</span>
        </p>
        <div className={styles.tools}>
          {overflow && (
            <>
              <button type="button" className={styles.arrow} data-key aria-label="صفحه‌های قبلی" disabled={view.start} onClick={() => flip(-1)}>
                <ChevronStart size={20} />
              </button>
              <button type="button" className={styles.arrow} data-key aria-label="صفحه‌های بعدی" disabled={view.end} onClick={() => flip(1)}>
                <ChevronEnd size={20} />
              </button>
            </>
          )}
          {overflow && (
            <button type="button" className={styles.toggle} data-key aria-haspopup="dialog" onClick={() => setOpen(true)}>
              <GridIcon />
              <span>همه</span>
            </button>
          )}
        </div>
      </div>

      <div className={styles.railWrap}>
        <ul ref={listRef} className={styles.rail} aria-label="صفحه‌های موسیقی آبی" onKeyDown={onKey}>
          {records.map((rec, i) => {
            const on = rec.id === placed
            return (
              <li key={rec.id} style={{ '--label': TONE[rec.tone].label } as React.CSSProperties}>
                <button
                  type="button"
                  data-record={rec.id}
                  data-title={rec.title}
                  className={styles.sleeve}
                  data-on={on || undefined}
                  aria-pressed={on && playing}
                  onClick={(e) => onChoose(rec, e.currentTarget)}
                >
                  <span className={styles.sleeveArt}>
                    <span className={styles.peek} aria-hidden="true" />
                    <span className={styles.cover} data-cover>
                      {rec.sleeve ? <img src={rec.sleeve.src} alt="" loading="lazy" decoding="async" width={400} height={400} draggable={false} /> : <span className={styles.plain} />}
                    </span>
                    <span className={styles.badge} aria-hidden="true">
                      {on ? <Bars on={playing} className={styles.bars} /> : toFaDigits(String(i + 1).padStart(2, '0'))}
                    </span>
                  </span>
                  <span className={styles.sleeveTitle}>{rec.title}</span>
                  <span className="sr-only">{on ? (playing ? '، توقف' : '، پخش') : '، گذاشتن روی گرامافون'}</span>
                </button>
              </li>
            )
          })}
        </ul>
        {/* the stacks' edges: how many sleeves each holds; a tap flips that way */}
        {view.before > 0 && (
          <span className={styles.gutter} data-side="start" aria-hidden="true" style={{ top: view.top, height: view.h }} onClick={() => flip(-1)}>
            <span className={styles.more}>{toFaDigits(view.before)}</span>
          </span>
        )}
        {view.after > 0 && (
          <span className={styles.gutter} data-side="end" aria-hidden="true" style={{ top: view.top, height: view.h }} onClick={() => flip(1)}>
            <span className={styles.more}>+{toFaDigits(view.after)}</span>
          </span>
        )}
      </div>
      {overflow && (
        <div className={styles.meter} aria-hidden="true">
          <span ref={meterRef} />
        </div>
      )}

      <dialog
        ref={sheet}
        className={styles.sheet}
        aria-labelledby="crate-all-title"
        tabIndex={-1}
        onPointerDown={() => (byPointer.current = true)}
        onKeyDown={() => (byPointer.current = false)}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && setOpen(false)}
      >
        <div className={styles.sheetInner}>
          <header className={styles.sheetHead}>
            <h3 id="crate-all-title" className={styles.sheetTitle}>
              همه صفحه‌ها <span className={styles.crateCount}>• {toFaDigits(count)} صفحه</span>
            </h3>
            <button type="button" className={`${styles.arrow} ${styles.sheetClose}`} data-key aria-label="بستن جعبه" onClick={() => setOpen(false)}>
              <CloseIcon size={20} />
            </button>
          </header>
          <ul className={styles.shelves} aria-label="قفسه صفحه‌ها">
            {records.map((rec, i) => {
              const on = rec.id === placed
              return (
                <li key={rec.id} style={{ '--label': TONE[rec.tone].label } as React.CSSProperties}>
                  <button type="button" className={styles.sleeve} data-on={on || undefined} aria-pressed={on && playing} onClick={() => pickFromSheet(rec)}>
                    <span className={styles.sleeveArt}>
                      <span className={styles.peek} aria-hidden="true" />
                      <span className={styles.cover}>
                        {rec.sleeve ? <img src={rec.sleeve.src} alt="" loading="lazy" decoding="async" width={400} height={400} draggable={false} /> : <span className={styles.plain} />}
                      </span>
                      <span className={styles.badge} aria-hidden="true">
                        {on ? <Bars on={playing} className={styles.bars} /> : toFaDigits(String(i + 1).padStart(2, '0'))}
                      </span>
                      </span>
                    <span className={styles.sleeveTitle}>{rec.title}</span>
                    <span className="sr-only">{on ? (playing ? '، توقف' : '، پخش') : '، گذاشتن روی گرامافون'}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </dialog>
    </div>
  )
})
