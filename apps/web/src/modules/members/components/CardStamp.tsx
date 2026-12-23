'use client'

import Link from 'next/link'
import { useEffect, useState, type MouseEventHandler, type Ref } from 'react'
import { CharacterFace } from './CharacterFace'
import { CARD_EVENT, readCardHint, type CardHint } from './cardHint'
import styles from './card.module.css'
import { Icon } from '@/ui/Icon'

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
          <Icon name="person" size={20} stroke={1.8} />
        </span>
      </Link>
    )
  return (
    <Link ref={ref} href="/me" className={styles.headStamp} aria-label={`کارت آبی من، ${hint.n}`} aria-current={current ? 'page' : undefined} onClick={onClick}>
      {hint.p ? <img src={hint.p} alt="" width={34} height={34} data-photo="" /> : <CharacterFace slug={hint.a} motion="idle" size={34} />}
    </Link>
  )
}
