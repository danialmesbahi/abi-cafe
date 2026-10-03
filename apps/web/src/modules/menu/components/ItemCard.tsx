'use client'

import Image from 'next/image'
import { formatPrice } from '@/lib/persian'
import { Emblem } from '@/ui/Emblem'
import type { Emblem as EmblemKey } from '../constants'
import type { MenuItemVM } from '../queries'
import styles from './menu.module.css'

/**
 * One item: the drawing stands on its coaster above the card edge, name and price below,
 * a round + to put it on the table's tray. The whole card opens the item.
 */
export function ItemCard({
  item,
  emblem,
  showPrices,
  onOpen,
  onAdd,
  eager,
}: {
  item: MenuItemVM
  emblem: EmblemKey
  showPrices: boolean
  onOpen: (slug: string) => void
  onAdd: (item: MenuItemVM, from: HTMLElement | null) => void
  eager?: boolean
}) {
  const price = showPrices ? formatPrice(item.price) : null
  const soldOut = item.status === 'soldOut'
  const sub = item.season
    ? `تا ${item.season.lastDay}؛ بعد از آن هرگز`
    : item.specialNote && (item.isSpecial || item.isRecommended)
      ? item.specialNote
      : item.variants.length
        ? item.variants.map((v) => v.label).join('، ')
        : item.latinName

  return (
    <li className={styles.cardLi}>
      <article className={styles.card} data-soldout={soldOut || undefined} data-season={item.season ? true : undefined} data-slug={item.slug}>
        <button type="button" className={styles.cardHit} aria-haspopup="dialog" onClick={() => onOpen(item.slug)}>
          <span className={styles.cardArt} data-art>
            <span className={styles.coaster} aria-hidden="true" />
            {item.image ? (
              <Image src={item.image.src} alt="" width={400} height={400} sizes="(min-width: 960px) 200px, 40vw" loading={eager ? 'eager' : 'lazy'} className={styles.cardImg} />
            ) : (
              <span className={styles.cardEmblem}>
                <Emblem name={emblem} size={64} />
              </span>
            )}
          </span>
          <span className={styles.cardName}>{item.title}</span>
          {sub && <span className={styles.cardSub}>{sub}</span>}
          <span className={styles.cardFoot}>
            {soldOut ? <span className={styles.soldOut}>فعلاً تمام شد</span> : price ? <span className={`num ${styles.cardPrice}`}>
                {price}
                <span className="sr-only"> تومان</span>
              </span> : <span />}
          </span>
        </button>
        {!soldOut && (
          <button type="button" className={styles.add} aria-label={item.variants.length > 1 ? `انتخاب نسخهٔ ${item.title}` : `افزودن ${item.title} به سینی`} onClick={(e) => onAdd(item, e.currentTarget.closest('article')?.querySelector('[data-art]') as HTMLElement | null)}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
          </button>
        )}
        {item.isSpecial && <span className={`rubber ${styles.cardRubber}`}>ویژه</span>}
        {item.season ? (
          <span className={styles.cardSeason}>{item.season.label}</span>
        ) : (
          <>
            {!item.isSpecial && item.isRecommended && <span className={styles.cardPick}>پیشنهاد باریستا</span>}
            {item.isNew && <span className={styles.cardNew}>تازه</span>}
          </>
        )}
      </article>
    </li>
  )
}
