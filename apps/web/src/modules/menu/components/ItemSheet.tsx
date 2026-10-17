'use client'

/* eslint-disable @next/next/no-img-element */
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { formatPrice, toFaDigits } from '@/lib/persian'
import { Emblem } from '@/ui/Emblem'
import { DIET_TAGS, INGREDIENTS, type DietTag, type Ingredient } from '../constants'
import type { MenuCategoryVM, MenuItemVM } from '../queries'
import { timeLeft, type SeasonVM } from '../season'
import { optionLook, strengthWord, sweetnessWord, type OptionLook } from '../optionLook'
import { choiceRows, pickOf, signedPrice } from '../choices'
import { Steam } from './CupArt'
import { SeasonLayer } from './SeasonLayer'
import { closeIcon } from './popFold'
import { useDragRail } from './dragRail'
import p from './popups.module.css'
import s from './itemSheet.module.css'
import themes from './seasonThemes.module.css'

const TAG_LABEL = Object.fromEntries(DIET_TAGS.map((t) => [t.value, t.label])) as Record<DietTag, string>
const ING = Object.fromEntries(INGREDIENTS.map((i) => [i.value, i])) as Record<Ingredient, (typeof INGREDIENTS)[number]>

/**
 * An item's «شناسنامه» (itemSheet.module.css, on the menu's family of windows in popups.module.css).
 * One plain reading order, top to bottom: the drawing on the gingham cloth; what it is (category,
 * name, price, the words, its taste and tags in one row of chips, its season); what to choose (every
 * group listed in full, each option one row with a round mark and its price); what is in the cup;
 * and the day's specials. Nothing moves when the guest picks: no group opens, closes or scrolls.
 *
 * Nothing is picked for the guest: every group with more than one option is marked «لازم» until it
 * has an answer, and until all have one the key at the thumb says how many are left (a press takes
 * the guest to the first one and says what is missing) instead of adding to the tray.
 *
 * A phone: a sheet from the bottom; one close key stays in the top corner the whole way, and once
 * the drawing has scrolled away a bar of paper comes in behind it with the name and the price, so the
 * key never sits over the words. A desktop: the cloth on one side, the card beside it.
 * Native <dialog>: focus is trapped, Esc closes, the page behind is inert.
 */
