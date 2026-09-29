'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { track } from '@/modules/analytics/client'
import { formatPrice, searchKey, toFaDigits } from '@/lib/persian'
import { Emblem } from '@/ui/Emblem'
import type { MenuCategoryVM, MenuItemVM, MenuSettingsVM } from '../queries'
import { DIET_TAGS } from '../constants'
import { ItemSheet } from './ItemSheet'
import { HoverPreview } from './HoverPreview'
import styles from './menu.module.css'

const TAG_LABEL = Object.fromEntries(DIET_TAGS.map((t) => [t.value, t.label])) as Record<string, string>
const SHOWN_TAGS = new Set(['caffeine-free', 'local', 'vegan'])

/**
 * The menu. Server-rendered in full (fast first paint, crawlable), then enhanced:
 *  - thumb-zone category rail of stamps that follows your scroll (postmarked when active)
 *  - tap an item → a card slides up (deep-linkable ?item=slug, Back closes it, focus returns)
 *  - Persian-aware instant search (ی/ي, ک/ك, ZWNJ, digits all match)
 *  - "don't know what to have?" picks from today's specials
 */
export function MenuExperience({ categories, settings }: { categories: MenuCategoryVM[]; settings: MenuSettingsVM }) {
  const [active, setActive] = useState(categories[0]?.slug ?? '')
  const [openSlug, setOpenSlug] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [shuffling, setShuffling] = useState(false)
  const railRef = useRef<HTMLDivElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  const seenCats = useRef(new Set<string>())
  const railClicked = useRef<number>(0)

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

  /* ---------- item sheet: URL-addressable, Back closes it */
  const openItem = useCallback(
    (slug: string, via: string) => {
      const it = bySlug.get(slug)
      if (!it) return
      returnFocus.current = document.activeElement as HTMLElement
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

  /* ---------- scroll spy: which category is under the reader's eye */
  useEffect(() => {
    const sections = categories.map((c) => document.getElementById(`cat-${c.slug}`)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        if (Date.now() - railClicked.current < 900) return
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setActive(hit.target.id.replace(/^cat-/, ''))
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [categories])

  useEffect(() => {
    if (!active) return
    const btn = railRef.current?.querySelector<HTMLElement>(`[data-slug="${CSS.escape(active)}"]`)
    const rail = railRef.current
    if (btn && rail) {
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
      const r = btn.getBoundingClientRect()
      const rr = rail.getBoundingClientRect()
      if (r.left < rr.left || r.right > rr.right) btn.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' })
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
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    history.replaceState(history.state, '', `#${slug}`)
  }

  /* ---------- search */
  const results = useMemo(() => {
    const q = searchKey(query)
    if (q.length < 1) return []
    const terms = q.split(' ')
    return index.filter((x) => terms.every((t) => x.key.includes(t))).map((x) => x.item)
  }, [query, index])

  useEffect(() => {
    const q = query.trim()
    if (q.length < 2) return
    const t = setTimeout(() => track('menu_search', { q, results: results.length }), 1200)
    return () => clearTimeout(t)
  }, [query, results.length])

  /* ---------- surprise me */
  const surprise = () => {
    const available = items.filter((i) => i.status === 'available')
    const pool = available.filter((i) => i.isSpecial || i.isRecommended)
    const from = pool.length ? pool : available
    if (!from.length) return
    const pick = from[Math.floor(Math.random() * from.length)]!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    setShuffling(true)
    setTimeout(
      () => {
        setShuffling(false)
        openItem(pick.slug, 'surprise')
      },
      reduce ? 0 : 650,
    )
  }

  const openItemVM = openSlug ? bySlug.get(openSlug) ?? null : null
  const hasAnyItems = items.length > 0

  return (
    <div className={styles.menu}>
      <header className={`wrap ${styles.intro}`}>
        <div>
          <p className="kicker">کافه آبی، بوشهر</p>
          <h1 className={`display tile-cut ${styles.title}`}>منو</h1>
        </div>
        <div className={styles.introActions}>
          <button type="button" className={`${styles.tool} ${searchOpen ? styles.toolOn : ''}`} onClick={() => setSearchOpen((v) => !v)} aria-expanded={searchOpen} aria-controls="menu-search">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="M15.5 15.5L21 21" strokeLinecap="round" />
            </svg>
            <span>جستجو</span>
          </button>
          {hasAnyItems && (
            <button type="button" className={`${styles.tool} ${shuffling ? styles.shuffling : ''}`} onClick={surprise}>
              <span className={styles.dice} aria-hidden="true">
                ✦
              </span>
              <span>نمی‌دونم چی بخورم</span>
            </button>
          )}
        </div>
      </header>

      {searchOpen && (
        <div id="menu-search" className={`wrap ${styles.search}`} role="search">
          <label htmlFor="menu-q" className="sr-only">
            جستجو در منو
          </label>
          <input
            id="menu-q"
            className={`input ${styles.searchInput}`}
            type="search"
            inputMode="search"
            enterKeyHint="search"
            placeholder="مثلاً لته، زعفران، سرد…"
            autoComplete="off"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && (setQuery(''), setSearchOpen(false))}
          />
          <div aria-live="polite" className={styles.searchResults}>
            {query.trim() && results.length === 0 && (
              <p className={styles.noResults}>
                «{query}» در منو نیست. شاید در کافه باشد؛ از پیشخوان بپرسید.
              </p>
            )}
            {results.length > 0 && (
              <>
                <p className="sr-only">{toFaDigits(results.length)} نتیجه</p>
                <ul className={styles.items}>
                  {results.map((it) => (
                    <ItemRow key={it.id} item={it} showPrices={settings.showPrices} onOpen={(s) => openItem(s, 'search')} context={catBySlug.get(it.categorySlug)?.title} />
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      )}

      <div className={`wrap ${styles.layout}`}>
        <nav className={styles.rail} aria-label="دسته‌های منو" ref={railRef}>
          <ol className={styles.railList}>
            {categories.map((c, i) => (
              <li key={c.slug}>
                <a
                  href={`#${c.slug}`}
                  data-slug={c.slug}
                  data-ink={c.ink}
                  className={styles.railStamp}
                  aria-current={active === c.slug ? 'true' : undefined}
                  onClick={(e) => {
                    e.preventDefault()
                    goToCategory(c.slug)
                  }}
                >
                  <span className={styles.railArt} aria-hidden="true">
                    <Emblem name={c.emblem} size={30} />
                    <span className={styles.postmark} />
                  </span>
                  <span className={styles.railLabel}>
                    <span className={styles.railNum}>{toFaDigits(String(i + 1).padStart(2, '0'))}</span>
                    {c.title}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className={styles.sections}>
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
                <h2 id={`h-${c.slug}`} className={`display ${styles.sectionTitle}`}>
                  {c.title}
                </h2>
                <span className={`${styles.sectionEmblem}`} aria-hidden="true">
                  <Emblem name={c.emblem} size={52} />
                </span>
                {c.intro && <p className={styles.sectionIntro}>{c.intro}</p>}
              </header>

              {c.items.length > 0 ? (
                <ul className={styles.items}>
                  {c.items.map((it) => (
                    <ItemRow key={it.id} item={it} showPrices={settings.showPrices} onOpen={(s) => openItem(s, 'list')} />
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
      </div>

      <HoverPreview items={bySlug} categories={catBySlug} />
      <ItemSheet
        item={openItemVM}
        category={openItemVM ? catBySlug.get(openItemVM.categorySlug) ?? null : null}
        showPrices={settings.showPrices}
        onClose={closeItem}
        onOpenOther={(s) => {
          setOpenSlug(null)
          const url = new URL(location.href)
          url.searchParams.set('item', s)
          history.replaceState({ ...history.state, abiItem: s }, '', url)
          setOpenSlug(s)
          track('menu_item_open', { slug: s, title: bySlug.get(s)?.title ?? s, via: 'related' })
        }}
      />
    </div>
  )
}

export function ItemRow({ item, showPrices, onOpen, context }: { item: MenuItemVM; showPrices: boolean; onOpen: (slug: string) => void; context?: string }) {
  const price = showPrices ? formatPrice(item.price) : null
  const soldOut = item.status === 'soldOut'
  const tags = item.tags.filter((t) => SHOWN_TAGS.has(t))
  return (
    <li className={styles.itemLi}>
      <button
        type="button"
        className={styles.row}
        data-slug={item.slug}
        data-soldout={soldOut || undefined}
        aria-haspopup="dialog"
        onClick={() => onOpen(item.slug)}
      >
        <span className={styles.rowMain}>
          <span className={styles.rowName}>
            {item.title}
            {item.isNew && <span className={styles.newTag}>تازه</span>}
            {item.isSpecial && <span className={`rubber ${styles.rowRubber}`}>ویژه</span>}
          </span>
          {item.latinName && <span className={`${styles.rowLatin} latin`}>{item.latinName}</span>}
          {item.variants.length > 0 && <span className={styles.rowVariants}>{item.variants.map((v) => v.label).join('، ')}</span>}
          {(item.isRecommended || tags.length > 0 || context) && (
            <span className={styles.rowTags}>
              {context && <span>{context}</span>}
              {item.isRecommended && <span className={styles.pick}>پیشنهاد باریستا</span>}
              {tags.map((t) => (
                <span key={t}>{TAG_LABEL[t]}</span>
              ))}
            </span>
          )}
        </span>
        <span className={styles.leader} aria-hidden="true" />
        <span className={styles.rowEnd}>
          {soldOut ? (
            <span className={styles.soldOut}>تمام شد</span>
          ) : price ? (
            <span className={`num ${styles.price}`}>
              {price}
              {item.priceNote && <small> {item.priceNote}</small>}
            </span>
          ) : (
            <span className={styles.more} aria-hidden="true">
              +
            </span>
          )}
        </span>
        {item.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className={styles.rowThumb} src={`/_next/image?url=${encodeURIComponent(item.image.thumb)}&w=128&q=70`} alt="" width={56} height={56} loading="lazy" decoding="async" />
        )}
      </button>
    </li>
  )
}
