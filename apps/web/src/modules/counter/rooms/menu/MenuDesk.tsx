'use client'

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { useCallback, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { createPortal } from 'react-dom'
import { haystack, matchScore } from '@/lib/soundsLike'
import { Emblem } from '@/ui/Emblem'
import { DIET_TAGS, EMBLEMS, INGREDIENTS, INKS, MEALS, type Emblem as EmblemKey, type Ingredient } from '@/modules/menu/constants'
import type { MenuItemVM } from '@/modules/menu/queries'
import { seasonAutoLabel, seasonPhase, toSeasonVM } from '@/modules/menu/season'
import { MOODS, fits } from '@/modules/menu/mood'
import { tehranDate } from '@/lib/tehran'
import { toFaDigits } from '@/lib/persian'
import { CupDiagram, Steam, TasteMeter } from '@/modules/menu/components/CupArt'
import menuStyles from '@/modules/menu/components/menu.module.css'
import { PicturePicker } from '../Picture'
import { SeasonPicker } from './SeasonPicker'
import { ShelvesView } from './Shelves'
import { Sheet, faMoney, faNum, useToast } from '../kit'
import kit from '../rooms.module.css'
import { deleteCategoryAction, deleteItemAction, reorderCategoriesAction, reorderItemsAction, saveCategoryAction, saveItemAction, setCategoryVisibleAction, setItemFlagsAction, setTasteAction } from './actions'
import type { Desk, DeskCategory, DeskItem, DeskShelf } from './data'
import styles from './menudesk.module.css'
import L from './ledger.module.css'
import pic from '../picture.module.css'
import R from './room.module.css'
import { BadgesView, FlavorView, MealsView, SeasonsView, SignView } from './views'

/** a form on the night wall: the kit's fields, the desk's chips and the picture picker in their night dress */
const NIGHT = `${kit.night} ${styles.night} ${pic.night}`

/** the site's own category inks (menu/constants.ts), so the room shows what guests will see */
const INK_HEX: Record<string, string> = Object.fromEntries(INKS.map((i) => [i.value, i.hex]))
const ING = Object.fromEntries(INGREDIENTS.map((i) => [i.value, i])) as Record<string, (typeof INGREDIENTS)[number]>

/** the list's three pull-down filters; each, or a search, reaches across every meal */
const STATUS = [
  { k: 'on', label: 'روی منو', test: (i: DeskItem) => i.status !== 'hidden' },
  { k: 'hidden', label: 'پنهان', test: (i: DeskItem) => i.status === 'hidden' },
  { k: 'soldOut', label: 'فعلاً تمام شده', test: (i: DeskItem) => i.status === 'soldOut' },
  { k: 'season', label: 'فصلی', test: (i: DeskItem) => i.seasonal },
  { k: 'special', label: 'ویژه امروز', test: (i: DeskItem) => i.isSpecial },
  { k: 'pick', label: 'پیشنهاد باریستا', test: (i: DeskItem) => i.isRecommended },
  { k: 'new', label: 'تازه', test: (i: DeskItem) => i.isNew },
] as const
/** what is still missing from the guest's card */
const GAPS = [
  { k: 'noPic', label: 'بی‌عکس', test: (i: DeskItem) => !i.image },
  { k: 'noWords', label: 'بی‌توضیح', test: (i: DeskItem) => !i.description.trim() },
  { k: 'noPrice', label: 'بی‌قیمت', test: (i: DeskItem) => i.price === null && !i.variants.some((v) => v.price !== null) },
  { k: 'noTaste', label: 'بیرون از نقشه طعم', test: (i: DeskItem) => i.strength === null || i.sweetness === null },
] as const
type Filters = { status: string; tag: string; gap: string }
const NO_FILTERS: Filters = { status: '', tag: '', gap: '' }

/** the guest menu's own meals, said the way its tabs say them */
const MEAL_TABS = [
  { k: 'always', label: 'کافه' },
  { k: 'breakfast', label: 'صبحانه' },
  { k: 'lunch', label: 'ناهار' },
  { k: 'dinner', label: 'شام' },
] as const
type MealKey = (typeof MEAL_TABS)[number]['k']
const hourFa = (h: string) => faNum(Number(h.slice(0, 2))) + (h.slice(3) === '00' ? '' : `:${toFaDigits(h.slice(3))}`)
function mealHours(meal: MealKey, cats: DeskCategory[]) {
  if (meal === 'always') return 'همه روز'
  const c = cats.find((x) => x.meal === meal && x.servedFrom && x.servedTo)
  if (!cats.some((x) => x.meal === meal)) return 'ندارد'
  return c ? `${hourFa(c.servedFrom)} تا ${hourFa(c.servedTo)}` : 'بی‌ساعت'
}

type View = 'items' | 'meals' | 'shelves' | 'flavor' | 'seasons' | 'badges' | 'sign'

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

const typing = (t: EventTarget | null) => t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))

function priceText(i: DeskItem) {
  if (i.price !== null) return faMoney(i.price)
  const priced = i.variants.filter((v) => v.price !== null)
  if (priced.length) return `از ${faMoney(Math.min(...priced.map((v) => v.price!)))}`
  return null
}

/**
 * «منو»: the room that runs the guest menu, laid out the way the guest menu itself is.
 * A short side menu (never taller than the screen): the field, the meals (کافه، صبحانه، ناهار،
 * شام, with their hours), the room's sections, and the categories of the meal in hand. Beside
 * it, the section: the items (with pull-down filters, how complete each card is, and a switch
 * to take it off the menu), the meals and their categories, the flavour map, the seasonal
 * calendar, the marks (the barista's pick, new) and the menu's signboard. An item opens in the
 * section's place with the guest's card beside the form and «بعدی» through the same list;
 * on a phone it opens over the list, and the sections are one key away.
 * Sold out and today's special live in «امروز»; the numbers live in «قیمت‌ها».
 */
