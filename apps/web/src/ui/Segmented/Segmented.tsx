import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react'
import s from './segmented.module.css'

/**
 * A labelled set of keys of which one is chosen: views, tabs of a sheet, a two-way choice.
 * `look`: `well` (default), keys in a sunken well; `track`, a list's round filter rail (keys with
 * counts). `inline` sizes it to its words.
 */
export function Segmented({ label, look = 'well', inline, className, children, ...rest }: { label: string; look?: 'well' | 'track'; inline?: boolean; children: ReactNode } & Omit<HTMLAttributes<HTMLDivElement>, 'role' | 'children'>) {
  return (
    <div role="group" aria-label={label} className={[s.set, look === 'track' && s.track, inline && s.inline, className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </div>
  )
}

/** One key of a `Segmented`: pressed while it is the chosen one; `count` shows how many it holds. */
export function Segment({ on, count, className, children, ...rest }: { on: boolean; count?: ReactNode; children: ReactNode } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'aria-pressed' | 'children'>) {
  return (
    <button type="button" aria-pressed={on} className={className ? `${s.key} ${className}` : s.key} {...rest}>
      {children}
      {count !== undefined && <i className={s.count}>{count}</i>}
    </button>
  )
}
