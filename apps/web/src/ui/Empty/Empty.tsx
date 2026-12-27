import type { HTMLAttributes, ReactNode } from 'react'
import s from './empty.module.css'

type EmptyProps = {
  /** `site` (default): the guests' pages; `staff`: the counter's night wall */
  surface?: 'site' | 'staff'
  /** a quiet line in a list (no result, nothing today) instead of the box that stands for a whole page or shelf */
  line?: boolean
  /** the box's first line, in the strong ink */
  title?: ReactNode
  /** a drawing above the words (decorative) */
  art?: ReactNode
  /** the keys to the next step, in a centred row under the words */
  actions?: ReactNode
  className?: string
  /** the words, and a key to the next step if there is one */
  children?: ReactNode
} & Omit<HTMLAttributes<HTMLElement>, 'title' | 'className' | 'children'>

/**
 * The one empty state: what a list, shelf or page says while it has nothing. A line of words, or a
 * box with an optional drawing, a title and a key. Words in a box are wrapped in a paragraph;
 * pass elements to lay out your own (a paragraph and a `Button`).
 */
export function Empty({ surface = 'site', line, title, art, actions, className, children, ...rest }: EmptyProps) {
  const cls = `${s.empty} ${s[surface]} ${line ? s.line : s.box}${className ? ` ${className}` : ''}`
  if (line && !title && !art && !actions)
    return (
      <p className={cls} {...rest}>
        {children}
      </p>
    )
  return (
    <div className={cls} {...rest}>
      {art && (
        <span className={s.art} aria-hidden="true">
          {art}
        </span>
      )}
      {title && <p className={s.title}>{title}</p>}
      {typeof children === 'string' ? <p className={s.text}>{children}</p> : children}
      {actions && <div className={s.actions}>{actions}</div>}
    </div>
  )
}
