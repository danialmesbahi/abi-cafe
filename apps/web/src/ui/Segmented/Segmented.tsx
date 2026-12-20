'use client'

import { createContext, useContext, type ButtonHTMLAttributes, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react'
import s from './segmented.module.css'

type Mode = 'group' | 'tabs' | 'radio'
const Kind = createContext<Mode>('group')

/** arrows, Home and End move between a tab list's tabs (or a radio group's answers) and choose the one they land on */
function roam(event: KeyboardEvent<HTMLDivElement>) {
  const keys = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled), [role="radio"]:not(:disabled)')]
  const at = keys.indexOf(document.activeElement as HTMLButtonElement)
  if (at < 0) return
  const rtl = getComputedStyle(event.currentTarget).direction === 'rtl'
  const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1, ArrowDown: 1, ArrowUp: -1 }[event.key]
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
 * `aria-controls`), `radio` a radio group (one answer of a form); in both, arrows move between keys.
 */
export function Segmented({ label, look = 'well', inline, tabs, radio, className, children, onKeyDown, ...rest }: { label: string; look?: 'well' | 'track'; inline?: boolean; tabs?: boolean; radio?: boolean; children: ReactNode } & Omit<HTMLAttributes<HTMLDivElement>, 'role' | 'children'>) {
  const mode: Mode = tabs ? 'tabs' : radio ? 'radio' : 'group'
  return (
    <div
      role={{ tabs: 'tablist', radio: 'radiogroup', group: 'group' }[mode]}
      aria-label={label}
      className={[s.set, look === 'track' && s.track, inline && s.inline, className].filter(Boolean).join(' ')}
      onKeyDown={mode === 'group' ? onKeyDown : (e) => (roam(e), onKeyDown?.(e))}
      {...rest}
    >
      <Kind.Provider value={mode}>{children}</Kind.Provider>
    </div>
  )
}

/** One key of a `Segmented`: pressed (in a tab list selected, in a radio group checked) while it is the chosen one; `count` shows how many it holds (`alert`: red, something waits or ran out). */
export function Segment({ on, count, alert, className, children, ...rest }: { on: boolean; count?: ReactNode; alert?: boolean; children: ReactNode } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'aria-pressed' | 'aria-selected' | 'aria-checked' | 'role' | 'children'>) {
  const mode = useContext(Kind)
  const state =
    mode === 'tabs' ? { role: 'tab', 'aria-selected': on, tabIndex: on ? 0 : -1 } : mode === 'radio' ? { role: 'radio', 'aria-checked': on, tabIndex: on ? 0 : -1 } : { 'aria-pressed': on }
  return (
    <button type="button" {...state} className={className ? `${s.key} ${className}` : s.key} {...rest}>
      {children}
      {count !== undefined && <i className={s.count} data-alert={alert || undefined}>{count}</i>}
    </button>
  )
}
