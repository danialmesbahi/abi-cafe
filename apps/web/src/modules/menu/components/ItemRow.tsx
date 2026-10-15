'use client'

import Image from 'next/image'
import { useId, useRef } from 'react'
import { formatPrice, toFaDigits } from '@/lib/persian'
import { Emblem } from '@/ui/Emblem'
import type { Emblem as EmblemKey } from '../constants'
import type { MenuItemVM } from '../queries'
import { choiceRows, needsChoice, type Pick } from '../choices'
import { centerInk } from '../inkCenter'
import { ChoicePop } from './ChoicePop'
import styles from './itemRow.module.css'
import themes from './seasonThemes.module.css'

const beans = (strength: number) => Math.max(1, Math.min(5, Math.round(strength / 2)))

/**
 * One item as a card laid out in a row (the list view, `/menu/list`): its drawing at the start,
 * then the name, its latin name, a line about it and its details (hot or cold, how
 * strong, which choices), and the price on the foot beside the + key, as on the cards. It wears the menu
 * cards' dress (the house theme, or a seasonal item's month). Takes the same props as ItemCard,
 * so the menu can lay out either.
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
  const chooses = choiceRows(item)
    .filter((r) => r.options.length > 1 && (r.name !== 'نسخه' || item.description))
    .map((r) => r.name)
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
          <span className={styles.art} data-art>
            {item.image ? (
              <Image src={item.image.src} alt="" width={200} height={200} sizes="112px" loading={eager ? 'eager' : 'lazy'} className={styles.img} onLoad={(e) => centerInk(e.currentTarget)} />
            ) : (
              <span className={styles.emblem}>
                <Emblem name={emblem} size={36} />
              </span>
            )}
          </span>
          <span className={styles.body}>
            <span className={styles.head}>
              <span className={styles.name}>
                {item.title}
                {flag === 'special' && <span className={`rubber ${styles.stamp}`}>ویژه</span>}
              </span>
            </span>
            {(item.latinName || flag === 'pick' || flag === 'new' || flag === 'season') && (
              <span className={styles.meta}>
                {item.latinName && <span className={`latin ${styles.latin}`}>{item.latinName}</span>}
                {flag === 'season' && <span data-flag="season">{item.season!.label}</span>}
                {flag === 'pick' && <span data-flag="pick">پیشنهاد باریستا</span>}
                {flag === 'new' && <span data-flag="new">تازه</span>}
              </span>
            )}
            {sub && <span className={styles.sub}>{sub}</span>}
            {why && why.length > 0 && (
              <span className={styles.why}>
                {why.map((w) => (
                  <span key={w}>{w}</span>
                ))}
              </span>
            )}
            {(item.temp || strength > 0 || chooses.length > 0) && (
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
                {chooses.length > 0 && <span className={styles.choices}>{chooses.join('، ')}</span>}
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
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
          </button>
        )}
        {choose && canAdd && <ChoicePop id={popId} item={item} anchor={keyRef} showPrices={showPrices} onPick={(pick) => onAdd(item, art(), pick)} />}
      </article>
    </li>
  )
}
