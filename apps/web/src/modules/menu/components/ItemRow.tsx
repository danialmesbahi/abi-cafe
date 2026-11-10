'use client'

import Image from 'next/image'
import { memo, useId, useRef } from 'react'
import { formatPrice, toFaDigits } from '@/lib/persian'
import { Emblem } from '@/ui/Emblem'
import type { Emblem as EmblemKey } from '../constants'
import type { MenuItemVM } from '../queries'
import { hasCaffeine } from '../mood'
import { needsChoice, type Pick } from '../choices'
import { centerInk } from '../inkCenter'
import { ITEM_ART } from './itemArt'
import { skinVars } from '../skins'
import { ChoicePop } from './ChoicePop'
import { setQty, useTray } from './trayStore'
import { houseCardClass, SeasonDress, SeasonRibbon, seasonRowClass } from './SeasonFeature'
import styles from './itemRow.module.css'

const beans = (strength: number) => Math.max(1, Math.min(5, Math.round(strength / 2)))

/**
 * One item on the menu as a horizontal card (`/menu`, and the menu room's guest preview) in the menu cards' own dress: the
 * frame and stitched panel in the café's blue, and a seasonal item in its month with the garland,
 * the sprigs and the strip (houseCardClass / seasonCardClass + SeasonDress, as on ItemCard). In it
 * the drawing in its well at the start («ویژه» stamped on it), then
 * the name, its latin name with its flag (the barista's pick, new, the season) at the line's end,
 * one line about it, its taste (hot or cold, how strong), and on the foot the price with the + key.
 * Every card is the same size, a seasonal one included (seasonRowClass), so every drawing stands in
 * the same place: the words keep fixed lines (itemRow.module.css, --h). Once it is on the tray
 * the key becomes − count + (a drink with choices keeps its key, which opens the order slip, and shows how many are on the tray). Same props as ItemCard.
 * `stand` stands the same card up for a shelf (the hour's picks): the well on top, then the name,
 * its taste and the foot; it is marked data-pick, not data-slug, so «the card of a drink» stays the
 * one in its category.
 */
