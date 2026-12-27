'use client'

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from 'react'
import { Press } from '@/ui/Press'
import { Cassette } from './Cassette'
import styles from './desk.module.css'

/** Where the empty cassette window and the message light sit on /brand/voices/phone-desk.webp (measured from the drawing). */
const WINDOW = { x: 73.9, y: 39.58, w: 19.77, h: 18.99 }
const LIGHT = { x: 90.78, y: 31.04 }

/** Where the handset's cord goes into the phone's left side (in hundredths of the table's width). */
const CORD_IN = { x: 7.3, y: 34.1 }

export type DeskState = 'idle' | 'calling' | 'recording' | 'ejecting'

/**
 * A coiled telephone cord from `a` to `b` (px), hanging out to the phone's left along a curve:
 * loops round the curve's line, drawn thinner toward its two ends where it is plugged in.
 */
function coil(a: { x: number; y: number }, b: { x: number; y: number }, w: number): string {
  // it sags out to the phone's left and a little below where it goes in, as a real cord does
  const left = -w * 0.012
  const c1 = { x: left, y: a.y + (b.y - a.y) * 0.45 }
  const c2 = { x: left + w * 0.01, y: b.y + w * 0.05 }
  const at = (t: number) => {
    const u = 1 - t
    return {
      x: u * u * u * a.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * b.x,
      y: u * u * u * a.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * b.y,
    }
  }
  // the curve's length, to give it one loop every so often whatever its stretch
  let len = 0
  let prev = a
  for (let i = 1; i <= 40; i++) {
    const p = at(i / 40)
    len += Math.hypot(p.x - prev.x, p.y - prev.y)
    prev = p
  }
  const loops = Math.max(6, Math.round(len / (w * 0.024)))
  const amp = w * 0.016
  const steps = loops * 12
  let d = ''
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const p = at(t)
    const q = at(Math.min(1, t + 0.001))
    const r = at(Math.max(0, t - 0.001))
    const tx = q.x - r.x
    const ty = q.y - r.y
    const tl = Math.hypot(tx, ty) || 1
    const nx = -ty / tl
    const ny = tx / tl
    const taper = Math.min(1, t * 10, (1 - t) * 10)
    const ph = 2 * Math.PI * loops * t
    const x = p.x + taper * amp * (nx * Math.sin(ph) + (tx / tl) * 0.7 * Math.cos(ph))
    const y = p.y + taper * amp * (ny * Math.sin(ph) + (ty / tl) * 0.7 * Math.cos(ph))
    d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
  }
  return d
}

/**
 * The café's own red telephone (drawn from design/references/14.jpg) wired to «پیغام‌گیر آبی»,
 * its answering machine, of one family with the voices page's blue radio; a blank cassette lies
 * under the machine's lid. The two are one drawing; only the handset is apart. Lift the handset (it is a key) and, after the beep,
 * whatever is said goes onto the tape: its reels turn and the light blinks; the voice's loudness
 * moves the little arcs at the mouthpiece. Put the handset back and the machine ejects the tape.
 * `calling`: the line is opening (the machine says its one line). `shell`: the tape's colour.
 */
export function PhoneDesk({
  state,
  level = 0,
  progress = 0,
  shell = '#e9ddbd',
  disabled = false,
  onLift,
  onHang,
}: {
  state: DeskState
  level?: number
  progress?: number
  shell?: string
  disabled?: boolean
  onLift: () => void
  onHang: () => void
}) {
  const up = state === 'calling' || state === 'recording'
  const deskRef = useRef<HTMLDivElement>(null)
  const plugRef = useRef<HTMLSpanElement>(null)
  const cordRef = useRef<SVGSVGElement>(null)

  // the cord follows the handset wherever it is (resting, lifted, swaying), every frame
  useEffect(() => {
    let frame = 0
    let last = ''
    const draw = () => {
      frame = requestAnimationFrame(draw)
      const desk = deskRef.current?.getBoundingClientRect()
      const plug = plugRef.current?.getBoundingClientRect()
      const svg = cordRef.current
      if (!desk || !plug || !svg || !desk.width) return
      const a = { x: plug.left - desk.left, y: plug.top + plug.height / 2 - desk.top }
      const b = { x: (desk.width * CORD_IN.x) / 100, y: (desk.width * CORD_IN.y) / 100 }
      const key = `${desk.width | 0} ${a.x.toFixed(1)} ${a.y.toFixed(1)}`
      if (key === last) return
      last = key
      const d = coil(a, b, desk.width)
      svg.setAttribute('viewBox', `0 0 ${desk.width.toFixed(1)} ${desk.height.toFixed(1)}`)
      svg.querySelectorAll('path').forEach((p) => p.setAttribute('d', d))
      svg.style.setProperty('--cord', `${(desk.width * 0.009).toFixed(2)}px`)
    }
    draw()
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div ref={deskRef} className={styles.desk} dir="ltr" data-state={state} style={{ '--level': Math.min(1, level * 5) } as React.CSSProperties}>
      <div className={styles.scene}>
        <img
          className={styles.sceneArt}
          src="/brand/voices/phone-desk.webp"
          srcSet="/brand/voices/phone-desk-1100.webp 1100w, /brand/voices/phone-desk.webp 2276w"
          sizes="(min-width: 760px) 560px, 92vw"
          alt="تلفن قرمز کافه آبی، با سیم به پیغام‌گیر کاستی آبی وصل"
          width={2276}
          height={811}
          fetchPriority="high"
          draggable={false}
        />
        <div className={styles.window} style={{ insetInlineStart: `${WINDOW.x}%`, insetBlockStart: `${WINDOW.y}%`, width: `${WINDOW.w}%`, height: `${WINDOW.h}%` }}>
          <div className={styles.slot} data-out={state === 'ejecting' || undefined}>
            <Cassette shell={shell} blank playing={state === 'recording'} progress={progress} />
          </div>
        </div>
        <span className={styles.light} data-on={state === 'recording' || undefined} style={{ insetInlineStart: `${LIGHT.x}%`, insetBlockStart: `${LIGHT.y}%` }} aria-hidden="true" />
        {state === 'calling' && (
          <p className={styles.bubble} aria-hidden="true">
            <span dir="rtl">کافه آبی است؛ بعد از بوق، بگو.</span>
          </p>
        )}
      </div>

      <svg ref={cordRef} className={styles.cord} aria-hidden="true">
        <path className={styles.cordLine} />
        <path className={styles.cordShine} />
      </svg>

      <Press
        className={styles.handset}
        data-up={up || undefined}
        onClick={up ? onHang : onLift}
        disabled={disabled || state === 'calling' || state === 'ejecting'}
        aria-label={up ? 'گذاشتن گوشی' : 'برداشتن گوشی'}
        tabIndex={-1}
      >
        <span className={styles.hs}>
          <img src="/brand/voices/phone-handset.webp" alt="" width={1043} height={345} draggable={false} />
          <span ref={plugRef} className={styles.plug} aria-hidden="true" />
          <span className={styles.voice} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </span>
      </Press>
    </div>
  )
}
