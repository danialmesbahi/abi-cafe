import type { HTMLAttributes, ReactNode, Ref } from 'react'
import s from './editPanel.module.css'

/**
 * A staff room's open record (an item of the menu, a record of the crate): on a phone a page that
 * rises over the list and covers it; on a wide screen a panel that takes the list's neighbour column
 * and stays put while the page scrolls. `EditColumn` is that column, `EditPanel` the page in it,
 * `PanelName` its heading (the name large, a line of facts small). What fills it is the room's own.
 */
export function EditColumn({ as: Tag = 'div', className, ref, ...rest }: HTMLAttributes<HTMLElement> & { as?: 'div' | 'aside'; ref?: Ref<HTMLElement> }) {
  return <Tag ref={ref as Ref<HTMLDivElement>} className={className ? `${s.column} ${className}` : s.column} {...rest} />
}

export function EditPanel({ as: Tag = 'article', className, ...rest }: HTMLAttributes<HTMLElement> & { as?: 'article' | 'div' }) {
  return <Tag className={className ? `${s.panel} ${className}` : s.panel} {...rest} />
}

/** The record's name, and its line of facts above it (`noteFirst`) or under it. */
export function PanelName({ name, note, nameId, noteFirst }: { name: ReactNode; note?: ReactNode; nameId?: string; noteFirst?: boolean }) {
  const line = note ? <small>{note}</small> : null
  return (
    <span className={s.name}>
      {noteFirst && line}
      <b id={nameId}>{name}</b>
      {!noteFirst && line}
    </span>
  )
}

/** One part of the open record (its words, its price, its picture): a quiet night box under its name. */
export function EditSection({ title, className, children, ...rest }: { title: string; children: ReactNode } & Omit<HTMLAttributes<HTMLElement>, 'title' | 'children'>) {
  return (
    <section aria-label={title} className={className ? `${s.sec} ${className}` : s.sec} {...rest}>
      <h3 className={s.secName}>{title}</h3>
      {children}
    </section>
  )
}
