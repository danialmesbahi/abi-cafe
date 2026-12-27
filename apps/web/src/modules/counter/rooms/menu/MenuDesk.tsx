'use client'

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { haystack, matchScore } from '@/lib/soundsLike'
import { Emblem } from '@/ui/Emblem'
import { DIET_TAGS, EMBLEMS, INKS, MEALS, type Emblem as EmblemKey, type Ink } from '@/modules/menu/constants'
import { seasonAutoLabel, seasonPhase } from '@/modules/menu/season'
import { tehranDate } from '@/lib/tehran'
import { faNum, toFaDigits } from '@/lib/persian'
import { SkinPicker } from './SkinPicker'
import { FOLLOW_INK, INK_SKIN } from '@/modules/menu/skins'
import { Icon, type IconName } from '@/ui/Icon'
import { Button } from '@/ui/Button'
import { Check, Field, FieldHint, FieldLabel, Input, SearchField, Textarea } from '@/ui/Field'
import { Sheet, SheetActions } from '@/ui/Sheet'
import { useToast } from '@/ui/Toast'
import { Empty } from '@/ui/Empty'
import { Toggle } from '@/ui/Toggle'
import { Segment, Segmented } from '@/ui/Segmented'
import { Chip } from '@/ui/Chip'
import { MoveKeys } from '@/ui/MoveKeys'
import { ThumbKey } from '@/ui/ThumbKey'
import { Swatch, Swatches } from '@/ui/Swatches'
import { Press } from '@/ui/Press'
import { ShelvesView } from './Shelves'
import { Dropdown, TimePick, type Option } from '@/ui/Dropdown'
import { Finder } from '@/ui/Finder'
import { EditColumn } from '@/ui/EditPanel'
import { Card } from '@/ui/Card'
import { DeskSide, SideDesk } from '@/ui/SideDesk'
import { roomScrollBack, roomScrollTo, roomScrollY } from '../HeldPage'
import { deleteCategoryAction, deleteItemAction, reorderCategoriesAction, reorderItemsAction, saveCategoryAction, setCategoryVisibleAction, setItemFlagsAction, setTasteAction } from './actions'
import type { Desk, DeskCategory, DeskItem } from './data'
import { AddedItem } from './AddedItem'
import { INK_HEX, MEAL_TABS, blank, priceText, type MealKey } from './desk'
import { ItemPanel } from './ItemPanel'
import type { Part } from './ItemParts'
import { NIGHT } from './night'
import styles from './menudesk.module.css'
import R from './room.module.css'
import { BadgesView, FlavorView, MealsView, SeasonsView, SignView } from './views'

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

const hourFa = (h: string) => faNum(Number(h.slice(0, 2))) + (h.slice(3) === '00' ? '' : `:${toFaDigits(h.slice(3))}`)
function mealHours(meal: MealKey, cats: DeskCategory[]) {
  if (meal === 'always') return 'همه روز'
  const c = cats.find((x) => x.meal === meal && x.servedFrom && x.servedTo)
  if (!cats.some((x) => x.meal === meal)) return 'ندارد'
  return c ? `${hourFa(c.servedFrom)} تا ${hourFa(c.servedTo)}` : 'بی‌ساعت'
}

