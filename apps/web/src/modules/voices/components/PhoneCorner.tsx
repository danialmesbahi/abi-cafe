'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { formatDuration, toFaDigits } from '@/lib/persian'
import { Waveform } from '@/ui/Waveform'
import { MOOD_LABELS, MOOD_TAPE } from '../constants'
import type { PublicVoice } from '../queries'
import { lineUp, markHeard, readHeard } from '../tapes'
import { setVoiceSteps, stopVoice, toggleVoice, usePlayer } from './player'
import { clack, lift } from './sfx'
import { Cassette } from './Cassette'
import { nameOf, titleOf } from './TapeDeck'
import s from './phonecorner.module.css'

const playable = (v: PublicVoice) => ({ id: v.id, url: v.url, title: titleOf(v), displayName: v.displayName, tint: MOOD_TAPE[v.mood] })

/* The drawing's own coordinates (corner-*.webp is 2400x1600): where the cord leaves the phone's
   body, where it enters the handset, the handset's middle, and how the handset is lifted. */
const W = 2400
const H = 1600
const CORD_FROM = { x: 996, y: 902 }
const CORD_TO = { x: 976, y: 862 }
const HANDSET = { x: 957, y: 806, w: 219, h: 75 }
const HANDSET_MID = { x: HANDSET.x + HANDSET.w / 2, y: HANDSET.y + HANDSET.h / 2 }

type Pose = { x: number; y: number; turn: number }
/** Where the handset is at t (0 on the cradle, 1 held up): it comes straight up off the cradle
 *  first, then turns its earpiece up and over and rolls its cups toward you, ending held up the
 *  way the call icon draws it (earpiece high, mouthpiece low, the cord from the bottom). `roll`
 *  is the roll about its own length: 1 cups down on the cradle, -1 cups turned to face out. */
type Held = Pose & { roll: number }
function pose(t: number): Held {
  const u = Math.max(0, Math.min(1, t))
  const b = 2 * (1 - u) * u
  const c = u ** 2
  const r = Math.max(0, Math.min(1, (u - 0.12) / 0.7))
  return {
    x: b * 4 + c * -30,
    y: b * -160 + c * -215,
    turn: -135 * u ** 1.4 + 6 * Math.sin(Math.PI * u) * (1 - u),
    roll: Math.cos(Math.PI * (r * r * (3 - 2 * r))),
  }
}
const moved = (p: { x: number; y: number }, q: Held) => {
  const a = (q.turn * Math.PI) / 180
  const dx = p.x - HANDSET_MID.x
  const dy = (p.y - HANDSET_MID.y) * q.roll
  return { x: HANDSET_MID.x + dx * Math.cos(a) - dy * Math.sin(a) + q.x, y: HANDSET_MID.y + dx * Math.sin(a) + dy * Math.cos(a) + q.y }
}

/** A coiled telephone cord between two points, hanging in a soft curve; the same number of
 *  points in every state so the browser can stretch one into the other. */
