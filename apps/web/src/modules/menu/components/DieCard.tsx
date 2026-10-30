'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import p from './popups.module.css'
import s from './dieTable.module.css'
import { closeIcon } from './popFold'
import { pushPopupStep } from './popupStep'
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
const between = (a: number, b: number) => a + Math.random() * (b - a)

/** A die drawn in the house hand: a cream face on a darker side, loose navy ink. */
function Die({ n }: { n: number }) {
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <rect className={s.side} x="4" y="5" width="29" height="29" rx="8" />
      <rect className={s.face} x="2" y="2" width="29" height="29" rx="8" />
      {PIPS[n]!.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx + 0.5} cy={cy + 0.5} r="2.8" />
      ))}
    </svg>
  )
}

/** Where a throw's two dice come to rest in the pool of light, so no two throws look the same. */
type Lie = { x: number; y: number; r: number }
const lie = (): [Lie, Lie] => [
  { x: between(-8, 6), y: between(-6, 8), r: between(-40, 40) },
  { x: between(-6, 10), y: between(-8, 6), r: between(-40, 40) },
]
const lieStyle = (l: Lie, i: number) => ({ '--x': `${l.x}px`, '--y': `${l.y}px`, '--r': `${l.r}deg`, '--i': i }) as CSSProperties

/**
 * «تاس زیر چراغ»: the die's pick, on the café's own reading-corner table (dieTable.module.css).
 * The sheet rises like the menu's other windows (popups.module.css: a sheet on a phone, a card on a
 * desktop) and its lamp comes on. On every throw two dice fall into the pool of light and tumble,
 * while the pool's names flick past on the little card by the glass, slowing as the dice stop; only
 * then do the pick's drawing, its category and its price appear, so nothing gives it away. Throwing
 * again: the key under the table, or the dice themselves. It is a step in the history, so the phone's
 * back closes it (and only it), as do its ×, Esc, a pull down and a tap beside it; adding to the tray
 * and opening the item leave it first, then act. The sheet keeps one height through a throw.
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
  const drinkRef = useRef<HTMLSpanElement>(null)
  const after = useRef<(() => void) | null>(null)
  const back = useRef<HTMLElement | null>(null)
  const [faces, setFaces] = useState<[number, number]>([5, 3])
  const [lies, setLies] = useState<[Lie, Lie]>(lie)
  const [throwId, setThrowId] = useState(0)
  const [flick, setFlick] = useState<string | null>(null)
  const open = !!rolled
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  // opening: a step in the history; closing (by back, or by leave() below) hands the focus back
  useEffect(() => {
    const d = ref.current
    if (!d || !open) return
    back.current = document.activeElement as HTMLElement | null
    if (!d.open) d.showModal()
    if (!history.state?.abiDie) pushPopupStep({ abiDie: true })
    const onPop = () => {
      if (history.state?.abiDie) return
      const then = after.current
      after.current = null
      if (then) then()
      else closeRef.current()
    }
    addEventListener('popstate', onPop)
    return () => removeEventListener('popstate', onPop)
  }, [open])
  useEffect(() => {
    const d = ref.current
    if (open || !d?.open) return
    d.close()
    back.current?.focus?.({ preventScroll: true })
  }, [open])

  /** Leaves the sheet (its history step first), then does what was asked. */
  const leave = (then?: () => void) => {
    if (history.state?.abiDie) {
      after.current = then ?? null
      history.back()
    } else (then ?? closeRef.current)()
  }

  // a throw: new resting places, the dice turn, and the pool's names flick past, slowing down
  useEffect(() => {
    if (!rolling || !pool.length) return
    setLies(lie())
    setThrowId((n) => n + 1)
    let t: ReturnType<typeof setTimeout>
    let wait = 55
    const tick = () => {
      setFaces([face(), face()])
      setFlick(pool[Math.floor(Math.random() * pool.length)]!.title)
      wait *= 1.16
      t = setTimeout(tick, wait)
    }
    tick()
    return () => {
      clearTimeout(t)
      setFlick(null)
    }
  }, [rolling, pool])

  const again = () => {
    if (!rolling && pool.length > 1) onRoll()
  }

  return (
    <dialog
      ref={ref}
      className={`${p.pop} ${s.die}`}
      aria-label={rolled ? `تاس: ${rolled.title}` : 'تاس'}
      onCancel={(e) => {
        e.preventDefault()
        leave()
      }}
      onClick={(e) => {
        if (e.target === ref.current) leave()
      }}
    >
      {rolled && (
        <>
          <div className={s.table} data-rolling={rolling || undefined}>
            <Image className={s.scene} src="/brand/dice/table.webp" alt="" fill sizes="(min-width: 900px) 26rem, 100vw" priority />
            <span className={s.dusk} aria-hidden="true" />
            <span className={s.glow} aria-hidden="true" />
            <span className={s.handle} aria-hidden="true" />
            <button type="button" className={`btn btn--ghost btn--round ${p.close} ${s.close}`} onClick={() => leave()} aria-label="بستن">
              {closeIcon}
            </button>

            <div className={s.pool}>
              {/* keyed by the pick, so every new one is set down in the light again */}
              <span className={s.drink} ref={drinkRef} key={rolled.slug}>
                {rolled.image ? (
                  <Image src={rolled.image.src} alt="" width={400} height={400} sizes="(min-width: 900px) 12rem, 40vw" />
                ) : (
                  <span className={s.emblem}>{art}</span>
                )}
              </span>
              <button
                type="button"
                className={s.dice}
                key={throwId}
                onClick={again}
                disabled={pool.length < 2}
                aria-label="یه تاس دیگه"
                tabIndex={-1}
              >
                <span style={lieStyle(lies[0], 0)}>
                  <Die n={faces[0]} />
                </span>
                <span style={lieStyle(lies[1], 1)}>
                  <Die n={faces[1]} />
                </span>
              </button>
              <p className={s.card}>
                <span className={s.kicker}>{rolling ? 'تاس داره می‌چرخه…' : kicker}</span>
                <span className={s.name} key={rolling ? 'flick' : rolled.slug}>
                  {(rolling && flick) || rolled.title}
                </span>
              </p>
            </div>
          </div>

          <div className={s.paper}>
            <p className={s.from}>
              {dieIcon}
              {from}
            </p>
            {/* a desktop: the paper has room for the pick's name too, large */}
            <h2 className={s.title} aria-hidden="true">
              <small>{rolling ? '\u00a0' : kicker}</small>
              {(rolling && flick) || rolled.title}
            </h2>
            <p className={s.about} data-hidden={rolling || !rolled.description || undefined}>
              {rolled.description || ' '}
            </p>
            <p className="sr-only" aria-live="polite">
              {rolling ? '' : `تاس ${rolled.title} رو آورد`}
            </p>
            <div className={`${p.action} ${s.action}`}>
              <button
                type="button"
                className={`btn ${p.go}`}
                data-key
                data-price={price ? '' : undefined}
                disabled={rolling}
                onClick={() => {
                  const art = drinkRef.current
                  leave(() => onAdd(art))
                }}
              >
                <span>{addLabel}</span>
                {price && <span className="num" data-hidden={rolling || undefined}>{price} تومان</span>}
              </button>
              <div className={s.pair}>
                <button type="button" className="btn btn--ghost" disabled={rolling || pool.length < 2} onClick={again}>
                  {dieIcon}
                  یه تاس دیگه
                </button>
                <button type="button" className="btn btn--ghost" disabled={rolling} onClick={() => leave(onSee)}>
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