export const ItemRow = memo(function ItemRow({
  item,
  emblem,
  showPrices,
  onOpen,
  onAdd,
  eager,
  why,
  closed,
  stand,
}: {
  item: MenuItemVM
  emblem: EmblemKey
  showPrices: boolean
  onOpen: (slug: string) => void
  onAdd: (item: MenuItemVM, from: HTMLElement | null, pick?: Pick) => void
  eager?: boolean
  why?: string[]
  closed?: string
  /** stood up (the menu's «پیشنهاد این ساعت»): the well on top, the name, its taste and the foot */
  stand?: boolean
}) {
  const price = showPrices ? formatPrice(item.price) : null
  const soldOut = item.status === 'soldOut'
  const about =
    item.specialNote && (item.isSpecial || item.isRecommended)
      ? item.specialNote
      : item.description || (item.variants.length ? item.variants.map((v) => v.label).join('، ') : undefined)
  // a seasonal item: its last day first, in the month's ink, then the line about it like any other
  const until = item.season ? `تا ${item.season.lastDay}` : null
  const strength = item.strength && hasCaffeine(item) ? beans(item.strength) : 0
  const keyRef = useRef<HTMLButtonElement>(null)
  const rowRef = useRef<HTMLElement>(null)
  const popId = useId()
  const choose = needsChoice(item)
  // (its own name for the drawing: the cards' [data-art] rules size a drawing for a card that stands up)
  const art = () => rowRef.current?.querySelector('[data-fly]') as HTMLElement | null
  const flag = item.season ? null : item.isRecommended && !item.isSpecial ? 'pick' : item.isNew ? 'new' : null
  const canAdd = !soldOut && !closed
  // how many are on the tray: a plain item counts its one line, a drink with choices all of its lines
  const { items: tray } = useTray()
  const mine = tray.filter((l) => l.slug === item.slug && !l.out)
  const count = mine.reduce((a, l) => a + l.qty, 0)
  // (a shelf card is too narrow for − count + beside its price: it keeps its + with the count on it)
  const line = !stand && !choose && mine.length === 1 ? mine[0] : undefined

  return (
    <li className={styles.li}>
      <article ref={rowRef} className={`${styles.row} ${stand ? styles.stand : ''} ${item.season ? seasonRowClass : houseCardClass} lift-card`} data-theme={item.season?.theme ?? 'house'} data-skin={item.season ? undefined : item.skin} style={item.season ? undefined : skinVars(item.skin)} data-soldout={soldOut || undefined} data-closed={closed ? true : undefined} data-season={item.season ? true : undefined} data-tray={line ? true : undefined} data-slug={stand ? undefined : item.slug} data-pick={stand ? item.slug : undefined}>
        <button type="button" className={styles.hit} aria-haspopup="dialog" onClick={() => onOpen(item.slug)}>
          <span className={styles.art} data-fly data-tide-on="ink">
            {item.image ? (
              <Image src={item.image.src} alt="" {...ITEM_ART} loading={eager ? 'eager' : 'lazy'} className={styles.img} onLoad={(e) => centerInk(e.currentTarget, { middle: true })} />
            ) : (
              <span className={styles.emblem}>
                <Emblem name={emblem} size={34} />
              </span>
            )}
            {item.isSpecial && <span className={`rubber ${styles.stamp}`}>ویژه</span>}
          </span>
          <span className={styles.body}>
            <span className={styles.name}>{item.title}</span>
            <span className={styles.meta}>
              <span className={`latin ${styles.latin}`}>{item.latinName}</span>
              {item.season ? (
                <SeasonRibbon label={item.season.label} />
              ) : (
                flag && <span data-flag={flag}>{flag === 'pick' ? 'پیشنهاد باریستا' : 'تازه'}</span>
              )}
            </span>
            <span className={styles.mid}>
              {why && why.length > 0 && (
                <span className={styles.why}>
                  {why.map((w) => (
                    <span key={w}>{w}</span>
                  ))}
                </span>
              )}
              {(until || about) && (
                <span className={styles.sub}>
                  {until && <b className={styles.until}>{until}</b>}
                  {until && about && ' • '}
                  {about}
                </span>
              )}
              {(item.temp || strength > 0) && (
                <span className={styles.taste}>
                  {item.temp && <span data-temp={item.temp}>{item.temp === 'hot' ? 'داغ' : 'سرد'}</span>}
                  {strength > 0 && (
                    <span className={styles.beans}>
                      <span className="sr-only">قوت {toFaDigits(strength)} از ۵</span>
                      {Array.from({ length: 5 }, (_, k) => (
                        <svg key={k} viewBox="0 0 10 13" width="7" height="10" aria-hidden="true" data-on={k < strength || undefined}>
                          <ellipse cx="5" cy="6.5" rx="4.2" ry="5.8" />
                          <path d="M4.2 1.4c1.8 2-.9 5.6 1.2 10" />
                        </svg>
                      ))}
                    </span>
                  )}
                </span>
              )}
            </span>
            <span className={styles.foot}>
              {closed ? (
                <span className={styles.closed}>{closed}</span>
              ) : soldOut ? (
                <span className={styles.soldOut}>فعلاً تمام شد</span>
              ) : (
                price && (
                  <span className={`num ${styles.price}`}>
                    {price}
                    <small> تومان</small>
                  </span>
                )
              )}
            </span>
          </span>
        </button>
        {canAdd &&
          (line ? (
            <span className={styles.stepper} data-key role="group" aria-label={`${item.title} روی سینی`}>
              <button type="button" aria-label={`یکی بیشتر ${item.title}`} onClick={() => setQty(line.key, line.qty + 1)}>
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                </svg>
              </button>
              <span className={`num ${styles.qty}`}>{toFaDigits(line.qty)}</span>
              <button type="button" aria-label={line.qty > 1 ? `یکی کمتر ${item.title}` : `برداشتن ${item.title} از سینی`} onClick={() => setQty(line.key, line.qty - 1)}>
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path d="M5 12h14" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                </svg>
              </button>
            </span>
          ) : (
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
              {count > 0 && <span className={styles.count}>{toFaDigits(count)}</span>}
            </button>
          ))}
        {item.season && <SeasonDress theme={item.season.theme} />}
        {choose && canAdd && <ChoicePop id={popId} item={item} anchor={keyRef} showPrices={showPrices} onPick={(pick) => onAdd(item, art(), pick)} />}
      </article>
    </li>
  )
})
