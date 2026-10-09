'use client'

/* eslint-disable @next/next/no-img-element */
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
import p from './popups.module.css'
import { closeIcon, useFold } from './popFold'
import { choiceRows, defaultPicks, pickOf, signedPrice } from '../choices'
import { SeasonLeft } from './SeasonFeature'

const TAG_LABEL = Object.fromEntries(DIET_TAGS.map((t) => [t.value, t.label])) as Record<string, string>

/**
 * An item, as a piece of the table (popups.module.css): the cup stands on the gingham cloth, the
 * paper under it has its story and the key that puts it on the tray. A phone: a sheet from the bottom
 * whose cloth folds into a thin bar with the name as it is read (drag the handle down to dismiss).
 * A desktop: a card in the middle, the cup on one side and the paper lying on the cloth beside it.
 * Native <dialog>: focus is trapped, Esc closes, the page behind is inert.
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
    if (item && !d.open) {
      d.showModal()
      // the card itself takes the focus, so no key wears a focus ring the moment it opens
      d.focus()
    }
    if (!item && d.open) d.close()
    setDrag(0)
    setPicks(item ? defaultPicks(item) : [])
  }, [item])
  useFold(ref, item?.slug)

  const related = item && category ? category.items.filter((i) => i.slug !== item.slug && i.status === 'available').slice(0, 6) : []
  const pick = item ? pickOf(item, picks) : null
  const unitPrice = pick?.price ?? null
  const price = showPrices ? formatPrice(unitPrice) : null

  return (
    <dialog
      ref={ref}
      className={`${p.pop} ${p.item}`}
      tabIndex={-1}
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
        <>
          <div className={p.cloth} data-cloth>
            <div className={p.bar}>
              <span
                className={p.handle}
                aria-hidden="true"
                onPointerDown={(e) => {
                  if (ref.current?.scrollTop) return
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
              />
              <span className={p.mini} aria-hidden="true">
                {item.image ? <img src={item.image.thumb} alt="" width={34} height={34} /> : <span />}
                <span>{item.title}</span>
              </span>
              <button type="button" className={`btn btn--ghost btn--round ${p.close}`} onClick={onClose} aria-label="بستن">
                {closeIcon}
              </button>
            </div>
            <div className={p.art} ref={artRef}>
              {item.temp === 'hot' && <Steam />}
              {item.image ? (
                <Image src={item.image.src} alt={item.image.alt} width={600} height={600} sizes="(min-width: 900px) 352px, 60vw" priority />
              ) : (
                <span className={p.emblem}>{category && <Emblem name={category.emblem} size={110} />}</span>
              )}
            </div>
            {item.isSpecial && <span className={`rubber ${p.special}`}>ویژه امروز</span>}
          </div>

          <article className={p.paper}>
            {category && <p className={p.cat}>{category.title}</p>}
            <h2 id="sheet-title" className={p.title}>
              {item.title}
            </h2>
            {item.latinName && <p className={`latin ${p.latin}`}>{item.latinName}</p>}
            {item.season && <SeasonLeft season={item.season} />}
            {item.specialNote && (item.isSpecial || item.isRecommended) && <p className={p.note}>«{item.specialNote}»</p>}
            {item.description && <p className={p.desc}>{item.description}</p>}
            {story && (
              <p className={p.story}>
                داستانش در مجله:{' '}
                <Link href={`/journal/${story.slug}`} className="link-ink">
                  {story.title}
                </Link>
              </p>
            )}

            {item.status !== 'soldOut' && choiceRows(item).some((r) => r.options.length > 1) && (
              <section className={p.part} aria-label="انتخاب‌ها">
                {choiceRows(item).map((r, n) =>
                  r.options.length < 2 ? null : (
                    <div key={r.name} className={pop.sheetRow}>
                      <span className={pop.sheetName}>{r.name}</span>
                      <div className={styles.variants} role="radiogroup" aria-label={r.name}>
                        {r.options.map((o, k) => (
                          <button key={o.label} type="button" role="radio" aria-checked={picks[n] === k} disabled={o.out} onClick={() => setPicks((x) => x.map((v, m) => (m === n ? k : v)))}>
                            {o.label}
                            {o.out ? <small> تمام شد</small> : o.note && showPrices ? <small className="num"> {signedPrice(o.note)}</small> : null}
                          </button>
                        ))}
                      </div>
                    </div>
                  ),
                )}
              </section>
            )}

            {(item.strength || item.sweetness) && (
              <div className={p.part}>
                <TasteMeter strength={item.strength} sweetness={item.sweetness} />
              </div>
            )}

            {item.layers.length > 0 && (
              <section className={p.part} aria-label="در فنجان">
                <h3 className={p.head}>در فنجان</h3>
                <CupDiagram layers={item.layers} />
                <p className={p.fine}>نسبت‌ها تقریبی است.</p>
              </section>
            )}

            {item.ingredients.length > 0 && (
              <section className={p.part} aria-label="ترکیبات">
                <h3 className={p.head}>ترکیبات</h3>
                <ul className={p.chips}>
                  {item.ingredients.map((g, i) => (
                    <li key={g} style={{ '--i': i } as React.CSSProperties}>
                      {g}
                    </li>
                  ))}
                </ul>
                {item.tags.length > 0 && (
                  <p className={p.tags}>
                    {item.tags.map((t) => (
                      <span key={t}>{TAG_LABEL[t]}</span>
                    ))}
                  </p>
                )}
              </section>
            )}
            {item.ingredients.length === 0 && item.tags.length > 0 && (
              <p className={`${p.part} ${p.tags}`}>
                {item.tags.map((t) => (
                  <span key={t}>{TAG_LABEL[t]}</span>
                ))}
              </p>
            )}

            {related.length > 0 && (
              <nav className={p.part} aria-label="از همین دسته">
                <h3 className={p.head}>از همین دسته</h3>
                <ul className={p.related}>
                  {related.map((r) => (
                    <li key={r.slug}>
                      <button type="button" onClick={() => onOpenOther(r.slug)}>
                        {r.image ? <img src={r.image.thumb} alt="" width={56} height={56} loading="lazy" /> : <span className={p.dot} />}
                        <span>{r.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            <div className={p.action}>
              {item.status === 'soldOut' ? (
                <p className={p.soldOut}>این یکی فعلاً تمام شده. از پیشخوان بپرسید چه چیزی جایش را پر می‌کند.</p>
              ) : (
                <button type="button" className={`btn ${p.go}`} data-key data-price={price ? '' : undefined} onClick={() => onAdd(item, pick?.label, unitPrice, artRef.current)}>
                  <span>به سینی اضافه کن</span>
                  {price && <span className="num">{price} تومان</span>}
                </button>
              )}
            </div>
          </article>
        </>
      )}
    </dialog>
  )
}
