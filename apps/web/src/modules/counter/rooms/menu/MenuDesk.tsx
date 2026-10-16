'use client'

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { useCallback, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { haystack, matchScore } from '@/lib/soundsLike'
import { Emblem } from '@/ui/Emblem'
import { DIET_TAGS, EMBLEMS, INGREDIENTS, INKS, MEALS, type Emblem as EmblemKey, type Ingredient } from '@/modules/menu/constants'
import type { MenuItemVM } from '@/modules/menu/queries'
import { ItemRow } from '@/modules/menu/components/ItemRow'
import rowStyles from '@/modules/menu/components/itemRow.module.css'
import { seasonAutoLabel, seasonPhase, toSeasonVM } from '@/modules/menu/season'
import { tehranDate } from '@/lib/tehran'
import { CupDiagram, Steam, TasteMeter } from '@/modules/menu/components/CupArt'
import menuStyles from '@/modules/menu/components/menu.module.css'
import { PicturePicker } from '../Picture'
import { SeasonPicker } from './SeasonPicker'
import { Shelves } from './Shelves'
import { Sheet, faMoney, faNum, useToast } from '../kit'
import kit from '../rooms.module.css'
import { deleteCategoryAction, deleteItemAction, reorderCategoriesAction, reorderItemsAction, saveCategoryAction, saveItemAction } from './actions'
import type { Desk, DeskCategory, DeskItem, DeskShelf } from './data'
import styles from './menudesk.module.css'
import L from './ledger.module.css'

/** the site's own category inks (menu/constants.ts), so the room shows what guests will see */
const INK_HEX: Record<string, string> = Object.fromEntries(INKS.map((i) => [i.value, i.hex]))
const ING = Object.fromEntries(INGREDIENTS.map((i) => [i.value, i])) as Record<string, (typeof INGREDIENTS)[number]>

/** what is still missing from the menu: one tap leaves only those items */
const NEEDS = [
  { k: 'noPic', label: 'بی‌عکس', test: (i: DeskItem) => !i.image },
  { k: 'noWords', label: 'بی‌توضیح', test: (i: DeskItem) => !i.description.trim() },
  { k: 'noPrice', label: 'بی‌قیمت', test: (i: DeskItem) => i.price === null && !i.variants.some((v) => v.price !== null) },
  { k: 'noTaste', label: 'بیرون از نقشه طعم', test: (i: DeskItem) => i.strength === null || i.sweetness === null },
  // these two are counted in the tally at the top, and filter from there
  { k: 'hidden', label: 'پنهان', test: (i: DeskItem) => i.status === 'hidden' },
  { k: 'season', label: 'فصلی', test: (i: DeskItem) => i.seasonal },
] as const
type Need = (typeof NEEDS)[number]['k']
const GAPS = NEEDS.slice(0, 4)

const blank = (category: number): DeskItem => ({
  id: 0,
  slug: '',
  title: '',
  latinName: '',
  description: '',
  category,
  price: null,
  priceNote: '',
  variants: [],
  choices: [],
  ingredients: [],
  image: null,
  strength: null,
  sweetness: null,
  layers: [],
  status: 'available',
  isSpecial: false,
  isRecommended: false,
  isNew: true,
  specialNote: '',
  tags: [],
  sortOrder: 9999,
  seasonal: false,
  seasonStart: '',
  seasonEnd: '',
  seasonLabel: '',
  seasonNote: '',
})

/** The guest's own view of an item, built from whatever is on the desk right now. */
function toVM(d: DeskItem, shelves: DeskShelf[], today: string): MenuItemVM {
  return {
    id: String(d.id),
    slug: d.slug || 'preview',
    title: d.title || 'نام آیتم',
    latinName: d.latinName || undefined,
    description: d.description || undefined,
    price: d.price,
    priceNote: d.priceNote || undefined,
    variants: d.variants.map((v) => ({ label: v.label, price: v.price })),
    choices: shelves
      .filter((s) => d.choices.includes(s.id))
      .map((s) => ({ name: s.name, options: s.options.map((o) => ({ label: o.label, extra: o.extra, out: o.outOn === today })) })),
    ingredients: d.ingredients,
    tags: d.tags as MenuItemVM['tags'],
    status: d.status === 'soldOut' ? 'soldOut' : 'available',
    isSpecial: d.isSpecial,
    isRecommended: d.isRecommended,
    isNew: d.isNew,
    specialNote: d.specialNote || undefined,
    image: d.image ? { src: d.image.src, thumb: d.image.thumb, alt: d.image.alt, width: d.image.width, height: d.image.height } : undefined,
    categorySlug: String(d.category),
    strength: d.strength,
    sweetness: d.sweetness,
    layers: d.layers as MenuItemVM['layers'],
    temp: d.tags.includes('cold') ? 'cold' : d.tags.includes('hot') ? 'hot' : null,
    season: d.seasonal && d.seasonStart && d.seasonEnd ? toSeasonVM(d) : undefined,
  }
}

/** a wide screen keeps the list and the open item side by side; a phone opens the item over the list */
const WIDE = '(min-width: 1024px)'
function useWide() {
  return useSyncExternalStore(
    (cb) => {
      const m = matchMedia(WIDE)
      m.addEventListener('change', cb)
      return () => m.removeEventListener('change', cb)
    },
    () => matchMedia(WIDE).matches,
    () => false,
  )
}

/** a row of chips scrolls sideways under a mouse wheel too (phones swipe it) */
function sideWheel(el: HTMLElement | null) {
  if (!el) return
  el.onwheel = (e) => {
    if (el.scrollWidth <= el.clientWidth || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
    e.preventDefault()
    el.scrollLeft -= e.deltaY
  }
}

const typing = (t: EventTarget | null) => t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))

function priceText(i: DeskItem) {
  if (i.price !== null) return faMoney(i.price)
  const priced = i.variants.filter((v) => v.price !== null)
  if (priced.length) return `از ${faMoney(Math.min(...priced.map((v) => v.price!)))}`
  return null
}

/**
 * «دفتر منو»: the whole menu in one list, category by category, under a search that hears
 * Persian, English and Finglish. What is still missing (a picture, a few words, a price, a
 * place on the taste map) is one tap away.
 * Laid out like «امروز»: on a wide screen the counter's side (the field, the tally, what is
 * missing, the categories) is one column that stays put, and the list beside it takes the
 * rest of the screen, one full line per item. A row opens the item in the list's place
 * (the work table: the form, the guest's card beside it, and «بعدی» through the same list);
 * on a phone it opens over the list.
 * Sold out and today's special live in «امروز»; the numbers live in «قیمت‌ها».
 */
