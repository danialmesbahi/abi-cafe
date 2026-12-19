'use client'

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from 'react'
import { closeIcon } from '@/modules/menu/components/popFold'
import { CharacterFace } from './CharacterFace'
import { Glyph, type GlyphName } from './glyphs'
import pop from '@/modules/menu/components/popups.module.css'
import { fa } from './memberDates'
import s from './profile.module.css'

/** A white site card: an icon chip, a Lalezar title and one line on what the box is for. */
export function Section({ title, lead, icon, side, className, id, children }: { title: string; lead?: string; icon?: GlyphName; side?: React.ReactNode; className?: string; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={`${s.card}${className ? ` ${className}` : ''}`} aria-label={title}>
      <header className={s.cardHead} data-lead={lead ? '' : undefined}>
        {icon && (
          <span className={s.cardIcon}>
            <Glyph name={icon} size={20} />
          </span>
        )}
        <span className={s.cardTitle}>
          <h2 className={`display ${s.h2}`}>{title}</h2>
          {lead && <p className={s.cardLead}>{lead}</p>}
        </span>
        {side}
      </header>
      {children}
    </section>
  )
}

/** The site's sheet: the menu's own window (from the bottom on a phone, centred on a desktop). */
export function ProfileSheet({ open, title, onClose, noSwipe, children }: { open: boolean; title: string; onClose: () => void; noSwipe?: boolean; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) {
      d.showModal()
      // the sheet itself takes the focus, as the menu's do: otherwise the × wears its lifted
      // focus look from the moment it opens and never rises on hover
      d.focus()
    }
    if (!open && d.open) d.close()
  }, [open])
  return (
    <dialog
      ref={ref}
      className={pop.pop}
      tabIndex={-1}
      aria-label={title}
      data-no-swipe={noSwipe ? '' : undefined}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
    >
      {open && (
        <div className={s.sheet}>
          <header className={s.sheetHead}>
            <h2 className={`display ${s.h2}`}>{title}</h2>
            <button type="button" className={`btn btn--ghost btn--round ${pop.close}`} onClick={onClose} aria-label="بستن">
              {closeIcon}
            </button>
          </header>
          {children}
        </div>
      )}
    </dialog>
  )
}

/** A guest's face: their own photo, or the character they chose (`motion` says how much it moves). */
export function Face({ photo, character, motion = 'idle', size = 64 }: { photo: string | null; character: string; motion?: 'idle' | 'full'; size?: number }) {
  return (
    <span className={s.face} style={{ '--face': `${size}px` } as React.CSSProperties}>
      {photo ? <img src={photo} alt="" width={size} height={size} data-photo="" /> : <CharacterFace slug={character} motion={motion} size={size} />}
    </span>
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
    <div className={s.soon}>
      <span className={s.rowText}>
        <b>{title}</b>
        <small>{line}</small>
      </span>
      <span className="eyebrow-chip">به‌زودی</span>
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
            <button
              type="button"
              onClick={() => {
                toast.undo!()
                setToast(null)
              }}
            >
              برگردون
            </button>
          )}
        </p>
      )}
    </div>
  )
  return { say, fail, view }
}
