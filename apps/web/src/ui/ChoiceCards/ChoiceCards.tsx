'use client'

import type { ButtonHTMLAttributes, CSSProperties, HTMLAttributes, ReactNode } from 'react'
import { Icon, type IconName } from '@/ui/Icon'
import { roam } from '@/ui/Segmented/roam'
import s from './choiceCards.module.css'

/**
 * A labelled radio group of a few big choices, each told in a word and a line (a task or a note;
 * done by each one or by the first who takes it). Two side by side; arrows move and choose, as in
 * every radio group. For short words alone use `Segmented radio`; for many, `ChipRow radio`.
 */
export function ChoiceCards({ label, className, children, onKeyDown, ...rest }: { label: string; children: ReactNode } & Omit<HTMLAttributes<HTMLDivElement>, 'role' | 'children'>) {
  return (
    <div role="radiogroup" aria-label={label} className={className ? `${s.set} ${className}` : s.set} onKeyDown={(e) => (roam(e), onKeyDown?.(e))} {...rest}>
      {children}
    </div>
  )
}

/** One choice of `ChoiceCards`: its icon, its word, the line that says what it means; `tone` colours it while chosen. */
export function ChoiceCard({ on, icon, title, hint, tone, className, style, ...rest }: { on: boolean; icon: IconName; title: ReactNode; hint: ReactNode; tone?: string } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'role' | 'aria-checked' | 'children'>) {
  return (
    <button type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1} className={className ? `${s.card} ${className}` : s.card} style={{ ...(tone && { '--choice': tone }), ...style } as CSSProperties} {...rest}>
      <Icon name={icon} size={20} />
      <span className={s.words}>
        <b>{title}</b>
        <small>{hint}</small>
      </span>
    </button>
  )
}