export function MenuDesk({ desk }: { desk: Desk }) {
  const router = useRouter()
  const wide = useWide()
  const [cats, setCats] = useState(desk.categories)
  const [items, setItems] = useState(desk.items)
  const [shelves, setShelves] = useState(desk.shelves)
  const [shelving, setShelving] = useState(false)
  const [catsOpen, setCatsOpen] = useState(false)
  const [catEditing, setCatEditing] = useState<DeskCategory | 'new' | null>(null)
  const [arranging, setArranging] = useState<number | null>(null)
  const [q, setQ] = useState('')
  const [need, setNeed] = useState<Need | null>(null)
  const [open, setOpen] = useState<DeskItem | null>(null)
  const [leaving, setLeaving] = useState<{ to: DeskItem | null } | null>(null)
  const [spy, setSpy] = useState<number | null>(desk.categories[0]?.id ?? null)
  const isOpen = Boolean(open)
  const dirty = useRef(false)
  const searchRef = useRef<HTMLInputElement>(null)
  const aside = useRef<HTMLElement>(null)
  const [, start] = useTransition()
  const toast = useToast()
  const today = tehranDate()
  // after a save the server's copy (real ids for new variants, slugs) replaces the desk's
  useEffect(() => {
    setItems(desk.items)
    setCats(desk.categories)
    setShelves(desk.shelves)
  }, [desk])

  const hay = useMemo(() => new Map(items.map((i) => [i.id, haystack(i.title, i.latinName)])), [items])
  const needle = q.trim()
  const counts = useMemo(() => Object.fromEntries(NEEDS.map((n) => [n.k, items.filter(n.test).length])) as Record<Need, number>, [items])
  const groups = useMemo(() => {
    const test = need ? NEEDS.find((n) => n.k === need)!.test : null
    const score = new Map<number, number>()
    if (needle) for (const i of items) score.set(i.id, matchScore(hay.get(i.id)!, needle))
    const shown = items.filter((i) => (!test || test(i)) && (!needle || score.get(i.id)! > 0))
    return cats
      .map((c) => ({
        c,
        items: shown.filter((i) => i.category === c.id).sort((a, b) => (needle ? score.get(b.id)! - score.get(a.id)! : 0) || a.sortOrder - b.sortOrder),
      }))
      .filter((g) => g.items.length || (!needle && !need))
  }, [items, cats, hay, needle, need])
  const found = groups.reduce((n, g) => n + g.items.length, 0)
  const narrowed = Boolean(needle || need)
  // the list as it stands (search, filter, order): «قبلی» and «بعدی» walk it
  const order = useMemo(() => groups.flatMap((g) => g.items), [groups])
  const at = open ? order.findIndex((i) => i.id === open.id) : -1
  const prev = at > 0 ? order[at - 1] : undefined
  const next = at >= 0 ? order[at + 1] : undefined
  const tally = { on: items.length - counts.hidden, hidden: counts.hidden, season: counts.season }

  /** open another item (or none); unsaved changes ask first */
  const go = useCallback(
    (to: DeskItem | null) => {
      if (dirty.current && open && to?.id !== open.id) return setLeaving({ to })
      setLeaving(null)
      dirty.current = false
      setOpen(to)
    },
    [open],
  )

  // «/» finds, Esc closes the open item
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '/' && !typing(e.target) && !document.querySelector('dialog[open]')) {
        e.preventDefault()
        searchRef.current?.focus()
      } else if (e.key === 'Escape' && open && !document.querySelector('dialog[open]')) {
        go(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, go])

  // the category chip follows the list as it scrolls
  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const heads = document.querySelectorAll<HTMLElement>('[data-cat-head]')
        let cur: number | null = null
        heads.forEach((h) => {
          if (h.getBoundingClientRect().top < 200) cur = Number(h.dataset.catHead)
        })
        if (cur === null && heads[0]) cur = Number(heads[0].dataset.catHead)
        setSpy(cur)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => (window.removeEventListener('scroll', onScroll), cancelAnimationFrame(raf))
  }, [groups])

  // wide: the open item fills the screen below wherever its column starts, so its save bar is always in view
  useEffect(() => {
    const el = aside.current
    if (!el) return
    if (!wide) return void (el.style.height = '')
    let raf = 0
    const fit = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => (el.style.height = `${Math.round(innerHeight - Math.max(el.getBoundingClientRect().top, 12) - 12)}px`))
    }
    fit()
    addEventListener('scroll', fit, { passive: true })
    addEventListener('resize', fit)
    return () => (removeEventListener('scroll', fit), removeEventListener('resize', fit), cancelAnimationFrame(raf))
  }, [wide, isOpen])

  // wide: the work table takes the list's place at the top; closing it puts you back where you were in the list
  const listY = useRef(0)
  useEffect(() => {
    if (!wide) return
    if (isOpen) {
      listY.current = scrollY
      scrollTo({ top: 0 })
    } else if (listY.current) {
      const y = listY.current
      listY.current = 0
      requestAnimationFrame(() => scrollTo({ top: y }))
    }
  }, [wide, isOpen])

  // the chip (phones) or the side's line (wide) of the category in view stays in sight
  useEffect(() => {
    document.querySelector<HTMLElement>(wide ? `[data-cat-side="${spy}"]` : `[data-cat-chip="${spy}"]`)?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [spy, wide])

  function jump(id: number) {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }

  function moveItem(id: number, dir: -1 | 1) {
    const item = items.find((x) => x.id === id)
    if (!item) return
    const list = items.filter((x) => x.category === item.category).sort((a, b) => a.sortOrder - b.sortOrder)
    const i = list.findIndex((x) => x.id === id)
    const j = i + dir
    if (j < 0 || j >= list.length) return
    ;[list[i], list[j]] = [list[j]!, list[i]!]
    const order = new Map(list.map((x, n) => [x.id, (n + 1) * 10]))
    setItems((all) => all.map((x) => (order.has(x.id) ? { ...x, sortOrder: order.get(x.id)! } : x)))
    start(async () => {
      const r = await reorderItemsAction(list.map((x) => x.id))
      if (!r.ok) toast.fail(r.error)
    })
  }
  function moveCat(id: number, dir: -1 | 1) {
    const list = [...cats]
    const i = list.findIndex((x) => x.id === id)
    const j = i + dir
    if (j < 0 || j >= list.length) return
    ;[list[i], list[j]] = [list[j]!, list[i]!]
    setCats(list)
    start(async () => {
      const r = await reorderCategoriesAction(list.map((x) => x.id))
      if (!r.ok) toast.fail(r.error)
    })
  }

  const newItem = () => go(blank(spy ?? cats[0]?.id ?? 0))

  /** a category from the side: back to the list (unsaved changes ask first), at that category */
  function toCat(id: number) {
    if (!open) return jump(id)
    if (dirty.current) return go(null)
    listY.current = 0
    go(null)
    requestAnimationFrame(() => requestAnimationFrame(() => jump(id)))
  }
  const narrowName = needle ? `«${needle}»` : need ? NEEDS.find((n) => n.k === need)!.label : ''

  return (
    <div className={L.room} data-open={open ? '' : undefined}>
      {/* the counter's side, as in «امروز». Phones: its parts join the page in their own order (see
          the CSS); wide screens: one column that stays put while the list beside it scrolls */}
      <div className={L.side}>
        <div className={L.tools}>
          <div className={L.findRow}>
            <label className={L.search}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="m16 16 4.5 4.5" />
              </svg>
              <span className="sr-only">جستجو در همه منو</span>
              <input
                ref={searchRef}
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && needle) {
                    const first = groups.find((g) => g.items.length)?.items[0]
                    if (first) (e.preventDefault(), go(first))
                  } else if (e.key === 'Escape' && q) {
                    e.stopPropagation()
                    setQ('')
                  }
                }}
                placeholder="جستجو: لته، cake، chai…"
                enterKeyHint="go"
                autoComplete="off"
              />
              {q ? (
                <button type="button" className={L.clear} onClick={() => (setQ(''), searchRef.current?.focus())} aria-label="پاک کردن جستجو">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                    <path d="M7 7l10 10M17 7 7 17" />
                  </svg>
                </button>
              ) : (
                <kbd className={L.slash} aria-hidden="true">
                  /
                </kbd>
              )}
            </label>
          </div>
          <div className={L.chips} role="group" aria-label="دسته‌ها" ref={sideWheel}>
            {cats.map((c) => (
              <button key={c.id} type="button" className={L.chip} data-cat-chip={c.id} aria-pressed={spy === c.id} onClick={() => jump(c.id)} data-hidden={!c.visible || undefined}>
                {c.title}
              </button>
            ))}
            <button type="button" className={`${L.chip} ${L.chipTool}`} aria-haspopup="dialog" onClick={() => setCatsOpen(true)}>
              دسته‌ها
            </button>
            <button type="button" className={`${L.chip} ${L.chipTool}`} aria-haspopup="dialog" onClick={() => setShelving(true)}>
              قفسه انتخاب‌ها
            </button>
          </div>
          <div className={L.chips} role="group" aria-label="کارهای مانده" ref={sideWheel}>
            {GAPS.filter((n) => counts[n.k] > 0 || need === n.k).map((n) => (
              <button key={n.k} type="button" className={L.chip} data-need aria-pressed={need === n.k} onClick={() => setNeed((cur) => (cur === n.k ? null : n.k))}>
                {n.label}
                <i>{faNum(counts[n.k])}</i>
              </button>
            ))}
          </div>
        </div>

        {/* the menu at a glance; each count is also a filter */}
        <div className={L.tally} role="group" aria-label="منو در یک نگاه">
          <button type="button" onClick={() => setNeed(null)} aria-label={`${faNum(tally.on)} روی منو؛ همه منو را نشان بده`}>
            <b>{faNum(tally.on)}</b> روی منو
          </button>
          <button type="button" aria-pressed={need === 'hidden'} onClick={() => setNeed((cur) => (cur === 'hidden' ? null : 'hidden'))}>
            <b>{faNum(tally.hidden)}</b> پنهان
          </button>
          <button type="button" aria-pressed={need === 'season'} onClick={() => setNeed((cur) => (cur === 'season' ? null : 'season'))}>
            <b>{faNum(tally.season)}</b> فصلی
          </button>
        </div>

        {/* wide screens: what is missing, then where you are */}
        <section className={L.box} aria-labelledby="gaps-title">
          <h2 id="gaps-title" className={L.boxTitle}>
            کارهای مانده
          </h2>
          {GAPS.some((n) => counts[n.k] > 0 || need === n.k) ? (
            <div className={L.lines}>
              {GAPS.filter((n) => counts[n.k] > 0 || need === n.k).map((n) => (
                <button key={n.k} type="button" className={L.line} data-need aria-pressed={need === n.k} onClick={() => setNeed((cur) => (cur === n.k ? null : n.k))}>
                  <span className={L.lineName}>{n.label}</span>
                  <i>{faNum(counts[n.k])}</i>
                </button>
              ))}
            </div>
          ) : (
            <p className={L.boxNone}>هر آیتم عکس، توضیح، قیمت و جایی روی نقشه طعم دارد.</p>
          )}
        </section>

        {open && narrowed ? (
          <nav className={L.box} aria-labelledby="walk-title">
            <h2 id="walk-title" className={L.boxTitle}>
              {narrowName}
              <small>{at >= 0 ? `${faNum(at + 1)} از ${faNum(order.length)}` : `${faNum(order.length)} آیتم`}</small>
            </h2>
            <div className={L.lines}>
              {order.map((i) => (
                <button key={i.id} type="button" className={L.line} aria-current={open.id === i.id || undefined} onClick={() => go(i)}>
                  <span className={L.lineName}>{i.title}</span>
                </button>
              ))}
            </div>
          </nav>
        ) : (
          <nav className={L.box} aria-labelledby="cats-title">
            <h2 id="cats-title" className={L.boxTitle}>
              دسته‌ها
            </h2>
            <div className={L.lines}>
              {cats.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={L.line}
                  data-cat-side={c.id}
                  data-hidden={!c.visible || undefined}
                  aria-current={(!open && spy === c.id) || undefined}
                  style={{ '--ink': INK_HEX[c.ink] ?? INK_HEX.clay } as React.CSSProperties}
                  onClick={() => toCat(c.id)}
                >
                  <span className={L.ink} aria-hidden="true" />
                  <span className={L.lineName}>{c.title}</span>
                  <i>{faNum(items.filter((i) => i.category === c.id).length)}</i>
                </button>
              ))}
            </div>
          </nav>
        )}

        {cats.length > 0 && (
          <div className={L.sideKeys}>
            <button type="button" className={L.newWide} onClick={newItem}>
              + آیتم تازه
            </button>
            <button type="button" className={L.sideKey} aria-haspopup="dialog" onClick={() => setCatsOpen(true)}>
              دسته‌ها
            </button>
            <button type="button" className={L.sideKey} aria-haspopup="dialog" onClick={() => setShelving(true)}>
              قفسه انتخاب‌ها
            </button>
          </div>
        )}
        <p className={L.keys}>
          <kbd>/</kbd> جستجو <kbd>Enter</kbd> باز کردن اولی <kbd>Esc</kbd> بستن <kbd>Ctrl S</kbd> ذخیره
        </p>
      </div>

      <section className={L.listCol} aria-label="همه منو">
        {narrowed && (
          <p className={L.found} aria-live="polite">
            {found ? `${faNum(found)} آیتم` : needle ? `چیزی به اسم «${needle}» روی منو نیست.` : 'همه کامل است.'}
            {narrowed && (
              <button type="button" className={L.reset} onClick={() => (setQ(''), setNeed(null))}>
                همه منو
              </button>
            )}
          </p>
        )}

        {found > 0 && (
          <div className={L.colHead} aria-hidden="true">
            <span>نام</span>
            <span>روی کارت</span>
            <span>کامل بودن</span>
            <span>قیمت</span>
          </div>
        )}

        {groups.map(({ c, items: list }) => (
          <section key={c.id} className={L.group} aria-labelledby={`cat-${c.id}`} style={{ '--ink': INK_HEX[c.ink] ?? INK_HEX.clay } as React.CSSProperties}>
            <header className={L.groupHead}>
              <h2 id={`cat-${c.id}`} data-cat-head={c.id} className={L.groupName}>
                {c.title}
              </h2>
              <span className={L.groupMeta}>
                {!c.visible ? 'پنهان از مهمان‌ها' : `${c.meal && c.meal !== 'always' ? `${MEALS.find((m) => m.value === c.meal)?.label} • ` : ''}${faNum(items.filter((i) => i.category === c.id).length)} آیتم`}
              </span>
              {!narrowed && list.length > 1 && (
                <button type="button" className={L.groupKey} aria-pressed={arranging === c.id} onClick={() => setArranging((a) => (a === c.id ? null : c.id))}>
                  {arranging === c.id ? 'تمام' : 'چیدن'}
                </button>
              )}
              <button type="button" className={L.groupKey} onClick={() => setCatEditing(c)} aria-label={`ویرایش دسته «${c.title}»`}>
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 20h4L19 9l-4-4L4 16v4Z" />
                  <path d="m13.5 6.5 4 4" />
                </svg>
              </button>
            </header>
            <ul className={L.rows}>
              {list.map((i, n) => (
                <Row
                  key={i.id}
                  i={i}
                  emblem={c.emblem as EmblemKey}
                  here={open?.id === i.id}
                  today={today}
                  canPrices={desk.canPrices}
                  arranging={arranging === c.id && !narrowed}
                  first={n === 0}
                  last={n === list.length - 1}
                  onOpen={() => go(i)}
                  onMove={(dir) => moveItem(i.id, dir)}
                />
              ))}
              {!narrowed && (
                <li>
                  <button type="button" className={L.addRow} onClick={() => go(blank(c.id))}>
                    <span aria-hidden="true">+</span> آیتم تازه در «{c.title}»
                  </button>
                </li>
              )}
            </ul>
          </section>
        ))}
        {!cats.length && (
          <div className={L.emptyList}>
            <p>منو هنوز دسته‌ای ندارد. اول یک دسته بساز، مثل «قهوه داغ».</p>
            <button type="button" className={kit.btnCream} onClick={() => setCatEditing('new')}>
              + دسته تازه
            </button>
          </div>
        )}
      </section>

      {cats.length > 0 && (
        <button type="button" className={L.fab} onClick={newItem} aria-label="آیتم تازه">
          <span aria-hidden="true">+</span> آیتم
        </button>
      )}

      <aside className={L.editCol} aria-label="آیتم باز" ref={aside}>
        {open ? (
          <ItemPanel
            key={open.id || 'new'}
            item={open}
            wide={wide}
            categories={cats}
            shelves={shelves}
            canPrices={desk.canPrices}
            showPrices={desk.showPrices}
            leaving={Boolean(leaving)}
            onDirty={(v) => (dirty.current = v)}
            onShelves={() => setShelving(true)}
            onClose={() => go(null)}
            onStay={() => setLeaving(null)}
            onDiscard={() => {
              dirty.current = false
              setOpen(leaving?.to ?? null)
              setLeaving(null)
            }}
            place={at >= 0 && order.length > 1 ? `${faNum(at + 1)} از ${faNum(order.length)}` : ''}
            onPrev={prev && (() => go(prev))}
            onNext={next && (() => go(next))}
            onSaved={(saved, isNew, andNext) => {
              dirty.current = false
              setItems((all) => (isNew ? [...all, saved] : all.map((x) => (x.id === saved.id ? saved : x))))
              toast.say(isNew ? `«${saved.title}» به منو اضافه شد.` : `«${saved.title}» ذخیره شد؛ منوی مهمان‌ها همین حالا عوض شد.`)
              // «ذخیره و بعدی» walks on from where the item stood, even if the save took it off this list
              setOpen(leaving ? leaving.to : andNext && next ? next : wide ? saved : null)
              setLeaving(null)
              router.refresh()
            }}
            onDeleted={(id, title) => {
              dirty.current = false
              setItems((all) => all.filter((x) => x.id !== id))
              setOpen(null)
              setLeaving(null)
              toast.say(`«${title}» از منو حذف شد.`)
            }}
            onError={toast.fail}
          />
        ) : null}
      </aside>

      <CategoriesSheet
        open={catsOpen}
        cats={cats}
        items={items}
        onClose={() => setCatsOpen(false)}
        onMove={moveCat}
        onEdit={(c) => (setCatsOpen(false), setCatEditing(c))}
      />
      <Shelves
        open={shelving}
        shelves={shelves}
        canPrices={desk.canPrices}
        onClose={() => setShelving(false)}
        onChange={(next) => {
          setShelves(next)
          // a shelf taken away leaves every drink that had it
          setItems((all) => all.map((i) => ({ ...i, choices: i.choices.filter((id) => next.some((s) => s.id === id)) })))
          router.refresh()
        }}
        onSay={toast.say}
        onError={toast.fail}
      />
      <CategoryEditor
        category={catEditing}
        count={catEditing && catEditing !== 'new' ? items.filter((i) => i.category === catEditing.id).length : 0}
        onClose={() => setCatEditing(null)}
        onSaved={(c, isNew) => {
          // a meal's hours are shared: the other categories of the same meal take them too
          setCats((all) =>
            (isNew ? [...all, c] : all.map((x) => (x.id === c.id ? c : x))).map((x) => (c.meal !== 'always' && x.meal === c.meal && x.id !== c.id ? { ...x, servedFrom: c.servedFrom, servedTo: c.servedTo } : x)),
          )
          setCatEditing(null)
          toast.say(isNew ? `دسته «${c.title}» ساخته شد.` : `دسته «${c.title}» ذخیره شد.`)
          if (isNew) requestAnimationFrame(() => jump(c.id))
        }}
        onDeleted={(id, title) => {
          setCats((all) => all.filter((x) => x.id !== id))
          setCatEditing(null)
          toast.say(`دسته «${title}» حذف شد.`)
        }}
        onError={toast.fail}
      />
      {toast.view}
    </div>
  )
}