type View = 'items' | 'meals' | 'shelves' | 'flavor' | 'seasons' | 'badges' | 'sign'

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
  /** a new item just added: its moment stands in the open item's place */
  const [added, setAdded] = useState<DeskItem | null>(null)
  /** the open item's unfolded parts, kept from one item to the next */
  const [parts, setParts] = useState<Part[]>([])
  /** each empty card is a fresh sheet */
  const [sheet, setSheet] = useState(0)
  const [madeCategory, setMadeCategory] = useState<number | null>(null)
  const [leaving, setLeaving] = useState<{ to: DeskItem | null } | null>(null)
  const isOpen = Boolean(open || added)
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
      setAdded(null)
      setMadeCategory(null)
      dirty.current = false
      // a new card starts with its finer parts folded
      if (to?.id === 0) (setParts([]), setSheet((n) => n + 1))
      // the list's «بیرون از نقشه طعم» opens straight on what is missing
      else if (to && f.gap === 'noTaste') setParts((p) => (p.length ? p : ['taste']))
      setOpen(to)
    },
    [open, f.gap],
  )
  /** another section (or the list again); an open item asks first if it has unsaved changes */
  const show = (v: View) => {
    setSectionsOpen(false)
    if (isOpen) {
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
      } else if (e.key === 'Escape' && isOpen && !document.querySelector('dialog[open]')) {
        go(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, go])

  // wide: the open item fills the screen below wherever its column starts, so its save bar is always in view
  useEffect(() => {
    const el = aside.current
    if (!el) return
    if (!wide) return void (el.style.height = '')
    let raf = 0
    const fit = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        // down to 16px above the screen's foot, in the shell's own (zoomed) pixels
        const zoom = (el as HTMLElement & { currentCSSZoom?: number }).currentCSSZoom ?? 1
        const top = Math.max(el.getBoundingClientRect().top, 16 * zoom)
        el.style.height = `${Math.round((innerHeight - top) / zoom - 16)}px`
      })
    }
    fit()
    addEventListener('scroll', fit, { passive: true, capture: true })
    addEventListener('resize', fit)
    return () => (removeEventListener('scroll', fit, { capture: true }), removeEventListener('resize', fit), cancelAnimationFrame(raf))
  }, [wide, isOpen])

  // wide: the open item takes the section's place at the top; closing it puts you back where you were
  const listY = useRef({ page: 0, frame: 0 })
  useEffect(() => {
    if (!wide) return
    if (isOpen) {
      listY.current = roomScrollY()
      roomScrollTo(0)
    } else if (listY.current.page || listY.current.frame) {
      const y = listY.current
      listY.current = { page: 0, frame: 0 }
      requestAnimationFrame(() => roomScrollBack(y))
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
    // the page, or (wide) the room's held frame
    addEventListener('scroll', onScroll, { passive: true, capture: true })
    return () => (removeEventListener('scroll', onScroll, { capture: true }), cancelAnimationFrame(raf))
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
    if (view === 'items' || view === 'flavor') roomScrollTo(0)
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
      const r = await saveCategoryAction(c.id, { title: c.title, intro: c.intro, emblem: c.emblem, ink: c.ink, cardSkin: c.cardSkin as never, visible: c.visible, notes: c.notes, meal: c.meal, servedFrom: from, servedTo: to })
      if (!r.ok) return toast.fail(r.error)
      setCats((all) => all.map((x) => (x.meal === m ? { ...x, servedFrom: from, servedTo: to } : x)))
      toast.say(`ساعت ${MEAL_TABS.find((t) => t.k === m)!.label}: ${hourFa(from)} تا ${hourFa(to)}.`)
    })
  }

  // in the category in view, not always the first
  const newItem = () => go(blank(mealCats.find((c) => c.id === spy)?.id ?? mealCats[0]?.id ?? cats[0]?.id ?? 0))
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
        <Press
          key={s.v}

          className={R.navKey}
          aria-current={(s.v === view && !isOpen) || undefined}
          onClick={() => show(s.v)}
        >
          <Icon name={SECTION_GLYPH[s.v]} size={18} className={R.navIcon} />
          <span className={R.navName}>{s.label}</span>
          {s.count && <i>{s.count}</i>}
        </Press>
      ))}
    </div>
  )

  return (
    <SideDesk className={R.room} data-open={isOpen ? '' : undefined}>
      {/* the room's own side menu, like the guest menu's: short enough never to scroll */}
      <DeskSide as="aside" className={R.side} aria-label="منوی اتاق">
        <Finder className={R.find} ref={findRef}>
          <div className={R.findRow}>
            <SearchField as="label" surface="staff" className={R.search} onClear={q ? () => (setQ(''), searchRef.current?.focus()) : undefined} slash>
              <Icon name="search" size={20} />
              <span className="sr-only">جستجو در همه منو</span>
              <Input bare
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
            </SearchField>
            {/* phones: the sections are one key away */}
            <Press className={R.sectionsKey} aria-haspopup="dialog" onClick={() => setSectionsOpen(true)}>
              {viewLabel}
              <Icon name="chevronDown" size={16} stroke={2.4} />
            </Press>
          </div>
          <Segmented radio label="وعده‌ها" className={R.meals}>
            {MEAL_TABS.map((m) => (
              <Segment on={meal === m.k} key={m.k} onClick={() => pickMeal(m.k)}>
                {m.label}
                <small>{mealHours(m.k, cats)}</small>
              </Segment>
            ))}
          </Segmented>
        </Finder>

        <nav className={R.box} aria-label="بخش‌های منو">
          {nav}
        </nav>

        <div className={R.sideKeys}>
          {cats.length > 0 && (
            <Button surface="staff" tile variant="cream" className={R.newKey} onClick={newItem}>
              + آیتم تازه
            </Button>
          )}
          <Button surface="staff" variant="text" size="small" href="/menu" external target="_blank" rel="noreferrer" className={R.guestLink}>
            دیدن منوی مهمان
            <Icon name="external" size={14} stroke={2.2} />
          </Button>
        </div>
      </DeskSide>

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
                  <Button surface="staff" tile variant="quiet" size="small" onClick={() => (setQ(''), setF(NO_FILTERS))}>
                    پاک کردن
                  </Button>
                )}
                <span className={R.legend} aria-hidden="true">
                  <Has icon="pic" ok /> عکس <Has icon="words" ok /> توضیح <Has icon="map" ok /> نقشه طعم
                </span>
              </div>
              {/* the meal's categories stay in sight while the list scrolls */}
              {!narrowed && mealCats.length > 1 && (
                <nav className={R.catBar} data-cat-bar="" aria-label={`دسته‌های ${mealLabel}`}>
                  {mealCats.map((c) => (
                    <Press key={c.id} className={R.catChip} data-cat-chip={c.id} aria-current={spy === c.id || undefined} data-hidden={!c.visible || undefined} onClick={() => jump(c.id)} style={{ '--ink': INK_HEX[c.ink] ?? INK_HEX.clay } as React.CSSProperties}>
                      <span className={R.ink} aria-hidden="true" />
                      {c.title}
                    </Press>
                  ))}
                </nav>
              )}
              </div>
            <div className={R.catList}>
            {groups.map(({ c, items: list }) => (
              <Card as="section" key={c.id} className={R.cat} aria-labelledby={`cat-${c.id}`} style={{ '--ink': INK_HEX[c.ink] ?? INK_HEX.clay } as React.CSSProperties}>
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
                      <Chip surface="staff" on={arranging === c.id} onClick={() => setArranging((a) => (a === c.id ? null : c.id))}>
                        <Icon name={arranging === c.id ? 'check' : 'arrange'} size={16} stroke={2.2} />
                        <span className={R.keyWord}>{arranging === c.id ? 'تمام شد' : 'چیدن ترتیب'}</span>
                      </Chip>
                    )}
                    <Button surface="staff" tile size="small" className={R.wideKey} onClick={() => go(blank(c.id))} aria-label={`آیتم تازه در «${c.title}»`}>
                      <Icon name="plus" size={16} stroke={2.4} />
                      آیتم
                    </Button>
                    <Button surface="staff" tile size="small" round onClick={() => setCatEditing(c)} aria-label={`ویرایش دسته «${c.title}»`} title="ویرایش دسته">
                      <Icon name="pen" size={17} />
                    </Button>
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
                  <Press className={R.emptyCat} onClick={() => go(blank(c.id))}>
                    این دسته هنوز آیتمی ندارد. <b>+ آیتم تازه در «{c.title}»</b>
                  </Press>
                )}
              </Card>
            ))}
            </div>
            {!cats.length && (
              <Empty surface="staff">
                <p>منو هنوز دسته‌ای ندارد. اول یک دسته بساز، مثل «قهوه داغ».</p>
                <Button surface="staff" variant="cream" onClick={() => setCatEditing('new')}>
                  + دسته تازه
                </Button>
              </Empty>
            )}
            {cats.length > 0 && !mealCats.length && !narrowed && (
              <Empty surface="staff">
                <p>{mealLabel} هنوز دسته‌ای ندارد. اگر این وعده را سرو می‌کنید، یک دسته برایش بساز تا روی منو بیاید.</p>
                <Button surface="staff" variant="cream" onClick={() => (setNewMeal(meal), setCatEditing('new'))}>
                  + دسته تازه برای {mealLabel}
                </Button>
              </Empty>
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
        <ThumbKey label="آیتم تازه" onClick={newItem}>
          <Icon name="plus" size={18} stroke={2.6} /> آیتم
        </ThumbKey>
      )}

      <EditColumn as="aside" className={R.editCol} aria-label="آیتم باز" ref={aside}>
        {open ? (
          <ItemPanel
            key={open.id || `new-${sheet}`}
            item={open}
            wide={wide}
            items={items}
            categories={cats}
            shelves={shelves}
            canPrices={desk.canPrices}
            showPrices={desk.showPrices}
            parts={parts}
            onParts={setParts}
            madeCategory={madeCategory}
            onNewCategory={() => (setNewMeal((catOf.get(open.category)?.meal || 'always') as MealKey), setCatEditing('new'))}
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
              setMadeCategory(null)
              // a new item gets its moment, unless you were on your way somewhere else
              if (isNew && !leaving) {
                setOpen(null)
                setAdded(saved)
                return router.refresh()
              }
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
        ) : added ? (
          <AddedItem
            item={added}
            wide={wide}
            category={catOf.get(added.category)}
            shelves={shelves}
            showPrices={desk.showPrices}
            onAnother={() => go(blank(added.category))}
            onFinish={() => go(items.find((x) => x.id === added.id) ?? added)}
            onClose={() => go(null)}
            onUndo={async () => {
              const r = await deleteItemAction(added.id)
              if (!r.ok) return toast.fail(r.error)
              setItems((all) => all.filter((x) => x.id !== added.id))
              // back on its own card, as it was written, ready to be put right
              setAdded(null)
              setSheet((n) => n + 1)
              setOpen({ ...added, id: 0, slug: '' })
              toast.say(`«${added.title}» از منو برداشته شد؛ کارتش هنوز اینجاست.`)
            }}
          />
        ) : null}
      </EditColumn>

      <Sheet open={sectionsOpen} onClose={() => setSectionsOpen(false)} title="بخش‌های منو" tone="night">
        {nav}
        <Button surface="staff" variant="text" size="small" href="/menu" external target="_blank" rel="noreferrer" className={R.guestLink}>
          دیدن منوی مهمان
        </Button>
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
          if (isNew && open) setMadeCategory(c.id)
          toast.say(isNew ? `دسته «${c.title}» ساخته شد.` : `دسته «${c.title}» ذخیره شد.`)
          if (isNew && view === 'items' && !open) (setMeal((c.meal || 'always') as MealKey), requestAnimationFrame(() => requestAnimationFrame(() => jump(c.id))))
        }}
        onDeleted={(id, title) => {
          setCats((all) => all.filter((x) => x.id !== id))
          setCatEditing(null)
          toast.say(`دسته «${title}» حذف شد.`)
        }}
        onError={toast.fail}
      />
      {toast.view}
    </SideDesk>
  )
}

