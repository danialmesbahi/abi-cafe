'use client'

import Image from 'next/image'
import { useEffect, useRef, type ReactNode } from 'react'
import { toFaDigits } from '@/lib/persian'
import p from './popups.module.css'
import { closeIcon, useFold } from './popFold'
import type { MenuItemVM } from '../queries'

/**
 * The die's pick, as a piece of the table (popups.module.css): the pick tumbles onto the cloth and
 * lands; under it on the paper, what it was picked from, its name and two keys: put it on the tray,
 * or throw again. «ببینمش» opens its own card.
 */
export function DieCard({
  rolled,
  art,
  poolSize,
  moods,
  meta,
  addLabel,
  dieIcon,
  onAdd,
  onRoll,
  onSee,
  onClose,
}: {
  rolled: MenuItemVM | null
  art: ReactNode
  poolSize: number
  moods: string[]
  meta: ReactNode
  addLabel: string
  dieIcon: ReactNode
  onAdd: (from: HTMLElement | null) => void
  onRoll: () => void
  onSee: () => void
  onClose: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const artRef = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (rolled && !d.open) {
      d.showModal()
      d.focus()
    }
    if (!rolled && d.open) d.close()
  }, [rolled])
  useFold(ref, rolled?.slug)

  return (
    <dialog
      ref={ref}
      className={`${p.pop} ${p.die}`}
      tabIndex={-1}
      aria-label={rolled ? `تاس: ${rolled.title}` : 'تاس'}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
    >
      {rolled && (
        <>
          <div className={p.cloth} data-cloth>
            <div className={p.bar}>
              <button type="button" className={`btn btn--ghost btn--round ${p.close}`} onClick={onClose} aria-label="بستن">
                {closeIcon}
              </button>
            </div>
            {/* keyed by the pick, so a second throw lands again */}
            <span className={p.art} ref={artRef} key={rolled.slug}>
              {rolled.image ? <Image src={rolled.image.src} alt="" width={400} height={400} sizes="160px" /> : <span className={p.emblem}>{art}</span>}
            </span>
          </div>
          <div className={p.paper}>
            <p className={p.from}>
              <span>از {toFaDigits(poolSize)} مورد</span>
              {moods.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </p>
            <h2 className={p.title}>{rolled.title}</h2>
            <p className={p.meta}>{meta}</p>
            <div className={p.action}>
              <div className={p.pair}>
                <button type="button" className="btn" data-key onClick={() => onAdd(artRef.current)}>
                  {addLabel}
                </button>
                <button type="button" className="btn btn--ghost" onClick={onRoll}>
                  {dieIcon}
                  یه بار دیگه
                </button>
              </div>
              <button type="button" className={`link-ink ${p.see}`} onClick={onSee}>
                ببینمش
              </button>
            </div>
          </div>
        </>
      )}
    </dialog>
  )
}
