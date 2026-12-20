import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react'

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

/** A labelled group of chips in one scrolling line (`wrap` to show them all); `radio` for one answer of several. */
export function ChipRow({ label, radio, wrap, className, children, ...rest }: { label?: string; radio?: boolean; wrap?: boolean; children: ReactNode } & Omit<HTMLAttributes<HTMLDivElement>, 'role' | 'children'>) {
  return (
    <div role={radio ? 'radiogroup' : 'group'} aria-label={label} className={cx('chip-row', wrap && 'chip-row--wrap', className)} {...rest}>
      {children}
    </div>
  )
}
