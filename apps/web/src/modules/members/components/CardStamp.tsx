'use client'

import Link from 'next/link'
import { useEffect, useState, type MouseEventHandler, type Ref } from 'react'
import { CharacterFace } from './CharacterFace'
import { CARD_EVENT, readCardHint, type CardHint } from './cardHint'
import styles from './card.module.css'

/**
 * The way to «کارت آبی», at the end of the header on every page: an empty stamp until the guest
 * holds a card, their own face after that. `SailNav` leaves it out while the cards are switched off,
 * and swims its whale here (through `ref`) while the guest is on /me.
 */
export function CardStamp({ ref, onClick, current }: { ref?: Ref<HTMLAnchorElement>; onClick?: MouseEventHandler<HTMLAnchorElement>; current?: boolean }) {
  const [hint, setHint] = useState<CardHint | null>(null)
  useEffect(() => {
    const read = () => setHint(readCardHint())
    read()
    window.addEventListener(CARD_EVENT, read)
    return () => window.removeEventListener(CARD_EVENT, read)
  }, [])
  if (!hint?.n)
    return (
      <Link ref={ref} href="/me" className={styles.headStamp} aria-label="کارت آبی" aria-current={current ? 'page' : undefined} onClick={onClick}>
        <span className={styles.emptyStamp} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20">
            <path d="M12 12.2a3.9 3.9 0 1 0 0-7.8 3.9 3.9 0 0 0 0 7.8z M5 20c.6-3.8 3.4-5.6 7-5.6s6.4 1.8 7 5.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </span>
      </Link>
    )
  return (
    <Link ref={ref} href="/me" className={styles.headStamp} aria-label={`کارت آبی من، ${hint.n}`} aria-current={current ? 'page' : undefined} onClick={onClick}>
      {hint.p ? <img src={hint.p} alt="" width={34} height={34} data-photo="" /> : <CharacterFace slug={hint.a} motion="idle" size={34} />}
    </Link>
  )
}
