'use client'

import Link from 'next/link'
import { createContext, useContext, type ButtonHTMLAttributes, type ComponentProps, type HTMLAttributes, type ReactNode } from 'react'
import { roam } from './roam'
import s from './segmented.module.css'

type Mode = 'group' | 'tabs' | 'radio'
const Kind = createContext<Mode>('group')

/**
 * A labelled set of keys of which one is chosen: views, tabs of a sheet, a two-way choice.
 * `look`: `well` (default), keys in a sunken well; `track`, a list's round filter rail (keys with
 * counts). `inline` sizes it to its words. `tabs` makes it a tab list (each Segment a tab with
 * `aria-controls`), `radio` a radio group (one answer of a form); in both, arrows move between keys.
 * `surface="site"` wears the guests' paper (day and night) instead of the counter's night wall.
 * `nav` makes it a row of links to the views of a page (each a `SegmentLink`, the open one current).
 */
export function Segmented({ label, look = 'well', surface = 'staff', inline, tabs, radio, nav, className, children, onKeyDown, ...rest }: { label: string; look?: 'well' | 'track'; surface?: 'site' | 'staff'; inline?: boolean; tabs?: boolean; radio?: boolean; nav?: boolean; children: ReactNode } & Omit<HTMLAttributes<HTMLDivElement>, 'role' | 'children'>) {
  const mode: Mode = tabs ? 'tabs' : radio ? 'radio' : 'group'
  const El = nav ? 'nav' : 'div'
  return (
    <El
      role={nav ? undefined : { tabs: 'tablist', radio: 'radiogroup', group: 'group' }[mode]}
      aria-label={label}
      className={[s.set, look === 'track' && s.track, surface === 'site' && s.site, inline && s.inline, className].filter(Boolean).join(' ')}
      onKeyDown={mode === 'group' ? onKeyDown : (e) => (roam(e), onKeyDown?.(e))}
      {...rest}
    >
      <Kind.Provider value={mode}>{children}</Kind.Provider>
    </El>
  )
}

/** One key of a `Segmented`: pressed (in a tab list selected, in a radio group checked) while it is the chosen one; `count` shows how many it holds (`alert`: red, something waits or ran out); `note` is a small second line under its words (a meal's hours). */
export function Segment({ on, count, alert, note, className, children, ...rest }: { on: boolean; count?: ReactNode; alert?: boolean; note?: ReactNode; children: ReactNode } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'aria-pressed' | 'aria-selected' | 'aria-checked' | 'role' | 'children'>) {
  const mode = useContext(Kind)
  const state =
    mode === 'tabs' ? { role: 'tab', 'aria-selected': on, tabIndex: on ? 0 : -1 } : mode === 'radio' ? { role: 'radio', 'aria-checked': on, tabIndex: on ? 0 : -1 } : { 'aria-pressed': on }
  return (
    <button type="button" {...state} className={className ? `${s.key} ${className}` : s.key} {...rest}>
      {note === undefined ? (
        children
      ) : (
        <span className={s.words}>
          {children} <small className={s.note}>{note}</small>
        </span>
      )}
      {count !== undefined && <i className={s.count} data-alert={alert || undefined}>{count}</i>}
    </button>
  )
}

/** One key of a `nav` Segmented: a link to a view of the page, current while it is the open one. */
export function SegmentLink({ on, className, children, ...rest }: { on: boolean; children: ReactNode } & Omit<ComponentProps<typeof Link>, 'aria-current' | 'children'>) {
  return (
    <Link aria-current={on ? 'page' : undefined} className={className ? `${s.key} ${className}` : s.key} {...rest}>
      {children}
    </Link>
  )
}
