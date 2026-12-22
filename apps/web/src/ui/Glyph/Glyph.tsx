import type { ReactNode } from 'react'
import s from './glyph.module.css'

/** A small tinted tile holding one sign (a survey question's kind: ★ ◉ ☑ …); decoration only, its words say the same. */
export function Glyph({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <span className={className ? `${s.glyph} ${className}` : s.glyph} aria-hidden="true">
      {children}
    </span>
  )
}