export function MenuDesk({ desk }: { desk: Desk }) {
  const router = useRouter()
  const wide = useWide()
  const [cats, setCats] = useState(desk.categories)
  const [items, setItems] = useState(desk.items)
  const [shelves, setShelves] = useState(desk.shelves)
  const [catEditing, setCatEditing] = useState<DeskCategory | 'new' | null>(null)
  const [newMeal, setNewMeal] = useState<MealKey>('always')
  const [arranging, setArranging] = useState<number | null>(null)
  const [view, setView] = useState<View>('items')
  const [sectionsOpen, setSectionsOpen] = useState(false)
  const [meal, setMeal] = useState<MealKey>(() => (desk.categories.some((c) => c.meal === 'always') || !desk.categories.length ? 'always' : (desk.categories[0]!.meal as MealKey)))
  const [q, setQ] = useState('')
  const [f, setF] = useState<Filters>(NO_FILTERS)
  const [open, setOpen] = useState<DeskItem | null>(null)
  const [leaving, setLeaving] = useState<{ to: DeskItem | null } | null>(null)
  const isOpen = Boolean(open)
  const dirty = useRef(false)
  const searchRef = useRef<HTMLInputElement>(null)
  // phones: the categories bar rides just under the field and the meals, whatever their height
  const findRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = findRef.current
    if (!el) return
    const ro = new ResizeObserver(() => el.parentElement?.parentElement?.style.setProperty('--find-h', `${Math.round(el.getBoundingClientRect().height)}px`))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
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

  const catOf = useMemo(() => new Map(cats.map((c) => [c.id, c])), [cats])
  const mealCats = useMemo(() => cats.filter((c) => (c.meal || 'always') === meal), [cats, meal])
  const mealItems = useMemo(() => items.filter((i) => catOf.get(i.category)?.meal === meal || (meal === 'always' && !catOf.get(i.category)?.meal)), [items, catOf, meal])
  const hay = useMemo(() => new Map(items.map((i) => [i.id, haystack(i.title, i.latinName)])), [items])
  const needle = q.trim()
  const filtered = Boolean(f.status || f.tag || f.gap)
  const narrowed = Boolean(needle) || filtered
  const gapCount = useMemo(() => Object.fromEntries(GAPS.map((g) => [g.k, items.filter(g.test).length])) as Record<string, number>, [items])
  const groups = useMemo(() => {
    const st = STATUS.find((s) => s.k === f.status)?.test
    const gp = GAPS.find((g) => g.k === f.gap)?.test
    const score = new Map<number, number>()
    if (needle) for (const i of items) score.set(i.id, matchScore(hay.get(i.id)!, needle))
    // a search or a filter looks through the whole menu; otherwise the meal in hand
    const pool = narrowed ? items : mealItems
    const shown = pool.filter((i) => (!st || st(i)) && (!gp || gp(i)) && (!f.tag || i.tags.includes(f.tag)) && (!needle || score.get(i.id)! > 0))
    return (narrowed ? cats : mealCats)
      .map((c) => ({
        c,
        items: shown.filter((i) => i.category === c.id).sort((a, b) => (needle ? score.get(b.id)! - score.get(a.id)! : 0) || a.sortOrder - b.sortOrder),
      }))
      .filter((g) => g.items.length || !narrowed)
  }, [items, mealItems, cats, mealCats, hay, needle, f, narrowed])
  const found = groups.reduce((n, g) => n + g.items.length, 0)
  // the list as it stands: «قبلی» and «بعدی» walk it
  const order = useMemo(() => groups.flatMap((g) => g.items), [groups])
  const at = open ? order.findIndex((i) => i.id === open.id) : -1
  const prev = at > 0 ? order[at - 1] : undefined
  const next = at >= 0 ? order[at + 1] : undefined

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
  /** another section (or the list again); an open item asks first if it has unsaved changes */
  const show = (v: View) => {
    setSectionsOpen(false)
    if (open) {
      if (dirty.current) return go(null)
      go(null)
    }
    setView(v)
  }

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

  // wide: the open item fills the screen below wherever its column starts, so its save bar is always in view
  useEffect(() => {
    const el = aside.current
    if (!el) return
    if (!wide) return void (el.style.height = '')
    let raf = 0
    const fit = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => (el.style.height = `${Math.round(innerHeight - Math.max(el.getBoundingClientRect().top, 16) - 16)}px`))
    }
    fit()
    addEventListener('scroll', fit, { passive: true })
    addEventListener('resize', fit)
    return () => (removeEventListener('scroll', fit), removeEventListener('resize', fit), cancelAnimationFrame(raf))
  }, [wide, isOpen])

  // wide: the open item takes the section's place at the top; closing it puts you back where you were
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

  function jump(id: number) {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }
  // the chip of the category in view lights up, and slides to the middle of its bar (only the bar moves)
  const [spy, setSpy] = useState<number | null>(null)
  useEffect(() => {
    if (view !== 'items' || open) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const heads = [...document.querySelectorAll<HTMLElement>('[data-cat-head]')]
        // a category counts as in view once its name passes under the sticky bar
        const line = (document.querySelector<HTMLElement>('[data-cat-bar]')?.getBoundingClientRect().bottom ?? 120) + 48
        const passed = heads.filter((h) => h.getBoundingClientRect().top < line)
        setSpy(Number((passed.at(-1) ?? heads[0])?.dataset.catHead ?? 0) || null)
      })
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => (removeEventListener('scroll', onScroll), cancelAnimationFrame(raf))
  }, [view, open, groups])
  useEffect(() => {
    const chip = document.querySelector<HTMLElement>(`[data-cat-chip="${spy}"]`)
    const bar = chip?.parentElement
    if (!chip || !bar || bar.scrollWidth <= bar.clientWidth) return
    const c = chip.getBoundingClientRect()
    const b = bar.getBoundingClientRect()
    bar.scrollBy({ left: c.left + c.width / 2 - (b.left + b.width / 2) })
  }, [spy])

  function pickMeal(m: MealKey) {
    setMeal(m)
    setQ('')
    setF(NO_FILTERS)
    setArranging(null)
    if (view === 'items' || view === 'flavor') scrollTo({ top: 0 })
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
  /** a category one place earlier or later among the categories of its own meal */
  function moveCat(id: number, dir: -1 | 1) {
    const c = cats.find((x) => x.id === id)
    if (!c) return
    const same = cats.filter((x) => (x.meal || 'always') === (c.meal || 'always'))
    const k = same.findIndex((x) => x.id === id) + dir
    const other = same[k]
    if (!other) return
    const list = [...cats]
    const a = list.findIndex((x) => x.id === id)
    const b = list.findIndex((x) => x.id === other.id)
    ;[list[a], list[b]] = [list[b]!, list[a]!]
    setCats(list)
    start(async () => {
      const r = await reorderCategoriesAction(list.map((x) => x.id))
      if (!r.ok) toast.fail(r.error)
    })
  }

  /** a switch on a row: on the menu or hidden, the barista's pick, new; at once, with a way back */
  function flag(i: DeskItem, patch: { status?: 'available' | 'hidden'; isRecommended?: boolean; isNew?: boolean }, said: string) {
    const was = { status: i.status, isRecommended: i.isRecommended, isNew: i.isNew }
    const set = (p: Partial<DeskItem>) => setItems((all) => all.map((x) => (x.id === i.id ? { ...x, ...p } : x)))
    set(patch)
    start(async () => {
      const r = await setItemFlagsAction(i.id, patch)
      if (!r.ok) {
        set(was)
        return toast.fail(r.error)
      }
      toast.say(said, () => {
        set(was)
        start(async () => {
          const back = await setItemFlagsAction(i.id, { status: was.status === 'hidden' ? 'hidden' : 'available', isRecommended: was.isRecommended, isNew: was.isNew })
          if (!back.ok) toast.fail(back.error)
        })
      })
    })
  }
  const shownSwitch = (i: DeskItem) =>
    flag(i, { status: i.status === 'hidden' ? 'available' : 'hidden' }, i.status === 'hidden' ? `«${i.title}» دوباره روی منوست.` : `«${i.title}» از منوی مهمان‌ها پنهان شد.`)

  function place(i: DeskItem, taste: { strength: number; sweetness: number } | null) {
    const was = { strength: i.strength, sweetness: i.sweetness }
    const set = (p: { strength: number | null; sweetness: number | null }) => setItems((all) => all.map((x) => (x.id === i.id ? { ...x, ...p } : x)))
    set(taste ?? { strength: null, sweetness: null })
    start(async () => {
      const r = await setTasteAction(i.id, taste)
      if (!r.ok) {
        set(was)
        toast.fail(r.error)
      }
    })
  }

  function categoryShown(c: DeskCategory, visible: boolean) {
    setCats((all) => all.map((x) => (x.id === c.id ? { ...x, visible } : x)))
    start(async () => {
      const r = await setCategoryVisibleAction(c.id, visible)
      if (!r.ok) {
        setCats((all) => all.map((x) => (x.id === c.id ? { ...x, visible: !visible } : x)))
        return toast.fail(r.error)
      }
      toast.say(visible ? `دسته «${c.title}» روی منوست.` : `دسته «${c.title}» از منوی مهمان‌ها پنهان شد.`)
    })
  }

  function saveHours(m: MealKey, from: string, to: string) {
    const c = cats.find((x) => x.meal === m)
    if (!c) return
    start(async () => {
      const r = await saveCategoryAction(c.id, { title: c.title, intro: c.intro, emblem: c.emblem, ink: c.ink, visible: c.visible, notes: c.notes, meal: c.meal, servedFrom: from, servedTo: to })
      if (!r.ok) return toast.fail(r.error)
      setCats((all) => all.map((x) => (x.meal === m ? { ...x, servedFrom: from, servedTo: to } : x)))
      toast.say(`ساعت ${MEAL_TABS.find((t) => t.k === m)!.label}: ${hourFa(from)} تا ${hourFa(to)}.`)
    })
  }

  const newItem = () => go(blank(mealCats[0]?.id ?? cats[0]?.id ?? 0))
  const mealLabel = MEAL_TABS.find((t) => t.k === meal)!.label
  const mapped = items.filter((i) => i.strength !== null && i.sweetness !== null).length
  const seasonsNow = items.filter((i) => i.seasonal && i.seasonStart && i.seasonEnd && seasonPhase(i, today) === 'live').length
  const marked = items.filter((i) => i.isRecommended || i.isNew || i.isSpecial).length
  const SECTIONS_NAV: { v: View; label: string; count?: string }[] = [
    { v: 'items', label: 'آیتم‌ها', count: faNum(items.length) },
    { v: 'meals', label: 'دسته‌ها و وعده‌ها', count: faNum(cats.length) },
    { v: 'shelves', label: 'قفسه انتخاب‌ها', count: faNum(shelves.length) },
    { v: 'flavor', label: 'نقشه طعم', count: `${faNum(mapped)} از ${faNum(items.length)}` },
    { v: 'seasons', label: 'فصلی‌ها', count: seasonsNow ? `${faNum(seasonsNow)} الان` : faNum(items.filter((i) => i.seasonal).length) },
    { v: 'badges', label: 'نشان‌ها و پیشنهادها', count: faNum(marked) },
    { v: 'sign', label: 'تابلوی منو' },
  ]
  const viewLabel = SECTIONS_NAV.find((s) => s.v === view)!.label
  const nav = (
    <div className={R.nav}>
      {SECTIONS_NAV.map((s) => (
        <button
          key={s.v}
          type="button"

          className={R.navKey}
          aria-current={(s.v === view && !open) || undefined}
          onClick={() => show(s.v)}
        >
          <SectionIcon v={s.v} />
          <span className={R.navName}>{s.label}</span>
          {s.count && <i>{s.count}</i>}
        </button>
      ))}
    </div>
  )

  return (
    <div className={R.room} data-open={open ? '' : undefined}>
      {/* the room's own side menu, like the guest menu's: short enough never to scroll */}
      <aside className={R.side} aria-label="منوی اتاق">
        <div className={R.find} ref={findRef}>
          <div className={R.findRow}>
            <label className={R.search}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="m16 16 4.5 4.5" />
              </svg>
              <span className="sr-only">جستجو در همه منو</span>
              <input
                ref={searchRef}
                type="search"
                value={q}
                onChange={(e) => {
                  setQ(e.target.value)
                  if (view !== 'items' && view !== 'badges') setView('items')
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && needle && order[0]) (e.preventDefault(), go(order[0]))
                  else if (e.key === 'Escape' && q) (e.stopPropagation(), setQ(''))
                }}
                placeholder="جستجو: لته، latte…"
                enterKeyHint="go"
                autoComplete="off"
              />
              {q ? (
                <button type="button" className={R.clear} onClick={() => (setQ(''), searchRef.current?.focus())} aria-label="پاک کردن جستجو">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                    <path d="M7 7l10 10M17 7 7 17" />
                  </svg>
                </button>
              ) : (
                <kbd className={R.slash} aria-hidden="true">
                  /
                </kbd>
              )}
            </label>
            {/* phones: the sections are one key away */}
            <button type="button" className={R.sectionsKey} aria-haspopup="dialog" onClick={() => setSectionsOpen(true)}>
              {viewLabel}
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </div>
          <div className={R.meals} role="radiogroup" aria-label="وعده‌ها">
            {MEAL_TABS.map((m) => (
              <button key={m.k} type="button" role="radio" aria-checked={meal === m.k} onClick={() => pickMeal(m.k)}>
                {m.label}
                <small>{mealHours(m.k, cats)}</small>
              </button>
            ))}
          </div>
        </div>

        <nav className={R.box} aria-label="بخش‌های منو">
          {nav}
        </nav>

        <div className={R.sideKeys}>
          {cats.length > 0 && (
            <button type="button" className={R.newKey} onClick={newItem}>
              + آیتم تازه
            </button>
          )}
          <a className={R.guestLink} href="/menu" target="_blank" rel="noreferrer">
            دیدن منوی مهمان
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14 5h5v5M19 5l-8 8M10 6H6a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4" />
            </svg>
          </a>
        </div>
      </aside>

      <section className={R.stage} aria-label={viewLabel}>
        {view === 'items' && (
          <>
            <header className={R.head}>
              <h2 className={R.headTitle}>{narrowed ? (needle ? `«${needle}» در همه منو` : 'در همه منو') : `آیتم‌های ${mealLabel}`}</h2>
              <span className={R.headMeta} aria-live="polite">
                {narrowed ? (found ? `${faNum(found)} آیتم` : 'چیزی پیدا نشد') : `${faNum(mealItems.length)} آیتم در ${faNum(mealCats.length)} دسته`}
              </span>
            </header>
              {/* one board over the list: the filters, then the meal's categories (it stays in sight) */}
              <div className={R.toolbar}>
              <div className={R.filters}>
                <Pick label="وضعیت" value={f.status} onChange={(status) => setF((x) => ({ ...x, status }))} options={STATUS.map((s) => ({ k: s.k, label: s.label }))} />
                <Pick label="ویژگی" value={f.tag} onChange={(tag) => setF((x) => ({ ...x, tag }))} options={DIET_TAGS.map((t) => ({ k: t.value, label: t.label }))} />
                <Pick label="کمبود" value={f.gap} onChange={(gap) => setF((x) => ({ ...x, gap }))} options={GAPS.map((g) => ({ k: g.k, label: g.label, count: gapCount[g.k] ?? 0 }))} />
                {narrowed && (
                  <button type="button" className={R.reset} onClick={() => (setQ(''), setF(NO_FILTERS))}>
                    پاک کردن
                  </button>
                )}
                <span className={R.legend} aria-hidden="true">
                  <Has icon="pic" ok /> عکس <Has icon="words" ok /> توضیح <Has icon="map" ok /> نقشه طعم
                </span>
              </div>
              {/* the meal's categories stay in sight while the list scrolls */}
              {!narrowed && mealCats.length > 1 && (
                <nav className={R.catBar} data-cat-bar="" aria-label={`دسته‌های ${mealLabel}`}>
                  {mealCats.map((c) => (
                    <button key={c.id} type="button" className={R.catChip} data-cat-chip={c.id} aria-current={spy === c.id || undefined} data-hidden={!c.visible || undefined} onClick={() => jump(c.id)} style={{ '--ink': INK_HEX[c.ink] ?? INK_HEX.clay } as React.CSSProperties}>
                      <span className={R.ink} aria-hidden="true" />
                      {c.title}
                    </button>
                  ))}
                </nav>
              )}
              </div>
            <div className={R.catList}>
            {groups.map(({ c, items: list }) => (
              <section key={c.id} className={R.cat} aria-labelledby={`cat-${c.id}`} style={{ '--ink': INK_HEX[c.ink] ?? INK_HEX.clay } as React.CSSProperties}>
                <header className={R.catHead}>
                  <span className={R.catMark} aria-hidden="true">
                    <Emblem name={c.emblem as EmblemKey} size={18} />
                  </span>
                  <h3 id={`cat-${c.id}`} data-cat-head={c.id} className={R.catName}>
                    {c.title}
                  </h3>
                  <span className={R.catMeta}>
                    {[narrowed && MEAL_TABS.find((t) => t.k === (c.meal || 'always'))?.label, !c.visible && 'پنهان از مهمان‌ها', `${faNum(items.filter((i) => i.category === c.id).length)} آیتم`].filter(Boolean).join(' • ')}
                  </span>
                  <span className={R.catKeys}>
                    {!narrowed && list.length > 1 && (
                      <button type="button" aria-pressed={arranging === c.id} onClick={() => setArranging((a) => (a === c.id ? null : c.id))}>
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          {arranging === c.id ? <path d="m5 12 5 5 9-10" /> : <path d="M8 4v16M4 8l4-4 4 4M16 20V4M12 16l4 4 4-4" />}
                        </svg>
                        <span className={R.keyWord}>{arranging === c.id ? 'تمام شد' : 'چیدن ترتیب'}</span>
                      </button>
                    )}
                    <button type="button" className={R.wideKey} onClick={() => go(blank(c.id))} aria-label={`آیتم تازه در «${c.title}»`}>
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                      آیتم
                    </button>
                    <button type="button" onClick={() => setCatEditing(c)} aria-label={`ویرایش دسته «${c.title}»`} title="ویرایش دسته">
                      <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 20h4L19 9l-4-4L4 16v4Z" />
                        <path d="m13.5 6.5 4 4" />
                      </svg>
                    </button>
                  </span>
                </header>
                {list.length ? (
                  <ul className={R.rows}>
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
                        onShown={() => shownSwitch(i)}
                      />
                    ))}
                  </ul>
                ) : (
                  <button type="button" className={R.emptyCat} onClick={() => go(blank(c.id))}>
                    این دسته هنوز آیتمی ندارد. <b>+ آیتم تازه در «{c.title}»</b>
                  </button>
                )}
              </section>
            ))}
            </div>
            {!cats.length && (
              <div className={R.empty}>
                <p>منو هنوز دسته‌ای ندارد. اول یک دسته بساز، مثل «قهوه داغ».</p>
                <button type="button" className={kit.btnCream} onClick={() => setCatEditing('new')}>
                  + دسته تازه
                </button>
              </div>
            )}
            {cats.length > 0 && !mealCats.length && !narrowed && (
              <div className={R.empty}>
                <p>{mealLabel} هنوز دسته‌ای ندارد. اگر این وعده را سرو می‌کنید، یک دسته برایش بساز تا روی منو بیاید.</p>
                <button type="button" className={kit.btnCream} onClick={() => (setNewMeal(meal), setCatEditing('new'))}>
                  + دسته تازه برای {mealLabel}
                </button>
              </div>
            )}
          </>
        )}
        {view === 'meals' && (
          <MealsView
            cats={cats}
            items={items}
            onMove={moveCat}
            onShown={categoryShown}
            onEdit={(c) => setCatEditing(c)}
            onNew={(m) => (setNewMeal(m as MealKey), setCatEditing('new'))}
            onHours={(m, from, to) => saveHours(m as MealKey, from, to)}
          />
        )}
        {view === 'shelves' && (
          <ShelvesView
            shelves={shelves}
            items={items}
            wide={wide}
            canPrices={desk.canPrices}
            onChange={(next) => {
              setShelves(next)
              // a shelf taken away leaves every drink that had it
              setItems((all) => all.map((i) => ({ ...i, choices: i.choices.filter((id) => next.some((x) => x.id === id)) })))
              router.refresh()
            }}
            onOpen={go}
            onSay={toast.say}
            onError={toast.fail}
          />
        )}
        {view === 'flavor' && <FlavorView items={mealItems} meal={mealLabel} cats={catOf} onPlace={place} onOpen={go} />}
        {view === 'seasons' && <SeasonsView items={items} cats={catOf} today={today} onOpen={go} />}
        {view === 'badges' && <BadgesView items={narrowed ? order : items} cats={catOf} onFlag={flag} onOpen={go} />}
        {view === 'sign' && <SignView sign={desk.sign} showPrices={desk.showPrices} onSay={toast.say} onError={toast.fail} />}
      </section>

      {cats.length > 0 && (
        <button type="button" className={R.fab} onClick={newItem} aria-label="آیتم تازه">
          <span aria-hidden="true">+</span> آیتم
        </button>
      )}

      <aside className={`${L.editCol} ${R.editCol}`} aria-label="آیتم باز" ref={aside}>
        {open ? (
          <ItemPanel
            key={open.id || 'new'}
            item={open}
            wide={wide}
            categories={cats}
            shelves={shelves}
            canPrices={desk.canPrices}
            leaving={Boolean(leaving)}
            onDirty={(v) => (dirty.current = v)}
            onShelves={() => show('shelves')}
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
            status={items.find((x) => x.id === open.id)?.status ?? open.status}
            onShown={() => {
              const now = items.find((x) => x.id === open.id) ?? open
              shownSwitch(now)
            }}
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

      <Sheet open={sectionsOpen} onClose={() => setSectionsOpen(false)} title="بخش‌های منو" tone="night">
        {nav}
        <a className={R.guestLink} href="/menu" target="_blank" rel="noreferrer">
          دیدن منوی مهمان
        </a>
      </Sheet>
      <CategoryEditor
        category={catEditing}
        seed={{ meal: newMeal, servedFrom: cats.find((x) => x.meal === newMeal)?.servedFrom ?? '', servedTo: cats.find((x) => x.meal === newMeal)?.servedTo ?? '' }}
        count={catEditing && catEditing !== 'new' ? items.filter((i) => i.category === catEditing.id).length : 0}
        onClose={() => setCatEditing(null)}
        onSaved={(c, isNew) => {
          // a meal's hours are shared: the other categories of the same meal take them too
          setCats((all) =>
            (isNew ? [...all, c] : all.map((x) => (x.id === c.id ? c : x))).map((x) => (c.meal !== 'always' && x.meal === c.meal && x.id !== c.id ? { ...x, servedFrom: c.servedFrom, servedTo: c.servedTo } : x)),
          )
          setCatEditing(null)
          toast.say(isNew ? `دسته «${c.title}» ساخته شد.` : `دسته «${c.title}» ذخیره شد.`)
          if (isNew && view === 'items') (setMeal((c.meal || 'always') as MealKey), requestAnimationFrame(() => requestAnimationFrame(() => jump(c.id))))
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

/**
 * A pull-down filter that reads as a key («وضعیت: پنهان») and opens the counter's own list:
 * a night card under the key on a wide screen, a sheet from the bottom on a phone. Arrows walk
 * it, Enter picks, Esc or a tap outside closes it.
 */
function Pick({ label, value, options, onChange }: { label: string; value: string; options: { k: string; label: string; count?: number }[]; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const key = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const id = useId()
  const all = [{ k: '', label: 'همه' }, ...options]
  const chosen = options.find((o) => o.k === value)
  const close = (focus = true) => {
    setOpen(false)
    if (focus) key.current?.focus()
  }
  useEffect(() => {
    if (!open) return
    list.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.focus()
    const away = (e: PointerEvent) => !wrap.current?.contains(e.target as Node) && !list.current?.contains(e.target as Node) && setOpen(false)
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.stopPropagation()
      close()
    }
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', esc, true)
    return () => (document.removeEventListener('pointerdown', away), document.removeEventListener('keydown', esc, true))
  }, [open])
  const choose = (k: string) => (onChange(k), close())
  // a phone opens the list as a sheet from the bottom, outside the page's flow
  const phone = useSyncExternalStore(
    (cb) => {
      const m = matchMedia('(max-width: 639px)')
      m.addEventListener('change', cb)
      return () => m.removeEventListener('change', cb)
    },
    () => matchMedia('(max-width: 639px)').matches,
    () => false,
  )
  return (
    <div className={R.pickWrap} ref={wrap} data-open={open || undefined}>
      <button ref={key} type="button" className={R.pick} data-on={value ? '' : undefined} aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen((o) => !o)}>
        <span>
          {label}: <em>{chosen ? chosen.label : 'همه'}</em>
        </span>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open &&
        (phone ? (c: React.ReactNode) => createPortal(c, document.body) : (c: React.ReactNode) => c)(
        <>
          <span className={R.pickDim} aria-hidden="true" />
          <ul
            ref={list}
            id={id}
            role="listbox"
            aria-label={label}
            className={R.pickMenu}
            onKeyDown={(e) => {
              const items = [...(list.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? [])]
              const n = items.indexOf(document.activeElement as HTMLElement)
              if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault()
                items[(n + (e.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length]?.focus()
              } else if (e.key === 'Home' || e.key === 'End') {
                e.preventDefault()
                items[e.key === 'Home' ? 0 : items.length - 1]?.focus()
              } else if (e.key === 'Tab') {
                close(false)
              }
            }}
          >
            <li className={R.pickTitle} role="presentation">
              {label}
            </li>
            {all.map((o) => (
              <li
                key={o.k || 'all'}
                role="option"
                aria-selected={o.k === value}
                tabIndex={o.k === value ? 0 : -1}
                onClick={() => choose(o.k)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    choose(o.k)
                  }
                }}
              >
                <span className={R.pickTick} aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m5 12 5 5 9-10" />
                  </svg>
                </span>
                <span className={R.pickName}>{o.label}</span>
                {'count' in o && o.count !== undefined && <i>{faNum(o.count)}</i>}
              </li>
            ))}
          </ul>
        </>,
        )}
    </div>
  )
}

type HasIcon = 'pic' | 'words' | 'map'
/** one part of the guest's card: lit when it is there, faint and crossed when it is not */
function Has({ icon, ok }: { icon: HasIcon; ok: boolean }) {
  return (
    <svg className={R.hasIcon} data-ok={ok || undefined} viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icon === 'pic' && (
        <>
          <rect x="4" y="5" width="16" height="14" rx="2.5" />
          <circle cx="9.5" cy="10" r="1.6" />
          <path d="m5 17 4.5-4 3 2.5L16 12l3 3" />
        </>
      )}
      {icon === 'words' && <path d="M5 7h14M5 12h14M5 17h9" />}
      {icon === 'map' && (
        <>
          <path d="M5 4v15h15" />
          <circle cx="11" cy="12" r="1.8" />
          <circle cx="16" cy="8" r="1.8" />
        </>
      )}
      {!ok && <path className={R.hasCross} d="M4 20 20 4" />}
    </svg>
  )
}

