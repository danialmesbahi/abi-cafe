'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import p from './popups.module.css'
import { closeIcon, useFold } from './popFold'
import type { MenuItemVM } from '../queries'

// where the pips sit on a 32-unit face
const PIPS: Record<number, [number, number][]> = {
  1: [[16, 16]],
  2: [[10, 10], [22, 22]],
  3: [[10, 10], [16, 16], [22, 22]],
  4: [[10, 10], [22, 10], [10, 22], [22, 22]],
  5: [[10, 10], [22, 10], [16, 16], [10, 22], [22, 22]],
  6: [[10, 9], [22, 9], [10, 16], [22, 16], [10, 23], [22, 23]],
}
const face = () => 1 + Math.floor(Math.random() * 6)

function Die({ n }: { n: number }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="7" />
      {PIPS[n]!.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.7" />
      ))}
    </svg>
  )
}

/**
 * The die's pick, as a piece of the table (popups.module.css). The die rolls among the whole menu, or
 * among what the guest's moods found; the card says which («from»). While it rolls, two dice tumble on
 * the cloth and the pool's names flick past where the name will be; then the pick lands beside them.
 * On the paper: its category, name and a line about it, then the keys: put it on the tray (with its
 * price), throw again, or open its own card. A desktop: the cloth on one side, the paper on the other,
 * as the item's own card.
 */
export function DieCard({
  rolled,
  rolling,
  pool,
  from,
  art,
  kicker,
  price,
  addLabel,
  dieIcon,
  onAdd,
  onRoll,
  onSee,
  onClose,
}: {
  rolled: MenuItemVM | null
  rolling: boolean
  pool: MenuItemVM[]
  from: string
  art: ReactNode
  kicker?: string
  price: string | null
  addLabel: string
  dieIcon: ReactNode
  onAdd: (from: HTMLElement | null) => void
  onRoll: () => void
  onSee: () => void
  onClose: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const artRef = useRef<HTMLSpanElement>(null)
  const [faces, setFaces] = useState<[number, number]>([5, 3])
  const [flick, setFlick] = useState<string | null>(null)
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

  // the roll: the dice turn and the pool's names flick past; the last faces stay up
  useEffect(() => {
    if (!rolling || !pool.length) return
    const tick = () => {
      setFaces([face(), face()])
      setFlick(pool[Math.floor(Math.random() * pool.length)]!.title)
    }
    tick()
    const t = setInterval(tick, 80)
    return () => {
      clearInterval(t)
      setFlick(null)
    }
  }, [rolling, pool])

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
            {/* keyed by the pick and the roll, so every throw lands again once the dice stop */}
            <span className={p.art} ref={artRef} key={`${rolled.slug}-${rolling}`} data-rolling={rolling || undefined}>
              {rolled.image ? <Image src={rolled.image.src} alt="" width={400} height={400} sizes="(min-width: 900px) 288px, 180px" /> : <span className={p.emblem}>{art}</span>}
              <span className={p.dice}>
                <Die n={faces[0]} />
                <Die n={faces[1]} />
              </span>
            </span>
          </div>
          <div className={p.paper} aria-busy={rolling || undefined}>
            <p className={p.from}>
              {dieIcon}
              {from}
            </p>
            <div className={p.pick}>
              {kicker && <p className={p.kicker}>{kicker}</p>}
              <h2 className={p.title}>{(rolling && flick) || rolled.title}</h2>
              {rolled.description && <p className={p.about}>{rolled.description}</p>}
            </div>
            <div className={p.action}>
              <button type="button" className={`btn ${p.go}`} data-key data-price={price ? '' : undefined} disabled={rolling} onClick={() => onAdd(artRef.current)}>
                <span>{addLabel}</span>
                {price && <span className="num">{price} تومان</span>}
              </button>
              <div className={p.pair}>
                <button type="button" className="btn btn--ghost" disabled={rolling || pool.length < 2} onClick={onRoll}>
                  {dieIcon}
                  یه تاس دیگه
                </button>
                <button type="button" className="btn btn--ghost" disabled={rolling} onClick={onSee}>
                  ببینمش
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </dialog>
  )
}
