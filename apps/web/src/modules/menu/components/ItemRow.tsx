'use client'

import Image from 'next/image'
import { useId, useRef } from 'react'
import { formatPrice, toFaDigits } from '@/lib/persian'
import { Emblem } from '@/ui/Emblem'
import type { Emblem as EmblemKey } from '../constants'
import type { MenuItemVM } from '../queries'
import { needsChoice, type Pick } from '../choices'
import { centerInk } from '../inkCenter'
import { ChoicePop } from './ChoicePop'
import styles from './itemRow.module.css'
import themes from './seasonThemes.module.css'

const beans = (strength: number) => Math.max(1, Math.min(5, Math.round(strength / 2)))

/**
 * One item as a card laid out in a row (the list view, `/menu/list`). The words read first, at the
 * start: the name with its latin name beside it, up to two lines about it, its
 * taste (hot or cold, how strong), and on the foot the price with the + key beside it. The drawing
 * stands large at the end, its flag (the barista's pick, new, the season, «ویژه») on its corner. It wears the menu cards' dress (the house theme, or a seasonal item's
 * month). Takes the same props as ItemCard, so the menu can lay out either.
 */
export function ItemRow({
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
  onAdd: (item: MenuItemVM, from: HTMLElement | null, pick?: Pick) => void
  eager?: boolean
  why?: string[]
  closed?: string
}) {
  const price = showPrices ? formatPrice(item.price) : null
  const soldOut = item.status === 'soldOut'
  const sub = item.season
    ? `تا ${item.season.lastDay}؛ بعد از آن هرگز`
    : item.specialNote && (item.isSpecial || item.isRecommended)
      ? item.specialNote
      : item.description || (item.variants.length ? item.variants.map((v) => v.label).join('، ') : undefined)
  const strength = item.strength ? beans(item.strength) : 0
  const keyRef = useRef<HTMLButtonElement>(null)
  const popId = useId()
  const choose = needsChoice(item)
  const art = () => keyRef.current?.closest('article')?.querySelector('[data-art]') as HTMLElement | null
  const flag = item.season ? 'season' : item.isSpecial ? 'special' : item.isRecommended ? 'pick' : item.isNew ? 'new' : null
  const canAdd = !soldOut && !closed

  return (
    <li className={styles.li}>
      <article className={`${styles.row} ${themes.theme} lift-card`} data-theme={item.season?.theme ?? 'house'} data-soldout={soldOut || undefined} data-closed={closed ? true : undefined} data-season={item.season ? true : undefined} data-slug={item.slug}>
        <button type="button" className={styles.hit} aria-haspopup="dialog" onClick={() => onOpen(item.slug)}>
          <span className={styles.body}>
            <span className={styles.head}>
              <span className={styles.name}>{item.title}</span>
              {item.latinName && <span className={`latin ${styles.latin}`}>{item.latinName}</span>}
            </span>
            {sub && <span className={styles.sub}>{sub}</span>}
            {why && why.length > 0 && (
              <span className={styles.why}>
                {why.map((w) => (
                  <span key={w}>{w}</span>
                ))}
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
          <span className={styles.art} data-art>
            {item.image ? (
              <Image src={item.image.src} alt="" width={280} height={280} sizes="(min-width: 1000px) 150px, 124px" loading={eager ? 'eager' : 'lazy'} className={styles.img} onLoad={(e) => centerInk(e.currentTarget)} />
            ) : (
              <span className={styles.emblem}>
                <Emblem name={emblem} size={40} />
              </span>
            )}
          </span>
          {flag === 'special' ? (
            <span className={`rubber ${styles.stamp}`}>ویژه</span>
          ) : (
            flag && (
              <span className={styles.flag} data-flag={flag}>
                {flag === 'season' ? item.season!.label : flag === 'pick' ? 'پیشنهاد باریستا' : 'تازه'}
              </span>
            )
          )}
        </button>
        {canAdd && (
          <button
            ref={keyRef}
            type="button"
            className={styles.add}
            data-key
            aria-label={choose ? `انتخاب‌های ${item.title}` : `افزودن ${item.title} به سینی`}
            popoverTarget={choose ? popId : undefined}
            onClick={choose ? undefined : () => onAdd(item, art())}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
          </button>
        )}
        {choose && canAdd && <ChoicePop id={popId} item={item} anchor={keyRef} showPrices={showPrices} onPick={(pick) => onAdd(item, art(), pick)} />}
      </article>
    </li>
  )
}