/* ------------------------------------------------------------------ one row of the list */

function Row({
  i,
  emblem,
  here,
  today,
  canPrices,
  arranging,
  first,
  last,
  onOpen,
  onMove,
}: {
  i: DeskItem
  emblem: EmblemKey
  here: boolean
  today: string
  canPrices: boolean
  arranging: boolean
  first: boolean
  last: boolean
  onOpen: () => void
  onMove: (dir: -1 | 1) => void
}) {
  const phase = i.seasonal && i.seasonStart && i.seasonEnd ? seasonPhase(i, today) : null
  const flags = [
    i.status === 'hidden' && { k: 'hidden', t: 'پنهان' },
    i.status === 'soldOut' && { k: 'out', t: 'امروز تمام' },
    i.isSpecial && { k: 'special', t: 'ویژه امروز' },
    i.isRecommended && { k: 'pick', t: 'پیشنهاد باریستا' },
    i.isNew && { k: 'new', t: 'تازه' },
    phase && {
      k: 'season',
      t: `${(i.seasonLabel || seasonAutoLabel(i.seasonStart, i.seasonEnd)).replace(/^فقط /, '')}${phase === 'soon' ? '، به‌زودی' : phase === 'over' ? '، تمام شد' : ''}`,
    },
  ].filter(Boolean) as { k: string; t: string }[]
  const price = priceText(i)
  const flagList = flags.length > 0 && (
    <span className={L.flags}>
      {flags.map((f) => (
        <em key={f.k} data-k={f.k}>
          {f.t}
        </em>
      ))}
    </span>
  )
  // how complete the guest's card is: a picture, a few words, a place on the taste map
  const has = [
    { k: 'pic', t: 'عکس', ok: Boolean(i.image) },
    { k: 'words', t: 'متن', ok: Boolean(i.description.trim()) },
    { k: 'taste', t: 'طعم', ok: i.strength !== null && i.sweetness !== null },
  ]
  return (
    <li className={L.row} data-here={here || undefined} data-dim={i.status === 'hidden' || undefined}>
      <button type="button" className={L.rowMain} onClick={onOpen} aria-current={here || undefined}>
        <span className={L.thumb} data-pic={i.image ? '' : undefined}>
          {i.image ? <img src={i.image.thumb} alt="" loading="lazy" /> : <Emblem name={emblem} size={26} />}
        </span>
        {/* narrow: the flags under the name, or the Latin name when there are none; wide: each in its column */}
        <span className={L.name}>
          <b>{i.title}</b>
          {i.latinName && (
            <span className={L.latin} dir="ltr" data-has-flags={flagList ? '' : undefined}>
              {i.latinName}
            </span>
          )}
          {flagList && <span className={L.flagsIn}>{flagList}</span>}
        </span>
        <span className={L.flagsCol}>{flagList}</span>
        <span className={L.has}>
          {has.map((h) => (
            <i key={h.k} data-miss={h.ok ? undefined : ''} aria-hidden="true">
              {h.t}
            </i>
          ))}
          {has.some((h) => !h.ok) && (
            <span className="sr-only">
              ، کم دارد: {has.filter((h) => !h.ok).map((h) => h.t).join('، ')}
            </span>
          )}
        </span>
      </button>
      {arranging ? (
        <span className={L.move}>
          <button type="button" onClick={() => onMove(-1)} disabled={first} aria-label={`«${i.title}» یک خانه بالاتر`}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m6 14 6-6 6 6" />
            </svg>
          </button>
          <button type="button" onClick={() => onMove(1)} disabled={last} aria-label={`«${i.title}» یک خانه پایین‌تر`}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m6 10 6 6 6-6" />
            </svg>
          </button>
        </span>
      ) : canPrices ? (
        <Link href={`/counter/prices?item=${i.id}`} className={L.price} data-none={price ? undefined : ''} aria-label={`قیمت «${i.title}»: ${price ?? 'بی‌قیمت'}؛ عوض کردن در «قیمت‌ها»`}>
          {price ?? 'بی‌قیمت'}
        </Link>
      ) : (
        <span className={L.price} data-none={price ? undefined : ''}>
          {price ?? 'بی‌قیمت'}
        </span>
      )}
    </li>
  )
}

