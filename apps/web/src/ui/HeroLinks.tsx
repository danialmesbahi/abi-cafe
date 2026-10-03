'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import s from './herolinks.module.css'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

/** Wakes a button for a moment on touch (hover does the same with a mouse). */
function useWake() {
  const [on, setOn] = useState(false)
  const t = useRef<ReturnType<typeof setTimeout>>(undefined)
  const wake = () => {
    setOn(true)
    clearTimeout(t.current)
    t.current = setTimeout(() => setOn(false), 1400)
  }
  return { on, wake }
}

/**
 * «منوی امروز»: a paper ticket in the café's sign style (cream board, navy ink line, notched
 * ends), with a steaming cup in a navy disc. Reach for it and it lifts, the steam rises.
 */
export function MenuTicket({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  const { on, wake } = useWake()
  return (
    <Link href={href} className={cx(s.ticket, className)} data-on={on || undefined} onPointerDown={wake}>
      <span className={s.cupDisc} aria-hidden="true">
        <svg viewBox="0 0 32 32" width="26" height="26">
          <path className={s.steam} d="M12 11c-2-2.5 2-3.5 0-6.5" />
          <path className={s.steam} d="M16.5 11c-2-2.5 2-3.5 0-6.5" />
          <path className={s.steam} d="M21 11c-2-2.5 2-3.5 0-6.5" />
          <path className={s.cupBody} d="M7 14h18v5.5a7.5 7.5 0 0 1-7.5 7.5h-3A7.5 7.5 0 0 1 7 19.5z" />
          <path className={s.cupHandle} d="M25 16h1.6a3 3 0 0 1 0 6H24.4" />
        </svg>
      </span>
      <span className={`display ${s.ticketText}`}>{children}</span>
      <span className={s.arrow} aria-hidden="true">←</span>
    </Link>
  )
}

/** «گوشی را بردار»: the café's red rotary phone; it rings when you reach for it. */
export function PhoneLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  const { on, wake } = useWake()
  return (
    <Link href={href} className={cx(s.phone, className)} data-on={on || undefined} onPointerDown={wake}>
      <span className={s.phoneIcon} aria-hidden="true">
        <svg viewBox="0 0 36 32" width="32" height="28">
          <path className={s.ring} d="M5 9a9 9 0 0 1 4-5M31 9a9 9 0 0 0-4-5" />
          <g className={s.handset}>
            <path d="M6 10.5c0-2.2 5.4-4 12-4s12 1.8 12 4v1.6c0 .9-.7 1.5-1.6 1.4l-3.5-.4c-.8-.1-1.4-.8-1.4-1.6V10c-1.6-.4-3.5-.6-5.5-.6s-3.9.2-5.5.6v1.5c0 .8-.6 1.5-1.4 1.6l-3.5.4c-.9.1-1.6-.5-1.6-1.4z" />
          </g>
          <path className={s.base} d="M9.5 16h17l3 11.5H6.5z" />
          <circle className={s.dial} cx="18" cy="21.5" r="4" />
        </svg>
      </span>
      <span>{children}</span>
    </Link>
  )
}
