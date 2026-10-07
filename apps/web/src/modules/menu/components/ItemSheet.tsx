'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { formatPrice } from '@/lib/persian'
import { Emblem } from '@/ui/Emblem'
import { DIET_TAGS } from '../constants'
import type { MenuCategoryVM, MenuItemVM } from '../queries'
import { CupDiagram, Steam, TasteMeter } from './CupArt'
import styles from './menu.module.css'
import pop from './choicePop.module.css'
import { choiceRows, defaultPicks, pickOf, signedPrice } from '../choices'
import { SeasonLeft } from './SeasonFeature'

const TAG_LABEL = Object.fromEntries(DIET_TAGS.map((t) => [t.value, t.label])) as Record<string, string>

/**
 * The item card: a bottom sheet on phones (drag the handle down to dismiss), a side panel on
 * wide screens. Native <dialog>: focus is trapped, Esc closes, the page behind is inert.
 */
export function ItemSheet({
  item,
  category,
  story,
  showPrices,
  onClose,
  onOpenOther,
  onAdd,
}: {
  item: MenuItemVM | null
  category: MenuCategoryVM | null
  story?: { title: string; slug: string }
  showPrices: boolean
  onClose: () => void
  onOpenOther: (slug: string) => void
  onAdd: (item: MenuItemVM, variant: string | undefined, price: number | null, from: HTMLElement | null) => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const artRef = useRef<HTMLDivElement>(null)
  const [drag, setDrag] = useState(0)
  const [picks, setPicks] = useState<number[]>([])
  const start = useRef<number | null>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (item && !d.open) d.showModal()
    if (!item && d.open) d.close()
    setDrag(0)
    setPicks(item ? defaultPicks(item) : [])
  }, [item])

  const related = item && category ? category.items.filter((i) => i.slug !== item.slug && i.status === 'available').slice(0, 4) : []
  const pick = item ? pickOf(item, picks) : null
  const unitPrice = pick?.price ?? null
  const price = showPrices ? formatPrice(unitPrice) : null

  return (
    <dialog
      ref={ref}
      className={styles.sheet}
      aria-labelledby="sheet-title"
      data-ink={category?.ink}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
      style={drag ? { transform: `translateY(${drag}px)`, transition: 'none' } : undefined}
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

          <div className={styles.stage} data-temp={item.temp ?? undefined}>
            <div className={styles.stageArt} ref={artRef}>
              {item.temp === 'hot' && <Steam />}
              {item.image ? (
                <Image src={item.image.src} alt={item.image.alt} width={600} height={600} sizes="(min-width: 900px) 360px, 70vw" className={styles.stageImg} priority />
              ) : (
                <span className={styles.stageEmblem}>{category && <Emblem name={category.emblem} size={120} />}</span>
              )}
            </div>
            {item.isSpecial && <span className={`rubber ${styles.stageRubber}`}>ویژه امروز</span>}
          </div>

          <div className={styles.sheetText}>
            {category && <p className={styles.sheetCat}>{category.title}</p>}
            <h2 id="sheet-title" className={styles.sheetTitle}>
              {item.title}
            </h2>
            {item.latinName && <p className={`latin ${styles.sheetLatin}`}>{item.latinName}</p>}
            {item.season && <SeasonLeft season={item.season} />}
            {item.specialNote && (item.isSpecial || item.isRecommended) && <p className={styles.sheetNote}>«{item.specialNote}»</p>}
            {item.description && <p className={styles.sheetDesc}>{item.description}</p>}
            {story && (
              <p className={styles.sheetStory}>
                داستانش در مجله:{' '}
                <Link href={`/journal/${story.slug}`} className="link-ink">
                  {story.title}
                </Link>
              </p>
            )}

            <TasteMeter strength={item.strength} sweetness={item.sweetness} />

            {item.layers.length > 0 && (
              <section className={styles.inCup} aria-label="در فنجان">
                <h3 className={styles.miniHead}>در فنجان</h3>
                <CupDiagram layers={item.layers} />
                <p className={styles.fine}>نسبت‌ها تقریبی است.</p>
              </section>
            )}

            {item.ingredients.length > 0 && (
              <div className={styles.ingredients}>
                <h3 className={styles.miniHead}>ترکیبات</h3>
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
                        {r.image ? <Image src={r.image.src} alt="" width={80} height={80} sizes="56px" /> : <span className={styles.relDot} />}
                        <span>{r.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>

          <div className={styles.sheetAction}>
            {item.status === 'soldOut' ? (
              <p className={styles.soldOutNote}>این یکی فعلاً تمام شده. از پیشخوان بپرسید چه چیزی جایش را پر می‌کند.</p>
            ) : (
              <>
                {choiceRows(item).map((r, n) =>
                  r.options.length < 2 ? null : (
                    <div key={r.name} className={pop.sheetRow}>
                      <span className={pop.sheetName}>{r.name}</span>
                      <div className={styles.variants} role="radiogroup" aria-label={r.name}>
                        {r.options.map((o, k) => (
                          <button key={o.label} type="button" role="radio" aria-checked={picks[n] === k} disabled={o.out} onClick={() => setPicks((p) => p.map((x, m) => (m === n ? k : x)))}>
                            {o.label}
                            {o.out ? <small> تمام شد</small> : o.note && showPrices ? <small className="num"> {signedPrice(o.note)}</small> : null}
                          </button>
                        ))}
                      </div>
                    </div>
                  ),
                )}
                <button type="button" className={styles.addBig} data-key onClick={() => onAdd(item, pick?.label, unitPrice, artRef.current)}>
                  <span>به سینی اضافه کن</span>
                  {price && <span className="num">{price} تومان</span>}
                </button>
              </>
            )}
          </div>
        </article>
      )}
    </dialog>
  )
}
