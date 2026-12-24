'use client'

import { useLayoutEffect, useRef, type ButtonHTMLAttributes, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'
import { roam } from '@/ui/Segmented/roam'
import s from './swatches.module.css'

/**
 * A labelled radio group of things chosen by sight, not by words: an ink, a stamp's emblem, a
 * card's dress. Arrows move and choose (as in every radio group), and only the chosen one sits in
 * the tab order; `moves` when choosing carries the guest on (arrows then only move). The ring colour follows the text colour around it (`--swatch-ring` to set it).
 */
export function Swatches({ label, labelledBy, moves, className, children, onKeyDown, ...rest }: { label?: string; labelledBy?: string; moves?: boolean; children: ReactNode } & Omit<HTMLAttributes<HTMLDivElement>, 'role' | 'children'>) {
  const ref = useRef<HTMLDivElement>(null)
  // nothing chosen yet: the first one takes the tab stop, so the group can still be reached
  useLayoutEffect(() => {
    const radios = [...(ref.current?.querySelectorAll<HTMLButtonElement>('[role="radio"]') ?? [])]
    if (radios.length && !radios.some((r) => r.tabIndex === 0)) radios[0]!.tabIndex = 0
  })
  return (
    <div ref={ref} role="radiogroup" aria-label={label} aria-labelledby={labelledBy} className={className ? `${s.set} ${className}` : s.set} onKeyDown={(e) => (roam(e, !moves), onKeyDown?.(e))} {...rest}>
      {children}
    </div>
  )
}

type SwatchProps = {
  on: boolean
  /** its name: read out, and shown under it with `named` */
  label: string
  /** a colour swatch: a round dot of this colour */
  color?: string
  /** the face's size in px (dot 40, picture tile 60) */
  size?: number
  named?: boolean
  /** the picture draws its own face and its own chosen state (the button only lays it out) */
  bare?: boolean
  /** a picture swatch: what it shows (an emblem, a little card) */
  children?: ReactNode
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'role' | 'aria-checked' | 'aria-label' | 'children'>

/** One choice of `Swatches`: a colour dot, or a picture in a tile (or `bare`, a picture that is its own face). */
export function Swatch({ on, label, color, size, named, bare, className, style, children, ...rest }: SwatchProps) {
  const face = color !== undefined ? s.dot : bare ? s.bare : s.tile
  const vars = { ...(color !== undefined && { '--swatch': color }), ...(size && { '--swatch-size': `${size}px` }), ...style } as CSSProperties
  return (
    <button type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1} title={named ? undefined : label} className={className ? `${s.swatch} ${className}` : s.swatch} style={vars} {...rest}>
      <span className={face} aria-hidden="true">
        {children}
      </span>
      <span className={named ? s.name : 'sr-only'}>{label}</span>
    </button>
  )
}

/** A small dot of a colour beside words (a chip's colour, a label's tone); decoration only. */
export function ColorDot({ color, className }: { color: string; className?: string }) {
  return <span aria-hidden="true" className={className ? `${s.colorDot} ${className}` : s.colorDot} style={{ '--swatch': color } as CSSProperties} />
}
