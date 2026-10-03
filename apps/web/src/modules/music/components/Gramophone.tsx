'use client'

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react'
import { formatDuration, toFaDigits } from '@/lib/persian'
import { getAnalyser, pauseAudio, seekAudio, toggleAudio, usePlayer } from '@/modules/voices/components/player'
import type { RecordVM } from '../queries'
import styles from './gramophone.module.css'

/*
 * Geometry of the illustrated gramophone (public/brand/gramophone.webp, 1400×1400 units).
 * The platter was measured from the drawing: centre (803, 888), rx 226, ry/rx 0.263.
 */
const PLATTER = { cx: 803, cy: 888, r: 212, squash: 0.263 }
const ARM = { px: 1046, py: 848, len: 128, playDeg: 159, restDeg: 214 }

const TONE: Record<RecordVM['tone'], { label: string; ink: string }> = {
  sky: { label: '#6fa5d4', ink: '#1b2563' },
  cream: { label: '#f4e5bf', ink: '#1b2563' },
  navy: { label: '#1b2563', ink: '#f4e5bf' },
  red: { label: '#d8412f', ink: '#fbf9f4' },
  palm: { label: '#4c6b58', ink: '#f4e5bf' },
  sand: { label: '#efe7d6', ink: '#1b2563' },
}

/**
 * «گرامافون آبی». Pick a record from the crate: it slides out of its sleeve, flies onto
 * the platter, the tonearm drops and the café's own music plays. The horn breathes with
 * the sound. One audio channel for the whole site, so a voice and a song never overlap;
 * nothing plays until someone chooses a record.
 */
