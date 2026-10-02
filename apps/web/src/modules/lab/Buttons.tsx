'use client'

import { useRef, useState } from 'react'
import s from './buttons.module.css'

type Props = { children: React.ReactNode; dark?: boolean }
/** Rounded so server and browser print the same coordinates. */
const r2 = (n: number) => Math.round(n * 100) / 100
const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

/** «مهر»: a rubber stamp. Each press lands with a small overshoot and leaves an ink ring. */
export function StampButton({ children, dark }: Props) {
  const [k, setK] = useState(0)
  return (
    <button type="button" className={cx(s.stamp, dark && s.dark)} onPointerDown={() => setK((x) => x + 1)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setK((x) => x + 1)}>
      <span className={s.stampFace}>{children}</span>
      {k > 0 && <span key={k} className={s.stampInk} aria-hidden="true" />}
    </button>
  )
}

/** «جزر و مد»: the Bushehr tide rises inside the button; the label turns cream as the water passes it. */
export function TideButton({ children, dark }: Props) {
  const [filled, setFilled] = useState(false)
  const t = useRef<ReturnType<typeof setTimeout>>(undefined)
  const pour = () => {
    setFilled(true)
    clearTimeout(t.current)
    t.current = setTimeout(() => setFilled(false), 900)
  }
  return (
    <button type="button" className={cx(s.tide, dark && s.dark)} data-filled={filled || undefined} onPointerDown={pour}>
      <span className={s.tideLabel}>{children}</span>
      <span className={s.tideWater} aria-hidden="true">
        <svg className={s.tideWave} viewBox="0 0 240 14" preserveAspectRatio="none">
          <path d="M0 7Q15 0 30 7T60 7T90 7T120 7T150 7T180 7T210 7T240 7V14H0Z" />
        </svg>
        <span className={s.tideLabelInv}>{children}</span>
      </span>
    </button>
  )
}

/** «سایبان»: the storefront's striped awning unrolls over the button and its light comes on. */
export function AwningButton({ children, dark }: Props) {
  return (
    <button type="button" className={cx(s.awning, dark && s.dark)}>
      <span className={s.canopy} aria-hidden="true" />
      <span className={s.awningBody}>{children}</span>
    </button>
  )
}

/** «پلاک برنجی»: an engraved brass plate; the shine follows your finger, a press sinks it. */
export function BrassButton({ children, dark }: Props) {
  const ref = useRef<HTMLButtonElement>(null)
  const move = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
    el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
  }
  return (
    <button ref={ref} type="button" className={cx(s.brass, dark && s.dark)} onPointerMove={move}>
      <span className={s.screw} aria-hidden="true" />
      <span className={s.brassText}>{children}</span>
      <span className={s.screw} aria-hidden="true" />
    </button>
  )
}

/** «شماره‌گیر»: the red rotary phone. The dial turns under a press and springs back. */
export function DialButton({ label }: { label: string }) {
  return (
    <button type="button" className={s.dial} aria-label={label}>
      <svg className={s.dialRing} viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="45" className={s.wheelFace} />
        {Array.from({ length: 10 }, (_, i) => {
          const a = ((i * 27 + 200) * Math.PI) / 180
          return <circle key={i} cx={r2(50 + 34 * Math.cos(a))} cy={r2(50 + 34 * Math.sin(a))} r="7.6" className={s.hole} />
        })}
        <circle cx="50" cy="50" r="22" className={s.hole} />
      </svg>
      <svg className={s.dialIcon} viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
        <path d="M7 3.5h3l1.5 4-2 1.5a10 10 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A15.5 15.5 0 0 1 5 5.5a2 2 0 0 1 2-2z" fill="currentColor" />
      </svg>
      <span className={s.dialStop} aria-hidden="true" />
    </button>
  )
}

/** «لنج»: a small dhow waits at the end of the button; tap and it sails off, leaving a wake. */
export function SailButton({ children, dark }: Props) {
  const [k, setK] = useState(0)
  return (
    <button type="button" className={cx(s.sail, dark && s.dark)} onClick={() => setK((x) => x + 1)}>
      <span className={s.sailText}>{children}</span>
      <span className={s.sailSea} aria-hidden="true">
        <span key={k} className={cx(s.boat, k > 0 && s.boatGo)}>
          <svg viewBox="0 0 32 28" width="30" height="26">
            <path d="M16 2v18" stroke="currentColor" strokeWidth="1.6" />
            <path d="M15 3C9 8 7 14 8 19h7z" fill="var(--cream)" stroke="currentColor" strokeWidth="1.2" />
            <path d="M17 6c4 3 6 8 5.5 13H17z" fill="#fff" stroke="currentColor" strokeWidth="1.2" />
            <path d="M3 20h26l-4 6H8z" fill="currentColor" />
          </svg>
        </span>
        <span className={s.wake} />
      </span>
    </button>
  )
}
