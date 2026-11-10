'use client'

import dynamic from 'next/dynamic'
import { flushSync } from 'react-dom'
import Image from 'next/image'
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { track } from '@/modules/analytics/client'
import { formatPrice, searchKey, toFaDigits } from '@/lib/persian'
import { Emblem } from '@/ui/Emblem'
import type { MenuCategoryVM, MenuItemVM, MenuSettingsVM } from '../queries'
import { ItemCard } from './ItemCard'
import { ItemRow } from './ItemRow'
import { ItemSheet } from './ItemSheet'
import { DieCard } from './DieCard'
import { HourPicks } from './HourPicks'
import { MenuHero, type Daypart } from './MenuHero'
import { SeasonTile } from './SeasonFeature'
import { centerInk } from '../inkCenter'
import { DISC_ART, ITEM_ART } from './itemArt'
import { MOODS, fits, fitsAll, hourFa, mealsNow, moodInWords, moodLabel, tehranMinutes, type MealNow, type Mood } from '../mood'
import type { Meal } from '../constants'
import { MealGlyph } from './MealGlyph'
import { pushPopupStep } from './popupStep'
import { TableBell } from '@/modules/tables/TableBell'
import { Tray } from './Tray'
import { useFreshMenu } from './useFreshMenu'
import { addToTray, type TrayStock } from './trayStore'
import { defaultPicks, needsChoice, pickOf, type Pick } from '../choices'
import styles from './menu.module.css'
import rowStyles from './itemRow.module.css'

const FlavorMap = dynamic(() => import('./FlavorMap').then((m) => m.FlavorMap), { ssr: false })

/** Each meal's chapter opens on its own table, drawn from above (design/generated/v2/menu-banners): the
 *  café's bar on the wool runner, the breakfast on the gingham, the dinner on the walnut slab by candle. */
const MEAL_ART: Record<string, string | undefined> = {
  always: '/brand/meals/cafe',
  breakfast: '/brand/meals/breakfast',
  dinner: '/brand/meals/dinner',
}

const DAYPART: Record<Daypart, { hello: string; line: string; until: string }> = {
  morning: { hello: 'صبح بخیر', line: 'برای بیدار شدن', until: 'تا ساعت ۱۱ صبح' },
  noon: { hello: 'ظهر بخیر', line: 'برای خنک شدن', until: 'تا ساعت ۴ عصر' },
  evening: { hello: 'عصر بخیر', line: 'برای عصرِ آرام', until: 'تا ساعت ۷ شب' },
  night: { hello: 'شب بخیر', line: 'بی‌کافئین، برای خواب راحت', until: 'تا صبح' },
}

/** Bushehr's own day: morning till 11, noon till 4, the late afternoon till 7 (sunset), then night. */
function daypartNow(): Daypart {
  const h = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Asia/Tehran' }).format(new Date()))
  if (h >= 5 && h < 11) return 'morning'
  if (h >= 11 && h < 16) return 'noon'
  if (h >= 16 && h < 19) return 'evening'
  return 'night'
}

/** What suits this hour, from the menu's own data (temperature, strength, caffeine): never invented. */
function suggest(items: MenuItemVM[], part: Daypart): MenuItemVM[] {
  const ok = items.filter((i) => i.status === 'available' && i.image)
  const fit = (i: MenuItemVM) => {
    if (part === 'morning') return i.temp === 'hot' && (i.strength ?? 0) >= 5
    if (part === 'noon') return i.temp === 'cold'
    if (part === 'evening') return i.temp === 'hot' && (i.tags.includes('local') || (i.strength ?? 10) <= 5)
    return i.tags.includes('caffeine-free')
  }
  const rank = (i: MenuItemVM) => (i.isSpecial ? 0 : i.isRecommended ? 1 : 2)
  return ok
    .filter(fit)
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, 6)
}

type Group = { key: string; label: string; meal: MealNow | null; categories: MenuCategoryVM[] }

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * «میز آبی»: the menu as a table you sit at.
 *  - server-rendered in full (fast QR first paint, crawlable), enhanced on the client
 *  - drinks are drawn, standing on coasters; tap to open, + to put one on the table's tray
 *  - a flavour map to find a drink by how strong / how sweet you want it
 *  - suggestions for this hour, Persian-aware search, a die for the undecided
 *  - ?item=slug deep links; Back closes the card
 */
