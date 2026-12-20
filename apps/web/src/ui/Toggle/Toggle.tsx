'use client'

import type { ReactNode } from 'react'
import s from './toggle.module.css'

type ToggleProps = {
  on: boolean
  onChange: (next: boolean) => void
  /** the words of the row; with `bare`, the lever's accessible name */
  label: ReactNode
  /** a second line under the words: what on (or off) means now */
  hint?: ReactNode
  /** a picture before the words (a room's mark, the voice's photo) */
  art?: ReactNode
  /** the lever alone, for a list row whose name is beside it (`label` must then be text) */
  bare?: boolean
  /** `night` (default): the counter's wall; `paper`: a white form card */
  tone?: 'night' | 'paper'
  disabled?: boolean
  title?: string
  className?: string
}

/**
 * The one on/off switch: a press acts at once (no «ذخیره»). A row with its words and lever, or
 * `bare` for the lever alone. A choice kept with a form's save is a `Check`, not a Toggle.
 */
export function Toggle({ on, onChange, label, hint, art, bare, tone = 'night', disabled, title, className }: ToggleProps) {
  const cls = [bare ? s.bare : s.toggle, tone === 'paper' ? s.paper : '', className].filter(Boolean).join(' ')
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={bare ? (label as string) : undefined}
      className={cls}
      disabled={disabled}
      title={title}
      onClick={() => onChange(!on)}
    >
      {!bare && art && (
        <span className={s.art} aria-hidden="true">
          {art}
        </span>
      )}
      {!bare && (
        <span className={s.text}>
          <span className={s.label}>{label}</span>
          {hint && <small className={s.hint}>{hint}</small>}
        </span>
      )}
      <span className={s.lever} aria-hidden="true" />
    </button>
  )
}
