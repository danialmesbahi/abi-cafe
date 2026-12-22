import type { ReactNode } from 'react'
import { Press } from '@/ui/Press'
import s from './navList.module.css'

/**
 * A short list of places to go, in one framed card (the guest card's «دفتر کارت»، «تنظیمات سایت»…):
 * each `NavRow` is a mark, a name, a line under it and the ‹ that says «further in». Recolour it
 * through `--nav-ink`, `--nav-note`, `--nav-rule`, `--nav-paper`.
 */
export function NavList({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <nav aria-label={label} className={className ? `${s.list} ${className}` : s.list}>
      {children}
    </nav>
  )
}

/** One place: `art` (an Icon, or any small drawing), its name and the line that says what is there. */
export function NavRow({ art, name, note, onClick }: { art: ReactNode; name: string; note?: string; onClick: () => void }) {
  return (
    <Press className={s.row} onClick={onClick}>
      <span className={s.art}>{art}</span>
      <span className={s.name}>{name}</span>
      {note && <small className={s.note}>{note}</small>}
      <span className={s.go} aria-hidden="true">
        ‹
      </span>
    </Press>
  )
}