export function ItemSheet({
  item,
  category,
  items = [],
  story,
  showPrices,
  onClose,
  onOpenOther,
  onAdd,
}: {
  item: MenuItemVM | null
  category: MenuCategoryVM | null
  /** the whole menu: the specials at the bottom come from it */
  items?: MenuItemVM[]
  story?: { title: string; slug: string }
  showPrices: boolean
  onClose: () => void
  onOpenOther: (slug: string) => void
  onAdd: (item: MenuItemVM, variant: string | undefined, price: number | null, from: HTMLElement | null) => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const artRef = useRef<HTMLDivElement>(null)
  const [drag, setDrag] = useState(0)
  // per row: the option picked, or -1 while the guest has not chosen (a row of one is its own answer)
  const [picks, setPicks] = useState<number[]>([])
  const [hint, setHint] = useState<string | null>(null)
  const [pulse, setPulse] = useState(-1)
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
  }, [item])

  // a fresh copy of the menu (useFreshMenu) hands over a new item object: the guest's choices stay,
  // unless it is another item or its options changed
  const rowsKey = item ? `${item.slug}|${choiceRows(item).map((r) => r.options.map((o) => o.label + (o.out ? '!' : '')).join('/')).join('|')}` : ''
  useEffect(() => {
    setDrag(0)
    const rows = item ? choiceRows(item) : []
    setPicks(rows.map((r) => (r.options.length > 1 ? -1 : Math.max(0, r.options.findIndex((o) => !o.out)))))
    setHint(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rowsKey])

  // the top bar of a phone: its paper comes in once the drawing is under it, its words once the
  // card's own name has gone under it
  const [bar, setBar] = useState({ paper: false, words: false })
  useEffect(() => {
    const d = ref.current
    if (!d || !item) return
    setBar({ paper: false, words: false })
    let raf = 0
    const check = () => {
      raf = 0
      const top = d.querySelector<HTMLElement>('[data-topbar]')
      const cloth = d.querySelector<HTMLElement>('[data-cloth]')
      const title = d.querySelector<HTMLElement>('#sheet-title')
      if (!top || !cloth || !title || getComputedStyle(top).display === 'none') return
      const edge = top.getBoundingClientRect().bottom
      setBar({ paper: cloth.getBoundingClientRect().bottom <= edge + 1, words: title.getBoundingClientRect().bottom <= edge })
    }
    const later = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }
    d.scrollTop = 0
    d.addEventListener('scroll', later, { passive: true })
    return () => {
      d.removeEventListener('scroll', later)
      cancelAnimationFrame(raf)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item?.slug])

  useEffect(() => {
    if (!hint) return
    const t = setTimeout(() => setHint(null), 2800)
    return () => clearTimeout(t)
  }, [hint])

  const railRef = useRef<HTMLUListElement>(null)
  const rail = useDragRail(railRef, item?.slug)

  if (!item) return <dialog ref={ref} className={`${p.pop} ${p.item}`} aria-labelledby="sheet-title" />

  const rows = item.status === 'soldOut' ? [] : choiceRows(item)
  const groups = rows.map((r, n) => ({ ...r, n })).filter((r) => r.options.length > 1)
  const ready = picks.length === rows.length && picks.every((k) => k >= 0)
  const missing = groups.filter((r) => (picks[r.n] ?? -1) < 0)
  const pick = ready ? pickOf(item, picks) : null
  const unitPrice = pick?.price ?? item.price
  const money = (n: number | null) => (showPrices && n !== null ? formatPrice(n) : null)
  const milkGroup = groups.find((r) => /شیر/.test(r.name))
  const milkLabel = milkGroup && (picks[milkGroup.n] ?? -1) >= 0 ? milkGroup.options[picks[milkGroup.n]!]!.label : undefined
  const more = specialsFor(item, items, category)

  const price = money(item.price)
  const total = money(unitPrice)
  // while choosing, the key shows the price so far (a version's own price, plus what each pick adds)
  const running = money(runningPrice(item, picks))
  const priceVaries = rows.some((r) => r.options.some((o) => o.note)) || item.variants.some((v) => v.price !== item.price)
  const badge = item.isSpecial ? 'ویژه امروز' : item.isRecommended ? 'پیشنهاد باریستا' : item.isNew ? 'تازه' : null
  const temp = item.tags.find((t): t is 'hot' | 'cold' => t === 'hot' || t === 'cold')
  const otherTags = item.tags.filter((t) => t !== temp)

  const choose = (n: number, k: number) => setPicks((now) => now.map((v, m) => (m === n ? k : v)))

  // pressed before the order is whole: to the first group still waiting, which lights once
  const press = () => {
    if (item.status === 'soldOut') return
    const first = missing[0]
    if (!ready && first) {
      const el = ref.current?.querySelector<HTMLElement>(`[data-group="${first.n}"]`)
      let sc = el?.parentElement ?? null
      while (sc && !/(auto|scroll)/.test(getComputedStyle(sc).overflowY)) sc = sc.parentElement
      if (el && sc) {
        const head = sc === ref.current ? (ref.current.querySelector<HTMLElement>('[data-topbar]')?.offsetHeight ?? 0) : 0
        const top = el.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - head - 16
        sc.scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
      }
      setPulse(-1)
      requestAnimationFrame(() => setPulse(first.n))
      setHint(`اول ${first.name} را انتخاب کن`)
      return
    }
    onAdd(item, pick?.label, unitPrice, artRef.current)
  }

  return (
    <dialog
      ref={ref}
      className={`${p.pop} ${p.item} ${s.sheet}`}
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
      {/* one close key in the top corner all the way down; the bar's paper and words come in behind it */}
      <div className={s.topbar} data-topbar data-paper={bar.paper || undefined} data-words={bar.words || undefined}>
        <span className={s.topWords} aria-hidden="true">
          <b>{item.title}</b>
          {price && <span className="num">{price} تومان</span>}
        </span>
        <button type="button" className={`btn btn--round ${s.close}`} onClick={onClose} aria-label="بستن">
          {closeIcon}
        </button>
      </div>

      <div className={`${p.cloth} ${s.cloth}`} data-cloth>
        {item.season && <SeasonLayer theme={item.season.theme} piece="garland" className={s.garland} />}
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
        </div>
        <div className={`${p.art} ${s.art}`} ref={artRef}>
          {item.season && <SeasonLayer theme={item.season.theme} piece="back" className={s.back} />}
          {item.temp === 'hot' && <Steam />}
          {item.image ? (
            <Image src={item.image.src} alt={item.image.alt} width={600} height={600} sizes="(min-width: 900px) 360px, 70vw" priority />
          ) : (
            <span className={p.emblem}>{category && <Emblem name={category.emblem} size={110} />}</span>
          )}
        </div>
      </div>

      <article className={`${p.paper} ${s.paper}`}>
        {/* a desktop: the close key on a strip of its own at the card's top, which stays while the
            card scrolls, so the words always pass under the strip, never under the key */}
        <div className={s.deskHead}>
          <button type="button" className={`btn btn--round ${s.close}`} onClick={onClose} aria-label="بستن">
            {closeIcon}
          </button>
        </div>

        {/* 1. what it is */}
        <header className={s.head}>
          {(category || badge) && (
            <p className={s.eyebrow}>
              {category && <span>{category.title}</span>}
              {badge && (
                <span className={s.badge}>
                  <StarIcon />
                  {badge}
                </span>
              )}
            </p>
          )}
          <h2 id="sheet-title" className={s.title}>
            {item.title}
          </h2>
          {item.latinName && <p className={`latin ${s.latin}`}>{item.latinName}</p>}
          {price && (
            <p className={s.price}>
              <b className="num">{price}</b> تومان
              {priceVaries && groups.length > 0 && <small>قیمت نهایی با انتخاب‌هایت معلوم می‌شود</small>}
            </p>
          )}
        </header>

        {item.specialNote && (item.isSpecial || item.isRecommended) && (
          <p className={s.note}>
            <small>باریستا می‌گوید</small>
            <q>{item.specialNote}</q>
          </p>
        )}
        {item.description && <p className={s.desc}>{item.description}</p>}
        {story && (
          <p className={s.story}>
            داستانش در مجله:{' '}
            <Link href={`/journal/${story.slug}`} className="link-ink">
              {story.title}
            </Link>
          </p>
        )}

        {(temp || item.strength !== null || item.sweetness !== null || otherTags.length > 0) && (
          <ul className={s.facts} aria-label="ویژگی‌ها">
            {temp && (
              <li>
                <TagIcon tag={temp} />
                {TAG_LABEL[temp]}
              </li>
            )}
            {item.strength !== null && (
              <li>
                <span>قدرت:</span> {strengthWord(item.strength)}
              </li>
            )}
            {item.sweetness !== null && (
              <li>
                <span>شیرینی:</span> {sweetnessWord(item.sweetness)}
              </li>
            )}
            {otherTags.map((t) => (
              <li key={t} data-tag={t}>
                <TagIcon tag={t} />
                {TAG_LABEL[t]}
              </li>
            ))}
          </ul>
        )}

        {item.season && <SeasonCard season={item.season} />}

        {/* 2. what to choose: every group in full, nothing opens or moves */}
        {groups.length > 0 && (
          <section className={s.choices} aria-labelledby="choices-title">
            <div className={s.sectionHead}>
              <h3 id="choices-title">انتخاب‌هایت</h3>
              <span aria-live="polite">{missing.length ? `${toFaDigits(missing.length)} از ${toFaDigits(groups.length)} مانده` : 'همه انتخاب شد'}</span>
            </div>
            {groups.map((r, i) => {
              const k = picks[r.n] ?? -1
              const isNext = missing[0]?.n === r.n
              return (
                <div
                  key={r.name}
                  className={s.group}
                  data-group={r.n}
                  data-done={k >= 0 || undefined}
                  data-next={isNext || undefined}
                  data-pulse={pulse === r.n || undefined}
                  onAnimationEnd={() => setPulse(-1)}
                >
                  <div className={s.groupHead}>
                    <span className={s.groupNum} aria-hidden="true">
                      {k >= 0 ? <CheckIcon /> : toFaDigits(i + 1)}
                    </span>
                    <h4 id={`group-${r.n}`}>{r.name}</h4>
                    {k >= 0 ? (
                      <span className={s.done}>انتخاب شد</span>
                    ) : isNext ? (
                      <span className={s.nextTag}>قدم بعدی</span>
                    ) : (
                      <span className={s.need}>لازم</span>
                    )}
                  </div>
                  <p className={s.groupSub}>{k >= 0 ? r.options[k]!.label : 'یکی را انتخاب کن'}</p>
                  <div className={s.rows} role="radiogroup" aria-labelledby={`group-${r.n}`}>
                    {r.options.map((o, j) => (
                      <button key={o.label} type="button" role="radio" aria-checked={k === j} disabled={o.out} className={s.row} onClick={() => choose(r.n, j)}>
                        <span className={s.radio} aria-hidden="true" />
                        <OptionArt look={optionLook(r.name, o.label)} />
                        <span className={s.rowName}>{o.label}</span>
                        <small className="num">{optionNote(item, r.n, j, o, showPrices)}</small>
                      </button>
                    ))}
                  </div>
                </div>
              )
            })}
          </section>
        )}

        {/* 3. what is in the cup */}
        {(item.layers.length > 0 || item.strength !== null || item.sweetness !== null || item.ingredients.length > 0) && (
          <section className={s.taste} aria-labelledby="taste-title">
            <div className={s.sectionHead}>
              <h3 id="taste-title">در فنجان</h3>
              {item.layers.length > 0 && <span>نسبت‌ها تقریبی است</span>}
            </div>
            {item.layers.length > 0 && <CupTile layers={item.layers} milk={milkLabel} />}
            {(item.strength !== null || item.sweetness !== null) && (
              <dl className={s.meters}>
                {item.strength !== null && <Meter label="قدرت" value={item.strength} word={strengthWord(item.strength)} />}
                {item.sweetness !== null && <Meter label="شیرینی" value={item.sweetness} word={sweetnessWord(item.sweetness)} sweet />}
              </dl>
            )}
            {item.ingredients.length > 0 && (
              <ul className={s.ings} aria-label="ترکیبات">
                {item.ingredients.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* 4. the day's specials */}
        {more.items.length > 0 && (
          <nav className={s.more} aria-labelledby="more-title">
            <div className={s.sectionHead}>
              <h3 id="more-title">{more.title}</h3>
              <span className={s.moreSub}>{more.sub}</span>
              {/* a mouse also gets two keys; a finger just swipes */}
              <span className={s.railKeys}>
                <button type="button" className="btn btn--ghost btn--round" aria-label="قبلی‌ها" disabled={rail.atStart} onClick={() => rail.step(-1)}>
                  <ArrowIcon back />
                </button>
                <button type="button" className="btn btn--ghost btn--round" aria-label="بعدی‌ها" disabled={rail.atEnd} onClick={() => rail.step(1)}>
                  <ArrowIcon />
                </button>
              </span>
            </div>
            <ul className={s.specials} ref={railRef}>
              {more.items.map((r) => (
                <li key={r.slug}>
                  <button type="button" className={s.special} onClick={() => onOpenOther(r.slug)}>
                    <span className={s.specialArt}>
                      {r.image ? <img src={r.image.thumb} alt="" width={88} height={88} loading="lazy" draggable={false} /> : <span className={s.dot} />}
                    </span>
                    <span className={s.specialMeta}>
                      {flagOf(r) && <em>{flagOf(r)}</em>}
                      <b>{r.title}</b>
                      {money(r.price) && <span className="num">{money(r.price)} تومان</span>}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className={`${p.action} ${s.action}`}>
          {item.status === 'soldOut' ? (
            <p className={p.soldOut}>این یکی فعلاً تمام شده. از پیشخوان بپرسید چه چیزی جایش را پر می‌کند.</p>
          ) : (
            <>
              {(hint || (ready && groups.length > 0)) && (
                <p className={s.summary} role="status" data-hint={hint ? '' : undefined}>
                  {hint ?? groups.map((r) => r.options[picks[r.n]!]!.label).join(' • ')}
                </p>
              )}
              {ready ? (
                <button type="button" className={`btn ${s.go}`} data-key onClick={press}>
                  <span>به سینی اضافه کن</span>
                  {total && <span className={`num ${s.amount}`}>{total} تومان</span>}
                </button>
              ) : (
                <button type="button" className={`btn btn--ghost ${s.go}`} onClick={press}>
                  <span className={s.goNext}>
                    <DownIcon />
                    {missing.length === 1 ? `${missing[0]!.name} را انتخاب کن` : `${toFaDigits(missing.length)} انتخاب مانده`}
                  </span>
                  {running && <span className={`num ${s.amount}`}>{running} تومان</span>}
                </button>
              )}
            </>
          )}
        </div>
      </article>
    </dialog>
  )
}

/** The bottom row: other seasonal things for a seasonal item, else the day's specials and the
 *  barista's picks, filled up from its own category. */
function specialsFor(item: MenuItemVM, items: MenuItemVM[], category: MenuCategoryVM | null) {
  const live = items.filter((i) => i.slug !== item.slug && i.status === 'available')
  if (item.season) {
    const season = live.filter((i) => i.season)
    if (season.length) return { title: 'فقط این فصل', sub: 'بقیه آیتم‌های فصل', items: season.slice(0, 8) }
  }
  const picked = [...live.filter((i) => i.isSpecial), ...live.filter((i) => !i.isSpecial && i.isRecommended)]
  if (picked.length) return { title: 'پیشنهاد ویژه', sub: 'از پیشخوان امروز', items: picked.slice(0, 8) }
  const same = (category?.items ?? []).filter((i) => i.slug !== item.slug && i.status === 'available')
  return { title: 'از همین دسته', sub: category?.title ?? '', items: same.slice(0, 8) }
}

/** Beside an option's name: a version's own price, or what the option adds to it. */
function optionNote(item: MenuItemVM, row: number, k: number, o: { note: number | null; out?: boolean }, showPrices: boolean): ReactNode {
  if (o.out) return 'امروز تمام شد'
  if (item.variants.length && row === 0) {
    const v = item.variants[k]?.price ?? null
    return showPrices && v !== null ? `${formatPrice(v)} تومان` : ''
  }
  if (!showPrices || !o.note) return ''
  return <span dir="ltr">{signedPrice(o.note)}</span>
}

/** The price so far while choosing: the version picked (or the item's own price), plus what each
 *  picked option adds. */
function runningPrice(item: MenuItemVM, picks: number[]): number | null {
  const v = item.variants.length && (picks[0] ?? -1) >= 0 ? item.variants[picks[0]!]!.price : item.price
  if (v === null) return null
  const from = item.variants.length ? 1 : 0
  const extra = item.choices.reduce((a, g, n) => {
    const k = picks[n + from] ?? -1
    return a + (k >= 0 ? (g.options[k]?.extra ?? 0) : 0)
  }, 0)
  return Math.max(0, v + extra)
}

const flagOf = (i: MenuItemVM) => (i.season ? i.season.label : i.isSpecial ? 'ویژه امروز' : i.isRecommended ? 'پیشنهاد باریستا' : null)

/** The season's own card: its colours and its leaves (seasonThemes.module.css), the days left and
 *  how much of the season has gone. */
function SeasonCard({ season }: { season: SeasonVM }) {
  const now = useNow()
  const left = now === null ? null : timeLeft(season.closesAt, now)
  const span = Date.parse(season.closesAt) - Date.parse(season.opensAt)
  const gone = now === null ? 0 : Math.min(1, Math.max(0, (now - Date.parse(season.opensAt)) / span))
  const last = left !== null && left.days < 3
  return (
    <div className={`${themes.theme} ${s.season}`} data-theme={season.theme} data-last={last || undefined}>
      <SeasonLayer theme={season.theme} piece="strip" className={s.seasonStrip} />
      <div className={s.seasonRow}>
        <strong className={s.seasonLabel}>
          <span aria-hidden="true" />
          {season.label}
        </strong>
        <span className={s.seasonLeft} suppressHydrationWarning>
          {now === null ? (
            `تا ${season.lastDay}`
          ) : left ? (
            left.days > 0 ? (
              <>
                <b className="num">{toFaDigits(left.days)}</b> روز مانده
              </>
            ) : (
              <>
                <b className="num">{toFaDigits(left.hours)}</b> ساعت مانده
              </>
            )
          ) : (
            'فصلش تمام شد'
          )}
        </span>
      </div>
      <div className={s.seasonTrack} aria-hidden="true">
        <i style={{ inlineSize: `${Math.round(gone * 100)}%` }} suppressHydrationWarning />
      </div>
      <p className={s.seasonNote}>
        بعد از {season.lastDay} دیگر سرو نمی‌شود.
        {season.note && <> {season.note}</>}
      </p>
    </div>
  )
}

/** The time, once the page is in the guest's hands (null on the server), every minute. */
function useNow() {
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    setNow(Date.now())
    const t = setInterval(() => setNow(Date.now()), 60_000)
    return () => clearInterval(t)
  }, [])
  return now
}

/** What is in the cup: its layers drawn in a glass, each with its share. */
function CupTile({ layers, milk }: { layers: MenuItemVM['layers']; milk?: string }) {
  const total = layers.reduce((a, l) => a + l.share, 0) || 1
  const TOP = 14
  const BOTTOM = 136
  let y = BOTTOM
  const rects = layers.map((l, i) => {
    const h = (l.share / total) * (BOTTOM - TOP)
    y -= h
    return { ...l, y, h, i }
  })
  const glass = `M10 ${TOP} L86 ${TOP} L78 ${BOTTOM} L18 ${BOTTOM} Z`
  const pct = (n: number) => Math.round((n / total) * 100)
  return (
    <div className={s.cupTile}>
      <svg viewBox="0 0 96 140" aria-hidden="true">
        <defs>
          <clipPath id="sheet-glass">
            <path d={glass} />
          </clipPath>
        </defs>
        <g clipPath="url(#sheet-glass)">
          {rects.map((r) => (
            <g key={`${r.ingredient}-${r.i}`} className={s.layer} style={{ '--d': `${r.i * 180}ms` } as CSSProperties}>
              <rect x="0" y={r.y} width="96" height={r.h + 0.6} fill={ING[r.ingredient]?.color ?? '#ddd'} />
              {r.ingredient === 'ice' &&
                [0, 1, 2].map((c) => <rect key={c} x={18 + c * 21} y={r.y + 4 + (c % 2) * 8} width="17" height={Math.min(15, Math.max(6, r.h - 10))} rx="3.5" fill="#fff" fillOpacity="0.75" stroke="#98bfe2" />)}
            </g>
          ))}
        </g>
        <path d={glass} fill="none" stroke="#fff" strokeWidth="2.6" strokeLinejoin="round" />
        <path d={`M17 ${TOP + 12} L24 ${BOTTOM - 12}`} stroke="#fff" strokeOpacity="0.5" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
      <ul className={s.legend} aria-label="نسبت‌ها در فنجان">
        {[...layers].reverse().map((l, i) => (
          <li key={`${l.ingredient}-${i}`}>
            <i style={{ background: ING[l.ingredient]?.color }} />
            <span>{l.ingredient === 'milk' && milk ? milk : (ING[l.ingredient]?.label ?? l.ingredient)}</span>
            <b className="num">{toFaDigits(pct(l.share))}٪</b>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** A score out of ten on one line: its name, ten little bars, the number and a word. */
function Meter({ label, value, word, sweet }: { label: string; value: number; word: string; sweet?: boolean }) {
  const v = Math.max(0, Math.min(10, Math.round(value)))
  return (
    <div className={s.meter} data-sweet={sweet || undefined}>
      <dt>{label}</dt>
      <dd>
        <span className={s.segs} aria-hidden="true">
          {Array.from({ length: 10 }, (_, i) => (
            <i key={i} data-on={i < v || undefined} />
          ))}
        </span>
        <b className="num">{toFaDigits(v)} از ۱۰</b>
        <span>{word}</span>
      </dd>
    </div>
  )
}

/** The little drawing before an option's name. */
function OptionArt({ look }: { look: OptionLook | null }) {
  if (!look) return null
  if (look.kind === 'blend')
    return (
      <span className={s.blend} aria-hidden="true">
        <i style={{ inlineSize: `${look.arabica}%` }} />
        <i style={{ inlineSize: `${100 - look.arabica}%` }} />
      </span>
    )
  if (look.kind === 'milk') return <span className={s.milk} style={{ background: look.color }} aria-hidden="true" />
  return (
    <svg className={s.drop} viewBox="0 0 18 24" aria-hidden="true">
      <path
        d="M9 1.5C6 7 2.5 10.5 2.5 15a6.5 6.5 0 0 0 13 0C15.5 10.5 12 7 9 1.5z"
        fill={look.color ?? 'none'}
        stroke="currentColor"
        strokeOpacity={look.color ? 0.35 : 0.45}
        strokeWidth="1.2"
        strokeDasharray={look.color ? undefined : '2 2'}
      />
    </svg>
  )
}

const svg = { viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }
const TAG_ICON: Record<DietTag, ReactNode> = {
  hot: <path d="M5 13.5h6M4 9.5h8l-.6 4H4.6zM6 2.5c-.8 1 .8 2 0 3.2M10 2.5c-.8 1 .8 2 0 3.2" />,
  cold: <path d="M8 1.5v13M2.4 4.8l11.2 6.4M2.4 11.2l11.2-6.4M6 2.8 8 4.6l2-1.8M6 13.2l2-1.8 2 1.8" />,
  'caffeine-free': <path d="M3 13c6 0 10-4 10-10C7 3 3 7 3 13zM3 13l5-5" />,
  dairy: <path d="M5.5 1.5h5v2.2l1.5 2.3v8.5H4V6l1.5-2.3zM4 8.5h8" />,
  nuts: <path d="M8 2.5c3 0 5 2.4 5 5.6S10.6 14 8 14 3 11.3 3 8.1 5 2.5 8 2.5zM8 2.5v11.5" />,
  gluten: <path d="M8 14.5V5M8 8 5.5 6.2M8 8l2.5-1.8M8 11 5.5 9.2M8 11l2.5-1.8M8 5 6.6 3.2 8 1.5l1.4 1.7z" />,
  vegan: <path d="M8 14.5V8M8 8c0-3 2-5 5.5-5 0 3.4-2.4 5-5.5 5zM8 10c0-2.4-1.6-4-4.5-4 0 2.7 1.9 4 4.5 4z" />,
  local: <path d="M8 15V7M8 7C6 4 3 4 1.5 5M8 7c2-3 5-3 6.5-2M8 7C7 4 5 2 3 2M8 7c1-3 3-5 5-5" />,
}
const TagIcon = ({ tag }: { tag: DietTag }) => <svg {...svg}>{TAG_ICON[tag]}</svg>
const StarIcon = () => (
  <svg viewBox="0 0 12 12" aria-hidden="true">
    <path fill="currentColor" d="M6 .6l1.6 3.4 3.7.4-2.8 2.5.8 3.7L6 8.7 2.7 10.6l.8-3.7L.7 4.4l3.7-.4z" />
  </svg>
)
const CheckIcon = () => (
  <svg viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2.6 6.3l2.2 2.2 4.6-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const DownIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M8 2.5v10M3.5 8.5 8 13l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const ArrowIcon = ({ back }: { back?: boolean }) => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d={back ? 'M6 3.5 10.5 8 6 12.5' : 'M10 3.5 5.5 8l4.5 4.5'} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