export function Gramophone({ records }: { records: RecordVM[] }) {
  const p = usePlayer()
  const [placed, setPlaced] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const stageRef = useRef<HTMLDivElement>(null)
  const platterRef = useRef<SVGEllipseElement>(null)
  const rafRef = useRef(0)

  const current = records.find((r) => r.id === placed) ?? null
  const isCurrent = p.kind === 'track' && p.id === placed
  const playing = isCurrent && p.playing
  const armDown = Boolean(placed) && (playing || (isCurrent && p.loading))

  // If something else took the audio channel (a voice), the record stays but stops spinning.
  useEffect(() => {
    if (p.kind === 'track' && p.id && p.id !== placed && records.some((r) => r.id === p.id)) setPlaced(p.id)
  }, [p.kind, p.id, placed, records])

  // Horn breathing: read the analyser once per frame and write one CSS variable (no re-render).
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    cancelAnimationFrame(rafRef.current)
    if (!playing || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      stage.style.setProperty('--amp', '0')
      return
    }
    const an = getAnalyser()
    if (!an) return
    const data = new Uint8Array(an.frequencyBinCount)
    let smooth = 0
    const loop = () => {
      an.getByteFrequencyData(data)
      let sum = 0
      for (let i = 2; i < 40; i++) sum += data[i]!
      smooth = smooth * 0.8 + (sum / 38 / 255) * 0.2
      stage.style.setProperty('--amp', smooth.toFixed(3))
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [playing])

  const flyFrom = async (from: HTMLElement, rec: RecordVM) => {
    const target = platterRef.current?.getBoundingClientRect()
    const src = from.getBoundingClientRect()
    if (!target || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const disc = document.createElement('div')
    disc.className = styles.flyingDisc
    disc.style.setProperty('--label', TONE[rec.tone].label)
    if (rec.sleeve) disc.style.setProperty('--art', `url("${rec.sleeve.src}")`)
    document.body.appendChild(disc)
    const size = src.width * 0.92
    const toW = target.width * (PLATTER.r / 226)
    const s1 = toW / size
    const x0 = src.left + src.width / 2 - size / 2
    const y0 = src.top + src.height / 2 - size / 2
    const x1 = target.left + target.width / 2 - size / 2
    const y1 = target.top + target.height / 2 - size / 2
    Object.assign(disc.style, { width: `${size}px`, height: `${size}px`, left: '0px', top: '0px' })
    const anim = disc.animate(
      [
        { transform: `translate(${x0}px, ${y0}px) rotate(0deg) scale(1, 1)` },
        { transform: `translate(${(x0 + x1) / 2}px, ${Math.min(y0, y1) - 80}px) rotate(200deg) scale(${(1 + s1) / 2}, ${(1 + s1 * PLATTER.squash) / 2})`, offset: 0.55 },
        { transform: `translate(${x1}px, ${y1}px) rotate(360deg) scale(${s1}, ${s1 * PLATTER.squash})` },
      ],
      { duration: 780, easing: 'cubic-bezier(.3,.7,.2,1)' },
    )
    await anim.finished.catch(() => undefined)
    disc.remove()
  }

  const choose = async (rec: RecordVM, sleeve: HTMLElement) => {
    if (busy) return
    if (placed === rec.id) {
      getAnalyser()
      toggleAudio({ id: rec.id, url: rec.url, kind: 'track', title: rec.title, artist: rec.artist, artwork: rec.sleeve?.src })
      return
    }
    setBusy(true)
    pauseAudio()
    setPlaced(null)
    getAnalyser() // create the audio graph inside the user gesture
    await flyFrom(sleeve, rec)
    setPlaced(rec.id)
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    await new Promise((r) => setTimeout(r, reduce ? 0 : 380)) // the arm drops first
    toggleAudio({ id: rec.id, url: rec.url, kind: 'track', title: rec.title, artist: rec.artist, artwork: rec.sleeve?.src })
    setBusy(false)
  }

  const next = () => {
    if (!records.length) return
    const i = records.findIndex((r) => r.id === placed)
    const rec = records[(i + 1) % records.length]!
    const el = document.querySelector<HTMLElement>(`[data-record="${rec.id}"]`)
    if (el) void choose(rec, el)
  }

  const tone = current ? TONE[current.tone] : TONE.sky
  const armAngle = armDown ? ARM.playDeg : ARM.restDeg

  return (
    <div className={styles.gramophone}>
      <div className={styles.stage} ref={stageRef} data-playing={playing || undefined}>
        <img className={styles.body} src="/brand/gramophone.webp" alt="گرامافون کافه آبی: جعبهٔ چوبی و بوق آبی" width={1400} height={1400} loading="lazy" decoding="async" />
        <svg className={styles.overlay} viewBox="0 0 1400 1400" aria-hidden="true">
          <defs>
            <clipPath id="gr-label">
              <circle r="74" />
            </clipPath>
            <radialGradient id="gr-vinyl" r="0.5">
              <stop offset="0.3" stopColor="#222236" />
              <stop offset="0.72" stopColor="#101022" />
              <stop offset="1" stopColor="#1c1c30" />
            </radialGradient>
          </defs>

          {/* sound leaving the horn */}
          <g className={styles.waves} transform="translate(300 470)">
            <path d="M0 -60 Q-38 0 0 60" />
            <path d="M-40 -100 Q-100 0 -40 100" />
            <path d="M-84 -140 Q-166 0 -84 140" />
          </g>

          {/* target ellipse (for the flight) */}
          <ellipse ref={platterRef} cx={PLATTER.cx} cy={PLATTER.cy} rx={226} ry={59.5} fill="none" />

          {current && (
            <g transform={`translate(${PLATTER.cx} ${PLATTER.cy}) scale(1 ${PLATTER.squash})`} className={styles.recordIn} key={current.id}>
              <circle r={PLATTER.r} cy={22} fill="rgb(14 18 56 / .35)" />
              <g className={styles.spin} data-on={playing || undefined}>
                <circle r={PLATTER.r} fill="url(#gr-vinyl)" />
                {[190, 172, 154, 136, 118, 100].map((r) => (
                  <circle key={r} r={r} fill="none" stroke="rgb(255 255 255 / .07)" strokeWidth="2" />
                ))}
                <path d={`M${-PLATTER.r * 0.8} ${-PLATTER.r * 0.3} A ${PLATTER.r} ${PLATTER.r} 0 0 1 ${-PLATTER.r * 0.3} ${-PLATTER.r * 0.82}`} stroke="rgb(255 255 255 / .22)" strokeWidth="10" fill="none" strokeLinecap="round" />
                <circle r="76" fill={tone.label} />
                {current.sleeve ? <image href={current.sleeve.src} x={-74} y={-74} width={148} height={148} clipPath="url(#gr-label)" preserveAspectRatio="xMidYMid slice" /> : <circle r="30" fill="none" stroke={tone.ink} strokeWidth="4" />}
                <circle r="6" fill="#0e1238" />
              </g>
            </g>
          )}

          {/* tonearm + sound box */}
          <g transform={`translate(${ARM.px} ${ARM.py})`}>
            <g className={styles.arm} style={{ transform: `rotate(${armAngle - ARM.playDeg}deg)` }}>
              {/* invisible disc centred on the pivot: makes fill-box centre == pivot */}
              <circle r={ARM.len + 40} fill="none" />
              <g transform={`rotate(${ARM.playDeg})`}>
                <rect x="-6" y="-9" width={ARM.len} height="18" rx="9" fill="#f4e5bf" stroke="#1b2563" strokeWidth="5" />
                <g transform={`translate(${ARM.len} 0) rotate(${-ARM.playDeg})`}>
                  <ellipse rx="26" ry="18" fill="#6fa5d4" stroke="#1b2563" strokeWidth="5" />
                  <ellipse rx="10" ry="7" fill="#f4e5bf" stroke="#1b2563" strokeWidth="3" />
                  <path d="M0 18 L0 30" stroke="#1b2563" strokeWidth="5" strokeLinecap="round" />
                </g>
              </g>
              <circle r="15" fill="#d8412f" stroke="#1b2563" strokeWidth="5" />
            </g>
          </g>
        </svg>
      </div>

      <div className={styles.side}>
        <div className={styles.now} aria-live="polite">
          {current ? (
            <>
              <p className={styles.nowKicker}>{playing ? 'در حال پخش' : isCurrent && p.loading ? 'سوزن روی صفحه…' : 'روی گرامافون'}</p>
              <h3 className={styles.nowTitle}>{current.title}</h3>
              {current.artist && <p className={styles.nowArtist}>{current.artist}</p>}
              {current.note && <p className={styles.nowNote}>{current.note}</p>}
              <div className={styles.controls}>
                <button
                  type="button"
                  className={styles.playBtn}
                  aria-label={playing ? 'توقف' : 'پخش'}
                  onClick={() => toggleAudio({ id: current.id, url: current.url, kind: 'track', title: current.title, artist: current.artist, artwork: current.sleeve?.src })}
                >
                  {playing ? <PauseIcon /> : <PlayIcon />}
                </button>
                <input
                  className={styles.progress}
                  type="range"
                  min={0}
                  max={1000}
                  value={isCurrent ? Math.round(p.progress * 1000) : 0}
                  onChange={(e) => seekAudio(current.id, Number(e.target.value) / 1000)}
                  aria-label="جای پخش"
                  style={{ '--pct': `${isCurrent ? p.progress * 100 : 0}%` } as React.CSSProperties}
                  dir="ltr"
                />
                <span className={`num ${styles.time}`}>{isCurrent && p.duration ? formatDuration(p.duration * 1000 * (1 - p.progress)) : '—'}</span>
                {records.length > 1 && (
                  <button type="button" className={styles.nextBtn} onClick={next} aria-label="صفحهٔ بعدی">
                    <NextIcon />
                  </button>
                )}
              </div>
              {isCurrent && p.error && <p className={styles.error}>{p.error}</p>}
            </>
          ) : (
            <p className={styles.hint}>یک صفحه از جعبه بردار و روی گرامافون بگذار.</p>
          )}
        </div>

        <CrateRail count={records.length}>
        <ul className={styles.crate} aria-label="صفحه‌های موسیقی آبی">
          {records.map((rec, i) => {
            const on = rec.id === placed
            return (
              <li key={rec.id} style={{ '--i': i, '--label': TONE[rec.tone].label } as React.CSSProperties}>
                <button
                  type="button"
                  data-record={rec.id}
                  data-title={rec.title}
                  className={styles.sleeve}
                  data-on={on || undefined}
                  aria-pressed={on && playing}
                  onClick={(e) => void choose(rec, e.currentTarget)}
                >
                  <span className={styles.peek} aria-hidden="true" />
                  <span className={styles.cover}>
                    {rec.sleeve ? <img src={rec.sleeve.src} alt="" loading="lazy" decoding="async" width={400} height={400} /> : <span className={styles.plain} />}
                  </span>
                  <span className={styles.sleeveTitle}>{rec.title}</span>
                  <span className="sr-only">{on ? (playing ? '، توقف' : '، پخش') : '، گذاشتن روی گرامافون'}</span>
                  <span className={styles.sleeveNo} aria-hidden="true">{toFaDigits(String(i + 1).padStart(2, '0'))}</span>
                </button>
              </li>
            )
          })}
        </ul>
        </CrateRail>
      </div>
    </div>
  )
}

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <path d="M8 5v14l11-7z" fill="currentColor" />
  </svg>
)
const PauseIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
  </svg>
)
const NextIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path d="M18 6v12h-2V6zM4 6l10 6-10 6z" fill="currentColor" transform="scale(-1 1) translate(-22 0)" />
  </svg>
)

