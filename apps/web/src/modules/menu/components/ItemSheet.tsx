'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { formatPrice, toFaDigits } from '@/lib/persian'
import { Emblem } from '@/ui/Emblem'
import { DIET_TAGS } from '../constants'
import type { MenuCategoryVM, MenuItemVM } from '../queries'
import styles from './menu.module.css'

const TAG_LABEL = Object.fromEntries(DIET_TAGS.map((t) => [t.value, t.label])) as Record<string, string>

/**
 * The item card. A bottom sheet on phones (drag the handle down to dismiss), a side
 * panel on wide screens. Native <dialog>: focus is trapped, Esc closes, background inert.
 */
export function ItemSheet({
  item,
  category,
  showPrices,
  onClose,
  onOpenOther,
}: {
  item: MenuItemVM | null
  category: MenuCategoryVM | null
  showPrices: boolean
  onClose: () => void
  onOpenOther: (slug: string) => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const [drag, setDrag] = useState(0)
  const start = useRef<number | null>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (item && !d.open) d.showModal()
    if (!item && d.open) d.close()
    setDrag(0)
  }, [item])

  const related = item && category ? category.items.filter((i) => i.slug !== item.slug && i.status === 'available').slice(0, 3) : []
  const price = item && showPrices ? formatPrice(item.price) : null

  return (
    <dialog
      ref={ref}
      className={styles.sheet}
      aria-labelledby="sheet-title"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
      style={drag ? { transform: `translateY(${drag}px)`, transition: 'none' } : undefined}
      data-ink={category?.ink}
    >
      {item && (
        <article className={styles.sheetBody}>
          <div
            className={styles.handleZone}
            onPointerDown={(e) => {
              start.current = e.clientY
              e.currentTarget.setPointerCapture(e.pointerId)
            }}
            onPointerMove={(e) => start.current !== null && setDrag(Math.max(0, e.clientY - start.current))}
            onPointerUp={() => {
              if (drag > 110) onClose()
              else setDrag(0)
              start.current = null
            }}
            onPointerCancel={() => {
              setDrag(0)
              start.current = null
            }}
          >
            <span className={styles.handle} aria-hidden="true" />
          </div>
          <button type="button" className={styles.sheetClose} onClick={onClose} aria-label="بستن">
            ×
          </button>

          <div className={styles.sheetArt}>
            {item.image ? (
              <Image
                src={item.image.src}
                alt={item.image.alt}
                width={item.image.width}
                height={item.image.height}
                sizes="(min-width: 900px) 420px, 100vw"
                placeholder={item.image.blur ? 'blur' : 'empty'}
                blurDataURL={item.image.blur}
                className={styles.sheetImg}
              />
            ) : (
              <div className={styles.sheetStamp} aria-hidden="true">
                <span className="stamp">
                  <span className={`stamp__inner ${styles.sheetStampInner}`}>
                    {category && <Emblem name={category.emblem} size={96} />}
                  </span>
                </span>
              </div>
            )}
            {item.isSpecial && <span className={`rubber ${styles.sheetRubber}`}>ویژهٔ امروز</span>}
          </div>

          <div className={styles.sheetText}>
            {category && <p className="kicker">{category.title}</p>}
            <h2 id="sheet-title" className={`display ${styles.sheetTitle}`}>
              {item.title}
            </h2>
            {item.latinName && <p className={`latin ${styles.sheetLatin}`}>{item.latinName}</p>}
            {item.specialNote && (item.isSpecial || item.isRecommended) && <p className={styles.sheetNote}>«{item.specialNote}»</p>}
            {item.description && <p className={styles.sheetDesc}>{item.description}</p>}

            {item.status === 'soldOut' && <p className={`notice ${styles.sheetSoldOut}`}>این یکی فعلاً تمام شده. از پیشخوان بپرسید چه چیزی جایش را پر می‌کند.</p>}

            {(price || item.variants.length > 0) && (
              <dl className={styles.priceList}>
                {item.variants.length > 0 ? (
                  item.variants.map((v) => {
                    const vp = showPrices ? formatPrice(v.price ?? item.price) : null
                    return (
                      <div key={v.label}>
                        <dt>{v.label}</dt>
                        <dd className="num">{vp ?? ''}</dd>
                      </div>
                    )
                  })
                ) : (
                  <div>
                    <dt>قیمت</dt>
                    <dd className="num">
                      {price} {item.priceNote && <small>{item.priceNote}</small>}
                    </dd>
                  </div>
                )}
              </dl>
            )}

            {item.ingredients.length > 0 && (
              <div className={styles.ingredients}>
                <h3 className={styles.miniHead}>در این فنجان</h3>
                <ul>
                  {item.ingredients.map((g, i) => (
                    <li key={g} style={{ '--i': i } as React.CSSProperties}>
                      {g}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {item.tags.length > 0 && (
              <p className={styles.sheetTags}>
                {item.tags.map((t) => (
                  <span key={t}>{TAG_LABEL[t]}</span>
                ))}
              </p>
            )}

            {related.length > 0 && (
              <nav className={styles.related} aria-label="از همین دسته">
                <h3 className={styles.miniHead}>از همین دسته</h3>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}>
                      <button type="button" onClick={() => onOpenOther(r.slug)}>
                        <span>{r.title}</span>
                        {showPrices && formatPrice(r.price) && <span className="num">{formatPrice(r.price)}</span>}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <p className={styles.sheetFoot}>برای سفارش، به پیشخوان بگویید{item.variants.length ? ` (${toFaDigits(item.variants.length)} نسخه)` : ''}.</p>
          </div>
        </article>
      )}
    </dialog>
  )
}