/* ------------------------------------------------------------------ the open item: one page, no tabs */

const SECTIONS = [
  { id: 'words', label: 'نام و توضیح' },
  { id: 'price', label: 'قیمت و انتخاب‌ها' },
  { id: 'card', label: 'روی کارت' },
  { id: 'picture', label: 'تصویر' },
  { id: 'taste', label: 'طعم و فنجان' },
  { id: 'season', label: 'فصلی' },
] as const
type Section = (typeof SECTIONS)[number]['id']

function ItemPanel({
  item,
  wide,
  categories,
  shelves,
  canPrices,
  showPrices,
  leaving,
  place,
  onPrev,
  onNext,
  onDirty,
  onShelves,
  onClose,
  onStay,
  onDiscard,
  onSaved,
  onDeleted,
  onError,
}: {
  item: DeskItem
  wide: boolean
  categories: DeskCategory[]
  shelves: DeskShelf[]
  canPrices: boolean
  showPrices: boolean
  leaving: boolean
  /** where the item stands in the list as it is filtered, «۲ از ۱۶» */
  place: string
  onPrev?: () => void
  onNext?: () => void
  onDirty: (v: boolean) => void
  onShelves: () => void
  onClose: () => void
  onStay: () => void
  onDiscard: () => void
  onSaved: (i: DeskItem, isNew: boolean, andNext: boolean) => void
  onDeleted: (id: number, title: string) => void
  onError: (t: string) => void
}) {
  const [d, setD] = useState<DeskItem>(item)
  const [base, setBase] = useState<DeskItem>(item)
  if (item !== base) {
    setBase(item)
    setD(item)
  }
  const [peek, setPeek] = useState(false)
  const [sure, setSure] = useState(false)
  const [at, setAt] = useState<Section>('words')
  const [busy, start] = useTransition()
  const body = useRef<HTMLDivElement>(null)
  const titleId = useId()
  const isNew = item.id === 0
  const set = <K extends keyof DeskItem>(k: K, v: DeskItem[K]) => setD((x) => ({ ...x, [k]: v }))
  const category = categories.find((c) => c.id === d.category)
  const changed = (Object.keys(d) as (keyof DeskItem)[]).filter((k) => JSON.stringify(d[k]) !== JSON.stringify(item[k])).length
  const dirty = isNew ? Boolean(d.title.trim()) || changed > 0 : changed > 0
  useEffect(() => {
    onDirty(dirty)
  }, [dirty, onDirty])

  // on a phone the item covers the list: the page underneath stays still
  useEffect(() => {
    if (wide) return
    const html = document.documentElement
    const was = html.style.overflow
    html.style.overflow = 'hidden'
    return () => {
      html.style.overflow = was
    }
  }, [wide])

  const save = useCallback((andNext = false) => {
    if (busy || !d.title.trim()) return
    start(async () => {
      const r = await saveItemAction(isNew ? null : d.id, {
        title: d.title,
        latinName: d.latinName,
        description: d.description,
        category: d.category,
        price: d.price,
        priceNote: d.priceNote,
        variants: d.variants.map((v) => ({ id: v.id, label: v.label, price: v.price })),
        choices: d.choices.filter((id) => shelves.some((s) => s.id === id)),
        ingredients: d.ingredients,
        image: d.image?.id ?? null,
        strength: d.strength,
        sweetness: d.sweetness,
        layers: d.layers as { ingredient: Ingredient; share: number }[],
        status: d.status,
        isSpecial: d.isSpecial,
        isRecommended: d.isRecommended,
        isNew: d.isNew,
        specialNote: d.specialNote,
        tags: d.tags as never,
        seasonal: d.seasonal,
        seasonStart: d.seasonStart,
        seasonEnd: d.seasonEnd,
        seasonLabel: d.seasonLabel,
        seasonNote: d.seasonNote,
      })
      if (!r.ok) return onError(r.error)
      onSaved({ ...d, id: r.id }, isNew, andNext)
    })
  }, [busy, d, isNew, shelves, onError, onSaved])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault()
        if (dirty) save()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [dirty, save])

  function remove() {
    start(async () => {
      const r = await deleteItemAction(d.id)
      if (!r.ok) return onError(r.error)
      onDeleted(d.id, d.title)
    })
  }

  function goTo(id: Section) {
    setPeek(false)
    setAt(id)
    const el = body.current?.querySelector<HTMLElement>(`[data-sec="${id}"]`)
    if (el && body.current) body.current.scrollTo({ top: el.offsetTop - 8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  function onScroll() {
    const b = body.current
    if (!b) return
    let cur: Section = 'words'
    b.querySelectorAll<HTMLElement>('[data-sec]').forEach((s) => {
      if (s.offsetTop - b.scrollTop < 80) cur = s.dataset.sec as Section
    })
    if (b.scrollTop + b.clientHeight >= b.scrollHeight - 4) cur = 'season'
    setAt(cur)
  }

  const missing: Partial<Record<Section, boolean>> = {
    words: !d.description.trim(),
    picture: !d.image,
    taste: d.strength === null || d.sweetness === null,
  }
  const vm = toVM(d, shelves, tehranDate())
  const price = priceText(d)
  const lockedPrices = !isNew

  const preview = category && (
    <div className={styles.preview}>
      <p className={styles.previewLabel}>مهمان این را می‌بیند</p>
      <div className={rowStyles.sheet} style={{ maxWidth: 380, marginInline: 'auto', marginBlockStart: 0 }}>
        <ul className={rowStyles.list}>
          <ItemRow item={vm} emblem={category.emblem as EmblemKey} showPrices={showPrices} onOpen={() => undefined} onAdd={() => undefined} />
        </ul>
      </div>
      <div className={styles.miniStage}>
        <div className={menuStyles.stage} data-temp={vm.temp ?? undefined} style={{ borderRadius: 22 }}>
          <div className={menuStyles.stageArt}>
            {vm.temp === 'hot' && <Steam />}
            {vm.image ? <img src={vm.image.src} alt="" className={menuStyles.stageImg} /> : <span className={menuStyles.stageEmblem}>{<Emblem name={category.emblem as EmblemKey} size={110} />}</span>}
          </div>
          {vm.isSpecial && <span className={`rubber ${menuStyles.stageRubber}`}>ویژه امروز</span>}
        </div>
        <div className={styles.miniText}>
          <h3 className={styles.miniTitle}>{vm.title}</h3>
          {vm.latinName && <p className={styles.miniLatin}>{vm.latinName}</p>}
          {vm.specialNote && (vm.isSpecial || vm.isRecommended) && <p className={styles.miniNote}>«{vm.specialNote}»</p>}
          {vm.description && <p className={styles.miniDesc}>{vm.description}</p>}
          <TasteMeter strength={vm.strength} sweetness={vm.sweetness} />
          {vm.layers.length > 0 && <CupDiagram layers={vm.layers} />}
        </div>
      </div>
    </div>
  )

  return (
    <div className={L.panel} role={wide ? 'region' : 'dialog'} aria-modal={wide ? undefined : true} aria-labelledby={titleId}>
      <header className={L.panelTop}>
        <button type="button" className={L.close} onClick={onClose} aria-label="بستن">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M7 7l10 10M17 7 7 17" />
          </svg>
        </button>
        <span className={L.panelThumb} style={{ '--ink': INK_HEX[category?.ink ?? 'clay'] } as React.CSSProperties}>
          {d.image ? <img src={d.image.thumb} alt="" /> : <Emblem name={(category?.emblem ?? 'cup') as EmblemKey} size={26} />}
        </span>
        <span className={L.panelName}>
          <b id={titleId}>{isNew ? d.title || 'آیتم تازه' : d.title || item.title}</b>
          <small>
            {category?.title}
            {price && ` • ${price} تومان`}
          </small>
        </span>
        {(onPrev || onNext) && (
          <span className={L.walk}>
            {place && <small>{place}</small>}
            <button type="button" onClick={onPrev} disabled={!onPrev} aria-label="آیتم قبلی">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m9 6 6 6-6 6" />
              </svg>
            </button>
            <button type="button" onClick={onNext} disabled={!onNext} aria-label="آیتم بعدی">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m15 6-6 6 6 6" />
              </svg>
            </button>
          </span>
        )}
      </header>

      <div className={L.seg} role="radiogroup" aria-label="روی منوی مهمان‌ها">
        <button type="button" role="radio" aria-checked={d.status !== 'hidden'} onClick={() => set('status', d.status === 'hidden' ? 'available' : d.status)}>
          روی منو
        </button>
        <button type="button" role="radio" aria-checked={d.status === 'hidden'} onClick={() => set('status', 'hidden')}>
          پنهان
        </button>
      </div>
      {d.status === 'soldOut' && (
        <p className={L.note}>
          امروز «تمام شد» خورده؛ فردا صبح خودش برمی‌گردد یا از <Link href="/counter/today">امروز</Link> برش گردان.
        </p>
      )}

      <nav className={L.jump} aria-label="بخش‌های آیتم">
        {SECTIONS.map((s) => (
          <button key={s.id} type="button" aria-current={at === s.id || undefined} data-miss={missing[s.id] || undefined} onClick={() => goTo(s.id)}>
            {s.label}
          </button>
        ))}
      </nav>

      <div className={L.panelMid}>
        <div className={L.body} ref={body} onScroll={onScroll} data-peek={peek || undefined}>
          <section data-sec="words" className={L.sec} aria-label="نام و توضیح">
            <label className={kit.field}>
              <span className={kit.label}>نام</span>
              <input className={kit.input} value={d.title} maxLength={80} onChange={(e) => set('title', e.target.value)} placeholder="مثلاً لته زعفرانی" autoFocus={isNew} />
            </label>
            <label className={kit.field}>
              <span className={kit.label}>نام لاتین (اختیاری)</span>
              <input className={kit.input} dir="ltr" value={d.latinName} maxLength={80} onChange={(e) => set('latinName', e.target.value)} placeholder="Saffron Latte" />
            </label>
            <label className={kit.field}>
              <span className={kit.label}>توضیح</span>
              <textarea className={kit.textarea} value={d.description} maxLength={400} onChange={(e) => set('description', e.target.value)} placeholder="چند کلمه که مهمان را وسوسه کند." />
              <span className={kit.counter}>{faNum(d.description.length)} / ۴۰۰</span>
            </label>
            <label className={kit.field}>
              <span className={kit.label}>دسته</span>
              <select className={kit.select} value={d.category} onChange={(e) => set('category', Number(e.target.value))}>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </label>
            <div className={kit.field}>
              <span className={kit.label}>ترکیبات</span>
              <Words values={d.ingredients} onChange={(v) => set('ingredients', v)} placeholder="مثلاً شیر، زعفران، اسپرسو" />
            </div>
          </section>

          <section data-sec="price" className={L.sec} aria-label="قیمت و انتخاب‌ها">
            <h3 className={L.secName}>قیمت و انتخاب‌ها</h3>
            {lockedPrices ? (
              <div className={L.priceBox}>
                <span>
                  قیمت <b>{price ? `${price} تومان` : 'هنوز ندارد'}</b>
                </span>
                {canPrices ? <Link href={`/counter/prices?item=${d.id}`}>عوض کردن در «قیمت‌ها»</Link> : <small>با کلید «قیمت‌ها» عوض می‌شود</small>}
              </div>
            ) : (
              <label className={kit.field}>
                <span className={kit.label}>قیمت (تومان)</span>
                <MoneyInput value={d.price} onChange={(v) => set('price', v)} />
                <span className={kit.hint}>بعد از ساختن، قیمت در اتاق «قیمت‌ها» عوض می‌شود.</span>
              </label>
            )}
            <label className={kit.field}>
              <span className={kit.label}>یادداشت قیمت (اختیاری)</span>
              <input className={kit.input} value={d.priceNote} maxLength={60} onChange={(e) => set('priceNote', e.target.value)} placeholder="مثلاً هر برش" />
            </label>
            <div className={kit.field}>
              <span className={kit.label}>نسخه‌ها (مثل کلاسیک / سودا؛ هر کدام با قیمت خودش)</span>
              <ul className={styles.variantList}>
                {d.variants.map((v, n) => (
                  <li key={v.id}>
                    <input className={kit.input} value={v.label} maxLength={40} aria-label="نام نسخه" onChange={(e) => set('variants', d.variants.map((x, k) => (k === n ? { ...x, label: e.target.value } : x)))} placeholder="نام نسخه" />
                    {lockedPrices ? (
                      <span className={L.variantPrice}>{v.price === null ? 'مثل پایه' : faMoney(v.price)}</span>
                    ) : (
                      <MoneyInput value={v.price} placeholder="مثل پایه" onChange={(p) => set('variants', d.variants.map((x, k) => (k === n ? { ...x, price: p } : x)))} />
                    )}
                    <button type="button" className={styles.x} onClick={() => set('variants', d.variants.filter((_, k) => k !== n))} aria-label={`حذف نسخه ${v.label}`}>
                      ×
                    </button>
                  </li>
                ))}
              </ul>
              {d.variants.length < 8 && (
                <button type="button" className={`${kit.btnGhost} ${L.small}`} onClick={() => set('variants', [...d.variants, { id: `new-${Date.now()}`, label: '', price: null }])}>
                  + نسخه
                </button>
              )}
              {lockedPrices && d.variants.some((v) => v.id.startsWith('new')) && <span className={kit.hint}>قیمت نسخه تازه را بعد از ذخیره در «قیمت‌ها» بزن؛ تا آن موقع مثل پایه است.</span>}
            </div>
            <div className={kit.field}>
              <span className={kit.label}>انتخاب‌ها از قفسه (مهمان کنار دکمه + انتخاب می‌کند)</span>
              <div className={styles.tagRow}>
                {shelves.map((s) => {
                  const on = d.choices.includes(s.id)
                  return (
                    <button key={s.id} type="button" className={styles.tagChip} aria-pressed={on} onClick={() => set('choices', on ? d.choices.filter((x) => x !== s.id) : [...d.choices, s.id])}>
                      {s.name}
                    </button>
                  )
                })}
                <button type="button" className={`${kit.btnGhost} ${L.small}`} onClick={onShelves}>
                  {shelves.length ? 'چیدن قفسه' : '+ ساختن قفسه'}
                </button>
              </div>
            </div>
          </section>

          <section data-sec="card" className={L.sec} aria-label="روی کارت">
            <h3 className={L.secName}>روی کارت</h3>
            <Toggle on={d.isRecommended} onChange={(v) => set('isRecommended', v)} label="پیشنهاد باریستا" hint="در «پیشنهاد این ساعت» و صفحه اول بالاتر می‌آید" />
            <Toggle on={d.isNew} onChange={(v) => set('isNew', v)} label="تازه" hint="برچسب «تازه» روی کارت" />
            {d.isSpecial && <p className={L.note}>امروز «ویژه» است؛ ویژه‌ها در اتاق «امروز» زده و برداشته می‌شوند.</p>}
            {(d.isSpecial || d.isRecommended) && (
              <label className={kit.field}>
                <span className={kit.label}>یک جمله کوتاه زیر نامش</span>
                <input className={kit.input} value={d.specialNote} maxLength={90} onChange={(e) => set('specialNote', e.target.value)} placeholder="مثلاً با دانه تازه اتیوپی" />
              </label>
            )}
            <div className={kit.field}>
              <span className={kit.label}>برچسب‌ها</span>
              <div className={styles.tagRow}>
                {DIET_TAGS.map((t) => {
                  const on = d.tags.includes(t.value)
                  return (
                    <button key={t.value} type="button" className={styles.tagChip} aria-pressed={on} onClick={() => set('tags', on ? d.tags.filter((x) => x !== t.value) : [...d.tags, t.value])}>
                      {t.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </section>

          <section data-sec="picture" className={L.sec} aria-label="تصویر">
            <h3 className={L.secName}>تصویر</h3>
            <PicturePicker image={d.image} onChange={(img) => set('image', img)} alt={d.title} hint="بهترین نتیجه: نقاشی یا عکس تکی نوشیدنی روی پس‌زمینه شفاف (PNG یا WebP)." />
          </section>

          <section data-sec="taste" className={L.sec} aria-label="طعم و فنجان">
            <h3 className={L.secName}>طعم و فنجان</h3>
            <Slider label="قدرت" low="ملایم" high="پرقدرت" value={d.strength} onChange={(v) => set('strength', v)} />
            <Slider label="شیرینی" low="تلخ" high="شیرین" value={d.sweetness} onChange={(v) => set('sweetness', v)} />
            <p className={kit.hint}>این دو عدد جای این نوشیدنی را روی «نقشه طعم» منو مشخص می‌کنند.</p>
            <LayerDesigner layers={d.layers} onChange={(v) => set('layers', v)} />
          </section>

          <section data-sec="season" className={L.sec} aria-label="فصلی">
            <h3 className={L.secName}>فصلی</h3>
            <SeasonPicker d={d} onChange={(patch) => setD((x) => ({ ...x, ...patch }))} />
          </section>

          {!isNew && (
            <div className={L.danger}>
              {sure ? (
                <>
                  <span>«{item.title}» برای همیشه از منو برداشته شود؟</span>
                  <button type="button" className={kit.btnDanger} onClick={remove} disabled={busy}>
                    بله، حذف شود
                  </button>
                  <button type="button" className={`${kit.btnGhost} ${L.small}`} onClick={() => setSure(false)}>
                    نه
                  </button>
                </>
              ) : (
                <button type="button" className={L.quiet} onClick={() => setSure(true)}>
                  حذف این آیتم از منو
                </button>
              )}
            </div>
          )}
        </div>
        <div className={L.previewCol} data-peek={peek || undefined}>
          {preview}
        </div>
      </div>

      <footer className={L.saveBar}>
        {leaving ? (
          <>
            <span className={L.saveState} data-warn="">
              تغییرهای این آیتم ذخیره نشده.
            </span>
            <button type="button" className={`${kit.btnGhost} ${L.small}`} onClick={onStay}>
              بمان
            </button>
            <button type="button" className={`${kit.btnDanger} ${L.small}`} onClick={onDiscard}>
              رها کن
            </button>
            <button type="button" className={kit.btn} onClick={() => save()} disabled={busy || !d.title.trim()}>
              ذخیره
            </button>
          </>
        ) : (
          <>
            <span className={L.saveState} aria-live="polite">
              {busy ? 'در حال ذخیره…' : dirty ? (isNew ? (d.title.trim() ? 'آماده افزودن' : 'اول نامش را بنویس') : `${faNum(changed)} تغییر`) : isNew ? 'اول نامش را بنویس' : 'همه چیز ذخیره است'}
            </span>
            <button type="button" className={`${kit.btnGhost} ${L.peekKey}`} onClick={() => setPeek((p) => !p)} aria-pressed={peek}>
              {peek ? 'برگشت به فرم' : 'نمای مهمان'}
            </button>
            {/* wide: walking a list («بی‌عکس»…), one press saves this one and opens the next */}
            {onNext && !isNew && (
              <button type="button" className={`${kit.btnGhost} ${L.nextKey}`} onClick={() => (dirty ? save(true) : onNext())} disabled={busy}>
                {dirty ? 'ذخیره و بعدی' : 'بعدی'}
              </button>
            )}
            <button type="button" className={kit.btn} onClick={() => save()} disabled={busy || !dirty || !d.title.trim()}>
              {isNew ? 'به منو اضافه کن' : 'ذخیره'}
            </button>
          </>
        )}
      </footer>
    </div>
  )
}

/* ------------------------------------------------------------------ the categories: order, and a door to each */

function CategoriesSheet({
  open,
  cats,
  items,
  onClose,
  onMove,
  onEdit,
}: {
  open: boolean
  cats: DeskCategory[]
  items: DeskItem[]
  onClose: () => void
  onMove: (id: number, dir: -1 | 1) => void
  onEdit: (c: DeskCategory | 'new') => void
}) {
  return (
    <Sheet open={open} onClose={onClose} title="دسته‌ها">
      <p className={kit.hint}>ترتیب اینجا همان ترتیب دسته‌ها روی منوی مهمان است.</p>
      <ol className={L.catList}>
        {cats.map((c, n) => (
          <li key={c.id} style={{ '--ink': INK_HEX[c.ink] ?? INK_HEX.clay } as React.CSSProperties}>
            <span className={L.catMark} aria-hidden="true">
              <Emblem name={c.emblem as EmblemKey} size={26} />
            </span>
            <button type="button" className={L.catName} onClick={() => onEdit(c)}>
              <b>{c.title}</b>
              <small>{c.visible ? `${faNum(items.filter((i) => i.category === c.id).length)} آیتم` : 'پنهان از مهمان‌ها'}</small>
            </button>
            <span className={L.move} data-light="">
              <button type="button" onClick={() => onMove(c.id, -1)} disabled={n === 0} aria-label={`«${c.title}» یک خانه بالاتر`}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m6 14 6-6 6 6" />
                </svg>
              </button>
              <button type="button" onClick={() => onMove(c.id, 1)} disabled={n === cats.length - 1} aria-label={`«${c.title}» یک خانه پایین‌تر`}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m6 10 6 6 6-6" />
                </svg>
              </button>
            </span>
          </li>
        ))}
      </ol>
      <div className={kit.sheetActions}>
        <button type="button" className={kit.btn} onClick={() => onEdit('new')}>
          + دسته تازه
        </button>
      </div>
    </Sheet>
  )
}

/* ------------------------------------------------------------------ small inputs */

function MoneyInput({ value, onChange, disabled, placeholder = 'بی‌قیمت' }: { value: number | null; onChange: (v: number | null) => void; disabled?: boolean; placeholder?: string }) {
  return (
    <input
      className={`${kit.input} ${styles.money}`}
      inputMode="numeric"
      dir="ltr"
      disabled={disabled}
      value={value === null ? '' : faMoney(value)}
      placeholder={placeholder}
      aria-label="قیمت به تومان"
      onChange={(e) => {
        const digits = e.target.value.replace(/[۰-۹]/g, (c) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c))).replace(/\D/g, '')
        onChange(digits ? Math.min(100_000_000, Number(digits)) : null)
      }}
    />
  )
}

function Words({ values, onChange, placeholder }: { values: string[]; onChange: (v: string[]) => void; placeholder: string }) {
  const [text, setText] = useState('')
  const add = () => {
    const parts = text
      .split(/[،,]/)
      .map((s) => s.trim())
      .filter(Boolean)
    if (parts.length) onChange([...values, ...parts.filter((p) => !values.includes(p))].slice(0, 12))
    setText('')
  }
  return (
    <div className={styles.words}>
      {values.map((w) => (
        <span key={w} className={styles.word}>
          {w}
          <button type="button" onClick={() => onChange(values.filter((x) => x !== w))} aria-label={`حذف ${w}`}>
            ×
          </button>
        </span>
      ))}
      <input
        className={styles.wordInput}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ',' || e.key === '،') (e.preventDefault(), add())
        }}
        onBlur={add}
        placeholder={values.length ? 'یکی دیگر…' : placeholder}
        aria-label="ترکیب تازه"
      />
    </div>
  )
}

function Slider({ label, low, high, value, onChange }: { label: string; low: string; high: string; value: number | null; onChange: (v: number | null) => void }) {
  return (
    <div className={kit.field}>
      <span className={kit.label}>
        {label}: <b>{value === null ? 'نامشخص' : faNum(value)}</b>
        {value !== null && (
          <button type="button" className={styles.unset} onClick={() => onChange(null)}>
            پاک
          </button>
        )}
      </span>
      <div className={styles.slider}>
        <small>{low}</small>
        <input type="range" min={0} max={10} step={1} value={value ?? 5} data-unset={value === null || undefined} onChange={(e) => onChange(Number(e.target.value))} aria-label={label} />
        <small>{high}</small>
      </div>
    </div>
  )
}

function Toggle({ on, onChange, label, hint }: { on: boolean; onChange: (v: boolean) => void; label: string; hint: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} className={kit.switch} onClick={() => onChange(!on)}>
      <span>
        {label}
        <small>{hint}</small>
      </span>
      <span className={kit.lever} aria-hidden="true" />
    </button>
  )
}

/** Build the cup bottom to top: pour a layer, make it bigger or smaller, the glass refills. */
function LayerDesigner({ layers, onChange }: { layers: { ingredient: string; share: number }[]; onChange: (v: { ingredient: string; share: number }[]) => void }) {
  const total = layers.reduce((a, l) => a + l.share, 0) || 1
  const bump = (n: number, by: number) => onChange(layers.map((l, k) => (k === n ? { ...l, share: Math.max(5, Math.min(100, l.share + by)) } : l)))
  return (
    <div className={kit.field}>
      <span className={kit.label}>در فنجان (از پایین به بالا)</span>
      <div className={styles.layers}>
        <ol className={styles.layerList}>
          {[...layers.entries()].reverse().map(([n, l]) => (
            <li key={n}>
              <span className={styles.layerDot} style={{ background: ING[l.ingredient]?.color }} aria-hidden="true" />
              <span className={styles.layerName}>{ING[l.ingredient]?.label}</span>
              <span className={styles.layerPct}>{faNum(Math.round((l.share / total) * 100))}٪</span>
              <button type="button" onClick={() => bump(n, -5)} aria-label={`${ING[l.ingredient]?.label} کمتر`}>
                −
              </button>
              <button type="button" onClick={() => bump(n, 5)} aria-label={`${ING[l.ingredient]?.label} بیشتر`}>
                +
              </button>
              <button type="button" onClick={() => onChange(layers.filter((_, k) => k !== n))} aria-label={`برداشتن ${ING[l.ingredient]?.label}`}>
                ×
              </button>
            </li>
          ))}
          {!layers.length && <li className={styles.layerEmpty}>فنجان خالی است. از رنگ‌های زیر بریز.</li>}
        </ol>
      </div>
      {layers.length < 6 && (
        <div className={styles.palette} role="group" aria-label="ریختن لایه">
          {INGREDIENTS.map((i) => (
            <button key={i.value} type="button" className={styles.paint} onClick={() => onChange([...layers, { ingredient: i.value, share: 20 }])}>
              <span style={{ background: i.color }} aria-hidden="true" />
              {i.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ a category: a stamp of its own */

function CategoryEditor({
  category,
  count,
  onClose,
  onSaved,
  onDeleted,
  onError,
}: {
  category: DeskCategory | 'new' | null
  count: number
  onClose: () => void
  onSaved: (c: DeskCategory, isNew: boolean) => void
  onDeleted: (id: number, title: string) => void
  onError: (t: string) => void
}) {
  const fresh: DeskCategory = { id: 0, title: '', intro: '', emblem: 'cup', ink: 'clay', visible: true, order: 999, notes: [], meal: 'always', servedFrom: '', servedTo: '' }
  const [d, setD] = useState<DeskCategory>(fresh)
  const [last, setLast] = useState<DeskCategory | 'new' | null>(null)
  const [busy, start] = useTransition()
  if (category !== last) {
    setLast(category)
    setD(category === 'new' ? fresh : (category ?? fresh))
  }
  const isNew = category === 'new'
  const set = <K extends keyof DeskCategory>(k: K, v: DeskCategory[K]) => setD((x) => ({ ...x, [k]: v }))
  return (
    <Sheet open={Boolean(category)} onClose={onClose} title={isNew ? 'دسته تازه' : `دسته «${d.title}»`}>
      <div className={styles.catPreview} style={{ '--ink': INK_HEX[d.ink] } as React.CSSProperties}>
        <span className={styles.stampArt}>
          <Emblem name={d.emblem as EmblemKey} size={54} />
        </span>
        <strong>{d.title || 'نام دسته'}</strong>
      </div>
      <label className={kit.field}>
        <span className={kit.label}>نام</span>
        <input className={kit.input} value={d.title} maxLength={60} onChange={(e) => set('title', e.target.value)} autoFocus={isNew} />
      </label>
      <label className={kit.field}>
        <span className={kit.label}>یک خط معرفی (اختیاری)</span>
        <input className={kit.input} value={d.intro} maxLength={160} onChange={(e) => set('intro', e.target.value)} />
      </label>
      <div className={kit.field}>
        <span className={kit.label}>نقش تمبر</span>
        <div className={styles.emblems} role="radiogroup" aria-label="نقش تمبر">
          {EMBLEMS.map((e) => (
            <button key={e.value} type="button" role="radio" aria-checked={d.emblem === e.value} className={styles.emblemBtn} onClick={() => set('emblem', e.value)} title={e.label}>
              <Emblem name={e.value} size={40} />
              <span className="sr-only">{e.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className={kit.field}>
        <span className={kit.label}>رنگ جوهر</span>
        <div className={styles.inks} role="radiogroup" aria-label="رنگ جوهر">
          {INKS.map((i) => (
            <button key={i.value} type="button" role="radio" aria-checked={d.ink === i.value} className={styles.inkBtn} style={{ background: INK_HEX[i.value] }} onClick={() => set('ink', i.value)} title={i.label}>
              <span className="sr-only">{i.label}</span>
            </button>
          ))}
        </div>
      </div>
      <Toggle on={d.visible} onChange={(v) => set('visible', v)} label="روی منوی مهمان‌ها" hint="خاموش: دسته و آیتم‌هایش از منو برداشته می‌شوند" />
      <label className={kit.field}>
        <span className={kit.label}>کی سرو می‌شود؟</span>
        <select className={kit.select} value={d.meal} onChange={(e) => set('meal', e.target.value)}>
          {MEALS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
        <span className={kit.hint}>
          {d.meal === 'always' ? 'همیشه روی منو، از صبح تا شب.' : `فقط در ساعت‌های زیر، بالای منو و با کارت خودش. ساعت برای همه دسته‌های ${MEALS.find((m) => m.value === d.meal)?.label} یکی است.`}
        </span>
      </label>
      {d.meal !== 'always' && (
        <>
          <label className={kit.field}>
            <span className={kit.label}>از ساعت</span>
            <input className={kit.input} type="time" value={d.servedFrom} onChange={(e) => set('servedFrom', e.target.value)} />
          </label>
          <label className={kit.field}>
            <span className={kit.label}>تا ساعت</span>
            <input className={kit.input} type="time" value={d.servedTo} onChange={(e) => set('servedTo', e.target.value)} />
          </label>
        </>
      )}
      <div className={kit.field}>
        <span className={kit.label}>کادرهای توضیح (مثل «سیروپ‌های انتخابی»)</span>
        {d.notes.map((n, k) => (
          <div key={k} className={styles.noteBox}>
            <input className={kit.input} value={n.title} maxLength={60} placeholder="عنوان" aria-label="عنوان کادر" onChange={(e) => set('notes', d.notes.map((x, j) => (j === k ? { ...x, title: e.target.value } : x)))} />
            <textarea className={kit.textarea} value={n.body} maxLength={300} placeholder="متن" aria-label="متن کادر" rows={2} onChange={(e) => set('notes', d.notes.map((x, j) => (j === k ? { ...x, body: e.target.value } : x)))} />
            <button type="button" className={styles.unset} onClick={() => set('notes', d.notes.filter((_, j) => j !== k))}>
              برداشتن این کادر
            </button>
          </div>
        ))}
        {d.notes.length < 4 && (
          <button type="button" className={kit.btnGhost} onClick={() => set('notes', [...d.notes, { title: '', body: '' }])}>
            + کادر
          </button>
        )}
      </div>
      <div className={kit.sheetActions}>
        {!isNew && (
          <button
            type="button"
            className={kit.btnDanger}
            disabled={busy || count > 0}
            title={count ? 'اول آیتم‌های این دسته را جابه‌جا کن' : undefined}
            onClick={() =>
              start(async () => {
                const r = await deleteCategoryAction(d.id)
                if (!r.ok) return onError(r.error)
                onDeleted(d.id, d.title)
              })
            }
          >
            {count ? `${faNum(count)} آیتم دارد` : 'حذف دسته'}
          </button>
        )}
        <button
          type="button"
          className={kit.btn}
          disabled={busy || !d.title.trim()}
          onClick={() =>
            start(async () => {
              const r = await saveCategoryAction(isNew ? null : d.id, { title: d.title, intro: d.intro, emblem: d.emblem as never, ink: d.ink as never, visible: d.visible, notes: d.notes, meal: d.meal as never, servedFrom: d.servedFrom, servedTo: d.servedTo })
              if (!r.ok) return onError(r.error)
              onSaved({ ...d, id: r.id }, isNew)
            })
          }
        >
          {isNew ? 'بساز' : 'ذخیره'}
        </button>
      </div>
    </Sheet>
  )
}
