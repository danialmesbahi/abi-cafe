import Image from 'next/image'
import { toFaDigits } from '@/lib/persian'
import { Logo } from '@/ui/Logo'
import { RANKS, memberNoLabel } from '../ranks'
import styles from './cardFront.module.css'

/**
 * The card as it is in the hand: brushed titanium in its rank's colour (teal, cobalt, brick, navy,
 * black) with one emblem etched so large it runs off the edge. Three corners hold the rest, in the
 * same bright metal: the rank's name top right, the café's mark top left, and the holder low on the
 * right, their face in a ring beside their name and number. The words scale with the card
 * (container units), so it is the same card at any size. `hero` is the guest's own first screen;
 * behind the counter it is one small picture among others.
 */
export function CardFront({ tier, name, no, seat, seats, hero = false, sizes, face }: { tier: number; name: string; no: number | null; seat: number | null; seats: number; hero?: boolean; sizes: string; face?: React.ReactNode }) {
  const rank = RANKS[tier] ?? RANKS[0]
  return (
    <span className={styles.card} data-rank={rank.slug} data-tide-on="">
      <Image src={rank.art} alt="" width={1800} height={1200} sizes={sizes} priority={hero} className={styles.art} />
      <span className={`display ${styles.rank}`}>{rank.name}</span>
      <Logo variant="paper" height={48} decorative className={styles.logo} lazy={!hero} />
      <span className={styles.holder}>
        {face && <span className={styles.face}>{face}</span>}
        <span className={styles.who}>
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
    </span>
  )
}
