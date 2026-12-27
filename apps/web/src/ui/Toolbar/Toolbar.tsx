'use client'

import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react'
import { Press } from '@/ui/Press'
import { roam } from '@/ui/Segmented/roam'
import s from './toolbar.module.css'

const TOOLS = 'button:not(:disabled)'

/**
 * A strip of tools that act on what you are working on (the journal's formatting strip, the menu's
 * thumb keys): labelled, arrows walk between its keys (as in every group). `keepFocus`: pressing a
 * tool never takes the focus from the text being written. Its look is the context's (`className`).
 */
export function Toolbar({ label, keepFocus, className, children, onKeyDown, ...rest }: { label: string; keepFocus?: boolean; children: ReactNode } & Omit<HTMLAttributes<HTMLDivElement>, 'role' | 'children'>) {
  return (
    <div
      role="toolbar"
      aria-label={label}
      className={className ? `${s.bar} ${className}` : s.bar}
      onMouseDown={keepFocus ? (e) => e.preventDefault() : undefined}
      onKeyDown={(e) => (roam(e, false, TOOLS), onKeyDown?.(e))}
      {...rest}
    >
      {children}
    </div>
  )
}

/** One tool: words or a mark (with its spoken `label`); `on` for a tool that stays pressed (the line is a heading). */
export function ToolKey({ on, label, className, children, ...rest }: { on?: boolean; label?: string; children: ReactNode } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'aria-pressed' | 'aria-label' | 'children'>) {
  return (
    <Press aria-pressed={on} aria-label={label} className={className ? `${s.tool} ${className}` : s.tool} {...rest}>
      {children}
    </Press>
  )
}

/** The thin line between two sets of tools. */
export function ToolGap() {
  return <span role="separator" aria-orientation="vertical" className={s.gap} />
}
