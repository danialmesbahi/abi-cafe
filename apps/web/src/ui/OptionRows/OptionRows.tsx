'use client'

import type { HTMLAttributes, ReactNode } from 'react'
import { Press } from '@/ui/Press'
import { roam } from '@/ui/Segmented/roam'
import s from './optionRows.module.css'

/**
 * A radio group of full-width rows, for a choice that needs more than a word: each row a ring, an
 * optional little drawing, its name and a note at the end (what it adds to the price). The guest's
 * steps of an order (which coffee, which milk). Label it with `label` or `aria-labelledby` its
 * heading. Arrows walk; `moves` when choosing carries the guest on (arrows then only move).
 * Colours: --option-ink, --option-rule, --option-on (the chosen face), --option-on-ink,
 * --option-on-base, --option-note.
 */
export function OptionRows({ label, moves, className, children, onKeyDown, ...rest }: { label?: string; moves?: boolean; children: ReactNode } & Omit<HTMLAttributes<HTMLDivElement>, 'role' | 'children'>) {
  return (
    <div role="radiogroup" aria-label={label} className={className ? `${s.rows} ${className}` : s.rows} onKeyDown={(e) => (roam(e, !moves), onKeyDown?.(e))} {...rest}>
      {children}
    </div>
  )
}

/** One row of `OptionRows`: chosen (`on`), sold out (`disabled`), its `art`, `name` and `note`. */
export function OptionRow({ on, disabled, art, name, note, onChoose }: { on: boolean; disabled?: boolean; art?: ReactNode; name: ReactNode; note?: ReactNode; onChoose: () => void }) {
  return (
    <Press role="radio" aria-checked={on} disabled={disabled} className={s.row} onClick={onChoose}>
      <span className={s.ring} aria-hidden="true" />
      {art ?? <span aria-hidden="true" />}
      <span className={s.name}>{name}</span>
      {note !== undefined && <small className={`num ${s.note}`}>{note}</small>}
    </Press>
  )
}
