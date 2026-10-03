'use client'

import { ChalkNote } from '@/modules/site/components/ChalkNote'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { track } from '@/modules/analytics/client'
import { searchKey, toFaDigits } from '@/lib/persian'
import { Emblem } from '@/ui/Emblem'
import type { MenuCategoryVM, MenuItemVM, MenuSettingsVM } from '../queries'
import { ItemCard } from './ItemCard'
import { ItemSheet } from './ItemSheet'
import { Tray } from './Tray'
import { addToTray } from './trayStore'
import styles from './menu.module.css'

const FlavorMap = dynamic(() => import('./FlavorMap').then((m) => m.FlavorMap), {
  ssr: false,
  loading: () => <div className={styles.mapLoading} aria-hidden="true" />,
})

type Daypart = 'morning' | 'noon' | 'evening' | 'night'
const DAYPART: Record<Daypart, { hello: string; line: string }> = {
  morning: { hello: 'صبح بخیر', line: 'برای بیدار شدن' },
  noon: { hello: 'ظهر بخیر', line: 'برای خنک شدن' },
  evening: { hello: 'عصر بخیر', line: 'برای عصرِ آرام' },
  night: { hello: 'شب بخیر', line: 'بی‌کافئین، برای خواب راحت' },
}

function daypartNow(): Daypart {
  const h = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Asia/Tehran' }).format(new Date()))
  if (h >= 5 && h < 11) return 'morning'
  if (h >= 11 && h < 17) return 'noon'
  if (h >= 17 && h < 21) return 'evening'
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

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * «میز آبی»: the menu as a table you sit at.
 *  - server-rendered in full (fast QR first paint, crawlable), enhanced on the client
 *  - drinks are drawn, standing on coasters; tap to open, + to put one on the table's tray
 *  - a flavour map to find a drink by how strong / how sweet you want it
 *  - suggestions for this hour, Persian-aware search, a die for the undecided
 *  - ?item=slug deep links; Back closes the card
 */
export function MenuExperience({ categories, settings }: { categories: MenuCategoryVM[]; settings: MenuSettingsVM }) {
  const [active, setActive] = useState(categories[0]?.slug ?? '')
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
  useEffect(() => setPart(daypartNow()), [])
  // The box is uncontrolled, so anything typed before the page finished loading (slow phones) is kept.
  useEffect(() => {
    const v = searchRef.current?.value
    if (v) setQuery(v)
  }, [])
  const picks = useMemo(() => (part ? suggest(items, part) : []), [items, part])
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
      history.pushState({ ...history.state, abiItem: slug }, '', url)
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

  // A drink with versions (e.g. which beans) needs a choice: the + opens its card instead.
  const quickAdd = (item: MenuItemVM, from: HTMLElement | null) => {
    if (item.variants.length > 1) return openItem(item.slug, 'add')
    const v = item.variants[0]
    add(item, v?.label, v?.price ?? item.price, from, 'card')
  }

  /* ---------- scroll spy: which category is under the reader's eye */
  useEffect(() => {
    if (view !== 'list') return
    const sections = categories.map((c) => document.getElementById(`cat-${c.slug}`)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        if (Date.now() - railClicked.current < 900) return
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setActive(hit.target.id.replace(/^cat-/, ''))
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [categories, view])

  useEffect(() => {
    if (!active) return
    const rail = railRef.current
    const btn = rail?.querySelector<HTMLElement>(`[data-slug="${CSS.escape(active)}"]`)
    if (btn && rail) {
      const r = btn.getBoundingClientRect()
      const rr = rail.getBoundingClientRect()
      if (r.left < rr.left + 8 || r.right > rr.right - 8) rail.scrollBy({ left: r.left + r.width / 2 - (rr.left + rr.width / 2), behavior: reduced() ? 'auto' : 'smooth' })
    }
    if (!seenCats.current.has(active)) {
      seenCats.current.add(active)
      track('menu_category_view', { slug: active })
    }
  }, [active])

  const goToCategory = (slug: string) => {
    railClicked.current = Date.now()
    setActive(slug)
    const el = document.getElementById(`cat-${slug}`)
    if (!el) return
    el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' })
    history.replaceState(history.state, '', `#${slug}`)
  }

  /* ---------- search */
  const results = useMemo(() => {
    const q = searchKey(query)
    if (q.length < 1) return []
    const terms = q.split(' ')
    return index.filter((x) => terms.every((t) => x.key.includes(t))).map((x) => x.item)
  }, [query, index])
  const searching = query.trim().length > 0

  useEffect(() => {
    const q = query.trim()
    if (q.length < 2) return
    const t = setTimeout(() => track('menu_search', { q, results: results.length }), 1200)
    return () => clearTimeout(t)
  }, [query, results.length])

  /* ---------- the die, for the undecided */
  const roll = () => {
    const available = items.filter((i) => i.status === 'available')
    const pool = picks.length ? picks : available.filter((i) => i.isSpecial || i.isRecommended)
    const from = pool.length ? pool : available
    if (!from.length) return
    const pick = from[Math.floor(Math.random() * from.length)]!
    setRolling(true)
    setTimeout(
      () => {
        setRolling(false)
        openItem(pick.slug, 'surprise')
      },
      reduced() ? 0 : 700,
    )
  }

  const switchView = (v: 'list' | 'map') => {
    setView(v)
    if (searchRef.current) searchRef.current.value = ''
    setQuery('')
    if (v === 'map') track('menu_flavor_map', {})
  }

  const openItemVM = openSlug ? bySlug.get(openSlug) ?? null : null
  const hasAnyItems = items.length > 0
  const emblemOf = (i: MenuItemVM) => catBySlug.get(i.categorySlug)?.emblem ?? 'cup'
  const railArt = (c: MenuCategoryVM) => c.items.find((i) => i.image)?.image
  // Three drawings on the masthead's shelf, one from each of the first categories that have art.
  const shelf = useMemo(
    () =>
      categories
        .map((c) => c.items.find((i) => i.image && (i.isSpecial || i.isRecommended)) ?? c.items.find((i) => i.image))
        .filter((i): i is MenuItemVM => Boolean(i))
        .slice(0, 3),
    [categories],
  )

  return (
    <div className={styles.menu}>
      {/* ─────────── masthead: a blue tiled wall, the name of the day's hour */}
      <header className={styles.mast}>
        <div className={`wrap ${styles.mastInner}`}>
          <p className={styles.hello} aria-live="polite">
            {part ? DAYPART[part].hello : 'خوش آمدید'}
            <span aria-hidden="true"> ☼</span>
          </p>
          <h1 className={styles.title}>منوی آبی</h1>
          <p className={styles.mastLine}>بنشین، نگاه کن، روی سینی بچین؛ آخر کار سینی را به باریستا نشان بده.</p>
          {settings.announcement && <ChalkNote text={settings.announcement} />}

          <div className={styles.tools}>
            <div className={styles.search} role="search">
              <label htmlFor="menu-q" className="sr-only">
                جستجو در منو
              </label>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="M15.5 15.5L21 21" strokeLinecap="round" />
              </svg>
              <input
                ref={searchRef}
                id="menu-q"
                type="search"
                inputMode="search"
                enterKeyHint="search"
                placeholder="جستجو: لته، زعفران، سرد…"
                autoComplete="off"
                defaultValue=""
                onChange={(e) => {
                  setQuery(e.target.value)
                  if (view !== 'list') setView('list')
                }}
                onKeyDown={(e) => {
                  if (e.key !== 'Escape') return
                  e.currentTarget.value = ''
                  setQuery('')
                }}
              />
            </div>
            <div className={styles.viewSwitch} role="group" aria-label="نمایش منو">
              <button type="button" aria-pressed={view === 'list'} onClick={() => switchView('list')}>
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path d="M4 6h16M4 12h16M4 18h10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
                فهرست
              </button>
              <button type="button" aria-pressed={view === 'map'} onClick={() => switchView('map')}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 3v18M3 12h18" strokeDasharray="2 2.6" />
                  <circle cx="15.5" cy="8.5" r="2" fill="currentColor" />
                </svg>
                نقشهٔ طعم
              </button>
            </div>
            {hasAnyItems && (
              <button type="button" className={styles.die} data-key data-rolling={rolling || undefined} onClick={roll}>
                <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
                  <rect x="3" y="3" width="26" height="26" rx="6" fill="#fff" stroke="currentColor" strokeWidth="2.4" />
                  <circle cx="10" cy="10" r="2.6" fill="#d8412f" />
                  <circle cx="16" cy="16" r="2.6" fill="currentColor" />
                  <circle cx="22" cy="22" r="2.6" fill="#d8412f" />
                </svg>
                <span>انتخاب با تاس</span>
              </button>
            )}
          </div>
        </div>
        {shelf.length > 0 && (
          <div className={styles.shelf} aria-hidden="true">
            {shelf.map((i, k) => (
              <Image key={i.slug} src={i.image!.src} alt="" width={320} height={320} sizes="(min-width: 900px) 190px, 84px" style={{ '--k': k } as React.CSSProperties} />
            ))}
          </div>
        )}
        <span className={styles.mastTiles} aria-hidden="true" />
      </header>

      {/* ─────────── search results */}
      {searching && (
        <section className={`wrap ${styles.results}`} aria-live="polite" aria-label="نتیجهٔ جستجو">
          {results.length === 0 ? (
            <p className={styles.noResults}>«{query}» در منو نیست. شاید در کافه باشد؛ از پیشخوان بپرسید.</p>
          ) : (
            <>
              <p className={styles.resultsCount}>{toFaDigits(results.length)} مورد پیدا شد</p>
              <ul className={styles.grid}>
                {results.map((it) => (
                  <ItemCard key={it.id} item={it} emblem={emblemOf(it)} showPrices={settings.showPrices} onOpen={(s) => openItem(s, 'search')} onAdd={quickAdd} />
                ))}
              </ul>
            </>
          )}
        </section>
      )}

      {!searching && view === 'map' && (
        <div className="wrap">
          <FlavorMap items={items} onOpen={(s) => openItem(s, 'map')} />
        </div>
      )}

      {!searching && view === 'list' && (
        <>
          {/* ─────────── this hour */}
          {/* The strip keeps its place in the first HTML (no layout shift); the drinks fill in once the hour is known. */}
          {canPick && (part === null || picks.length > 0) && (
            <section className={styles.picks} aria-labelledby="picks-title" aria-busy={part === null || undefined}>
              <div className="wrap">
                <h2 id="picks-title" className={styles.picksTitle}>
                  <span>پیشنهاد این ساعت</span>
                  <small>{part ? DAYPART[part].line : ' '}</small>
                </h2>
              </div>
              <ul className={styles.picksList}>
                {part === null
                  ? Array.from({ length: 5 }, (_, k) => (
                      <li key={k} aria-hidden="true" className={styles.pickGhost}>
                        <span className={styles.pickArt} />
                        <span className={styles.pickName}>{' '}</span>
                      </li>
                    ))
                  : picks.map((it, k) => (
                      <li key={it.slug} style={{ '--i': k } as React.CSSProperties}>
                        <button type="button" onClick={() => openItem(it.slug, 'picks')}>
                          <span className={styles.pickArt}>
                            <Image src={it.image!.src} alt="" width={200} height={200} sizes="110px" />
                          </span>
                          <span className={styles.pickName}>{it.title}</span>
                        </button>
                      </li>
                    ))}
              </ul>
            </section>
          )}

          {/* ─────────── the coaster rail */}
          <nav className={styles.rail} aria-label="دسته‌های منو">
            <div className={styles.railScroll} ref={railRef}>
              <ol className={styles.railList}>
                {categories.map((c) => {
                  const art = railArt(c)
                  return (
                    <li key={c.slug}>
                      <a
                        href={`#${c.slug}`}
                        data-slug={c.slug}
                        data-ink={c.ink}
                        className={styles.coasterLink}
                        aria-current={active === c.slug ? 'true' : undefined}
                        onClick={(e) => {
                          e.preventDefault()
                          goToCategory(c.slug)
                        }}
                      >
                        <span className={styles.coasterDisc} aria-hidden="true">
                          {art ? <Image src={art.src} alt="" width={96} height={96} sizes="40px" /> : <Emblem name={c.emblem} size={28} />}
                        </span>
                        <span className={styles.coasterLabel}>{c.title}</span>
                      </a>
                    </li>
                  )
                })}
              </ol>
            </div>
          </nav>

          <div className={`wrap ${styles.sections}`}>
            {!hasAnyItems && (
              <div className="empty">
                <p className="empty__title">منو در حال چیدن است</p>
                <p>چند دقیقهٔ دیگر سر بزنید، یا از پیشخوان بپرسید امروز چه داریم.</p>
              </div>
            )}
            {categories.map((c, ci) => (
              <section key={c.slug} id={`cat-${c.slug}`} className={styles.section} data-ink={c.ink} aria-labelledby={`h-${c.slug}`}>
                <span id={c.slug} className={styles.anchor} aria-hidden="true" />
                <header className={styles.sectionHead}>
                  <span className={styles.sectionNum} aria-hidden="true">
                    {toFaDigits(String(ci + 1).padStart(2, '0'))}
                  </span>
                  <h2 id={`h-${c.slug}`} className={styles.sectionTitle}>
                    {c.title}
                  </h2>
                  {c.items.length > 0 && <span className={styles.sectionCount}>{toFaDigits(c.items.length)} مورد</span>}
                  {c.intro && <p className={styles.sectionIntro}>{c.intro}</p>}
                </header>

                {c.items.length > 0 ? (
                  <ul className={styles.grid}>
                    {c.items.map((it, k) => (
                      <ItemCard key={it.id} item={it} emblem={c.emblem} showPrices={settings.showPrices} onOpen={(s) => openItem(s, 'list')} onAdd={quickAdd} eager={ci === 0 && k < 4} />
                    ))}
                  </ul>
                ) : (
                  !c.notes.length && <p className={styles.emptyCat}>امروز چیزی در این بخش نداریم.</p>
                )}

                {c.notes.map((n, k) => (
                  <aside key={k} className={styles.note}>
                    <h3 className={styles.noteTitle}>{n.title}</h3>
                    <p>{n.body}</p>
                  </aside>
                ))}
              </section>
            ))}

            {(settings.offMenuNote || (settings.showPrices && settings.priceUnitNote)) && (
              <footer className={styles.menuFoot}>
                {settings.offMenuNote && <p className={styles.offMenu}>{settings.offMenuNote}</p>}
                {settings.showPrices && settings.priceUnitNote && <p className={styles.priceNote}>{settings.priceUnitNote}</p>}
              </footer>
            )}
          </div>
        </>
      )}

      <p className={styles.toast} role="status" aria-live="polite" data-visible={toast ? true : undefined} key={toast?.id}>
        {toast?.text}
      </p>

      <Tray showPrices={settings.showPrices} />

      <ItemSheet
        item={openItemVM}
        category={openItemVM ? catBySlug.get(openItemVM.categorySlug) ?? null : null}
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
