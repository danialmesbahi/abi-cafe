import Image from 'next/image'
import { toFaDigits } from '@/lib/persian'
import { RANKS, memberNoLabel } from '../ranks'
import styles from './cardFront.module.css'

/**
 * The card as it is in the hand: brushed titanium in its rank's colour (teal, cobalt, brick, navy,
 * black) with one etched emblem, and in the same bright metal the name of the rank, then the
 * guest's name and number, set low on the right where the art leaves room. The words scale with
 * the card (container units), so it is the same card at any size. `hero` is the guest's own
 * first screen; behind the counter it is one small picture among others.
 */
export function CardFront({ tier, name, no, seat, seats, hero = false, sizes, face }: { tier: number; name: string; no: number | null; seat: number | null; seats: number; hero?: boolean; sizes: string; face?: React.ReactNode }) {
  const rank = RANKS[tier] ?? RANKS[0]
  return (
    <span className={styles.card} data-rank={rank.slug} data-tide-on="">
      <Image src={rank.art} alt="" width={1200} height={800} sizes={sizes} priority={hero} className={styles.art} />
      <span className={styles.words}>
        {face && <span className={styles.face}>{face}</span>}
        <span className={`display ${styles.rank}`}>{rank.name}</span>
        <span className={styles.name} data-long={name.length > 11 || undefined}>
          {name}
        </span>
        <span className={styles.no}>
          {no != null && <>عضو {toFaDigits(memberNoLabel(no))}</>}
          {seat != null && (
            <>
              {no != null && ' • '}
              {toFaDigits(seat)} از {toFaDigits(seats)}
            </>
          )}
        </span>
      </span>
    </span>
  )
}
