'use client'

import { createContext, useContext, type ButtonHTMLAttributes, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react'
import s from './segmented.module.css'

const Tabs = createContext(false)

/** arrows, Home and End move between a tab list's tabs and open the one they land on */
function roam(event: KeyboardEvent<HTMLDivElement>) {
  const keys = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)')]
  const at = keys.indexOf(document.activeElement as HTMLButtonElement)
  if (at < 0) return
  const rtl = getComputedStyle(event.currentTarget).direction === 'rtl'
  const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[event.key]
  const to = event.key === 'Home' ? 0 : event.key === 'End' ? keys.length - 1 : step === undefined ? -1 : (at + step + keys.length) % keys.length
  if (to < 0) return
  event.preventDefault()
  keys[to]!.focus()
  keys[to]!.click()
}

/**
 * A labelled set of keys of which one is chosen: views, tabs of a sheet, a two-way choice.
 * `look`: `well` (default), keys in a sunken well; `track`, a list's round filter rail (keys with
 * counts). `inline` sizes it to its words. `tabs` makes it a tab list (each Segment a tab with
 * `aria-controls`, arrows move between them).
 */
export function Segmented({ label, look = 'well', inline, tabs, className, children, onKeyDown, ...rest }: { label: string; look?: 'well' | 'track'; inline?: boolean; tabs?: boolean; children: ReactNode } & Omit<HTMLAttributes<HTMLDivElement>, 'role' | 'children'>) {
  return (
    <div
      role={tabs ? 'tablist' : 'group'}
      aria-label={label}
      className={[s.set, look === 'track' && s.track, inline && s.inline, className].filter(Boolean).join(' ')}
      onKeyDown={tabs ? (e) => (roam(e), onKeyDown?.(e)) : onKeyDown}
      {...rest}
    >
      <Tabs.Provider value={Boolean(tabs)}>{children}</Tabs.Provider>
    </div>
  )
}

/** One key of a `Segmented`: pressed (or, in a tab list, selected) while it is the chosen one; `count` shows how many it holds (`alert`: red, something waits or ran out). */
export function Segment({ on, count, alert, className, children, ...rest }: { on: boolean; count?: ReactNode; alert?: boolean; children: ReactNode } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'aria-pressed' | 'aria-selected' | 'role' | 'children'>) {
  const tab = useContext(Tabs)
  const state = tab ? { role: 'tab', 'aria-selected': on, tabIndex: on ? 0 : -1 } : { 'aria-pressed': on }
  return (
    <button type="button" {...state} className={className ? `${s.key} ${className}` : s.key} {...rest}>
      {children}
      {count !== undefined && <i className={s.count} data-alert={alert || undefined}>{count}</i>}
    </button>
  )
}
