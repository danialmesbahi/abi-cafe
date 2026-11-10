'use client'

import Image from 'next/image'
import { memo, useId, useRef } from 'react'
import { formatPrice, toFaDigits } from '@/lib/persian'
import { Emblem } from '@/ui/Emblem'
import type { Emblem as EmblemKey } from '../constants'
import type { MenuItemVM } from '../queries'
import { hasCaffeine } from '../mood'
import { choiceRows, needsChoice, type Pick } from '../choices'
import { centerInk } from '../inkCenter'
import { ChoicePop } from './ChoicePop'
import { skinVars } from '../skins'
import { houseCardClass, SeasonDress, SeasonRibbon, seasonCardClass } from './SeasonFeature'
import styles from './menu.module.css'

/** Strength 0–10 shown as up to five coffee beans (only for a caffeinated item with a strength). */
const beans = (strength: number) => Math.max(1, Math.min(5, Math.round(strength / 2)))

/**
 * One item, the same card on a phone and a desktop (only its size changes). The drawing stands
 * in the middle of its plate, the words sit below it in a fixed order: a small flag, the name and
 * its latin name, up to two lines about it, its details on one quiet line (hot or cold, how
 * strong, which choices it has), then the price and a + key to put it on the tray. A drink with
 * choices raises the order slip from the + key to pick them first. The whole card opens the item.
 */
export const ItemCard = memo(function ItemCard({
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
  /** with a pick when the guest chose in the + key's card (which beans, which milk) */
  onAdd: (item: MenuItemVM, from: HTMLElement | null, pick?: Pick) => void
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
      : item.description || (item.variants.length ? item.variants.map((v) => v.label).join('، ') : undefined)
  // which choices it has (a row of two or more options), named on the card
  const chooses = choiceRows(item)
    .filter((r) => r.options.length > 1 && (r.name !== 'نسخه' || item.description))
    .map((r) => r.name)
  const strength = item.strength && hasCaffeine(item) ? beans(item.strength) : 0
  const keyRef = useRef<HTMLButtonElement>(null)
  const popId = useId()
  const choose = needsChoice(item)
  const art = () => keyRef.current?.closest('article')?.querySelector('[data-art]') as HTMLElement | null
  const flag = item.season ? null : !item.isSpecial && item.isRecommended ? 'pick' : item.isNew ? 'new' : null

  return (
    <li className={styles.cardLi}>
      <article className={`${styles.card} lift-card ${item.season ? seasonCardClass : houseCardClass}`} data-theme={item.season?.theme ?? 'house'} data-skin={item.season ? undefined : item.skin} style={item.season ? undefined : skinVars(item.skin)} data-soldout={soldOut || undefined} data-season={item.season ? true : undefined} data-slug={item.slug}>
        <button type="button" className={styles.cardHit} aria-haspopup="dialog" onClick={() => onOpen(item.slug)}>
          <span className={styles.cardArt} data-art data-tide-on="ink">
            {item.image ? (
              <Image src={item.image.src} alt="" width={400} height={400} sizes="(min-width: 1000px) 240px, (min-width: 640px) 30vw, 45vw" loading={eager ? 'eager' : 'lazy'} className={styles.cardImg} onLoad={(e) => centerInk(e.currentTarget)} />
            ) : (
              <span className={styles.cardEmblem}>
                <Emblem name={emblem} size={64} />
              </span>
            )}
          </span>
          <span className={styles.cardBody}>
            {item.season && <SeasonRibbon label={item.season.label} />}
            {flag === 'pick' && <span data-flag="pick">پیشنهاد باریستا</span>}
            {flag === 'new' && <span data-flag="new">تازه</span>}
            <span className={styles.cardName}>{item.title}</span>
            {item.latinName && <span className={`latin ${styles.cardLatin}`}>{item.latinName}</span>}
            {sub && <span className={styles.cardSub}>{sub}</span>}
            {why && why.length > 0 && (
              <span className={styles.cardWhy}>
                {why.map((w) => (
                  <span key={w}>{w}</span>
                ))}
              </span>
            )}
            {(item.temp || strength > 0 || chooses.length > 0) && (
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
                {chooses.length > 0 && <span className={styles.cardChoices}>{chooses.join('، ')}</span>}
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
          <button
            ref={keyRef}
            type="button"
            className={styles.add}
            data-key
            aria-label={choose ? `انتخاب‌های ${item.title}` : `افزودن ${item.title} به سینی`}
            popoverTarget={choose ? popId : undefined}
            onClick={choose ? undefined : () => onAdd(item, art())}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
          </button>
        )}
        {choose && <ChoicePop id={popId} item={item} anchor={keyRef} showPrices={showPrices} onPick={(pick) => onAdd(item, art(), pick)} />}
        {item.isSpecial && <span className={`rubber ${styles.cardRubber}`}>ویژه</span>}
        {item.season && <SeasonDress theme={item.season.theme} />}
      </article>
    </li>
  )
})
