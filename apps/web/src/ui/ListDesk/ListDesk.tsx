import type { ReactNode } from 'react'
import { Button } from '@/ui/Button'
import { Icon } from '@/ui/Icon'
import { Press } from '@/ui/Press'
import s from './listDesk.module.css'

/**
 * A staff room laid out as a list beside the record in hand («نظرسنجی‌ها»، «میزها و QR»): on a wide
 * screen the list stays put at the side and only the record scrolls; on a phone or tablet the list
 * is the page and a record opens over it (`reading`), with `DeskBack` to return. The room's own
 * look (its night, its colours) comes in with `className`.
 */
export function ListDesk({ label, reading, side, className, children }: { label: string; reading: boolean; side: ReactNode; className?: string; children: ReactNode }) {
  return (
    <div className={className ? `${s.desk} ${className}` : s.desk} data-reading={reading || undefined}>
      <aside className={s.side} aria-label={label}>
        {side}
      </aside>
      <div className={s.main}>{children}</div>
    </div>
  )
}

/** The list's panel: the rows (or what stands when there are none) and the keys under them. */
export function DeskPanel({ children }: { children: ReactNode }) {
  return <div className={s.panel}>{children}</div>
}

/** The rows themselves. */
export function DeskRows({ children }: { children: ReactNode }) {
  return <ul className={s.rows}>{children}</ul>
}

/** How a record stands, as a dot: `on` lit (open, counting), `off` a hollow ring (closed, paused), `gone` a struck ring; none is a quiet draft. */
export type DeskState = 'on' | 'off' | 'gone' | undefined

export function DeskDot({ state, className }: { state?: DeskState; className?: string }) {
  return <span className={className ? `${s.dot} ${className}` : s.dot} data-s={state} aria-hidden="true" />
}

/** One record in the list: its dot, its name, a line under it and, at the end, a number with its word (`num`; a `data-lit` word is good news). `on`: the one in hand. */
export function DeskRow({ on, state, name, note, num, onClick }: { on: boolean; state?: DeskState; name: string; note: ReactNode; num?: ReactNode; onClick: () => void }) {
  return (
    <li>
      <Press className={s.row} aria-current={on || undefined} onClick={onClick}>
        <DeskDot state={state} />
        <span className={s.text}>
          <b>{name}</b>
          <small>{note}</small>
        </span>
        {num && <span className={s.num}>{num}</span>}
      </Press>
    </li>
  )
}

/** The record in hand: on a phone it starts with the way back to the list (`back`, «همه میزها»). */
export function DeskRecord({ labelledBy, back, onBack, children }: { labelledBy: string; back: string; onBack: () => void; children: ReactNode }) {
  return (
    <article className={s.record} aria-labelledby={labelledBy}>
      <Button surface="staff" tile className={s.back} onClick={onBack}>
        <Icon name="chevronRight" size={18} stroke={2.4} />
        {back}
      </Button>
      {children}
    </article>
  )
}

/** The record's counts at a glance, three abreast: a number and its word each («۱۲ پاسخ»). */
export function DeskCounts({ label, counts }: { label: string; counts: { n: ReactNode; word: string }[] }) {
  return (
    <p className={s.counts} aria-label={label}>
      {counts.map((c) => (
        <span key={c.word}>
          <b>{c.n}</b> {c.word}
        </span>
      ))}
    </p>
  )
}
