'use client'

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { CloseKey } from '@/ui/CloseKey'
import { Icon, type IconName } from '@/ui/Icon'
import { Dialog, useDialog, windowLook as pop } from '@/ui/Sheet'
import { Kicker } from '@/ui/Kicker'
import { Press } from '@/ui/Press'
import { cardClass } from '@/ui/Card'
import { fa } from './memberDates'
import s from './profile.module.css'

const IconDisc = ({ icon }: { icon: IconName }) => (
  <span className={s.cardIcon}>
    <Icon name={icon} size={20} stroke={1.9} />
  </span>
)
const TitleLead = ({ title, lead }: { title: string; lead?: React.ReactNode }) => (
  <div className={s.cardTitle}>
    <h2 className={`display ${s.h2}`}>{title}</h2>
    {lead && <p className={s.cardLead}>{lead}</p>}
  </div>
)

/** A white site card: an icon chip, a Lalezar title and one line on what the box is for. */
export function Section({ title, lead, icon, side, className, id, children }: { title: string; lead?: string; icon?: IconName; side?: React.ReactNode; className?: string; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={`${cardClass('paper', s.card)}${className ? ` ${className}` : ''}`} aria-label={title}>
      <header className={s.cardHead} data-lead={lead ? '' : undefined}>
        {icon && <IconDisc icon={icon} />}
        <TitleLead title={title} lead={lead} />
        {side}
      </header>
      {children}
    </section>
  )
}

/**
 * The site's sheet: the menu's own window (from the bottom on a phone, centred on a desktop).
 * With a `lead` its head reads as a Section's (icon disc, title, one line); `focus` is the field
 * that takes the keyboard as it opens.
 */
export function ProfileSheet({ open, title, lead, icon, focus, onClose, noSwipe, children }: { open: boolean; title: string; lead?: React.ReactNode; icon?: IconName; focus?: RefObject<HTMLElement | null>; onClose: () => void; noSwipe?: boolean; children: React.ReactNode }) {
  // the sheet itself takes the focus, as the menu's do: otherwise the × wears its lifted focus look
  // from the moment it opens and never rises on hover
  const dialog = useDialog(open, onClose, { focus: focus ?? 'dialog' })
  return (
    <Dialog {...dialog} className={pop.pop} tabIndex={-1} aria-label={title} data-no-swipe={noSwipe ? '' : undefined}>
      {open && (
        <div className={s.sheet}>
          <header className={s.sheetHead} data-lead={lead ? '' : undefined}>
            {icon && <IconDisc icon={icon} />}
            {lead ? <TitleLead title={title} lead={lead} /> : <h2 className={`display ${s.h2}`}>{title}</h2>}
            <CloseKey className={pop.close} onClick={onClose} />
          </header>
          {children}
        </div>
      )}
    </Dialog>
  )
}

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** A number that counts its way to a new value (at once with reduced motion). `from` makes it count on arrival too. */
export function Count({ value, from }: { value: number; from?: number }) {
  const [shown, setShown] = useState(from ?? value)
  const at = useRef(from ?? value)
  useEffect(() => {
    if (at.current === value) return
    if (calm()) {
      at.current = value
      setShown(value)
      return
    }
    const start = performance.now()
    const was = at.current
    let raf = 0
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / 800)
      const n = Math.round(was + (value - was) * (1 - (1 - p) ** 3))
      at.current = n
      setShown(n)
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [value])
  return <>{fa(shown)}</>
}

/** The one line that fills: a share from 0 to 1. `from` makes it fill on arrival. */
export function Track({ value, from, label }: { value: number; from?: number; label?: string }) {
  const [now, setNow] = useState(from ?? value)
  useEffect(() => {
    const raf = requestAnimationFrame(() => setNow(value))
    return () => cancelAnimationFrame(raf)
  }, [value])
  const pct = Math.round(Math.min(1, Math.max(0, now)) * 100)
  return (
    <span className={s.track} {...(label ? { role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(value * 100), 'aria-label': label } : { 'aria-hidden': true })}>
      <i style={{ inlineSize: `${pct}%` }} />
    </span>
  )
}

/** Something the café hasn't written yet: a quiet dashed slot. */
export function Soon({ title, line }: { title: string; line: string }) {
  return (
    <div>
      <span className={s.rowText}>
        <b>{title}</b>
        <small>{line}</small>
      </span>
      <Kicker as="span" chip>به‌زودی</Kicker>
    </div>
  )
}

type Toast = { id: number; text: string; undo?: () => void; bad?: boolean }

/** A word at the foot of the screen, with «برگردون» when the thing can be taken back. */
export function useProfileToast() {
  const [toast, setToast] = useState<Toast | null>(null)
  const next = useRef(0)
  useEffect(() => {
    if (!toast) return
    const t = window.setTimeout(() => setToast(null), toast.undo ? 6500 : 3600)
    return () => clearTimeout(t)
  }, [toast])
  const say = useCallback((text: string, undo?: () => void) => setToast({ id: ++next.current, text, undo }), [])
  const fail = useCallback((text: string) => setToast({ id: ++next.current, text, bad: true }), [])
  const view = (
    <div className={s.toastSpot} role="status" aria-live="polite">
      {toast && (
        <p key={toast.id} className={s.toast} data-bad={toast.bad || undefined}>
          <span>{toast.text}</span>
          {toast.undo && (
            <Press
              onClick={() => {
                toast.undo!()
                setToast(null)
              }}
            >
              برگردون
            </Press>
          )}
        </p>
      )}
    </div>
  )
  return { say, fail, view }
}
