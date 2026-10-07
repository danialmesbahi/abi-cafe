'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { avatarSrc } from '@abi/contracts/games'
import { CARD_EVENT, readCardHint, type CardHint } from './cardHint'
import styles from './card.module.css'

/**
 * The guest's face at the end of the header, only once they hold a «کارت آبی». Before that the
 * header stays as it is: the card is offered where it pays (a voice, the games), not here.
 */
export function CardStamp() {
  const [hint, setHint] = useState<CardHint | null>(null)
  useEffect(() => {
    const read = () => setHint(readCardHint())
    read()
    window.addEventListener(CARD_EVENT, read)
    return () => window.removeEventListener(CARD_EVENT, read)
  }, [])
  if (!hint?.n) return null
  return (
    <Link href="/me" className={styles.headStamp} aria-label={`کارت آبی من، ${hint.n}`}>
      <img src={hint.p || avatarSrc(hint.a)} alt="" width={34} height={34} data-photo={hint.p ? '' : undefined} />
    </Link>
  )
}
