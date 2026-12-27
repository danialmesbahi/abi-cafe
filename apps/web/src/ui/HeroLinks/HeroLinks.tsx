'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import s from './herolinks.module.css'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

/**
 * The homepage's two invitations, built as real keys: a face that sits on its own base and
 * sinks onto it when pressed; on a desktop it leans toward the pointer (the label a little
 * more than the key, for depth) and a warm light passes over it; its small drawing acts out
 * what the button does. On touch the drawing wakes for a moment.
 */
function useKey() {
  const ref = useRef<HTMLAnchorElement>(null)
  const [on, setOn] = useState(false)
  const t = useRef<ReturnType<typeof setTimeout>>(undefined)
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const mx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1))
    const my = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1))
    ref.current.style.setProperty('--mx', mx.toFixed(3))
    ref.current.style.setProperty('--my', my.toFixed(3))
  }
  const leave = () => {
    ref.current?.style.setProperty('--mx', '0')
    ref.current?.style.setProperty('--my', '0')
  }
  const down = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') return
    setOn(true)
    clearTimeout(t.current)
    t.current = setTimeout(() => setOn(false), 1600)
  }
  return { ref, on, handlers: { onPointerMove: move, onPointerLeave: leave, onPointerDown: down } }
}

function Key({ href, tone, icon, children, className }: { href: string; tone: 'solid' | 'line'; icon: React.ReactNode; children: React.ReactNode; className?: string }) {
  const { ref, on, handlers } = useKey()
  return (
    <Link ref={ref} href={href} className={cx(s.key, tone === 'solid' ? undefined : s.line, className)} data-on={on || undefined} {...handlers}>
      <span className={s.base} aria-hidden="true" />
      <span className={s.face}>
        <span className={s.sheen} aria-hidden="true" />
        <span className={s.icon} aria-hidden="true">
          {icon}
        </span>
        <span className={`display ${s.label}`}>{children}</span>
      </span>
    </Link>
  )
}

/** «منوی امروز»: a cup whose steam draws itself and rises. */
export function MenuKey({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Key
      href={href}
      tone="solid"
      className={className}
      icon={
        <svg viewBox="0 0 32 32" width="28" height="28">
          <path className={s.steam} d="M12 12c-2.2-2.6 2.2-3.6 0-7" />
          <path className={s.steam} d="M16.5 12c-2.2-2.6 2.2-3.6 0-7" />
          <path className={s.steam} d="M21 12c-2.2-2.6 2.2-3.6 0-7" />
          <path className={s.fill} d="M7 15h18v5a7 7 0 0 1-7 7h-4a7 7 0 0 1-7-7z" />
          <path className={s.line2} d="M25 17h1.4a2.8 2.8 0 0 1 0 5.6H24.6" />
          <path className={s.line2} d="M5 29h22" />
        </svg>
      }
    >
      {children}
    </Key>
  )
}

/** «صدا بگذار، صدا بشنو»: to the voices, where guests leave a message on the red phone and hear
 *  each other's. The rotary phone's handset lifts and the call rings out. */
export function PhoneKey({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Key
      href={href}
      tone="line"
      className={className}
      icon={
        <svg viewBox="0 0 36 32" width="30" height="27">
          <path className={s.wave} d="M4.5 10.5a9 9 0 0 1 3.6-5.6M31.5 10.5a9 9 0 0 0-3.6-5.6" />
          <path className={s.handset} d="M6.5 11.5c0-2.2 5.2-4 11.5-4s11.5 1.8 11.5 4v1.4c0 .9-.7 1.5-1.6 1.4l-3.3-.4c-.8-.1-1.4-.8-1.4-1.6V11c-1.5-.4-3.3-.6-5.2-.6s-3.7.2-5.2.6v1.3c0 .8-.6 1.5-1.4 1.6l-3.3.4c-.9.1-1.6-.5-1.6-1.4z" />
          <path className={s.phoneBase} d="M10 16.5h16l3 11H7z" />
          <circle className={s.dial} cx="18" cy="21.8" r="3.6" />
        </svg>
      }
    >
      {children}
    </Key>
  )
}
