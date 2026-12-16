'use client'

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
import { skinVars } from '../skins'
import { Steam } from './CupArt'
import { SeasonLayer } from './SeasonLayer'
import { closeIcon } from './popFold'
import { useDragRail } from './dragRail'
import { ITEM_ART } from './itemArt'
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
  // the address of the sharp drawing that has landed (the row's picture under it then goes)
  const [sharp, setSharp] = useState('')
  // per row: the option picked, or -1 while the guest has not chosen (a row of one is its own answer)
  const [picks, setPicks] = useState<number[]>([])
  const [hint, setHint] = useState<string | null>(null)
  const [pulse, setPulse] = useState(-1)
  const swapping = useRef(false)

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

  // to another item from the specials: its drawing lifts off the little card and flies to the
  // cloth while the card scrolls back to its top and the words fade; the new item's words then
  // rise in. Nothing jumps; with reduced motion it simply opens.
  const goTo = (slug: string, from: HTMLElement | null) => {
    const d = ref.current
    const art = artRef.current
    if (!d || swapping.current) return
    if (!from || !art || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onOpenOther(slug)
      return
    }
    swapping.current = true
    const pageScrolls = getComputedStyle(d).overflowY !== 'hidden' && d.scrollHeight > d.clientHeight
    const scroller = pageScrolls ? d : d.querySelector<HTMLElement>('article')
    const a = from.getBoundingClientRect()
    const box = art.getBoundingClientRect()
    const top = box.top + (pageScrolls ? d.scrollTop : 0)
    const size = Math.min(box.width, box.height) * 0.86
    const to = { left: box.left + box.width / 2 - size / 2, top: top + box.height / 2 - size / 2 }
    const ghost = from.cloneNode(true) as HTMLElement
    Object.assign(ghost.style, { position: 'fixed', left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px`, margin: '0', zIndex: '40', pointerEvents: 'none', objectFit: 'contain', filter: 'drop-shadow(0 14px 10px rgb(14 18 56 / 0.3))' })
    d.appendChild(ghost)
    d.dataset.swap = 'out'
    scroller?.scrollTo({ top: 0, behavior: 'smooth' })
    const flight = ghost.animate(
      [
        { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` },
        { left: `${to.left}px`, top: `${to.top}px`, width: `${size}px`, height: `${size}px` },
      ],
      { duration: 560, easing: 'cubic-bezier(0.22, 0.9, 0.24, 1)', fill: 'forwards' },
    )
    const swap = setTimeout(() => onOpenOther(slug), 280)
    const done = () => {
      clearTimeout(swap)
      d.dataset.swap = 'in'
      ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, fill: 'forwards' }).finished.finally(() => ghost.remove())
      setTimeout(() => {
        delete d.dataset.swap
        swapping.current = false
      }, 700)
    }
    flight.finished.then(done, done)
  }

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
      className={`${p.pop} ${p.item} ${s.sheet} ${themes.theme}`}
      tabIndex={-1}
      aria-labelledby="sheet-title"
      data-ink={category?.ink}
      data-theme={item.season?.theme ?? 'house'}
      data-skin={item.season ? undefined : item.skin}
      style={item.season ? undefined : skinVars(item.skin)}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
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
          <span className={p.handle} aria-hidden="true" />
        </div>
        <div className={`${p.art} ${s.art}`} ref={artRef} data-tide-on="ink" data-sharp={(item.image && sharp === item.image.src) || undefined}>
          {item.season && <SeasonLayer theme={item.season.theme} piece="back" className={s.back} />}
          {item.temp === 'hot' && <Steam />}
          {item.image ? (
            <>
              {/* the row's own picture (itemArt.ts), already on the phone: the drawing is there the
                  moment the sheet opens, and the sharper one settles over it without a wait */}
              <Image className={s.under} src={item.image.src} alt="" {...ITEM_ART} loading="eager" aria-hidden="true" />
              <Image src={item.image.src} alt={item.image.alt} width={360} height={360} loading="eager" fetchPriority="high" data-over onLoad={() => setSharp(item.image!.src)} />
            </>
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
              <div className={s.ingBlock}>
                <h4 id="ing-title">ترکیبات</h4>
                <ul className={s.ings} aria-labelledby="ing-title">
                  {item.ingredients.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              </div>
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
                  <button type="button" className={s.special} onClick={(e) => goTo(r.slug, e.currentTarget.querySelector('img'))}>
                    <span className={s.specialArt} data-tide-on="ink">
                      {/* the same file as the item's row (ITEM_ART), so it is usually on the phone already;
                          eager, as the sheet is open and the rail just below */}
                      {r.image ? <Image src={r.image.src} alt="" {...ITEM_ART} loading="eager" draggable={false} /> : <span className={s.dot} />}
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
            <div className={s.dock}>
              <p className={s.sum} data-hint={hint ? '' : undefined}>
                <small role="status">{hint ?? (ready ? groups.map((r) => r.options[picks[r.n]!]!.label).join(' • ') || 'قیمت' : missing.length === 1 ? `${missing[0]!.name} را انتخاب کن` : `${toFaDigits(missing.length)} انتخاب مانده`)}</small>
                {(ready ? total : running) && (
                  <b className="num">
                    {ready ? total : running}
                    <i>تومان</i>
                  </b>
                )}
              </p>
              <button type="button" className={`btn ${s.go}`} data-key data-waiting={ready ? undefined : ''} onClick={press}>
                <TrayIcon />
                به سینی اضافه کن
              </button>
            </div>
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
    const v = item.variants[k] ? (item.variants[k].price ?? item.price) : null
    return showPrices && v !== null ? `${formatPrice(v)} تومان` : ''
  }
  if (!showPrices || !o.note) return ''
  return <span dir="ltr">{signedPrice(o.note)}</span>
}

/** The price so far while choosing: the version picked (or the item's own price), plus what each
 *  picked option adds. */
function runningPrice(item: MenuItemVM, picks: number[]): number | null {
  const v = item.variants.length && (picks[0] ?? -1) >= 0 ? (item.variants[picks[0]!]!.price ?? item.price) : item.price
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

/** What is in the cup: a tall glass with its layers poured in, and beside each layer, level with
 *  it, its name and share on a dashed line, like the drawings on a barista's wall. */
function CupTile({ layers, milk }: { layers: MenuItemVM['layers']; milk?: string }) {
  const total = layers.reduce((a, l) => a + l.share, 0) || 1
  const H = 190
  const TOP = 16
  const BOTTOM = 180
  const fill = BOTTOM - TOP
  let y = BOTTOM
  const rects = layers.map((l, i) => {
    const h = (l.share / total) * fill
    y -= h
    return { ...l, y, h, i, mid: y + h / 2 }
  })
  // labels level with their layers, never closer than one line to each other (the top one wins)
  const GAP = 30
  const marks = [...rects].reverse().map((r) => r.mid)
  for (let i = 1; i < marks.length; i++) marks[i] = Math.max(marks[i]!, marks[i - 1]! + GAP)
  const over = marks.length ? marks[marks.length - 1]! - (H - 12) : 0
  if (over > 0) for (let i = marks.length - 1; i >= 0; i--) marks[i] = Math.max(12, marks[i]! - over)
  const glass = `M14 ${TOP} L106 ${TOP} L96 ${BOTTOM - 6} Q95 ${BOTTOM} 89 ${BOTTOM} L31 ${BOTTOM} Q25 ${BOTTOM} 24 ${BOTTOM - 6} Z`
  const pct = (n: number) => Math.round((n / total) * 100)
  const named = (l: MenuItemVM['layers'][number]) => (l.ingredient === 'milk' && milk ? milk : (ING[l.ingredient]?.label ?? l.ingredient))
  return (
    <figure className={s.cupTile}>
      <svg viewBox={`0 0 120 ${H}`} aria-hidden="true">
        <defs>
          <clipPath id="sheet-glass">
            <path d={glass} />
          </clipPath>
        </defs>
        <ellipse cx="60" cy={BOTTOM + 6} rx="44" ry="4" fill="rgb(0 0 0 / 0.25)" />
        <g clipPath="url(#sheet-glass)">
          {rects.map((r) => (
            <g key={`${r.ingredient}-${r.i}`} className={s.layer} style={{ '--d': `${r.i * 180}ms` } as CSSProperties}>
              <rect x="0" y={r.y} width="120" height={r.h + 0.6} fill={ING[r.ingredient]?.color ?? '#ddd'} />
              {r.ingredient === 'ice' &&
                [0, 1, 2].map((c) => <rect key={c} x={24 + c * 25} y={r.y + 5 + (c % 2) * 9} width="20" height={Math.min(18, Math.max(6, r.h - 12))} rx="4" fill="#fff" fillOpacity="0.75" stroke="#98bfe2" />)}
            </g>
          ))}
        </g>
        <path d={glass} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" />
        <path d={`M22 ${TOP + 14} L30 ${BOTTOM - 16}`} stroke="currentColor" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <figcaption className={s.cupMarks} style={{ blockSize: `${H}px` }}>
        <ul aria-label="نسبت‌ها در فنجان">
          {[...rects].reverse().map((l, i) => (
            <li key={`${l.ingredient}-${i}`} style={{ insetBlockStart: `${marks[i]}px` }}>
              <i aria-hidden="true" />
              <span className={s.swatch} style={{ background: ING[l.ingredient]?.color }} aria-hidden="true" />
              <span>{named(l)}</span>
              <b className="num">{toFaDigits(pct(l.share))}٪</b>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  )
}

/** A score out of ten: its name, a large number, ten little bars and a word. */
function Meter({ label, value, word, sweet }: { label: string; value: number; word: string; sweet?: boolean }) {
  const v = Math.max(0, Math.min(10, Math.round(value)))
  return (
    <div className={s.meter} data-sweet={sweet || undefined}>
      <dt>{label}</dt>
      <dd>
        <p className={s.meterNum}>
          <b className="num">{toFaDigits(v)}</b>
          <span>از ۱۰</span>
        </p>
        <span className={s.segs} aria-hidden="true">
          {Array.from({ length: 10 }, (_, i) => (
            <i key={i} data-on={i < v || undefined} />
          ))}
        </span>
        <span className={s.meterWord}>{word}</span>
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
  egg: <path d="M8 1.5c2.8 0 5 4.3 5 7.6S10.8 14.5 8 14.5 3 12.4 3 9.1 5.2 1.5 8 1.5z" />,
  vegetarian: <path d="M3 13.5c0-6 3.5-10 10-11-1 6.5-5 10-10 11zM3 13.5 9.5 7M6.5 10H9M5 8.5V6" />,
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
const TrayIcon = () => (
  <svg viewBox="0 0 32 24" width="24" height="18" aria-hidden="true">
    <ellipse cx="16" cy="17" rx="14" ry="5" fill="none" stroke="currentColor" strokeWidth="2.2" />
    <path d="M9 14c0-5 3-8 7-8s7 3 7 8" fill="none" stroke="currentColor" strokeWidth="2.2" />
  </svg>
)
const ArrowIcon = ({ back }: { back?: boolean }) => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d={back ? 'M6 3.5 10.5 8 6 12.5' : 'M10 3.5 5.5 8l4.5 4.5'} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