function cord(from: { x: number; y: number }, to: { x: number; y: number }, c: { x: number; y: number }) {
  const at = (u: number) => ({
    x: (1 - u) ** 2 * from.x + 2 * (1 - u) * u * c.x + u ** 2 * to.x,
    y: (1 - u) ** 2 * from.y + 2 * (1 - u) * u * c.y + u ** 2 * to.y,
  })
  const pts: string[] = []
  const N = 220
  for (let i = 0; i <= N; i++) {
    const u = i / N
    const p = at(u)
    const q = at(Math.min(1, u + 0.004))
    const o = at(Math.max(0, u - 0.004))
    const len = Math.hypot(q.x - o.x, q.y - o.y) || 1
    const tx = (q.x - o.x) / len
    const ty = (q.y - o.y) / len
    const t = u * Math.PI * 2 * 12
    const r = 9 * Math.min(1, u * 10, (1 - u) * 10)
    pts.push(`${(p.x + r * (Math.cos(t) * -ty + Math.sin(t) * tx * 0.55)).toFixed(1)} ${(p.y + r * (Math.cos(t) * tx + Math.sin(t) * ty * 0.55)).toFixed(1)}`)
  }
  return `M${pts.join('L')}`
}
const CORD_DOWN = cord(CORD_FROM, CORD_TO, { x: 880, y: 975 })
/** The cord for a pose: from the phone to wherever the handset is, sagging a little more as it goes. */
const cordAt = (q: Held, t: number) => cord(CORD_FROM, moved(CORD_TO, q), { x: 880 + 90 * t, y: 975 + 30 * t })
/** The earpiece end of the handset (the cord leaves from the other end). */
const EARPIECE = { x: HANDSET.x + HANDSET.w - 16, y: HANDSET_MID.y }
const transformAt = (q: Held) =>
  `translate(${(q.x + HANDSET_MID.x).toFixed(1)} ${(q.y + HANDSET_MID.y).toFixed(1)}) rotate(${q.turn.toFixed(2)}) scale(1 ${q.roll.toFixed(3)}) translate(${-HANDSET_MID.x} ${-HANDSET_MID.y})`

/** The red handset, drawn in the house line over its place on the cradle (the drawing's own phone
 *  has an empty cradle): two cups with cream rims joined by an arched grip, cups facing down. */
function Handset() {
  const { x, y } = HANDSET
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        className={s.hBody}
        d="M5 44C5 27 19 13 42 11.5L177 11.5C200 13 214 27 214 44L216.5 64Q217 72 209 72L159 72Q151.5 72 152 64L153.5 45C154 39 150 36.5 143.5 36.5L75.5 36.5C69 36.5 65 39 65.5 45L67 64Q67.5 72 60 72L10 72Q2 72 2.5 64Z"
      />
      <path className={s.hShade} d="M65.5 45C65 39 69 36.5 75.5 36.5L143.5 36.5C150 36.5 154 39 153.5 45L153 50C152 44 148 42 142 42L77 42C71 42 67 44 66 50Z" />
      <path className={s.hRim} d="M3.4 57L66.3 57L67 64Q67.5 72 60 72L10 72Q2 72 2.5 64Z" />
      <path className={s.hRim} d="M152.7 57L215.6 57L216.5 64Q217 72 209 72L159 72Q151.5 72 152 64Z" />
      <path className={s.hShine} d="M46 19L173 19" />
      <path
        className={s.hLine}
        d="M5 44C5 27 19 13 42 11.5L177 11.5C200 13 214 27 214 44L216.5 64Q217 72 209 72L159 72Q151.5 72 152 64L153.5 45C154 39 150 36.5 143.5 36.5L75.5 36.5C69 36.5 65 39 65.5 45L67 64Q67.5 72 60 72L10 72Q2 72 2.5 64Z"
      />
      <path className={s.hLine} d="M3.4 57L66.3 57M152.7 57L215.6 57" />
    </g>
  )
}
const easeOut = (x: number) => 1 - (1 - x) ** 2.2
const easeInOut = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2)

const HandsetIcon = ({ down = false }: { down?: boolean }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style={down ? { rotate: '135deg' } : undefined}>
    <path
      d="M6.6 3.2c.6-.4 1.4-.3 1.9.3l2 2.6c.4.6.4 1.4-.1 1.9l-1.2 1.2a12 12 0 0 0 5.6 5.6l1.2-1.2c.5-.5 1.3-.6 1.9-.1l2.6 2c.6.5.7 1.3.3 1.9l-1 1.6c-.6.9-1.7 1.4-2.8 1.1C10.9 18.6 5.4 13.1 3.9 7.1c-.3-1.1.2-2.2 1.1-2.8z"
      fill="currentColor"
    />
  </svg>
)

/**
 * «گوشه تلفن» (the homepage): the café's phone corner, drawn from the real one: two empty
 * armchairs, the walnut slab table and the red phone between them. The phone rings with a guest
 * on the line (the ones this device has not heard first); lifting the handset plays their voice
 * through the site's one audio channel, and putting it down (the same key) stops them. The handset
 * really comes off the cradle and goes back with a clack. When a voice ends nothing plays on its
 * own: the card beside the drawing asks the guest to answer with a voice of their own.
 */
