'use client'

import { useId } from 'react'
import type { Pick } from '../choices'
import type { Emblem } from '../constants'
import type { MenuItemVM } from '../queries'
import { ItemRow } from './ItemRow'
import type { Daypart } from './MenuHero'
import styles from './hourPicks.module.css'

/**
 * «پیشنهاد این ساعت» on the menu: the navy name strip of the menu's banners (the hour's sign in a
 * sea-and-sky porthole, the title, and at its end until when, with the phone's red dot, and why), then the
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
          <span className={styles.disc} data-part={part ?? undefined}>
            {part && <HourGlyph part={part} />}
          </span>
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

/**
 * The hour's sign: a small round window onto Bushehr's sky over the sea at that hour, drawn in the
 * café's own palette. The sky is the disc's ground (hourPicks.module.css, by `data-part`); here the
 * light of the hour in saffron (dawn's half sun, the high sun, the sun going into the sea, the moon
 * with two stars), the blue water at the window's foot with a cream crest, and the light's
 * reflection on it.
 */
function HourGlyph({ part }: { part: Daypart }) {
  const id = useId()
  const sea = (
    <>
      <path d="M0 29c3.3-2 6.7-2 10 0s6.7 2 10 0 6.7-2 10 0 6.7 2 10 0V40H0z" fill="var(--abi-700)" />
      <path d="M0 29c3.3-2 6.7-2 10 0s6.7 2 10 0 6.7-2 10 0 6.7 2 10 0" stroke="var(--cream-soft)" strokeOpacity={0.85} strokeWidth={1.6} />
    </>
  )
  const glint = (w: number) => (
    <path d={`M${20 - w} 33.5h${2 * w}M${20 - w / 2} 36.5h${w}`} stroke="var(--saffron)" strokeOpacity={0.8} strokeWidth={1.5} />
  )
  return (
    <svg width="100%" height="100%" viewBox="0 0 40 40" fill="none" strokeLinecap="round" aria-hidden="true">
      {part === 'morning' && (
        <>
          <circle cx="20" cy="29" r="7" fill="var(--saffron)" />
          <path d="M20 13.5v3.5M10.5 18.5l2.4 2.4M29.5 18.5l-2.4 2.4" stroke="var(--saffron)" strokeWidth={2.2} />
          {sea}
          {glint(4)}
        </>
      )}
      {part === 'noon' && (
        <>
          <circle cx="20" cy="15" r="5.5" fill="var(--saffron)" />
          <path
            d="M20 4.5v2.5M20 23v2.5M9.5 15H12M28 15h2.5M12.6 7.6l1.8 1.8M25.6 20.6l1.8 1.8M12.6 22.4l1.8-1.8M25.6 9.4l1.8-1.8"
            stroke="var(--saffron)"
            strokeWidth={2}
          />
          {sea}
          {glint(3)}
        </>
      )}
      {part === 'evening' && (
        <>
          <circle cx="20" cy="27" r="9" fill="var(--saffron)" />
          {sea}
          {glint(6)}
        </>
      )}
      {part === 'night' && (
        <>
          <mask id={id}>
            <rect width="40" height="40" fill="#fff" />
            <circle cx="24.6" cy="11.6" r="6.6" fill="#000" />
          </mask>
          <circle cx="21" cy="15" r="7.5" fill="var(--saffron)" mask={`url(#${id})`} />
          <path d="M9.5 8.5v3M8 10h3M31 19v2.4M29.8 20.2h2.4" stroke="var(--cream-soft)" strokeWidth={1.3} />
          {sea}
          {glint(2.5)}
        </>
      )}
    </svg>
  )
}
