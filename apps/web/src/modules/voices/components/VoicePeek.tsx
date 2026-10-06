'use client'

import Link from 'next/link'
import type { PublicVoice } from '../queries'
import { RowFace } from './Browse'
import { nameOf, titleOf } from './TapeDeck'
import styles from './browse.module.css'

/** A glimpse of «صداهای آبی» (the homepage): the newest tapes as the voices page lists them; each opens in its recorder. */
export function VoicePeek({ voices }: { voices: PublicVoice[] }) {
  return (
    <ol className={styles.list}>
      {voices.map((v) => (
        <li key={v.id}>
          <Link href={`/voices#v-${v.id}`} className={styles.row} style={{ textDecoration: 'none' }} aria-label={`نوار «${titleOf(v)}» از ${nameOf(v)}`}>
            <RowFace voice={v} />
          </Link>
        </li>
      ))}
    </ol>
  )
}