/**
 * The crate as a rail: how many records there are, arrows to flip through them on any
 * device, a sleeve that always peeks past the edge, and fades that say "there is more".
 */
function CrateRail({ count, children }: { count: number; children: React.ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null)
  const [ends, setEnds] = useState({ start: true, end: count <= 1 })
  useEffect(() => {
    const list = wrap.current?.querySelector('ul')
    if (!list) return
    const read = () => {
      // RTL: scrollLeft runs from 0 (start, right edge) to negative values (end)
      const pos = Math.abs(list.scrollLeft)
      setEnds({ start: pos < 4, end: pos + list.clientWidth >= list.scrollWidth - 4 })
    }
    read()
    list.addEventListener('scroll', read, { passive: true })
    const ro = new ResizeObserver(read)
    ro.observe(list)
    return () => {
      list.removeEventListener('scroll', read)
      ro.disconnect()
    }
  }, [count])
  const flip = (dir: 1 | -1) => {
    const list = wrap.current?.querySelector('ul')
    if (list) list.scrollBy({ left: -dir * list.clientWidth * 0.8, behavior: 'smooth' })
  }
  return (
    <div ref={wrap} className={styles.rail} data-start={ends.start || undefined} data-end={ends.end || undefined}>
      <div className={styles.railHead}>
        <span className={styles.railCount}>{toFaDigits(count)} صفحه در جعبه</span>
        {!(ends.start && ends.end) && (
          <span className={styles.railArrows}>
            <button type="button" className={styles.railBtn} aria-label="صفحه‌های قبلی" disabled={ends.start} onClick={() => flip(-1)}>
              <span aria-hidden="true">→</span>
            </button>
            <button type="button" className={styles.railBtn} aria-label="صفحه‌های بعدی" disabled={ends.end} onClick={() => flip(1)}>
              <span aria-hidden="true">←</span>
            </button>
          </span>
        )}
      </div>
      {children}
    </div>
  )
}