export function PhoneCorner({ voices, total }: { voices: PublicVoice[]; total: number }) {
  const p = usePlayer()
  const [order, setOrder] = useState(voices)
  const [at, setAt] = useState(0)
  const [done, setDone] = useState<string | null>(null)
  const [lifted, setLifted] = useState(false)
  const ended = useRef<string | null>(null)

  useEffect(() => {
    setOrder(lineUp(voices, readHeard()))
    setAt(0)
  }, [voices])

  const current = order[at] ?? null
  const active = Boolean(current && p.kind === 'voice' && p.id === current.id)
  const playing = active && p.playing
  const finished = Boolean(current && done === current.id && !playing)

  const play = (v: PublicVoice) => {
    ended.current = null
    setDone(null)
    toggleVoice(playable(v))
    markHeard(v.id)
  }
  // the one key: lift the handset (play, or carry on), or put it back down (stop)
  const pickUp = () => {
    if (!current) return
    if (lifted) {
      // put down before the voice has even started? it must not start after the handset is back
      if (active) stopVoice()
      setLifted(false)
      return
    }
    setLifted(true)
    if (active && !finished) toggleVoice(playable(current))
    else play(current)
  }
  // after a voice: the next guest rings (nothing plays until the handset is lifted again)
  const ringNext = () => {
    if (order.length < 2) return
    ended.current = null
    setDone(null)
    setAt((at + 1) % order.length)
  }
  const next = (dir: 1 | -1 = 1) => {
    if (order.length < 2) return
    const i = (at + dir + order.length) % order.length
    setAt(i)
    setLifted(true)
    play(order[i]!)
  }

  // the corner key and the lock screen step through the callers too
  const nextRef = useRef(next)
  nextRef.current = next
  useEffect(() => {
    if (voices.length < 2) return
    setVoiceSteps((dir) => nextRef.current(dir))
    return () => setVoiceSteps(null)
  }, [voices.length])

  useEffect(() => {
    if (!current || !active || p.playing || p.progress < 1) return
    if (ended.current === current.id) return
    ended.current = current.id
    setDone(current.id)
  }, [active, current, p.playing, p.progress])

  // a voice that stops on its own (it ended, or the mini player paused it) hangs the handset up
  const wasPlaying = useRef(false)
  useEffect(() => {
    if (wasPlaying.current && !playing) setLifted(false)
    wasPlaying.current = playing
  }, [playing])

  // the handset's flight, frame by frame, with its cord drawn to wherever it is: up off the cradle
  // with a lift click, down with a small bounce and the clack exactly as it lands
  const hand = useRef<SVGGElement>(null)
  const wire = useRef<SVGPathElement>(null)
  const waves = useRef<SVGGElement>(null)
  const pos = useRef(0)
  useEffect(() => {
    const to = lifted ? 1 : 0
    if (pos.current === to) return
    const from = pos.current
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ms = still ? 0 : (lifted ? 820 : 560) * Math.abs(to - from)
    const draw = (t: number, dip = 0) => {
      pos.current = t
      const q = pose(t)
      q.y += dip
      hand.current?.setAttribute('transform', transformAt(q))
      wire.current?.setAttribute('d', cordAt(q, t))
      const ear = moved(EARPIECE, q)
      waves.current?.setAttribute('transform', `translate(${ear.x.toFixed(1)} ${ear.y.toFixed(1)}) rotate(${q.turn.toFixed(2)})`)
    }
    if (lifted) lift()
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const x = ms ? Math.min(1, (now - start) / ms) : 1
      const e = lifted ? easeOut(x) : easeInOut(x)
      draw(from + (to - from) * e)
      if (x < 1) raf = requestAnimationFrame(tick)
      else if (!lifted) {
        clack()
        if (still) return draw(0)
        // the cradle gives a little under it, then settles
        const land = performance.now()
        const bounce = (n: number) => {
          const y = Math.min(1, (n - land) / 160)
          draw(0, 7 * Math.sin(Math.PI * y))
          if (y < 1) raf = requestAnimationFrame(bounce)
        }
        raf = requestAnimationFrame(bounce)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [lifted])

  const state = !current ? 'quiet' : finished ? 'done' : lifted ? 'talking' : active ? 'held' : 'ringing'
  const inCall = state === 'talking' || state === 'held'
  const name = current ? nameOf(current) : ''

  // the shelf's cover: the next three tapes on /voices in their own mood shells, and under it the
  // guests on exactly those tapes, then how many more the shelf holds
  const others = order.filter((v) => v.id !== current?.id)
  const tapes = (others.length ? others : order).slice(0, 3)
  const names = [...new Set(tapes.map((v) => v.displayName.trim()).filter(Boolean))]
  const named = tapes.filter((v) => v.displayName.trim()).length
  const more = Math.max(0, total - (current ? 1 : 0) - named)
  const parts = [...names, ...(more > 0 ? [`${toFaDigits(more)} صدای دیگر`] : [])]
  const shelfLine =
    parts.length === 0
      ? 'قفسه نوارهای مهمان‌های آبی'
      : parts.length === 1
        ? names.length
          ? `نوار ${parts[0]}`
          : parts[0]!
        : `${names.length ? 'نوار ' : ''}${parts.slice(0, -1).join('، ')} و ${parts.at(-1)}`

  return (
    <div className={s.corner} data-state={state}>
      <div className={s.scene}>
        <div className={s.stage}>
          <picture>
            <source type="image/avif" srcSet="/brand/voices/corner2-1200.avif 1200w, /brand/voices/corner2-2000.avif 2000w" sizes="(min-width: 960px) 840px, 150vw" />
            <img
              src="/brand/voices/corner2-1200.webp"
              srcSet="/brand/voices/corner2-1200.webp 1200w, /brand/voices/corner2-2000.webp 2000w"
              sizes="(min-width: 960px) 840px, 150vw"
              alt="گوشه تلفن کافه آبی: دو صندلی خالی رو‌به‌روی هم، میز گردو و تلفن قرمز"
              className={s.room}
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          </picture>
          {/* the handset and its cord, in the drawing's own coordinates (only the call's key lifts it) */}
          <svg viewBox={`0 0 ${W} ${H}`} className={s.layer} aria-hidden="true">
            <path ref={wire} className={s.cord} d={CORD_DOWN} />
            <g ref={hand}>
              <g className={s.handset} style={{ transformOrigin: `${HANDSET_MID.x}px ${HANDSET_MID.y}px` }}>
                <Handset />
              </g>
            </g>
            {/* the voice coming out of the earpiece while it talks, along the handset */}
            <g ref={waves} className={s.waves}>
              {[40, 76, 112].map((r) => {
                const d = `M${(0.6 * r).toFixed(1)} ${(-0.8 * r).toFixed(1)}A${r} ${r} 0 0 1 ${(0.6 * r).toFixed(1)} ${(0.8 * r).toFixed(1)}`
                return (
                  <g key={r}>
                    <path d={d} className={s.waveInk} />
                    <path d={d} />
                  </g>
                )
              })}
            </g>
            <g className={s.rings} style={{ transformOrigin: `${HANDSET_MID.x}px ${HANDSET_MID.y}px` }}>
              <path d={`M${HANDSET_MID.x - 140} ${HANDSET_MID.y - 30}c-18 18-18 52 0 70M${HANDSET_MID.x - 172} ${HANDSET_MID.y - 58}c-30 32-30 94 0 126M${HANDSET_MID.x + 140} ${HANDSET_MID.y - 30}c18 18 18 52 0 70M${HANDSET_MID.x + 172} ${HANDSET_MID.y - 58}c30 32 30 94 0 126`} />
            </g>
          </svg>
        </div>

        {/* the incoming call: who is on the line, on the drawing itself */}
        <section className={s.call} aria-label="پشت خط">
          {current ? (
            <>
              <button
                type="button"
                className={`btn btn--round ${state === 'talking' ? 'btn--red' : 'btn--cream'} ${s.answer}`}
                onClick={pickUp}
                aria-label={state === 'talking' ? 'گوشی را بگذار' : state === 'held' ? 'دوباره بردار' : state === 'done' ? 'دوباره بشنو' : 'گوشی را بردار'}
              >
                {state === 'talking' ? (
                  <HandsetIcon down />
                ) : state === 'done' ? (
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                    <path d="M12 5a7 7 0 1 1-6.6 4.7l1.9.6A5 5 0 1 0 12 7v3L7.5 6 12 2z" fill="currentColor" />
                  </svg>
                ) : (
                  <HandsetIcon />
                )}
              </button>
              <div className={s.who}>
                <p className={s.cue} role="status">
                  <span className={s.cueDot} aria-hidden="true" />
                  {state === 'ringing' && 'زنگ می‌زند…'}
                  {state === 'talking' && 'پشت خط است'}
                  {state === 'held' && 'گوشی را گذاشتی'}
                  {state === 'done' && 'حرفش تمام شد'}
                </p>
                <p className={s.caller}>{name}</p>
                {inCall ? (
                  <div className={s.voice} dir="ltr">
                    <Waveform peaks={current.peaks} progress={p.progress} height={26} color="#fff" rest="rgb(255 255 255 / 0.28)" />
                    <span className="num">{formatDuration(p.progress * current.durationMs)}</span>
                  </div>
                ) : (
                  <p className={s.about}>
                    <span className={s.title}>«{titleOf(current)}»</span>
                    <span className={s.mood} style={{ '--shell': MOOD_TAPE[current.mood] } as React.CSSProperties}>
                      {MOOD_LABELS[current.mood]}
                    </span>
                    <span className="num">{formatDuration(current.durationMs)}</span>
                  </p>
                )}
              </div>
              {state === 'done' && order.length > 1 && (
                <button type="button" className={`btn btn--ghost-light ${s.skip}`} onClick={ringNext}>
                  نفر بعدی
                </button>
              )}
            </>
          ) : (
            <div className={s.who}>
              <p className={s.cue}>هنوز کسی زنگ نزده</p>
              <p className={s.caller}>اولین صدا مال تو باشد</p>
            </div>
          )}
        </section>
      </div>

      {/* the phone card: your turn above the tear, the shelf of the other voices below it */}
      <div className={s.ticket}>
        <section className={s.turn} aria-labelledby="seat-title">
          <p className={s.turnCue}>{state === 'done' ? `جواب ${name} را بده` : 'حرفی داری؟'}</p>
          <h3 id="seat-title" className={s.turnTitle}>
            نوبت توست
          </h3>
          <p className={s.turnText}>یک خاطره، یک حس، یا یک سلام به آبی؛ چند ثانیه کافی است.</p>
          <Link href="/voices/record" className={`btn btn--red ${s.record}`}>
            <span className={s.recDot} aria-hidden="true" />
            حرفت را بزن
          </Link>
        </section>
        <div className={s.tear} aria-hidden="true" />
        <Link href="/voices" className={s.shelf}>
          <span className={s.tapes} aria-hidden="true">
            {tapes.length ? (
              tapes.map((v) => <Cassette key={v.id} shell={MOOD_TAPE[v.mood]} title={titleOf(v)} name={nameOf(v)} photo={v.photo?.url} className={s.tape} />)
            ) : (
              <Cassette shell="var(--cream)" blank className={s.tape} />
            )}
          </span>
          <span className={s.shelfWords}>
            <span className={s.shelfTitle}>بقیه صداها را بشنو</span>
            <span className={s.shelfLine}>{shelfLine}</span>
          </span>
          <span className={s.go} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20">
              <path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </Link>
      </div>
    </div>
  )
}
