'use client'

import { useEffect, useState } from 'react'
import s from './home.module.css'

/**
 * The way to the next league as a strip of sea: a lenj sails from this league (at the start of
 * the line, on the right) to the next one. The part already sailed is drawn in ink, the rest is
 * a pale wave. `from` makes the lenj sail in from there (a stamp that just landed).
 */
const W = 320
const MID = 26
const AMP = 3
const yAt = (x: number) => MID + AMP * Math.sin((x / W) * Math.PI * 6)
// from the right edge to the left one: the page reads that way
const WAVE = Array.from({ length: 81 }, (_, i) => {
  const x = W - 6 - (i * (W - 12)) / 80
  return `${i ? 'L' : 'M'}${x.toFixed(1)} ${yAt(x).toFixed(2)}`
}).join(' ')

export function Waterline({ value, from, label, start, end }: { value: number; from?: number; label: string; start: string; end: string }) {
  const [now, setNow] = useState(from ?? value)
  useEffect(() => {
    const raf = requestAnimationFrame(() => setNow(value))
    return () => cancelAnimationFrame(raf)
  }, [value])
  const share = Math.min(1, Math.max(0, now))
  const x = W - 6 - share * (W - 12)
  return (
    <div className={s.water}>
      <svg viewBox={`0 0 ${W} 40`} className={s.waterSvg} role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(Math.min(1, Math.max(0, value)) * 100)}>
        <path d={WAVE} className={s.sea} pathLength={100} />
        <path d={WAVE} className={s.sailed} pathLength={100} style={{ strokeDasharray: `${share * 100} 100` }} />
        <circle cx={W - 6} cy={yAt(W - 6)} r="4.5" className={s.port} />
        <circle cx={6} cy={yAt(6)} r="4.5" className={s.portNext} />
        <g className={s.lenj} style={{ transform: `translate(${x}px, ${yAt(x)}px)` }}>
          <path d="M-14 -3h28l-5 7h-18z" className={s.hull} />
          <path d="M1 -3V-22" className={s.mast} />
          <path d="M1 -21L-10 -5H1z" className={s.sail} />
        </g>
      </svg>
      <span className={s.waterEnds} aria-hidden="true">
        <span>{start}</span>
        <span>{end}</span>
      </span>
    </div>
  )
}
