'use client'

import type { Pick } from '../choices'
import type { Emblem } from '../constants'
import type { MenuItemVM } from '../queries'
import { ItemRow } from './ItemRow'
import type { Daypart } from './MenuHero'
import styles from './hourPicks.module.css'

/**
 * «پیشنهاد این ساعت» on the menu: the navy name strip of the menu's banners (the hour's sign in a
 * saffron disc, the title, and at its end until when, with the phone's red dot, and why), then the
 * hour's drinks as the menu's very cards stood up (ItemRow `stand`: the same dress, well, price and
 * + key, the tray and the order slip), a shelf you swipe on a phone and a row that shares the width
 * with a mouse. While the hour is not known yet (the first paint) the shelf holds its place.
 */
export function HourPicks({
  part,
  line,
  until,
  picks,
  emblemOf,
  showPrices,
  onOpen,
  onAdd,
}: {
  part: Daypart | null
  line: string
  until: string
  picks: MenuItemVM[]
  emblemOf: (item: MenuItemVM) => Emblem
  showPrices: boolean
  onOpen: (slug: string) => void
  onAdd: (item: MenuItemVM, from: HTMLElement | null, pick?: Pick) => void
}) {
  return (
    <section className={styles.picks} aria-labelledby="picks-title" aria-busy={part === null || undefined}>
      <div className="wrap">
        <header className={styles.strip}>
          <span className={styles.disc}>{part && <HourGlyph part={part} />}</span>
          <h2 id="picks-title" className={`display ${styles.title}`}>
            پیشنهاد این ساعت
          </h2>
          {part && (
            <p className={styles.when}>
              <span className={styles.until}>{until}</span>
              <span>{line}</span>
            </p>
          )}
        </header>
      </div>
      {/* keyed by the hour, so a new hour's shelf rises in anew; the shelf rises whole, never card by
          card (a card off to the side would wait unseen, lowered, until swiped to) */}
      <ul key={part ?? 'wait'} className={styles.list} data-reveal>
        {part === null
          ? Array.from({ length: 4 }, (_, k) => <li key={k} aria-hidden="true" className={styles.ghost} />)
          : picks.map((it) => <ItemRow key={it.slug} item={it} emblem={emblemOf(it)} showPrices={showPrices} onOpen={onOpen} onAdd={onAdd} stand />)}
      </ul>
    </section>
  )
}

/** The hour's sign, in the meal signs' hand: dawn on the water, the high sun, the low sun over the sea, the moon. */
function HourGlyph({ part }: { part: Daypart }) {
  const p = { width: 22, height: 22, viewBox: '0 0 40 40', fill: 'none', stroke: 'currentColor', strokeWidth: 2.6, strokeLinecap: 'round' as const, 'aria-hidden': true }
  if (part === 'morning')
    return (
      <svg {...p}>
        <path d="M6 28h28M12 28a8 8 0 0 1 16 0M20 11v4M9 16l3 3M31 16l-3 3" />
      </svg>
    )
  if (part === 'noon')
    return (
      <svg {...p}>
        <circle cx="20" cy="20" r="7" />
        <path d="M20 4v4M20 32v4M4 20h4M32 20h4M8.7 8.7l2.8 2.8M28.5 28.5l2.8 2.8M8.7 31.3l2.8-2.8M28.5 11.5l2.8-2.8" />
      </svg>
    )
  if (part === 'evening')
    return (
      <svg {...p}>
        <path d="M5 30h30M9 25c3.5-2 7.5-2 11 0s7.5 2 11 0M12 20a8 8 0 0 1 16 0" />
      </svg>
    )
  return (
    <svg {...p}>
      <path d="M30 24A11 11 0 0 1 16 10a11 11 0 1 0 14 14z" />
    </svg>
  )
}
