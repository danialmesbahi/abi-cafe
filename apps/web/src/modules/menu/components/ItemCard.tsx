'use client'

import Image from 'next/image'
import { formatPrice, toFaDigits } from '@/lib/persian'
import { Emblem } from '@/ui/Emblem'
import type { Emblem as EmblemKey } from '../constants'
import type { MenuItemVM } from '../queries'
import styles from './menu.module.css'

/** Strength 0–10 shown as up to five coffee beans (only when the item has a strength). */
const beans = (strength: number) => Math.max(1, Math.min(5, Math.round(strength / 2)))

/**
 * One item. The drawing stands in its own light panel (its category's tint, nothing under the
 * drink), the words sit below it with room to breathe: a small flag, the name, one line about
 * it, its taste (hot or cold, how strong), then the price and a + key to put it on the tray.
 * The whole card opens the item.
 */
export function ItemCard({
  item,
  emblem,
  showPrices,
  onOpen,
  onAdd,
  eager,
  why,
  closed,
}: {
  item: MenuItemVM
  emblem: EmblemKey
  showPrices: boolean
  onOpen: (slug: string) => void
  onAdd: (item: MenuItemVM, from: HTMLElement | null) => void
  eager?: boolean
  /** the moods it matches, shown under its name while the menu is filtered («خنک»، «شیرین») */
  why?: string[]
  /** a meal that is not being served right now: the card shows when, and has no + */
  closed?: string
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
  const strength = item.strength ? beans(item.strength) : 0
  const flag = item.season ? null : !item.isSpecial && item.isRecommended ? 'pick' : item.isNew ? 'new' : null

  return (
    <li className={styles.cardLi}>
      <article className={`${styles.card} lift-card`} data-soldout={soldOut || undefined} data-season={item.season ? true : undefined} data-slug={item.slug}>
        <button type="button" className={styles.cardHit} aria-haspopup="dialog" onClick={() => onOpen(item.slug)}>
          <span className={styles.cardArt} data-art>
            {item.image ? (
              <Image src={item.image.src} alt="" width={400} height={400} sizes="(min-width: 1000px) 240px, (min-width: 640px) 30vw, 45vw" loading={eager ? 'eager' : 'lazy'} className={styles.cardImg} />
            ) : (
              <span className={styles.cardEmblem}>
                <Emblem name={emblem} size={64} />
              </span>
            )}
          </span>
          <span className={styles.cardBody}>
            {flag === 'pick' && <span className={styles.cardPick}>پیشنهاد باریستا</span>}
            {flag === 'new' && <span className={styles.cardNew}>تازه</span>}
            <span className={styles.cardName}>{item.title}</span>
            {sub && <span className={styles.cardSub}>{sub}</span>}
            {why && why.length > 0 && (
              <span className={styles.cardWhy}>
                {why.map((w) => (
                  <span key={w}>{w}</span>
                ))}
              </span>
            )}
            {(item.temp || strength > 0) && (
              <span className={styles.cardTaste}>
                {item.temp && <span data-temp={item.temp}>{item.temp === 'hot' ? 'داغ' : 'سرد'}</span>}
                {strength > 0 && (
                  <span className={styles.beans}>
                    <span className="sr-only">قوت {toFaDigits(strength)} از ۵</span>
                    {Array.from({ length: 5 }, (_, k) => (
                      <svg key={k} viewBox="0 0 10 13" width="8" height="11" aria-hidden="true" data-on={k < strength || undefined}>
                        <ellipse cx="5" cy="6.5" rx="4.2" ry="5.8" />
                        <path d="M4.2 1.4c1.8 2-.9 5.6 1.2 10" />
                      </svg>
                    ))}
                  </span>
                )}
              </span>
            )}
          </span>
          <span className={styles.cardFoot}>
            {closed ? (
              <span className={styles.cardClosed}>{closed}</span>
            ) : soldOut ? (
              <span className={styles.soldOut}>فعلاً تمام شد</span>
            ) : price ? (
              <span className={`num ${styles.cardPrice}`}>
                {price}
                <small> تومان</small>
              </span>
            ) : (
              <span />
            )}
          </span>
        </button>
        {!soldOut && !closed && (
          <button type="button" className={styles.add} data-key aria-label={item.variants.length > 1 ? `انتخاب نسخه ${item.title}` : `افزودن ${item.title} به سینی`} onClick={(e) => onAdd(item, e.currentTarget.closest('article')?.querySelector('[data-art]') as HTMLElement | null)}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
          </button>
        )}
        {item.isSpecial && <span className={`rubber ${styles.cardRubber}`}>ویژه</span>}
        {item.season && <span className={styles.cardSeason}>{item.season.label}</span>}
      </article>
    </li>
  )
}
