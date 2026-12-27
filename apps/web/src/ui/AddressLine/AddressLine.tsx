import type { ReactNode } from 'react'
import s from './addressLine.module.css'

/** A web address shown to be read or printed (a table's card, a survey's poster): its small label over it, left to right, cut with «…» when it is long. */
export function AddressLine({ label, className, children }: { label: ReactNode; className?: string; children: ReactNode }) {
  return (
    <div className={className ? `${s.line} ${className}` : s.line}>
      <span className={s.label}>{label}</span>
      <span className={s.url} dir="ltr">
        {children}
      </span>
    </div>
  )
}
