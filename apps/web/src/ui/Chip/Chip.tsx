'use client'

import Link from 'next/link'
import type { ButtonHTMLAttributes, ComponentProps, HTMLAttributes, ReactNode } from 'react'
import { roam } from '@/ui/Segmented/roam'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

type ChipProps = {
  /** pressed (a filter, a choice); leave out for a chip that only acts (an answer to go back to) */
  on?: boolean
  /** how its state is told: `press` (aria-pressed, default), or one answer of a `radio` group, or a `check` among several */
  kind?: 'press' | 'radio' | 'check'
  /** `site` (default): the guests' key that stays down; `staff`: the counter's pill on the night wall */
  surface?: 'site' | 'staff'
  children: ReactNode
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'role' | 'aria-pressed' | 'aria-checked' | 'children'>

/** The one chip: a small key that stays down while it is on (filters, choices, a survey's answers). */
export function Chip({ on, kind = 'press', surface = 'site', className, children, ...rest }: ChipProps) {
  const state = on === undefined ? {} : kind === 'press' ? { 'aria-pressed': on } : { role: kind === 'radio' ? 'radio' : 'checkbox', 'aria-checked': on }
  return (
    <button type="button" className={cx('chip', surface === 'staff' && 'chip--staff', className)} {...state} {...rest}>
      {children}
    </button>
  )
}

/** A chip that is a link (a section of the journal, an article's category): the open one is current, and looks pressed. */
export function ChipLink({ on, surface = 'site', className, children, ...rest }: { on?: boolean; surface?: 'site' | 'staff'; children: ReactNode } & Omit<ComponentProps<typeof Link>, 'aria-current' | 'children'>) {
  return (
    <Link aria-current={on ? 'page' : undefined} className={cx('chip', surface === 'staff' && 'chip--staff', className)} {...rest}>
      {children}
    </Link>
  )
}

/**
 * A labelled group of chips in one scrolling line (`wrap` to show them all; `grid`, a grid whose
 * columns its context sets, e.g. a survey's answers); `radio` for one answer of several (arrows
 * move and choose, as in every radio group; `moves`: an answer moves the page on, so arrows only
 * move and Space or Enter chooses). Label it with `label`, or `aria-labelledby` a heading.
 */
export function ChipRow({ label, radio, wrap, grid, moves, className, children, onKeyDown, ...rest }: { label?: string; radio?: boolean; wrap?: boolean; grid?: boolean; moves?: boolean; children: ReactNode } & Omit<HTMLAttributes<HTMLDivElement>, 'role' | 'children'>) {
  return (
    <div role={radio ? 'radiogroup' : 'group'} aria-label={label} className={cx(grid ? 'chip-row--grid' : 'chip-row', wrap && 'chip-row--wrap', className)} onKeyDown={radio ? (e) => (roam(e, !moves), onKeyDown?.(e)) : onKeyDown} {...rest}>
      {children}
    </div>
  )
}
