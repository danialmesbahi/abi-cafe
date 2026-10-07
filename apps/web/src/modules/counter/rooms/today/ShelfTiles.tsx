'use client'

import { useState, useTransition } from 'react'
import { useToast } from '../kit'
import { setOptionOutAction } from './actions'
import type { BoardShelf } from './data'
import styles from './today.module.css'

/**
 * The jars under the board: «شیر بادام» or «دانه‌ی ربوستا» crossed out in chalk leaves every
 * drink's little choice card at once, and comes back by itself tomorrow.
 */
export function ShelfTiles({ shelves }: { shelves: BoardShelf[] }) {
  const [out, setOut] = useState<Record<string, boolean>>(() => Object.fromEntries(shelves.flatMap((s) => s.options.map((o) => [o.id, o.outToday]))))
  const [, start] = useTransition()
  const toast = useToast()
  if (!shelves.length) return null

  function toggle(shelf: BoardShelf, id: string, label: string) {
    const was = Boolean(out[id])
    setOut((s) => ({ ...s, [id]: !was }))
    if (navigator.vibrate) navigator.vibrate(!was ? [12, 40, 12] : 10)
    start(async () => {
      const r = await setOptionOutAction(shelf.id, id, !was)
      if (!r.ok) {
        setOut((s) => ({ ...s, [id]: was }))
        return toast.fail(r.error)
      }
      toast.say(!was ? `«${label}» امروز تموم شد.` : `«${label}» دوباره هست.`, () => {
        setOut((s) => ({ ...s, [id]: was }))
        start(async () => {
          const back = await setOptionOutAction(shelf.id, id, was)
          if (!back.ok) toast.fail(back.error)
        })
      })
    })
  }

  return (
    <>
      {shelves.map((s) => (
        <section key={s.id} className={styles.group} aria-label={s.name}>
          <h3 className={styles.groupTitle} data-ink="tile">
            {s.name}
          </h3>
          <ul className={`${styles.tiles} ${styles.jarTiles}`}>
            {s.options.map((o) => (
              <li key={o.id}>
                <button type="button" className={styles.tile} aria-pressed={Boolean(out[o.id])} onClick={() => toggle(s, o.id, o.label)} aria-label={`${o.label}: ${out[o.id] ? 'تموم شده، بزن تا دوباره باشد' : 'هست، بزن تا تموم شود'}`}>
                  <span className={styles.tileName}>{o.label}</span>
                  <span className={styles.tileState}>{out[o.id] ? 'تموم شد' : 'هست'}</span>
                  <svg className={styles.strike} viewBox="0 0 120 40" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M6 30 C 30 22, 70 30, 114 10" />
                    <path d="M10 12 C 40 20, 80 14, 112 32" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
