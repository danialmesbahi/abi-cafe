import type { HTMLAttributes, ReactNode } from 'react'
import s from './facts.module.css'

/** A row of quiet pill words that only tell (an item's facts, its ingredients); nothing to press. A `Chip` is the one you press. */
export function Facts({ label, labelledBy, className, children }: { label?: string; labelledBy?: string; className?: string; children: ReactNode }) {
  return (
    <ul className={className ? `${s.facts} ${className}` : s.facts} aria-label={label} aria-labelledby={labelledBy}>
      {children}
    </ul>
  )
}

/** One word of `Facts`, with its small icon first if it has one (its `<span>` is a muted lead word: «قدرت:»). */
export function Fact({ className, ...rest }: HTMLAttributes<HTMLLIElement>) {
  return <li className={className ? `${s.fact} ${className}` : s.fact} {...rest} />
}