/** the small drawing beside each section's name */
function SectionIcon({ v }: { v: View }) {
  const d: Record<View, React.ReactNode> = {
    items: <path d="M5 6h14M5 12h14M5 18h9" />,
    meals: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    shelves: <path d="M4 7h16M4 12h16M4 17h16M8 7v10" />,
    flavor: (
      <>
        <path d="M4 20V4M4 20h16" />
        <circle cx="10" cy="13" r="1.6" />
        <circle cx="15" cy="8" r="1.6" />
      </>
    ),
    seasons: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M4 10h16M9 3v4M15 3v4" />
      </>
    ),
    badges: <path d="m12 4 2.4 5 5.6.7-4.1 3.8 1 5.5L12 16.4 7.1 19l1-5.5L4 9.7 9.6 9z" />,
    sign: (
      <>
        <rect x="4" y="5" width="16" height="11" rx="2" />
        <path d="M9 20h6M12 16v4" />
      </>
    ),
  }
  return (
    <svg className={R.navIcon} viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {d[v]}
    </svg>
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
  onShown,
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
  onShown: () => void
}) {
  const phase = i.seasonal && i.seasonStart && i.seasonEnd ? seasonPhase(i, today) : null
  const flags = [
    i.status === 'soldOut' && { k: 'out', t: 'فعلاً تمام' },
    i.isSpecial && { k: 'special', t: 'ویژه امروز' },
    i.isRecommended && { k: 'pick', t: 'پیشنهاد باریستا' },
    i.isNew && { k: 'new', t: 'تازه' },
    phase && {
      k: 'season',
      t: `${(i.seasonLabel || seasonAutoLabel(i.seasonStart, i.seasonEnd)).replace(/^فقط /, '')}${phase === 'soon' ? '، به‌زودی' : phase === 'over' ? '، تمام شد' : ''}`,
    },
  ].filter(Boolean) as { k: string; t: string }[]
  const price = priceText(i)
  // how complete the guest's card is: a picture, a few words, a place on the flavour map
  const has = [
    { t: 'عکس', k: 'pic', ok: Boolean(i.image) },
    { t: 'توضیح', k: 'words', ok: Boolean(i.description.trim()) },
    { t: 'نقشه طعم', k: 'map', ok: i.strength !== null && i.sweetness !== null },
  ]
  const lacks = has.filter((h) => !h.ok).map((h) => h.t)
  const shown = i.status !== 'hidden'
  return (
    <li className={R.row} data-here={here || undefined} data-off={!shown || undefined}>
      <button type="button" className={R.rowMain} onClick={onOpen} aria-current={here || undefined}>
        <span className={R.thumb} data-pic={i.image ? '' : undefined}>
          {i.image ? <img src={i.image.thumb} alt="" loading="lazy" /> : <Emblem name={emblem} size={24} />}
        </span>
        <span className={R.name}>
          <b>{i.title}</b>
          <span className={R.sub}>
            {i.latinName && (
              <span className={R.latin} dir="ltr">
                {i.latinName}
              </span>
            )}
            {flags.map((f) => (
              <em key={f.k} data-k={f.k}>
                {f.t}
              </em>
            ))}
          </span>
        </span>
        <span className={R.has} title={lacks.length ? `ندارد: ${lacks.join('، ')}` : 'کامل'}>
          {has.map((h) => (
            <Has key={h.k} icon={h.k as HasIcon} ok={h.ok} />
          ))}
          <span className="sr-only">{lacks.length ? `، ندارد: ${lacks.join('، ')}` : '، کامل'}</span>
        </span>
      </button>
      {canPrices ? (
        <Link href={`/counter/prices?item=${i.id}`} className={R.price} data-none={price ? undefined : ''} aria-label={`قیمت «${i.title}»: ${price ?? 'بی‌قیمت'}؛ عوض کردن در «قیمت‌ها»`}>
          {price ?? 'بی‌قیمت'}
        </Link>
      ) : (
        <span className={R.price} data-none={price ? undefined : ''}>
          {price ?? 'بی‌قیمت'}
        </span>
      )}
      {arranging ? (
        <span className={R.move}>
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
      ) : (
        <button type="button" role="switch" aria-checked={shown} className={R.lever} onClick={onShown} aria-label={`«${i.title}» روی منوی مهمان‌ها`}>
          <span aria-hidden="true" />
        </button>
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
  status,
  onShown,
  onDeleted,
  onError,
}: {
  item: DeskItem
  wide: boolean
  categories: DeskCategory[]
  shelves: DeskShelf[]
  canPrices: boolean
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
  /** on the guests' menu or not, as it is now (the head's switch changes it at once) */
  status: DeskItem['status']
  onShown: () => void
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
  // the status is not part of the form: the head's switch has already saved it
  const changed = (Object.keys(d) as (keyof DeskItem)[]).filter((k) => k !== 'status' && JSON.stringify(d[k]) !== JSON.stringify(item[k])).length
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
        status: isNew ? d.status : status,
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
  }, [busy, d, isNew, status, shelves, onError, onSaved])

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

  /** one part of the item at a time, so the form never asks for more than one thing */
  function goTo(id: Section) {
    setPeek(false)
    setAt(id)
    body.current?.scrollTo({ top: 0 })
  }
  const step = SECTIONS.findIndex((x) => x.id === at)
  const nextSection = SECTIONS[step + 1]

  const missing: Partial<Record<Section, boolean>> = {
    words: !d.title.trim() || !d.description.trim(),
    price: isNew && d.price === null && !d.variants.some((v) => v.price !== null),
    picture: !d.image,
    taste: d.strength === null || d.sweetness === null,
  }
  const vm = toVM(d, shelves, tehranDate())
  const price = priceText(d)
  const lockedPrices = !isNew

  // where on the guest menu this card turns up, said from the same rules the menu uses
  const phase = vm.season ? seasonPhase(d, tehranDate()) : null
  const where = [
    (isNew ? d.status : status) === 'hidden' ? 'پنهان است؛ مهمان‌ها نمی‌بینندش' : null,
    category && `منوی ${MEAL_TABS.find((t) => t.k === (category.meal || 'always'))?.label}، دسته «${category.title}»`,
    ...MOODS.filter((m) => fits(vm, m.value)).map((m) => `زیر «${m.label}»`),
    (vm.isSpecial || vm.isRecommended) && 'در «پیشنهاد این ساعت»',
    vm.strength !== null && vm.sweetness !== null ? 'روی نقشه طعم' : 'هنوز روی نقشه طعم نیست',
    phase === 'live' && 'در «فقط این فصل» و صفحه اول',
  ].filter(Boolean) as string[]

  const preview = category && (
    <div className={styles.preview}>
      <p className={styles.previewLabel}>کارتی که مهمان می‌بیند</p>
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
      <div className={L.whereBox}>
        <p className={L.whereTitle}>کجای منو دیده می‌شود</p>
        <ul className={L.where}>
          {where.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      </div>
    </div>
  )

  return (
    <div className={`${L.panel} ${NIGHT}`} role={wide ? 'region' : 'dialog'} aria-modal={wide ? undefined : true} aria-labelledby={titleId}>
      <header className={L.panelTop}>
        <button type="button" className={L.close} onClick={onClose} aria-label="بستن و برگشت به فهرست">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
          <span className={L.closeWord}>فهرست</span>
        </button>
        <span className={L.panelThumb} style={{ '--ink': INK_HEX[category?.ink ?? 'clay'] } as React.CSSProperties}>
          {d.image ? <img src={d.image.thumb} alt="" /> : <Emblem name={(category?.emblem ?? 'cup') as EmblemKey} size={26} />}
        </span>
        <span className={L.panelName}>
          <small>{[category && `منوی ${MEAL_TABS.find((t) => t.k === (category.meal || 'always'))?.label}`, category?.title].filter(Boolean).join(' • ')}</small>
          <b id={titleId}>{isNew ? d.title || 'آیتم تازه' : d.title || item.title}</b>
        </span>
        {/* on the guests' menu or not: the same switch as on the list's rows */}
        {!isNew && (
          <button type="button" role="switch" aria-checked={status !== 'hidden'} className={L.statusSwitch} onClick={onShown}>
            <span className={L.statusText}>
              <b>{status === 'hidden' ? 'پنهان از مهمان‌ها' : 'روی منو'}</b>
              <small>{status === 'hidden' ? 'مهمان‌ها نمی‌بینندش' : status === 'soldOut' ? 'فعلاً تمام شده' : 'مهمان‌ها می‌بینندش'}</small>
            </span>
            <span className={L.knob} aria-hidden="true" />
          </button>
        )}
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
      {status === 'soldOut' && (
        <p className={L.note}>
          امروز «تمام شد» خورده؛ فردا صبح خودش برمی‌گردد یا از <Link href="/counter/today">امروز</Link> برش گردان.
        </p>
      )}

      <div className={L.panelMid}>
        <nav className={L.jump} aria-label="بخش‌های آیتم">
          {SECTIONS.map((s, n) => (
            <button key={s.id} type="button" aria-current={at === s.id || undefined} data-miss={missing[s.id] || undefined} onClick={() => goTo(s.id)}>
              <span className={L.jumpNum} aria-hidden="true">
                {faNum(n + 1)}
              </span>
              <span className={L.jumpName}>{s.label}</span>
              {missing[s.id] && <span className="sr-only">، هنوز کامل نیست</span>}
            </button>
          ))}
          {!isNew && (
            <button type="button" className={L.jumpDelete} onClick={() => setSure(true)}>
              حذف این آیتم
            </button>
          )}
        </nav>
        <div className={L.body} ref={body} data-peek={peek || undefined}>
          {at === 'words' && (
          <section data-sec="words" className={L.sec} aria-label="نام و توضیح">
            <h3 className={L.secName}>نام و توضیح</h3>
            <div className={L.pair}>
            <label className={kit.field}>
              <span className={kit.label}>نام</span>
              <input className={kit.input} value={d.title} maxLength={80} onChange={(e) => set('title', e.target.value)} placeholder="مثلاً لته زعفرانی" autoFocus={isNew} />
            </label>
            <label className={kit.field}>
              <span className={kit.label}>نام لاتین (اختیاری)</span>
              <input className={kit.input} dir="ltr" value={d.latinName} maxLength={80} onChange={(e) => set('latinName', e.target.value)} placeholder="Saffron Latte" />
            </label>
            </div>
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
          )}

          {at === 'price' && (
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
                  {shelves.length ? 'مدیریت قفسه‌ها' : '+ ساختن قفسه'}
                </button>
              </div>
            </div>
          </section>
          )}

          {at === 'card' && (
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
          )}

          {at === 'picture' && (
          <section data-sec="picture" className={L.sec} aria-label="تصویر">
            <h3 className={L.secName}>تصویر</h3>
            <PicturePicker image={d.image} onChange={(img) => set('image', img)} alt={d.title} hint="بهترین نتیجه: نقاشی یا عکس تکی نوشیدنی روی پس‌زمینه شفاف (PNG یا WebP)." />
          </section>
          )}

          {at === 'taste' && (
          <section data-sec="taste" className={L.sec} aria-label="طعم و فنجان">
            <h3 className={L.secName}>طعم و فنجان</h3>
            <Slider label="قدرت" low="ملایم" high="پرقدرت" value={d.strength} onChange={(v) => set('strength', v)} />
            <Slider label="شیرینی" low="تلخ" high="شیرین" value={d.sweetness} onChange={(v) => set('sweetness', v)} />
            <p className={kit.hint}>این دو عدد جای این نوشیدنی را روی «نقشه طعم» منو مشخص می‌کنند.</p>
            <LayerDesigner layers={d.layers} onChange={(v) => set('layers', v)} />
          </section>
          )}

          {at === 'season' && (
          <section data-sec="season" className={L.sec} aria-label="فصلی">
            <h3 className={L.secName}>فصلی</h3>
            <SeasonPicker d={d} onChange={(patch) => setD((x) => ({ ...x, ...patch }))} />
          </section>
          )}

          {nextSection && (
            <button type="button" className={L.nextPart} onClick={() => goTo(nextSection.id)}>
              بخش بعدی: {nextSection.label}
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
            </button>
          )}

        </div>
        <div className={L.previewCol} data-peek={peek || undefined} tabIndex={0} role="region" aria-label="کارتی که مهمان می‌بیند">
          {preview}
        </div>
      </div>

      <footer className={L.saveBar}>
        {sure ? (
          <>
            <span className={L.saveState} data-warn="">
              «{item.title}» برای همیشه از منو برداشته شود؟
            </span>
            <button type="button" className={`${kit.btnGhost} ${L.small}`} onClick={() => setSure(false)}>
              نه
            </button>
            <button type="button" className={kit.btnDanger} onClick={remove} disabled={busy}>
              بله، حذف شود
            </button>
          </>
        ) : leaving ? (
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

/** a choice inside a form: a box that is ticked, kept with «ذخیره» (a switch only where a press acts at once) */
function Toggle({ on, onChange, label, hint }: { on: boolean; onChange: (v: boolean) => void; label: string; hint: string }) {
  return (
    <button type="button" role="checkbox" aria-checked={on} className={L.check} onClick={() => onChange(!on)}>
      <span className={L.checkBox} aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="m5 12 5 5 9-10" />
        </svg>
      </span>
      <span className={L.checkText}>
        {label}
        <small>{hint}</small>
      </span>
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
  seed,
  count,
  onClose,
  onSaved,
  onDeleted,
  onError,
}: {
  category: DeskCategory | 'new' | null
  /** a new category starts in the meal in hand, with that meal's hours */
  seed?: Partial<DeskCategory>
  count: number
  onClose: () => void
  onSaved: (c: DeskCategory, isNew: boolean) => void
  onDeleted: (id: number, title: string) => void
  onError: (t: string) => void
}) {
  const fresh: DeskCategory = { id: 0, title: '', intro: '', emblem: 'cup', ink: 'clay', visible: true, order: 999, notes: [], meal: 'always', servedFrom: '', servedTo: '', ...seed }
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
    <Sheet open={Boolean(category)} onClose={onClose} title={isNew ? 'دسته تازه' : `دسته «${d.title}»`} tone="night">
      <div className={NIGHT} style={{ display: 'contents' }}>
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
      </div>
    </Sheet>
  )
}