/** a pull-down filter that reads as a key: «وضعیت: پنهان» */
function Pick({ label, value, options, onChange }: { label: string; value: string; options: Option[]; onChange: (v: string) => void }) {
  return <Dropdown look="key" label={label} prefix={label} all="همه" value={value} options={options} onChange={onChange} />
}

type HasIcon = 'pic' | 'words' | 'map'
const HAS_GLYPH: Record<HasIcon, IconName> = { pic: 'picture', words: 'text', map: 'chart' }
/** one part of the guest's card: lit when it is there, faint and crossed when it is not */
function Has({ icon, ok }: { icon: HasIcon; ok: boolean }) {
  return (
    <span className={R.hasIcon} data-ok={ok || undefined} aria-hidden="true">
      <Icon name={HAS_GLYPH[icon]} size={18} />
    </span>
  )
}

/** the small drawing beside each section's name */
const SECTION_GLYPH: Record<View, IconName> = {
  items: 'text',
  meals: 'clock',
  shelves: 'shelves',
  flavor: 'chart',
  seasons: 'calendar',
  badges: 'star',
  sign: 'signboard',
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
      <Press className={R.rowMain} onClick={onOpen} aria-current={here || undefined}>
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
      </Press>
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
        <MoveKeys name={i.title} first={first} last={last} onMove={onMove} className={R.move} />
      ) : (
        <Toggle bare on={shown} onChange={() => onShown()} label={`«${i.title}» روی منوی مهمان‌ها`} />
      )}
    </li>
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
  const fresh: DeskCategory = { id: 0, title: '', intro: '', emblem: 'cup', ink: 'clay', cardSkin: FOLLOW_INK, visible: true, order: 999, notes: [], meal: 'always', servedFrom: '', servedTo: '', ...seed }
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
      <Field surface="staff" as="label">
        <FieldLabel surface="staff">نام</FieldLabel>
        <Input surface="staff" value={d.title} maxLength={60} onChange={(e) => set('title', e.target.value)} autoFocus={isNew} />
      </Field>
      <Field surface="staff" as="label">
        <FieldLabel surface="staff">یک خط معرفی (اختیاری)</FieldLabel>
        <Input surface="staff" value={d.intro} maxLength={160} onChange={(e) => set('intro', e.target.value)} />
      </Field>
      <Field surface="staff">
        <FieldLabel surface="staff">نقش تمبر</FieldLabel>
        <Swatches label="نقش تمبر" className={styles.emblems}>
          {EMBLEMS.map((e) => (
            <Swatch key={e.value} on={d.emblem === e.value} label={e.label} onClick={() => set('emblem', e.value)}>
              <Emblem name={e.value} size={40} />
            </Swatch>
          ))}
        </Swatches>
      </Field>
      <Field surface="staff">
        <FieldLabel surface="staff">رنگ جوهر</FieldLabel>
        <Swatches label="رنگ جوهر" className={styles.inks}>
          {INKS.map((i) => (
            <Swatch key={i.value} on={d.ink === i.value} label={i.label} color={INK_HEX[i.value]} size={42} onClick={() => set('ink', i.value)} />
          ))}
        </Swatches>
      </Field>
      <Field surface="staff">
        <FieldLabel surface="staff">پوسته کارت‌ها روی منو</FieldLabel>
        <SkinPicker label="پوسته کارت‌ها روی منو" value={d.cardSkin} follow={{ value: FOLLOW_INK, label: 'هم‌رنگ جوهر', skin: INK_SKIN[d.ink as Ink] ?? 'house' }} onChange={(v) => set('cardSkin', v)} />
        <FieldHint surface="staff">همه آیتم‌های این دسته این پوسته را می‌پوشند، مگر آیتمی که پوسته خودش را دارد؛ پنجره‌ای که با زدن کارت باز می‌شود هم همین رنگ را می‌گیرد. اندازه و شکل کارت عوض نمی‌شود؛ آیتم فصلی همیشه طرح ماهش را دارد.</FieldHint>
      </Field>
      <Check surface="staff" checked={d.visible} onChange={(e) => set('visible', e.target.checked)} hint="خاموش: دسته و آیتم‌هایش از منو برداشته می‌شوند">
        روی منوی مهمان‌ها
      </Check>
      <Field surface="staff" as="label">
        <FieldLabel surface="staff">کی سرو می‌شود؟</FieldLabel>
        <Dropdown label="کی سرو می‌شود؟" value={d.meal} options={MEALS.map((m) => ({ k: m.value, label: m.label }))} onChange={(v) => set('meal', v)} />
        <FieldHint surface="staff">
          {d.meal === 'always' ? 'همیشه روی منو، از صبح تا شب.' : `فقط در ساعت‌های زیر، بالای منو و با کارت خودش. ساعت برای همه دسته‌های ${MEALS.find((m) => m.value === d.meal)?.label} یکی است.`}
        </FieldHint>
      </Field>
      {d.meal !== 'always' && (
        <>
          <Field surface="staff">
            <FieldLabel surface="staff">ساعت سرو</FieldLabel>
            <span className={R.hours} data-form="">
              <TimePick value={d.servedFrom} label="شروع" onChange={(v) => set('servedFrom', v)} />
              <span aria-hidden="true">تا</span>
              <TimePick value={d.servedTo} label="پایان" onChange={(v) => set('servedTo', v)} />
            </span>
          </Field>
        </>
      )}
      <Field surface="staff">
        <FieldLabel surface="staff">کادرهای توضیح (مثل «سیروپ‌های انتخابی»)</FieldLabel>
        {d.notes.map((n, k) => (
          <div key={k} className={styles.noteBox}>
            <Input surface="staff" value={n.title} maxLength={60} placeholder="عنوان" aria-label="عنوان کادر" onChange={(e) => set('notes', d.notes.map((x, j) => (j === k ? { ...x, title: e.target.value } : x)))} />
            <Textarea surface="staff" value={n.body} maxLength={300} placeholder="متن" aria-label="متن کادر" rows={2} onChange={(e) => set('notes', d.notes.map((x, j) => (j === k ? { ...x, body: e.target.value } : x)))} />
            <Button surface="staff" variant="text" className={styles.unset} onClick={() => set('notes', d.notes.filter((_, j) => j !== k))}>
              برداشتن این کادر
            </Button>
          </div>
        ))}
        {d.notes.length < 4 && (
          <Button surface="staff" variant="ghost" onClick={() => set('notes', [...d.notes, { title: '', body: '' }])}>
            + کادر
          </Button>
        )}
      </Field>
      <SheetActions>
        {!isNew && (
          <Button
            surface="staff" variant="danger"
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
          </Button>
        )}
        <Button
          surface="staff"
          disabled={busy || !d.title.trim()}
          onClick={() =>
            start(async () => {
              const r = await saveCategoryAction(isNew ? null : d.id, { title: d.title, intro: d.intro, emblem: d.emblem as never, ink: d.ink as never, cardSkin: d.cardSkin as never, visible: d.visible, notes: d.notes, meal: d.meal as never, servedFrom: d.servedFrom, servedTo: d.servedTo })
              if (!r.ok) return onError(r.error)
              onSaved({ ...d, id: r.id }, isNew)
            })
          }
        >
          {isNew ? 'بساز' : 'ذخیره'}
        </Button>
      </SheetActions>
      </div>
    </Sheet>
  )
}
