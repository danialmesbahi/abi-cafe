'use client'

import type { ReactNode } from 'react'
import { Icon, type IconName } from '@/ui/Icon'
import s from './fold.module.css'

/**
 * A part of a form that stays folded until it is wanted: its name, a line that says what it holds
 * now (so a folded part is still read), and its fields under it. `night` (default) is a box on the
 * counter's wall, `paper` a ruled line on a sheet. A real `<details>`: the keyboard and find-in-page
 * work by themselves. Hold it open yourself with `open` and `onToggle`, or let it start `open`.
 */
export function Fold({
  title,
  icon,
  note,
  missing,
  open,
  onToggle,
  tone = 'night',
  className,
  children,
}: {
  title: string
  icon?: IconName
  /** what it holds now, on the folded line */
  note?: ReactNode
  /** the note names something still to be filled in */
  missing?: boolean
  open?: boolean
  onToggle?: (open: boolean) => void
  tone?: 'night' | 'paper'
  className?: string
  children: ReactNode
}) {
  return (
    <details className={[s.fold, s[tone], className].filter(Boolean).join(' ')} open={open} onToggle={onToggle && ((e) => e.currentTarget.open !== open && onToggle(e.currentTarget.open))}>
      <summary className={s.head}>
        {icon && (
          <span className={s.mark} aria-hidden="true">
            <Icon name={icon} size={20} />
          </span>
        )}
        <span className={s.words}>
          <b>{title}</b>
          {note && <small data-missing={missing || undefined}>{note}</small>}
        </span>
        <Icon name="chevronDown" size={18} stroke={2.4} className={s.turn} />
      </summary>
      <div className={s.body}>{children}</div>
    </details>
  )
}
