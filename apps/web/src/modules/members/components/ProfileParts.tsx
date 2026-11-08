'use client'

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from 'react'
import { closeIcon } from '@/modules/menu/components/popFold'
import pop from '@/modules/menu/components/popups.module.css'
import s from './profile.module.css'

/** A white site card with a Lalezar title. */
export function Section({ title, side, children }: { title: string; side?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className={s.card} aria-label={title}>
      <header className={s.cardHead}>
        <h2 className={`display ${s.h2}`}>{title}</h2>
        {side}
      </header>
      {children}
    </section>
  )
}

/** The site's sheet: the menu's own window (from the bottom on a phone, centred on a desktop). */
export function ProfileSheet({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  return (
    <dialog
      ref={ref}
      className={pop.pop}
      aria-label={title}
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

export function Face({ src, photo, size = 64 }: { src: string; photo: boolean; size?: number }) {
  return (
    <span className={s.face} style={{ '--face': `${size}px` } as React.CSSProperties}>
      <img src={src} alt="" width={size} height={size} data-photo={photo ? '' : undefined} />
    </span>
  )
}
