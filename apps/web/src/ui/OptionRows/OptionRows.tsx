'use client'

import type { HTMLAttributes, ReactNode } from 'react'
import { Icon } from '@/ui/Icon'
import { Press } from '@/ui/Press'
import { roam } from '@/ui/Segmented/roam'
import s from './optionRows.module.css'

/**
 * A radio group of full-width rows, for a choice that needs more than a word: each row a ring, an
 * optional little drawing, its name and a note at the end (what it adds to the price). The guest's
 * steps of an order (which coffee, which milk). Label it with `label` or `aria-labelledby` its
 * heading. Arrows walk; `moves` when choosing carries the guest on (arrows then only move).
 * `several` when any number of rows may be on: a group of boxes to tick, no walk.
 * Colours: --option-ink, --option-face, --option-rule, --option-base, --option-on (the chosen
 * face), --option-on-rule, --option-on-ink, --option-on-base, --option-note.
 */
export function OptionRows({ label, moves, several, className, children, onKeyDown, ...rest }: { label?: string; moves?: boolean; several?: boolean; children: ReactNode } & Omit<HTMLAttributes<HTMLDivElement>, 'role' | 'children'>) {
  return (
    <div role={several ? 'group' : 'radiogroup'} aria-label={label} className={className ? `${s.rows} ${className}` : s.rows} onKeyDown={several ? onKeyDown : (e) => (roam(e, !moves), onKeyDown?.(e))} {...rest}>
      {children}
    </div>
  )
}

/** One row of `OptionRows`: chosen (`on`), sold out (`disabled`), its `art`, `name` and `note`; `box` in a `several` group. */
export function OptionRow({ on, box, disabled, art, name, note, onChoose }: { on: boolean; box?: boolean; disabled?: boolean; art?: ReactNode; name: ReactNode; note?: ReactNode; onChoose: () => void }) {
  return (
    <Press role={box ? 'checkbox' : 'radio'} aria-checked={on} disabled={disabled} className={s.row} onClick={onChoose}>
      <span className={box ? `${s.ring} ${s.box}` : s.ring} aria-hidden="true">
        {box && <Icon name="check" size={16} stroke={3} />}
      </span>
      {art ?? <span aria-hidden="true" />}
      <span className={s.name}>{name}</span>
      {note !== undefined && <small className={`num ${s.note}`}>{note}</small>}
    </Press>
  )
}