export function MenuExperience({
  categories: servedCategories,
  settings: servedSettings,
  rendered,
  stories = {},
  layout = 'rows',
}: {
  categories: MenuCategoryVM[]
  settings: MenuSettingsVM
  /** when the server made this copy (ms); the menu asks for anything changed since (useFreshMenu) */
  rendered?: number
  /** the newest journal story that names each item (by item slug), linked from its card */
  stories?: Record<string, { title: string; slug: string }>
  /** rows (each item a horizontal card, ItemRow: the menu) or cards (the older grid of ItemCard) */
  layout?: 'cards' | 'rows'
}) {
  const { categories, settings } = useFreshMenu({ categories: servedCategories, settings: servedSettings }, rendered)
  // The page's first category, as the server lays it out (the café first: no meal is open until the
  // guest's clock is known), so the bar never starts on a meal further down.
  const [active, setActive] = useState(() => (categories.find((c) => c.meal === 'always') ?? categories[0])?.slug ?? '')
  const [openSlug, setOpenSlug] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [view, setView] = useState<'list' | 'map'>('list')
  const [part, setPart] = useState<Daypart | null>(null)
  const [rolling, setRolling] = useState(false)
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  const seenCats = useRef(new Set<string>())
  const railClicked = useRef(0)

  const items = useMemo(() => categories.flatMap((c) => c.items), [categories])
  const bySlug = useMemo(() => new Map(items.map((i) => [i.slug, i])), [items])
  // what the tray checks its lines against; new each time the page refreshes from the counter
  const stock = useMemo(
    () => new Map<string, TrayStock>(items.map((i) => [i.slug, { soldOut: i.status === 'soldOut', prices: { '': i.price, ...Object.fromEntries(i.variants.map((v) => [v.label, v.price])) } }])),
    [items],
  )
  const catBySlug = useMemo(() => new Map(categories.map((c) => [c.slug, c])), [categories])
  const index = useMemo(
    () =>
      items.map((i) => ({
        item: i,
        key: searchKey([i.title, i.latinName, i.description, ...i.variants.map((v) => v.label), ...i.ingredients, catBySlug.get(i.categorySlug)?.title].filter(Boolean).join(' ')),
      })),
    [items, catBySlug],
  )

  // Time of day is the guest's clock in Bushehr, known only in the browser (keeps the HTML cacheable).
  // `?hour=night` (morning | noon | evening | night) previews another hour.
  useEffect(() => {
    const forced = new URLSearchParams(location.search).get('hour') as Daypart | null
    if (forced && forced in DAYPART) return setPart(forced)
    setPart(daypartNow())
    const t = setInterval(() => setPart(daypartNow()), 5 * 60_000)
    return () => clearInterval(t)
  }, [])
  // The box is uncontrolled, so anything typed before the page finished loading (slow phones) is kept.
  useEffect(() => {
    const v = searchRef.current?.value
    if (v) setQuery(v)
  }, [])
  const canPick = useMemo(() => items.some((i) => i.status === 'available' && i.image), [items])

  /* ---------- item card: URL-addressable, Back closes it */
  const openItem = useCallback(
    (slug: string, via: string) => {
      const it = bySlug.get(slug)
      if (!it) return
      // Safari does not focus a tapped button (it focuses <main> instead), so fall back to the item's own card.
      const active = document.activeElement as HTMLElement | null
      returnFocus.current = active?.matches('button, a, input, [role="slider"]')
        ? active
        : document.querySelector<HTMLElement>(`article[data-slug="${CSS.escape(slug)}"] button[aria-haspopup]`)
      const url = new URL(location.href)
      url.searchParams.set('item', slug)
      pushPopupStep({ abiItem: slug }, url)
      setOpenSlug(slug)
      track('menu_item_open', { slug, title: it.title, category: it.categorySlug, via })
    },
    [bySlug],
  )

  const closeItem = useCallback(() => {
    if (history.state?.abiItem) history.back()
    else {
      const url = new URL(location.href)
      url.searchParams.delete('item')
      history.replaceState(history.state, '', url)
      setOpenSlug(null)
    }
  }, [])

  useEffect(() => {
    const fromUrl = () => {
      const slug = new URLSearchParams(location.search).get('item')
      setOpenSlug(slug && bySlug.has(slug) ? slug : null)
    }
    fromUrl()
    addEventListener('popstate', fromUrl)
    return () => removeEventListener('popstate', fromUrl)
  }, [bySlug])

  useEffect(() => {
    if (openSlug === null && returnFocus.current) {
      returnFocus.current.focus({ preventScroll: true })
      returnFocus.current = null
    }
  }, [openSlug])

  /* ---------- the tray: the drawing flies from the card to the tray */
  const flyToTray = (from: HTMLElement | null) => {
    if (!from || reduced()) return
    const img = (from.matches('img') ? from : from.querySelector('img')) as HTMLImageElement | null
    const src = img?.currentSrc || img?.src
    if (!img || !src) return
    const a = img.getBoundingClientRect()
    if (!a.width) return
    requestAnimationFrame(() => {
      const target = document.querySelector('#abi-tray [data-tray-target]')?.getBoundingClientRect()
      if (!target) return
      const ghost = document.createElement('img')
      ghost.src = src
      ghost.alt = ''
      ghost.className = styles.ghost!
      Object.assign(ghost.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` })
      document.body.append(ghost)
      const dx = target.left + target.width / 2 - (a.left + a.width / 2)
      const dy = target.top + target.height / 2 - (a.top + a.height / 2)
      const s = Math.max(0.12, 34 / a.width)
      ghost
        .animate(
          [
            { transform: 'translate(0,0) scale(1) rotate(0deg)', opacity: 1 },
            { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 90}px) scale(${(1 + s) / 1.7}) rotate(-14deg)`, opacity: 1, offset: 0.5 },
            { transform: `translate(${dx}px, ${dy}px) scale(${s}) rotate(8deg)`, opacity: 0.4 },
          ],
          { duration: 720, easing: 'cubic-bezier(.45,.05,.35,1)' },
        )
        .finished.finally(() => ghost.remove())
    })
  }

  const add = (item: MenuItemVM, variant: string | undefined, price: number | null, from: HTMLElement | null, via: string) => {
    addToTray({ slug: item.slug, title: item.title, variant, price, art: item.image?.thumb })
    flyToTray(from)
    setToast({ id: Date.now(), text: `${item.title}${variant ? ` (${variant})` : ''} روی سینی رفت` })
    track('menu_tray_add', { slug: item.slug, variant: variant ?? '', via })
  }

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(t)
  }, [toast])

  // A drink with choices (which beans, which milk) is picked in the + key's little card first;
  // from anywhere else (the die) its sheet opens instead.
  const addNow = (item: MenuItemVM, from: HTMLElement | null, pick?: Pick) => {
    if (!pick && needsChoice(item)) return openItem(item.slug, 'add')
    const p = pick ?? pickOf(item, defaultPicks(item))
    add(item, p.label, p.price, from, 'card')
  }
  // The cards' keys stay the same functions from render to render, so a change that is not theirs
  // (the category being read, the bar sticking) never redraws the whole menu's cards (memo, ItemRow).
  const latestAdd = useRef(addNow)
  latestAdd.current = addNow
  const quickAdd = useCallback((item: MenuItemVM, from: HTMLElement | null, pick?: Pick) => latestAdd.current(item, from, pick), [])
  const openFromList = useCallback((slug: string) => openItem(slug, 'list'), [openItem])
  const openFromSearch = useCallback((slug: string) => openItem(slug, 'search'), [openItem])

  /* ---------- the kitchen's meals: which are being served at this minute in Bushehr */
  // `?at=08:30` previews another time (with `?hour=` for the table); otherwise Bushehr's clock.
  // Drawn first for the hour the page was made, so the meal being served is already on top and
  // nothing jumps once the clock is read (an hour or two off at most, then corrected).
  const [now, setNow] = useState<number | null>(rendered ? tehranMinutes(new Date(rendered)) : null)
  useEffect(() => {
    const at = new URLSearchParams(location.search).get('at')
    if (at && /^\d{1,2}:\d{2}$/.test(at)) return setNow(Number(at.split(':')[0]) * 60 + Number(at.split(':')[1]))
    setNow(tehranMinutes())
    const t = setInterval(() => setNow(tehranMinutes()), 60_000)
    return () => clearInterval(t)
  }, [])
  // Known from the data on the server already (no shift on the hero); which one is open waits for the clock.
  const meals = useMemo(() => mealsNow(categories, now), [categories, now])
  const cafe = useMemo(() => categories.filter((c) => c.meal === 'always'), [categories])
  // The menu in groups: the meal being served now, the café (all day), then the meals out of their
  // hours (there to look at and choose for later). Without kitchen meals it is just the café.
  const groups = useMemo<Group[]>(() => {
    const g = (m: MealNow): Group => ({ key: m.meal, label: m.label, meal: m, categories: m.categories })
    const cafeGroup: Group[] = cafe.length ? [{ key: 'always', label: 'کافه', meal: null, categories: cafe }] : []
    return [...meals.filter((m) => m.open).map(g), ...cafeGroup, ...meals.filter((m) => !m.open).map(g)]
  }, [meals, cafe])
  const grouped = meals.length > 0
  const shown = useMemo(() => groups.flatMap((g) => g.categories), [groups])
  const groupOf = useMemo(() => new Map(groups.flatMap((g) => g.categories.map((c) => [c.slug, g] as const))), [groups])
  const isClosed = (g?: Group) => Boolean(g?.meal && !g.meal.open)
  const closedSlugs = useMemo(() => new Set(groups.filter((g) => isClosed(g)).flatMap((g) => g.categories.map((c) => c.slug))), [groups])
  const picks = useMemo(() => (part ? suggest(items.filter((i) => !closedSlugs.has(i.categorySlug)), part) : []), [items, part, closedSlugs])
  // Once the guest's hour is known the meal being served moves first: the bar follows it until the guest scrolls or picks.
  const firstShown = shown[0]?.slug ?? ''
  useEffect(() => {
    if (!railClicked.current && scrollY < 200) setActive(firstShown)
  }, [firstShown])

  /* ---------- moods: they add up, and the whole menu follows at once */
  const [moods, setMoods] = useState<Mood[]>([])
  const [unfolded, setUnfolded] = useState<Set<string>>(new Set())
  const filtering = moods.length > 0
  const toggleMood = (m: Mood) => {
    setMoods((all) => (all.includes(m) ? all.filter((x) => x !== m) : [...all, m]))
    setUnfolded(new Set())
    if (view !== 'list') setView('list')
  }
  const clearMoods = () => {
    setMoods([])
    setUnfolded(new Set())
  }
  // what can be ordered now: the moods and the die look only at these
  const shownItems = useMemo(() => shown.filter((c) => !closedSlugs.has(c.slug)).flatMap((c) => c.items), [shown, closedSlugs])
  // «گیاهی» and «با گوشت» are about the kitchen's dishes: they find them in a meal out of its hours too
  // (there to look at and choose for later, its + closed), so at night they are not a dead end
  const kitchenMood = moods.some((m) => m === 'veg' || m === 'meat')
  const moodPool = useMemo(() => (kitchenMood ? shown.flatMap((c) => c.items) : shownItems), [kitchenMood, shown, shownItems])
  const matches = useMemo(() => (filtering ? moodPool.filter((i) => fitsAll(i, moods)) : shownItems), [moodPool, shownItems, moods, filtering])
  const matchCount = (c: MenuCategoryVM) => (filtering ? c.items.filter((i) => fitsAll(i, moods)).length : c.items.length)
  const moodWords = moods.map(moodLabel).join(' و ')
  const whyWords = useMemo(() => (filtering ? moods.map(moodLabel) : undefined), [filtering, moods])
  // No dead ends: when the moods cannot meet, offer the ones that do (each mood alone, with its count).
  const ways = useMemo(
    () =>
      filtering && matches.length === 0
        ? moods
            .map((m) => ({ keep: moods.filter((x) => x !== m), drop: m }))
            .map((w) => ({ ...w, n: moodPool.filter((i) => fitsAll(i, w.keep)).length }))
            .filter((w) => w.n > 0 && w.keep.length > 0)
            .sort((a, b) => b.n - a.n)
        : [],
    [filtering, matches.length, moods, moodPool],
  )

  /* ---------- scroll spy: which category is under the reader's eye */
  useEffect(() => {
    if (view !== 'list') return
    const sections = shown.map((c) => document.getElementById(`cat-${c.slug}`)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        if (Date.now() - railClicked.current < 1500) return
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setActive(hit.target.id.replace(/^cat-/, ''))
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    // Above the first category (the top of the page, after a reload or a jump up from the footer) no
    // section crosses the line, so the last one read would stay lit: there it is the first one.
    // (read once a frame, in the frame itself: a read on every scroll event forces the page's layout each time)
    const first = sections[0]
    let frame = 0
    const read = () => {
      frame = 0
      if (first && Date.now() - railClicked.current > 1500 && first.getBoundingClientRect().top > innerHeight * 0.4) setActive(first.id.replace(/^cat-/, ''))
    }
    const atTop = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }
    read()
    addEventListener('scroll', atTop, { passive: true })
    return () => {
      io.disconnect()
      removeEventListener('scroll', atTop)
      cancelAnimationFrame(frame)
    }
  }, [shown, view, moods])

  /* ---------- on a phone the categories are one rail, every meal's one after another: swiped by
     hand past the café's last category, the breakfast's begin and the meals on top follow the rail;
     the page's own place takes over again as soon as the page scrolls */
  const [railMeal, setRailMeal] = useState<string | null>(null)
  const byHand = useRef(0)
  const touchRail = () => {
    byHand.current = Date.now()
  }
  const onRailScroll = () => {
    const rail = railRef.current
    if (!rail || !grouped || Date.now() - byHand.current > 1200 || matchMedia('(min-width: 1000px)').matches) return
    byHand.current = Date.now()
    // the category a third of the way in from the rail's start (the right, in Persian)
    const rr = rail.getBoundingClientRect()
    const x = document.dir === 'rtl' ? rr.right - rr.width / 3 : rr.left + rr.width / 3
    const hit = [...rail.querySelectorAll<HTMLElement>('[data-in]')].find((el) => {
      const b = el.getBoundingClientRect()
      return b.left <= x && b.right >= x
    })
    if (hit?.dataset.in) setRailMeal(hit.dataset.in)
  }
  useEffect(() => {
    if (!railMeal) return
    const y0 = scrollY
    const back = () => Math.abs(scrollY - y0) > 40 && setRailMeal(null)
    addEventListener('scroll', back, { passive: true })
    return () => removeEventListener('scroll', back)
  }, [railMeal])

  useEffect(() => {
    if (!active) return
    setRailMeal(null)
    for (const rail of [railRef.current]) {
      const btn = rail?.querySelector<HTMLElement>(`[data-slug="${CSS.escape(active)}"]`)
      if (!btn || !rail) continue
      const r = btn.getBoundingClientRect()
      const rr = rail.getBoundingClientRect()
      // an absolute target (scrollTo), so a newer chip always wins over a glide still under way
      const off = r.left < rr.left + 8 || r.right > rr.right - 8 ? r.left + r.width / 2 - (rr.left + rr.width / 2) : 0
      rail.scrollTo({ left: rail.scrollLeft + off, behavior: reduced() || !off ? 'auto' : 'smooth' })
      // a desktop: the side menu's list scrolls on its own (the controls above it stay); keep the one being read in view
      const list = rail.parentElement
      if (list && list.scrollHeight > list.clientHeight) {
        const lr = list.getBoundingClientRect()
        if (r.top < lr.top + 8 || r.bottom > lr.bottom - 28) list.scrollBy({ top: r.top + r.height / 2 - (lr.top + lr.height / 2), behavior: reduced() ? 'auto' : 'smooth' })
      }
    }
    if (!seenCats.current.has(active)) {
      seenCats.current.add(active)
      track('menu_category_view', { slug: active })
    }
  }, [active])

  /* ---------- the bar stays at the top while reading, always at the same height (nothing under it
     ever moves when it sticks) */
  const barRef = useRef<HTMLDivElement>(null)
  const stickRef = useRef<HTMLSpanElement>(null)
  const [stuck, setStuck] = useState(false)
  // on a phone beside the meals the search is a key until it is pressed
  const [searchOpen, setSearchOpen] = useState(false)
  // a press on that key (now ×) closes the field: the field's own blur must not reopen it first
  const keyDown = useRef(0)
  // on a phone the moods open as a panel from their key, over the page
  const [moodsOpen, setMoodsOpen] = useState(false)
  useEffect(() => {
    if (!moodsOpen) return
    const away = (e: PointerEvent) => !(e.target as HTMLElement).closest('#menu-moods, [aria-controls="menu-moods"]') && setMoodsOpen(false)
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setMoodsOpen(false)
    addEventListener('pointerdown', away)
    addEventListener('keydown', esc)
    return () => {
      removeEventListener('pointerdown', away)
      removeEventListener('keydown', esc)
    }
  }, [moodsOpen])
  useEffect(() => {
    const el = stickRef.current
    if (!el) return
    const io = new IntersectionObserver(([en]) => setStuck(Boolean(en && !en.isIntersecting && en.boundingClientRect.top < 120)), { rootMargin: '-120px 0px 0px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  // On a phone the stuck bar takes the header's place: the header stays tucked away until the bar
  // lets go (back at the table), so it never drops in over the bar when you scroll up.
  useEffect(() => {
    const html = document.documentElement
    if (stuck && matchMedia('(max-width: 999px)').matches) html.dataset.headerHold = ''
    else delete html.dataset.headerHold
    return () => {
      delete html.dataset.headerHold
    }
  }, [stuck])

  const scrollToEl = (el: HTMLElement, instant = false) => {
    const side = matchMedia('(min-width: 1000px)').matches
    const off = side ? (el.getBoundingClientRect().top > 0 ? 24 : 100) : (barRef.current?.offsetHeight ?? 0) + 12
    scrollTo({ top: el.getBoundingClientRect().top + scrollY - off, behavior: instant ? 'instant' : reduced() ? 'auto' : 'smooth' })
  }
  const goToCategory = (slug: string, target?: string) => {
    railClicked.current = Date.now()
    setActive(slug)
    const go = () => {
      const el = document.getElementById(target ?? `cat-${slug}`)
      if (!el) return
      scrollToEl(el)
      history.replaceState(history.state, '', `#${slug}`)
    }
    // From the map or a search, the list comes back first, then the page goes to the section.
    if (view !== 'list' || query) {
      if (searchRef.current) searchRef.current.value = ''
      setQuery('')
      setView('list')
      setTimeout(go, 60)
    } else go()
  }

  /* ---------- search */
  const results = useMemo(() => {
    const q = searchKey(query)
    if (q.length < 1) return []
    const terms = q.split(' ')
    return index.filter((x) => terms.every((t) => x.key.includes(t))).map((x) => x.item)
  }, [query, index])
  const searching = query.trim().length > 0
  // a search started far down the page brings its results up under the bar
  const resultsRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = resultsRef.current
    // at once: a glide would be cut short by the next letter typed (the browser keeps the caret in view)
    if (searching && el && el.getBoundingClientRect().top < 0) scrollToEl(el, true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searching])
  const typedMood = searching ? moodInWords(query) : null

  useEffect(() => {
    const q = query.trim()
    if (q.length < 2) return
    const t = setTimeout(() => track('menu_search', { q, results: results.length }), 1200)
    return () => clearTimeout(t)
  }, [query, results.length])

  const clearSearch = () => {
    if (searchRef.current) searchRef.current.value = ''
    setQuery('')
  }

  /* ---------- the die: it rolls among the whole menu that can be ordered now, or among what the
     guest's moods found, and shows its pick on a card where the roll plays out */
  const [rolled, setRolled] = useState<MenuItemVM | null>(null)
  const rollTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const diePool = useMemo(() => (filtering ? matches : shownItems).filter((i) => i.status === 'available' && !closedSlugs.has(i.categorySlug)), [filtering, matches, shownItems, closedSlugs])
  // a meal out of its hours is not in the pool, so then it says «what is served now», not «the menu»
  const dieFrom = filtering
    ? `از بین ${toFaDigits(diePool.length)} مورد ${moodWords}`
    : `از بین همه ${toFaDigits(diePool.length)} ${closedSlugs.size ? 'موردی که الان سرو می‌شه' : 'مورد منو'}`
  const roll = () => {
    if (!diePool.length || rolling) return
    const others = diePool.length > 1 && rolled ? diePool.filter((i) => i.slug !== rolled.slug) : diePool
    setRolled(others[Math.floor(Math.random() * others.length)]!)
    clearTimeout(rollTimer.current)
    if (reduced()) return setRolling(false)
    setRolling(true)
    rollTimer.current = setTimeout(() => setRolling(false), 1050)
  }

  const switchView = (v: 'list' | 'map') => {
    setView(v)
    clearSearch()
    if (v === 'map') track('menu_flavor_map', {})
  }

  const openItemVM = openSlug ? bySlug.get(openSlug) ?? null : null
  const hasAnyItems = items.length > 0
  const emblemOf = (i: MenuItemVM) => catBySlug.get(i.categorySlug)?.emblem ?? 'cup'
  const railArt = (c: MenuCategoryVM) => c.items.find((i) => i.image)?.image
  const seasonal = useMemo(() => items.filter((i) => i.season && i.status === 'available'), [items])
  const whenOpen = (m: MealNow) => `${m.tomorrow ? 'فردا ' : ''}از ساعت ${hourFa(m.from)}`
  // the group whose categories the bar shows: the one being read (or just picked)
  const navGroup = groupOf.get(active) ?? groups[0]
  const goToGroup = (g: Group) => {
    setRailMeal(null)
    const first = g.categories.find((c) => !filtering || matchCount(c) > 0) ?? g.categories[0]
    if (first) goToCategory(first.slug, grouped ? `meal-${g.key}` : undefined)
  }
  // the items as cards on a grid, or as the lines of a printed menu sheet
  const rows = layout === 'rows'
  const Item = rows ? ItemRow : ItemCard
  const itemList = (children: React.ReactNode, { rest = false } = {}) =>
    rows ? (
      <div className={rowStyles.sheet}>
        <ul className={rowStyles.list} data-reveal-kids>
          {children}
        </ul>
      </div>
    ) : (
      <ul className={rest ? `${styles.grid} ${styles.gridRest}` : styles.grid} data-reveal-kids>
        {children}
      </ul>
    )
  const hoursOf = (g: Group) => (g.meal ? `${hourFa(g.meal.from)} تا ${hourFa(g.meal.to)}` : 'همه روز')

  // a white die in three-quarter view, soft at every corner: the lit top with its saffron pip, two
  // sides in the counter's sky (colours in .die* of menu.module.css)
  const dieOutline = 'M13.7 3.9Q16 2.6 18.3 3.9L25.3 7.9Q27.6 9.2 27.6 11.8V20Q27.6 22.6 25.4 23.9L18.2 28.1Q16 29.4 13.8 28.1L6.6 23.9Q4.4 22.6 4.4 20V11.8Q4.4 9.2 6.7 7.9Z'
  const dieIcon = (size: number) => (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" className={styles.die3d}>
      <path d={dieOutline} className={styles.dieTop} />
      <path d="M4.4 11.8Q4.4 9.2 6.7 10.5L16 15.8V26.8Q16 29.4 13.8 28.1L6.6 23.9Q4.4 22.6 4.4 20Z" className={styles.dieLeft} />
      <path d="M16 15.8L25.3 10.5Q27.6 9.2 27.6 11.8V20Q27.6 22.6 25.4 23.9L18.2 28.1Q16 29.4 16 26.8Z" className={styles.dieRight} />
      <path d="M16 15.8L6.9 10.6M16 15.8L25.1 10.6M16 15.8V27" className={styles.dieEdge} />
      <path d={dieOutline} className={styles.dieRim} />
      <ellipse cx="16" cy="9.2" rx="2.8" ry="1.6" className={styles.dieSun} />
      <g className={styles.diePips}>
        <circle cx="7.9" cy="15.2" r="1.8" />
        <circle cx="12.5" cy="23.2" r="1.8" />
        <circle cx="18.9" cy="17.5" r="1.7" />
        <circle cx="21.8" cy="19.2" r="1.7" />
        <circle cx="24.7" cy="20.9" r="1.7" />
      </g>
    </svg>
  )
  const findIcon = (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5L21 21" strokeLinecap="round" />
    </svg>
  )
  const moodChips = (
    <div className={styles.moods} role="group" aria-label="حال‌وهوا">
      {/* only the moods something on the menu fits: «گیاهی» and «با گوشت» come with the kitchen's meals */}
      {MOODS.filter((m) => items.some((i) => fits(i, m.value))).map((m) => (
        <button key={m.value} type="button" className={`toggle ${styles.mood}`} aria-pressed={moods.includes(m.value)} onClick={() => toggleMood(m.value)}>
          <MoodGlyph mood={m.value} />
          {m.label}
        </button>
      ))}
    </div>
  )
  // «چی سفارش بدم؟» («چی بنوشم؟» without the kitchen's meals; the flavour map's key): the guest's own question, and Bozorgmehr (the café's owner) who
  // answers it (FlavorMap) looking out of the key
  const baristaFace = (
    <img src="/brand/flavor/bozorgmehr-v8-face.webp" alt="" width={160} height={160} decoding="async" className={styles.baristaFace} />
  )
  // the moods' panel (a phone): «دیدن ۵ مورد» closes it and goes to what they found
  const showMatches = () => {
    setMoodsOpen(false)
    const el = document.getElementById('menu-list')
    if (el && (el.getBoundingClientRect().top < 0 || el.getBoundingClientRect().top > innerHeight / 2)) scrollToEl(el)
  }
  // the flavour map from the dock or the side menu: a page of its own over the menu, which stays where it was
  const toggleMap = () => switchView(view !== 'map' ? 'map' : 'list')
  const closeMap = useCallback(() => setView('list'), [])
  const catChip = (c: MenuCategoryVM, group?: string) => {
    const art = railArt(c)
    const n = matchCount(c)
    return (
      <a
        key={c.slug}
        href={`#${c.slug}`}
        data-slug={c.slug}
        data-meal={c.meal !== 'always' ? c.meal : undefined}
        data-in={group}
        className={styles.catChip}
        aria-current={view === 'list' && active === c.slug ? 'true' : undefined}
        aria-disabled={n === 0 || undefined}
        onClick={(e) => {
          e.preventDefault()
          if (n > 0) goToCategory(c.slug)
        }}
      >
        <span className={styles.catDisc} aria-hidden="true" data-tide-on="ink">
          {art ? <Image src={art.src} alt="" {...DISC_ART} /> : <Emblem name={c.emblem} size={22} />}
        </span>
        <span>{c.title}</span>
        <span className={styles.catCount}>{toFaDigits(n)}</span>
      </a>
    )
  }
  // every meal's categories one after another, each meal's name before its own: a phone's rail
  // runs on through them, a desktop's side menu reads them as an index
  const catChips = () =>
    grouped
      ? groups.map((g) => (
          <Fragment key={g.key}>
            {/* the meal's name in the rail: a quiet label (its own key is the meal tab above) */}
            <span className={styles.railMeal} data-in={g.key} data-closed={isClosed(g) || undefined} aria-hidden="true" onClick={() => goToGroup(g)}>
              <MealGlyph meal={g.key as Meal} />
              {g.label}
            </span>
            {g.categories.map((c) => catChip(c, g.key))}
          </Fragment>
        ))
      : shown.map((c) => catChip(c))
  // the meal the rail is showing (swiped by hand on a phone), else the one being read
  const mealShown = railMeal ?? navGroup?.key
  const mealTabs = grouped && (
    <div className={styles.mealTabs} role="group" aria-label="وعده‌ها">
      {groups.map((g) => (
        <button key={g.key} type="button" className={styles.mealTab} data-meal={g.key} aria-pressed={mealShown === g.key} data-closed={isClosed(g) || undefined} onClick={() => goToGroup(g)}>
          <MealGlyph meal={g.key as Meal} />
          <span>
            <b>{g.label}</b>
            <small>{hoursOf(g)}</small>
          </span>
          {g.meal?.open && <em>الان</em>}
        </button>
      ))}
    </div>
  )

  return (
    <div className={styles.menu}>
      {/* ─────────── «میز آبی»: the café table from above, the drink of this hour on it */}
      <MenuHero part={part} hello={part ? DAYPART[part].hello : 'خوش آمدید'} announcement={settings.announcement} />

      {/* ─────────── the menu's bar: a question, the moods, the categories */}
      <span ref={stickRef} className={styles.stickMark} aria-hidden="true" />
      {/* on a phone the bar sticks to the top; on a desktop it is a side menu that stays beside the menu */}
      <div className={styles.body}>
      <div ref={barRef} className={`signboard ${styles.barShell}`} data-stuck={stuck || undefined} data-meals={grouped || undefined} data-searching={searchOpen || searching || undefined}>
      <div className={styles.moodBar}>
        <div className={styles.ask}>
          <button
            type="button"
            className={`btn btn--ghost btn--round ${styles.searchKey}`}
            aria-label={searchOpen || searching ? 'بستن جستجو' : 'باز کردن جستجو'}
            onPointerDown={() => (keyDown.current = Date.now())}
            onClick={() => {
              if (searchOpen || searching) {
                clearSearch()
                setSearchOpen(false)
                return
              }
              // the field is shown and focused within the tap itself, so a phone opens its keyboard
              flushSync(() => {
                setMoodsOpen(false)
                setSearchOpen(true)
              })
              searchRef.current?.focus()
            }}
          >
            {searchOpen || searching ? (
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
              </svg>
            ) : (
              findIcon
            )}
          </button>
          <div className={`searchfield ${styles.search}`} role="search">
            {findIcon}
            <label htmlFor="menu-q" className="sr-only">
              جستجو در منو
            </label>
            <input
              ref={searchRef}
              id="menu-q"
              type="search"
              inputMode="search"
              enterKeyHint="search"
              placeholder={meals.length ? 'دلت چی می‌خواد؟ لته، املت، پاستا…' : 'دلت چی می‌خواد؟ لته، زعفران…'}
              autoComplete="off"
              defaultValue=""
              onChange={(e) => {
                setQuery(e.target.value)
                if (view !== 'list') setView('list')
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') clearSearch()
              }}
              onBlur={(e) => {
                if (!e.target.value.trim() && Date.now() - keyDown.current > 500) setSearchOpen(false)
              }}
            />
            {searching && (
              <button type="button" className={styles.searchClear} aria-label="پاک کردن جستجو" onClick={clearSearch}>
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                </svg>
              </button>
            )}
          </div>
          {/* a phone: the moods behind one key beside the meals (how many are on, on it) */}
          <button
            type="button"
            className={`btn btn--ghost btn--round ${styles.moodKey}`}
            aria-label={filtering ? `حال‌وهوا: ${moodWords}` : 'حال‌وهوا'}
            aria-expanded={moodsOpen}
            aria-controls="menu-moods"
            data-on={filtering || undefined}
            onClick={() => setMoodsOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
              <circle cx="16" cy="7" r="2.2" />
              <circle cx="10" cy="17" r="2.2" />
            </svg>
            {filtering && <span className={styles.moodCount}>{toFaDigits(moods.length)}</span>}
          </button>
        </div>
        <p className={styles.askMood}>یا بگو چه حالی داری:</p>
        {/* on a desktop the moods sit in the side menu; on a phone they are a panel over the page */}
        <div id="menu-moods" className={`signboard ${styles.moodPanel}`} data-open={moodsOpen || undefined}>
          <p className={styles.moodPanelHead}>چه حالی داری؟</p>
          {moodChips}
          <div className={styles.moodPanelFoot}>
            <button type="button" className="btn" onClick={showMatches}>
              {filtering ? (matches.length ? `دیدن ${toFaDigits(matches.length)} مورد` : 'یکی را بردار') : 'دیدن همه منو'}
            </button>
            {filtering && (
              <button type="button" className="btn btn--ghost" onClick={clearMoods}>
                پاک کردن
              </button>
            )}
          </div>
        </div>
        {hasAnyItems && (
          <div className={styles.tools}>
            <button type="button" className="btn btn--ghost" aria-pressed={view === 'map'} onClick={toggleMap}>
              {baristaFace}
              <span className={styles.askWords}>
                {meals.length ? 'چی سفارش بدم؟' : 'چی بنوشم؟'}
                <small>{meals.length ? ['نوشیدنی', ...meals.map((m) => m.label)].join('، ').replace(/، ([^،]+)$/, ' یا $1') : 'بزرگمهر سه سؤال می‌پرسه'}</small>
              </span>
            </button>
            <button
              type="button"
              className={`btn btn--ghost ${styles.toolDie}`}
              data-rolling={rolling || undefined}
              aria-label={filtering ? `انتخاب با تاس از میان ${toFaDigits(diePool.length)} مورد` : 'انتخاب با تاس'}
              onClick={roll}
              disabled={!diePool.length}
            >
              {dieIcon(22)}
              تاس
              {filtering && diePool.length > 0 && <span className={styles.dieCount}>{toFaDigits(diePool.length)}</span>}
            </button>
          </div>
        )}
        {mealTabs}
        <nav className={styles.cats} aria-label="دسته‌های منو">
          <div className={styles.catScroll} ref={railRef} onScroll={onRailScroll} onPointerDown={touchRail} onTouchStart={touchRail} onTouchMove={touchRail} onWheel={touchRail}>
            {catChips()}
          </div>
        </nav>
      </div>
      </div>

      <div className={styles.main} id="menu-list">
      {/* ─────────── search results */}
      {searching && (
        <section ref={resultsRef} className={`wrap ${styles.results}`} aria-live="polite" aria-label="نتیجه جستجو">
          {typedMood && !moods.includes(typedMood) && (
            <button
              type="button"
              className={`btn btn--ghost ${styles.moodHint}`}
              onClick={() => {
                clearSearch()
                toggleMood(typedMood)
              }}
            >
              <MoodGlyph mood={typedMood} />
              حال‌وهوای «{moodLabel(typedMood)}» ({toFaDigits(shownItems.filter((i) => fits(i, typedMood)).length)} مورد)
            </button>
          )}
          {results.length === 0 ? (
            <p className={styles.noResults}>«{query}» در منو نیست. شاید در کافه باشد؛ از پیشخوان بپرسید.</p>
          ) : (
            <>
              <p className={styles.resultsCount}>{toFaDigits(results.length)} مورد پیدا شد</p>
              {itemList(
                results.map((it) => {
                  const m = groupOf.get(it.categorySlug)?.meal
                  return <Item key={it.id} item={it} emblem={emblemOf(it)} showPrices={settings.showPrices} onOpen={openFromSearch} onAdd={quickAdd} closed={m && !m.open ? `${m.label} ${whenOpen(m)}` : undefined} />
                }),
              )}
            </>
          )}
        </section>
      )}

      {view === 'map' && (
        <FlavorMap
          items={items}
          meals={meals}
          emblemOf={emblemOf}
          closedOf={(it) => {
            const m = groupOf.get(it.categorySlug)?.meal
            return m && !m.open ? `${m.label} ${whenOpen(m)}` : undefined
          }}
          showPrices={settings.showPrices}
          onOpen={(s) => openItem(s, 'map')}
          onAdd={quickAdd}
          onClose={closeMap}
        />
      )}

      {!searching && (
        <>
          {/* ─────────── filtered: how many, and a way back */}
          {filtering && (
            <div className={`wrap ${styles.found}`} role="status">
              <span>
                {matches.length > 0 ? `${toFaDigits(matches.length)} مورد ${moodWords}` : `چیزی ${moodWords} نداریم`}
              </span>
              <button type="button" className="btn btn--ghost" onClick={clearMoods}>
                پاک کردن
              </button>
            </div>
          )}
          {filtering && matches.length === 0 && (
            <div className={`wrap ${styles.noMatch}`}>
              <p>این‌ها با هم جور نمی‌شوند. یکی را بردار:</p>
              <div>
                {ways.map((w) => (
                  <button key={w.drop} type="button" className="btn" onClick={() => toggleMood(w.drop)}>
                    <span>فقط {w.keep.map(moodLabel).join(' و ')}</span>
                    <small>{toFaDigits(w.n)} مورد</small>
                  </button>
                ))}
                {ways.length === 0 && (
                  <button type="button" className="btn btn--ghost" onClick={clearMoods}>
                    <span>همه منو</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* ─────────── only this season: the homepage's seasonal card made small (SeasonTile:
              the same frame, garland, sprigs and layers), on one line */}
          {!filtering && seasonal.length > 0 && (
            <section className={`wrap ${styles.season}`} aria-labelledby="season-title">
              <h2 id="season-title" className={`kicker ${styles.seasonTitle}`}>
                <span className={styles.seasonDot} aria-hidden="true" />
                فقط این فصل
              </h2>
              <ul className={styles.seasonList}>
                {seasonal.map((it) => (
                  <li key={it.slug}>
                    <SeasonTile
                      theme={it.season!.theme}
                      title={it.title}
                      label={it.season!.label}
                      lastDay={it.season!.lastDay}
                      drawn={Boolean(it.image)}
                      art={it.image ? <Image src={it.image.src} alt="" {...ITEM_ART} onLoad={(e) => centerInk(e.currentTarget, { middle: true })} /> : <Emblem name={emblemOf(it)} size={28} />}
                      onOpen={() => openItem(it.slug, 'season')}
                    />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* ─────────── this hour: the drinks that suit it, the menu's own cards stood up on a shelf (HourPicks) */}
          {/* The strip keeps its place in the first HTML (no layout shift); the drinks fill in once the hour is known. */}
          {!filtering && canPick && (part === null || picks.length > 0) && (
            <HourPicks
              part={part}
              line={part ? DAYPART[part].line : ''}
              until={part ? DAYPART[part].until : ''}
              picks={picks}
              emblemOf={emblemOf}
              showPrices={settings.showPrices}
              onOpen={(s) => openItem(s, 'picks')}
              onAdd={quickAdd}
            />
          )}

          <div className={`wrap ${styles.sections}`}>
            {!hasAnyItems && (
              <div className="empty">
                <p className="empty__title">منو در حال چیدن است</p>
                <p>چند دقیقه دیگر سر بزنید، یا از پیشخوان بپرسید امروز چه داریم.</p>
              </div>
            )}
            {groups.map((g) => {
              const closed = isClosed(g)
              if (filtering && ((closed && !kitchenMood) || !g.categories.some((c) => matchCount(c) > 0))) return null
              return (
                <div key={g.key} className={styles.mealGroup} data-meal={grouped ? g.key : undefined}>
                  {grouped && (
                    <header id={`meal-${g.key}`} className={styles.mealHead} data-closed={closed || undefined}>
                      {MEAL_ART[g.key] && (
                        <span className={styles.mealArt} aria-hidden="true" data-tide-on>
                          {/* already cut to three sizes (800w, 1200w for a phone's sharp screen, 1600w), so the browser takes them as they are */}
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={`${MEAL_ART[g.key]}-1.webp`} srcSet={`${MEAL_ART[g.key]}-1-sm.webp 800w, ${MEAL_ART[g.key]}-1-md.webp 1200w, ${MEAL_ART[g.key]}-1.webp 1600w`} sizes="(min-width: 1000px) 60rem, 100vw" alt="" width={1600} height={533} loading="lazy" decoding="async" />
                        </span>
                      )}
                      {/* the meal's name band, in its own table's deepest tone, the drawing settling into it */}
                      <div className={styles.mealBand}>
                        <h2 className={styles.mealTitle}>
                          <MealGlyph meal={g.key as Meal} />
                          {g.label}
                        </h2>
                        <p className={styles.mealHours}>
                          {g.meal ? (
                            g.meal.open ? (
                              <>
                                <span className={styles.mealOpen}>الان سرو می‌شود</span> • تا ساعت {hourFa(g.meal.to)}
                              </>
                            ) : (
                              `${g.meal.tomorrow ? 'فردا ' : ''}${hourFa(g.meal.from)} تا ${hourFa(g.meal.to)} • الان سرو نمی‌شود`
                            )
                          ) : (
                            'از صبح تا شب'
                          )}
                        </p>
                      </div>
                    </header>
                  )}
                  {g.categories.map((c) => {
              const ci = shown.indexOf(c)
              const fitting = filtering ? c.items.filter((i) => fitsAll(i, moods)) : c.items
              if (filtering && fitting.length === 0) return null
              const rest = filtering ? c.items.filter((i) => !fitsAll(i, moods)) : []
              const open = unfolded.has(c.slug)
              const closedNote = closed && g.meal ? `${g.label} ${whenOpen(g.meal)}` : undefined
              return (
                <section key={c.slug} id={`cat-${c.slug}`} className={styles.section} data-ink={c.ink} data-meal={g.meal ? g.key : undefined} aria-labelledby={`h-${c.slug}`}>
                  <span id={c.slug} className={styles.anchor} aria-hidden="true" />
                  {/* the category's own little drawing standing alone beside its name, a hairline running on to how many, its line under the name */}
                  <header className={styles.sectionHead}>
                    <span className={styles.sectionArt} aria-hidden="true" data-tide-on="ink">
                      {railArt(c) ? <Image src={railArt(c)!.src} alt="" {...DISC_ART} /> : <Emblem name={c.emblem} size={26} />}
                    </span>
                    <h2 id={`h-${c.slug}`} className={`display ${styles.sectionTitle}`}>
                      {c.title}
                    </h2>
                    <span className={styles.sectionRule} aria-hidden="true" />
                    {c.items.length > 0 && (
                      <p className={`num ${styles.sectionCount}`}>{filtering ? `${toFaDigits(fitting.length)} از ${toFaDigits(c.items.length)}` : `${toFaDigits(c.items.length)} مورد`}</p>
                    )}
                    {c.intro && <p className={styles.sectionIntro}>{c.intro}</p>}
                  </header>

                  {fitting.length > 0 ? (
                    itemList(
                      fitting.map((it, k) => (
                        <Item key={it.id} item={it} emblem={c.emblem} showPrices={settings.showPrices} onOpen={openFromList} onAdd={quickAdd} why={whyWords} closed={closedNote} />
                      )),
                    )
                  ) : (
                    !c.notes.length && <p className={styles.emptyCat}>امروز چیزی در این بخش نداریم.</p>
                  )}
                  {rest.length > 0 && (
                    <>
                      <button
                        type="button"
                        className={`btn btn--ghost ${styles.folded}`}
                        aria-expanded={open}
                        onClick={() =>
                          setUnfolded((s) => {
                            const n = new Set(s)
                            if (open) n.delete(c.slug)
                            else n.add(c.slug)
                            return n
                          })
                        }
                      >
                        <span>{toFaDigits(rest.length)} تای دیگر این دسته</span>
                        <b>{open ? 'بستن' : 'نشان بده'}</b>
                      </button>
                      {open &&
                        itemList(
                          rest.map((it) => (
                            <Item key={it.id} item={it} emblem={c.emblem} showPrices={settings.showPrices} onOpen={openFromList} onAdd={quickAdd} />
                          )),
                          { rest: true },
                        )}
                    </>
                  )}

                  {!filtering &&
                    c.notes.map((n, k) => (
                      <aside key={k} className={styles.note}>
                        <h3 className={styles.noteTitle}>{n.title}</h3>
                        <p className={styles.noteBody}>{n.body}</p>
                      </aside>
                    ))}
                </section>
              )
                  })}
                </div>
              )
            })}

            {(settings.offMenuNote || (settings.showPrices && (settings.priceUnitNote || settings.taxPercent > 0))) && (
              <footer className={styles.menuFoot}>
                {settings.offMenuNote && (
                  <aside className={styles.note}>
                    <h3 className={styles.noteTitle}>خارج از منو</h3>
                    <p className={styles.noteBody}>{settings.offMenuNote}</p>
                  </aside>
                )}
                {settings.showPrices && settings.priceUnitNote && <p className={styles.priceNote}>{settings.priceUnitNote}</p>}
                {settings.showPrices && settings.taxPercent > 0 && (
                  <p className={styles.priceNote} data-tax-note>
                    {toFaDigits(settings.taxPercent)}٪ مالیات بر ارزش افزوده به جمع سفارش اضافه می‌شود.
                  </p>
                )}
              </footer>
            )}
          </div>
        </>
      )}
      </div>
      </div>

      {/* ─────────── the die's pick: a piece of the table (DieCard) */}
      <DieCard
        rolled={rolled}
        rolling={rolling}
        pool={diePool}
        from={dieFrom}
        art={rolled && <Emblem name={emblemOf(rolled)} size={80} />}
        kicker={rolled ? catBySlug.get(rolled.categorySlug)?.title : undefined}
        price={rolled && settings.showPrices ? formatPrice(rolled.price) || null : null}
        addLabel={rolled && needsChoice(rolled) ? 'انتخاب نسخه' : 'همین رو بذار روی سینی'}
        dieIcon={dieIcon(18)}
        onAdd={(art) => {
          const it = rolled
          setRolled(null)
          if (it) quickAdd(it, art)
        }}
        onRoll={roll}
        onSee={() => {
          const s = rolled?.slug
          setRolled(null)
          if (s) openItem(s, 'surprise')
        }}
        onClose={() => setRolled(null)}
      />

      <p className={styles.toast} role="status" aria-live="polite" data-visible={toast ? true : undefined} key={toast?.id}>
        {toast?.text}
      </p>

      {/* ─────────── at the thumb (a phone): three keys of their own, on the line of the back-to-top key
          and the mini player and between them: the flavour map, the tray in the middle, the die. A
          desktop keeps the map and the die in its side menu and the tray as a bar. */}
      <div className={styles.dock}>
        <div className={styles.dockBoard} role="toolbar" aria-label="ابزار منو">
          {hasAnyItems && (
            <button type="button" className={`btn btn--ghost btn--round ${styles.dockKey}`} aria-pressed={view === 'map'} onClick={toggleMap}>
              {baristaFace}
              <span className="sr-only">{meals.length ? 'چی سفارش بدم؟' : 'چی بنوشم؟'} از بزرگمهر بپرس</span>
            </button>
          )}
          <Tray showPrices={settings.showPrices} stock={stock} taxPercent={settings.taxPercent} />
          {hasAnyItems && (
            <button
              type="button"
              className={`btn btn--ghost btn--round ${styles.dockKey} ${styles.dockDie}`}
              data-rolling={rolling || undefined}
              aria-label={filtering ? `انتخاب با تاس از میان ${toFaDigits(diePool.length)} مورد` : 'انتخاب با تاس'}
              onClick={roll}
              disabled={!diePool.length}
            >
              {dieIcon(24)}
              {filtering && diePool.length > 0 && <span className={styles.dieCount}>{toFaDigits(diePool.length)}</span>}
            </button>
          )}
        </div>
      </div>

      <TableBell />

      <ItemSheet
        item={openItemVM}
        category={openItemVM ? catBySlug.get(openItemVM.categorySlug) ?? null : null}
        items={items}
        story={openItemVM ? stories[openItemVM.slug] : undefined}
        showPrices={settings.showPrices}
        onClose={closeItem}
        onOpenOther={(s) => {
          const url = new URL(location.href)
          url.searchParams.set('item', s)
          history.replaceState({ ...history.state, abiItem: s }, '', url)
          setOpenSlug(s)
          track('menu_item_open', { slug: s, title: bySlug.get(s)?.title ?? s, via: 'related' })
        }}
        onAdd={(item, variant, price, from) => {
          add(item, variant, price, from, 'sheet')
          closeItem()
        }}
      />
    </div>
  )
}

/** The moods' little drawings: an ice cube, steam, a moon, a sugar cube, a coffee bean. */
function MoodGlyph({ mood }: { mood: Mood }) {
  const p = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }
  if (mood === 'cold')
    return (
      <svg {...p}>
        <path d="M5 9l7-4 7 4v7l-7 4-7-4z" />
        <path d="M5 9l7 4 7-4M12 13v7" opacity=".6" />
      </svg>
    )
  if (mood === 'hot')
    return (
      <svg {...p}>
        <path d="M8 18c-2.4-2.6 2.4-4.4 0-8M12 18c-2.4-2.6 2.4-4.4 0-8M16 18c-2.4-2.6 2.4-4.4 0-8" />
      </svg>
    )
  if (mood === 'calm')
    return (
      <svg {...p}>
        <path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z" />
      </svg>
    )
  if (mood === 'sweet')
    return (
      <svg {...p}>
        <rect x="5" y="7" width="11" height="11" rx="2" />
        <path d="M5 7l3-3h11v11l-3 3M16 7l3-3" />
      </svg>
    )
  if (mood === 'veg')
    return (
      <svg {...p}>
        <path d="M5 19C5 10 10.5 5 19 5c0 8.5-5 14-14 14z" />
        <path d="M5 19l8-8" opacity=".6" />
      </svg>
    )
  if (mood === 'meat')
    return (
      <svg {...p}>
        <ellipse cx="14.5" cy="9.5" rx="5.5" ry="4.5" transform="rotate(-45 14.5 9.5)" />
        <path d="M10.5 13.5l-4.5 4.5" />
        <circle cx="5.2" cy="17" r="1.5" />
        <circle cx="7" cy="18.8" r="1.5" />
      </svg>
    )
  return (
    <svg {...p} stroke="none">
      <ellipse cx="12" cy="12" rx="6" ry="8.5" fill="currentColor" />
      <path d="M11 4.5c3 3-1.5 8 1.8 15" stroke="var(--paper)" strokeWidth="1.6" fill="none" />
    </svg>
  )
}
