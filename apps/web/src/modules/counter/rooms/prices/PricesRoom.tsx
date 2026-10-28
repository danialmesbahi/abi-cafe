'use client'

import { useEffect, useMemo, useRef, useState, useTransition } from 'react'
import { haystack, matchScore, type Haystack } from '@/lib/soundsLike'
import { Sheet, faMoney, faNum, useToast } from '../kit'
import { bulkPriceAction, setPriceAction, setShelfPricesAction } from './actions'
import type { PriceBook, PriceLine, PriceLog, PriceShelf } from './data'
import { isMissing, parseThousands, roundTo, showThousands, type Prices } from './ledger'
import styles from './ledger.module.css'
import keys from '../../components/counter.module.css'

type Extras = Record<string, number | null>
type Filter = 'all' | 'missing' | 'fresh'
type Bulk = { cat: number | null; percent: number; step: number }

const pricesOf = (l: PriceLine): Prices => ({ price: l.price, variants: Object.fromEntries(l.variants.map((v) => [v.id, v.price])) })
const money = (n: number | null) => (n === null ? 'بی‌قیمت' : faMoney(n))
const STEPS = [1000, 5000, 10000]
const PERCENTS = [5, 10, 15, 20]
/** how far a bulk change may go each way (the server holds the same bounds) */
const MOST = { up: 200, down: 50 }
const signed = (percent: number) => `${percent > 0 ? '+' : percent < 0 ? '−' : ''}${faNum(Math.abs(percent))}٪`
const tehranDay = (d: Date | string) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tehran' }).format(new Date(d))
const timeOf = (iso: string) => new Intl.DateTimeFormat('fa-IR', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Tehran' }).format(new Date(iso))
const dayOf = (iso: string) => new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Asia/Tehran' }).format(new Date(iso))

/** «امروز ۱۰:۲۰»، «دیروز»، «۳ روز پیش» */
function whenOf(iso: string): string {
  const days = Math.round((Date.parse(tehranDay(new Date())) - Date.parse(tehranDay(iso))) / 86_400_000)
  if (days <= 0) return `امروز ${timeOf(iso)}`
  if (days === 1) return 'دیروز'
  return `${faNum(days)} روز پیش`
}

/** a mouse wheel over a strip of categories slides it sideways (only when it has more than it shows) */
function slide(e: WheelEvent) {
  const nav = e.currentTarget as HTMLElement
  if (nav.scrollWidth <= nav.clientWidth || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
  e.preventDefault()
  nav.scrollLeft -= e.deltaY
}

/** the price input next after (or before) this one, down the whole page */
function move(from: HTMLInputElement, dir: 1 | -1) {
  const all = [...document.querySelectorAll<HTMLInputElement>('input[data-ledger]')]
  const next = all[all.indexOf(from) + dir]
  if (next) next.focus()
  else from.blur()
}

/**
 * «قیمت‌ها»: a ledger. Every item is a row and its price a field on that row: tap, write the new
 * number in thousands («۸۵»), «بعدی», and the next row is ready. Nothing opens on the way. The
 * items still without a price glow saffron, and «بی‌قیمت» keeps only them. A whole category moves
 * by a percentage from the ٪ at its head, previewed on its own rows. Every change can be undone,
 * and the price book keeps who changed what.
 */
export function PricesRoom({ book, focusItem }: { book: PriceBook; focusItem?: number }) {
  const [live, setLive] = useState<Record<number, Prices>>(() => Object.fromEntries(book.sections.flatMap((s) => s.lines.map((l) => [l.id, pricesOf(l)]))))
  const [extras, setExtras] = useState<Record<number, Extras>>(() => Object.fromEntries(book.shelves.map((s) => [s.id, Object.fromEntries(s.options.map((o) => [o.id, o.extra]))])))
  /** what each line was before this visit's first change: «از ۸۵» beside it, and it stays in its filter */
  const [kept, setKept] = useState<Map<number, Prices>>(new Map())
  const [log, setLog] = useState<PriceLog[]>(book.log)
  const [filter, setFilter] = useState<Filter>('all')
  const [q, setQ] = useState('')
  const [bulk, setBulk] = useState<Bulk | null>(null)
  const [history, setHistory] = useState(false)
  const [flash, setFlash] = useState<number | null>(null)
  /** the category being read, lit in the list beside the ledger */
  const [here, setHere] = useState<string | null>(null)
  const ledger = useRef<HTMLDivElement>(null)
  const [, start] = useTransition()
  const toast = useToast()
  const search = useRef<HTMLInputElement>(null)
  const focusFirst = useRef(false)
  const bulkBox = useRef<HTMLDivElement>(null)
  /** the key that opened the bulk change: focus goes back to it when the change is over */
  const opener = useRef<HTMLElement | null>(null)

  const lines = useMemo(() => book.sections.flatMap((s) => s.lines), [book.sections])
  const hay = useMemo(() => new Map<number, Haystack>(lines.map((l) => [l.id, haystack(l.title, l.latin, ...l.variants.map((v) => v.label))])), [lines])
  const sectionHay = useMemo(() => new Map<number, Haystack>(book.sections.map((s) => [s.id, haystack(s.title)])), [book.sections])
  const lastChange = useMemo(() => {
    const m = new Map<number, PriceLog>()
    for (const e of log) if (e.itemId !== null && !m.has(e.itemId)) m.set(e.itemId, e)
    return m
  }, [log])
  const today = tehranDay(new Date())
  const fresh = (id: number) => kept.has(id) || (lastChange.has(id) && tehranDay(lastChange.get(id)!.at) === today)
  const missing = lines.filter((l) => isMissing(live[l.id]!))
  const freshCount = lines.filter((l) => fresh(l.id)).length

  /* what the ledger shows: the bulk's own rows, or the search, or a filter */
  const sections = book.sections
    .filter((s) => !bulk || bulk.cat === null || bulk.cat === s.id)
    .map((s) => {
      if (bulk) return s
      const wholeSection = q.trim() && matchScore(sectionHay.get(s.id)!, q) === 2
      return {
        ...s,
        lines: s.lines.filter((l) => {
          if (q.trim() && !wholeSection && !matchScore(hay.get(l.id)!, q)) return false
          if (filter === 'missing') return isMissing(live[l.id]!) || kept.has(l.id)
          if (filter === 'fresh') return fresh(l.id)
          return true
        }),
      }
    })
    .filter((s) => s.lines.length)
  const shelves = bulk || filter !== 'all' ? [] : book.shelves.filter((s) => !q.trim() || matchScore(haystack(s.name, ...s.options.map((o) => o.label)), q))

  /* the category being read: the first one in the upper part of the screen */
  const drawn = sections.map((s) => s.id).join() + (shelves.length ? ',choices' : '')
  useEffect(() => {
    const all = [...document.querySelectorAll<HTMLElement>('section[data-sec]')]
    const seen = new Set<string>()
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (e.isIntersecting) seen.add(e.target.id)
          else seen.delete(e.target.id)
        }
        const first = all.find((el) => seen.has(el.id))
        if (first) setHere(first.id)
      },
      { rootMargin: '-15% 0px -55% 0px' },
    )
    for (const el of all) io.observe(el)
    return () => io.disconnect()
  }, [drawn])

  /* wide screens: the board is held a little below the top, level with the side column, and the
     rows that scroll past are cut at that line, so nothing shows in the gap above it */
  useEffect(() => {
    const el = ledger.current
    if (!el) return
    let frame = 0
    const cut = () => {
      frame = 0
      const held = parseFloat(getComputedStyle(el).getPropertyValue('--held')) || 0
      el.style.setProperty('--cut', `${Math.max(0, held - el.getBoundingClientRect().top)}px`)
    }
    const soon = () => (frame ||= requestAnimationFrame(cut))
    cut()
    window.addEventListener('scroll', soon, { passive: true })
    window.addEventListener('resize', soon)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', soon)
      window.removeEventListener('resize', soon)
    }
  }, [])

  /* the bulk preview: each line in scope, with the price it would get */
  const preview = useMemo(() => {
    const out = new Map<number, Prices>()
    if (!bulk) return out
    for (const s of book.sections) {
      if (bulk.cat !== null && bulk.cat !== s.id) continue
      for (const l of s.lines) {
        const p = live[l.id]!
        const next = { price: roundTo(p.price, bulk.percent, bulk.step), variants: Object.fromEntries(Object.entries(p.variants).map(([k, v]) => [k, roundTo(v, bulk.percent, bulk.step)])) }
        if (next.price !== p.price || Object.keys(next.variants).some((k) => next.variants[k] !== p.variants[k])) out.set(l.id, next)
      }
    }
    return out
  }, [bulk, book.sections, live])

  /* the strips of categories take the mouse wheel */
  useEffect(() => {
    const navs = [...document.querySelectorAll<HTMLElement>('nav[data-cats]')]
    for (const nav of navs) nav.addEventListener('wheel', slide, { passive: false })
    return () => {
      for (const nav of navs) nav.removeEventListener('wheel', slide)
    }
  })

  /* the category being read stays in sight on a strip that slides */
  useEffect(() => {
    for (const nav of document.querySelectorAll<HTMLElement>('nav[data-cats]')) {
      const a = nav.querySelector('[aria-current]')
      if (!a || nav.scrollWidth <= nav.clientWidth) continue
      const n = nav.getBoundingClientRect()
      const r = a.getBoundingClientRect()
      if (r.left < n.left) nav.scrollLeft -= n.left - r.left + 24
      else if (r.right > n.right) nav.scrollLeft += r.right - n.right + 24
    }
  }, [here])

  /* a link from another room (/counter/prices?item=12): that line, ready to type */
  useEffect(() => {
    if (!focusItem) return
    const field = document.querySelector<HTMLInputElement>(`input[data-item="${focusItem}"]`)
    if (!field) return
    field.scrollIntoView({ block: 'center' })
    field.focus({ preventScroll: true })
    setFlash(focusItem)
    const t = setTimeout(() => setFlash(null), 2400)
    return () => clearTimeout(t)
  }, [focusItem])

  /* the bulk's rows, from their head (the whole menu: from the top of the ledger) */
  const bulkOpen = Boolean(bulk)
  const bulkCat = bulk?.cat
  useEffect(() => {
    if (!bulkOpen) return
    if (bulkCat) document.getElementById(`sec-${bulkCat}`)?.scrollIntoView({ block: 'start' })
    else window.scrollTo({ top: 0 })
  }, [bulkOpen, bulkCat])

  /* a bulk change opens with its panel in hand, and Esc leaves it as it was */
  useEffect(() => {
    if (!bulkOpen) return
    bulkBox.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || (e.target as HTMLElement).closest('dialog')) return
      e.preventDefault()
      closeBulk()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [bulkOpen])

  /* «/» is the search, from anywhere */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (e.key !== '/' || t.closest('input, textarea, [contenteditable], dialog')) return
      e.preventDefault()
      search.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  /* «پر کردن»: the first empty field, once the filter has drawn */
  useEffect(() => {
    if (!focusFirst.current) return
    focusFirst.current = false
    document.querySelector<HTMLInputElement>('input[data-ledger][data-empty]')?.focus()
  })

  function entriesFor(line: PriceLine, from: Prices, to: Prices): PriceLog[] {
    const at = new Date().toISOString()
    const out: PriceLog[] = []
    const base = { itemId: line.id, item: line.title, by: 'تو', at }
    if (from.price !== to.price) out.push({ ...base, id: -Math.random(), variant: '', from: from.price, to: to.price })
    for (const v of line.variants) if (from.variants[v.id] !== to.variants[v.id]) out.push({ ...base, id: -Math.random(), variant: v.label, from: from.variants[v.id] ?? null, to: to.variants[v.id] ?? null })
    return out
  }
  const send = (id: number, p: Prices) => setPriceAction(id, p.price, Object.entries(p.variants).map(([vid, price]) => ({ id: vid, price })))

  function saveLine(line: PriceLine, next: Prices) {
    const was = live[line.id]!
    const entries = entriesFor(line, was, next)
    if (!entries.length) return
    setLive((s) => ({ ...s, [line.id]: next }))
    setKept((k) => (k.has(line.id) ? k : new Map(k).set(line.id, was)))
    setLog((l) => [...entries, ...l])
    start(async () => {
      const r = await send(line.id, next)
      if (!r.ok) {
        setLive((s) => ({ ...s, [line.id]: was }))
        setLog((l) => l.filter((e) => !entries.includes(e)))
        toast.fail(r.error)
        return
      }
      const e = entries[0]!
      toast.say(`«${line.title}${e.variant ? `، ${e.variant}` : ''}»: ${money(e.from)} ← ${money(e.to)}`, () => {
        setLive((s) => ({ ...s, [line.id]: was }))
        setLog((l) => [...entriesFor(line, next, was), ...l])
        start(async () => {
          const back = await send(line.id, was)
          if (!back.ok) toast.fail(back.error)
        })
      })
    })
  }

  function saveShelf(shelf: PriceShelf, option: string, value: number | null) {
    const was = extras[shelf.id]!
    if ((was[option] ?? null) === value) return
    const next = { ...was, [option]: value }
    setExtras((s) => ({ ...s, [shelf.id]: next }))
    const sendShelf = (x: Extras) => setShelfPricesAction(shelf.id, Object.entries(x).map(([id, extra]) => ({ id, extra })))
    start(async () => {
      const r = await sendShelf(next)
      if (!r.ok) {
        setExtras((s) => ({ ...s, [shelf.id]: was }))
        return toast.fail(r.error)
      }
      const label = shelf.options.find((o) => o.id === option)?.label ?? ''
      toast.say(`«${shelf.name}، ${label}»: ${value ? `${showThousands(value, true)} هزار` : 'همان قیمت'}`, () => {
        setExtras((s) => ({ ...s, [shelf.id]: was }))
        start(async () => {
          const back = await sendShelf(was)
          if (!back.ok) toast.fail(back.error)
        })
      })
    })
  }

  function openBulk(cat: number | null, from: HTMLElement) {
    opener.current = from
    setBulk({ cat, percent: 10, step: 5000 })
  }

  /** out of the bulk change (cancelled or written): back to the category it was on, and to its key */
  function closeBulk() {
    const cat = bulk?.cat
    setBulk(null)
    requestAnimationFrame(() => {
      if (cat) document.getElementById(`sec-${cat}`)?.scrollIntoView({ block: 'start' })
      opener.current?.focus({ preventScroll: true })
      opener.current = null
    })
  }

  function applyBulk() {
    if (!bulk || !preview.size) return
    const input = bulk
    const changed = [...preview.entries()]
    const before = new Map(changed.map(([id]) => [id, live[id]!]))
    closeBulk()
    setLive((s) => ({ ...s, ...Object.fromEntries(changed) }))
    setKept((k) => {
      const n = new Map(k)
      for (const [id, p] of before) if (!n.has(id)) n.set(id, p)
      return n
    })
    const byId = new Map(lines.map((l) => [l.id, l]))
    setLog((l) => [...changed.flatMap(([id, p]) => entriesFor(byId.get(id)!, before.get(id)!, p)), ...l])
    start(async () => {
      const r = await bulkPriceAction({ categoryId: input.cat, percent: input.percent, step: input.step })
      if (!r.ok) {
        setLive((s) => ({ ...s, ...Object.fromEntries(before) }))
        toast.fail(r.error)
        return
      }
      toast.say(`${faNum(r.changed)} قیمت تازه ثبت شد.`, () => {
        setLive((s) => ({ ...s, ...Object.fromEntries(before) }))
        setLog((l) => [...changed.flatMap(([id, p]) => entriesFor(byId.get(id)!, p, before.get(id)!)), ...l])
        start(async () => {
          const back = await Promise.all([...before].map(([id, p]) => send(id, p)))
          const bad = back.find((b) => !b.ok)
          if (bad && !bad.ok) toast.fail(bad.error)
        })
      })
    })
  }

  function fillMissing() {
    setBulk(null)
    setQ('')
    setFilter('missing')
    focusFirst.current = true
  }

  /* the categories, one tap away: a strip held under the finder on phones, a board over the ledger on wide screens */
  const catNav = (where: string) =>
    !bulk && !q.trim() && sections.length + (shelves.length ? 1 : 0) > 1 ? (
      <nav className={`${styles.cats} ${where}`} data-cats="" aria-label="دسته‌ها">
        {sections.map((s) => {
          const n = s.lines.filter((l) => isMissing(live[l.id]!)).length
          return (
            <a key={s.id} href={`#sec-${s.id}`} data-ink={s.ink} aria-current={here === `sec-${s.id}` ? 'location' : undefined}>
              <span className={styles.ink} aria-hidden="true" />
              {s.title}
              {n ? <b className={styles.catWarn} aria-label={`${faNum(n)} بی‌قیمت`}>{faNum(n)}</b> : null}
            </a>
          )
        })}
        {shelves.length > 0 && (
          <a href="#sec-choices" aria-current={here === 'sec-choices' ? 'location' : undefined}>
            <span className={styles.ink} aria-hidden="true" />
            انتخاب‌ها
          </a>
        )}
      </nav>
    ) : null

  const scopeTitle = bulk ? (bulk.cat === null ? 'همه منو' : book.sections.find((s) => s.id === bulk.cat)?.title) : ''
  /* the bulk's dial: a direction and a size, kept together as one signed percent */
  const up = !bulk || bulk.percent >= 0
  const size = bulk ? Math.abs(bulk.percent) : 0
  const resize = (n: number) => bulk && setBulk({ ...bulk, percent: (up ? 1 : -1) * Math.max(1, Math.min(up ? MOST.up : MOST.down, n)) })
  const turn = (toUp: boolean) => bulk && setBulk({ ...bulk, percent: (toUp ? 1 : -1) * Math.min(size || 10, toUp ? MOST.up : MOST.down) })
  const priced = bulk ? book.sections.filter((s) => bulk.cat === null || bulk.cat === s.id).flatMap((s) => s.lines).filter((l) => !isMissing(live[l.id]!)).length : 0
  const empty = q.trim() ? 'قیمتی با این نام نیست.' : filter === 'missing' ? 'همه آیتم‌ها قیمت دارند.' : filter === 'fresh' ? 'امروز قیمتی عوض نشده.' : 'منو هنوز آیتمی ندارد.'

  return (
    <div className={styles.room} data-bulk={bulk ? '' : undefined}>
      {/* the counter's side of the page, as in «امروز». Phones: its parts sit in the page's own order
          (see the CSS); wide screens: one column that stays put while only the ledger beside it scrolls */}
      <div className={styles.side}>
        {/* the finder: search, the tools and the filters */}
        <div className={styles.finder}>
          <div className={styles.searchRow}>
            <div className={styles.search}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="m16 16 4.5 4.5" />
              </svg>
              <input
                ref={search}
                type="search"
                aria-label="جستجو در قیمت‌ها"
                enterKeyHint="search"
                value={q}
                disabled={Boolean(bulk)}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setQ('')
                  if (e.key === 'Enter' || e.key === 'ArrowDown') {
                    e.preventDefault()
                    document.querySelector<HTMLInputElement>('input[data-ledger]')?.focus()
                  }
                }}
                placeholder="کدام؟ لته، latte…"
              />
              {q && (
                <button type="button" className={styles.clear} onClick={() => (setQ(''), search.current?.focus())} aria-label="پاک کردن جستجو">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              )}
            </div>
            <button type="button" className={styles.tool} onClick={(e) => openBulk(null, e.currentTarget)} aria-label="تغییر گروهی همه منو" title="تغییر گروهی همه منو">
              <b aria-hidden="true">٪</b>
              <span className={styles.toolLabel}>تغییر گروهی</span>
              <small className={styles.toolCap} aria-hidden="true">
                گروهی
              </small>
            </button>
            <button type="button" className={styles.tool} onClick={() => setHistory(true)} aria-label={`دفتر قیمت‌ها، ${faNum(log.length)} تغییر`} title="دفتر قیمت‌ها">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="8.5" />
                <path d="M12 7.5V12l3 2" />
              </svg>
              <span className={styles.toolLabel}>دفتر قیمت‌ها</span>
              <small className={styles.toolCap} aria-hidden="true">
                دفتر
              </small>
            </button>
          </div>
          <div className={styles.seg} role="radiogroup" aria-label="کدام آیتم‌ها" hidden={Boolean(bulk)}>
            {(
              [
                ['all', 'همه', lines.length],
                ['missing', 'بی‌قیمت', missing.length],
                ['fresh', 'تازه‌ها', freshCount],
              ] as const
            ).map(([f, label, n]) => (
              <button key={f} type="button" role="radio" aria-checked={filter === f} data-warn={f === 'missing' && n ? '' : undefined} disabled={Boolean(bulk)} onClick={() => setFilter(f)}>
                {label}
                {n ? <span className={styles.badge}>{faNum(n)}</span> : null}
              </button>
            ))}
          </div>
          {catNav(styles.catsPhone)}
        </div>

        {/* the bulk change: where, which way, how much, how to round; its preview is the ledger itself.
            It ends with one of two labelled keys, «انصراف» or «ثبت», never a lone × */}
        {bulk && (
          <div ref={bulkBox} className={styles.bulk} role="region" aria-labelledby="bulk-title" tabIndex={-1}>
            <div className={styles.bulkTop}>
              <span className={styles.bulkMark} aria-hidden="true">
                ٪
              </span>
              <h2 id="bulk-title">تغییر گروهی</h2>
              <label className={styles.scope}>
                <span className="sr-only">کدام دسته</span>
                <select value={bulk.cat ?? ''} onChange={(e) => setBulk({ ...bulk, cat: e.target.value ? Number(e.target.value) : null })}>
                  <option value="">همه منو</option>
                  {book.sections.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m7 10 5 5 5-5" />
                </svg>
              </label>
            </div>
            <div className={styles.bulkDial}>
              <div className={styles.way} role="radiogroup" aria-label="جهت تغییر">
                {([true, false] as const).map((u) => (
                  <button key={String(u)} type="button" role="radio" aria-checked={up === u} data-way={u ? 'up' : 'down'} onClick={() => turn(u)}>
                    {u ? 'گران‌تر' : 'ارزان‌تر'}
                  </button>
                ))}
              </div>
              <div className={styles.dial}>
                <button type="button" className={styles.step} disabled={size <= 1} onClick={() => resize(size - 1)} aria-label="یک درصد کمتر">
                  −
                </button>
                <output className={styles.percent} data-way={up ? 'up' : 'down'} aria-live="polite" dir="ltr">
                  {signed(bulk.percent)}
                </output>
                <button type="button" className={styles.step} disabled={size >= (up ? MOST.up : MOST.down)} onClick={() => resize(size + 1)} aria-label="یک درصد بیشتر">
                  +
                </button>
              </div>
            </div>
            <div className={styles.bulkRow}>
              <span className={styles.bulkLabel}>درصد</span>
              <div className={styles.chips}>
                {PERCENTS.map((p) => (
                  <button key={p} type="button" aria-pressed={size === p} onClick={() => resize(p)}>
                    {faNum(p)}٪
                  </button>
                ))}
              </div>
            </div>
            <div className={styles.bulkRow} role="radiogroup" aria-label="گرد کردن">
              <span className={styles.bulkLabel}>گرد به</span>
              <div className={styles.chips}>
                {STEPS.map((st) => (
                  <button key={st} type="button" role="radio" aria-checked={bulk.step === st} onClick={() => setBulk({ ...bulk, step: st })}>
                    {faNum(st / 1000)} هزار
                  </button>
                ))}
              </div>
            </div>
            <p className={styles.bulkSum} aria-live="polite">
              {preview.size ? (
                <>
                  <b>{faNum(preview.size)}</b> قیمت از {faNum(priced)} عوض می‌شود. پیش‌نمایش روی فهرست است.
                </>
              ) : priced ? (
                'با این درصد و گرد کردن، قیمتی عوض نمی‌شود.'
              ) : (
                'این دسته هنوز قیمتی ندارد.'
              )}
            </p>
            <div className={styles.bulkKeys}>
              <button type="button" className={keys.cBtn} onClick={closeBulk}>
                انصراف
              </button>
              <button type="button" className={keys.cBtn} data-tone="brass" data-solid="" disabled={!preview.size} onClick={applyBulk}>
                {preview.size ? `ثبت ${faNum(preview.size)} قیمت تازه` : 'ثبت'}
              </button>
            </div>
          </div>
        )}

        {/* what is left to do */}
        <section className={styles.card} data-warn={missing.length ? '' : undefined} aria-labelledby="missing-title">
          <h2 id="missing-title">{missing.length ? `${faNum(missing.length)} آیتم بی‌قیمت` : 'همه آیتم‌ها قیمت دارند'}</h2>
          {missing.length > 0 && (
            <>
              <ul className={styles.tally}>
                {book.sections
                  .map((s) => [s.title, s.lines.filter((l) => isMissing(live[l.id]!)).length] as const)
                  .filter(([, n]) => n)
                  .map(([t, n]) => (
                    <li key={t}>
                      <span>{t}</span>
                      <b>{faNum(n)}</b>
                    </li>
                  ))}
              </ul>
              <button type="button" className={styles.fill} onClick={fillMissing}>
                پر کردن، از اولی
              </button>
            </>
          )}
        </section>

        {/* what just changed */}
        <section className={`${styles.card} ${styles.recentCard}`} aria-labelledby="recent-title">
          <h2 id="recent-title">آخرین تغییرها</h2>
          {log.length ? (
            <ul className={styles.recent}>
              {log.slice(0, 6).map((e) => (
                <li key={e.id}>
                  <span>
                    {e.item}
                    {e.variant && <small> • {e.variant}</small>}
                  </span>
                  <span className={styles.move}>
                    <s>{showThousands(e.from) || '—'}</s> ← <b>{showThousands(e.to) || '—'}</b>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.quiet}>هنوز قیمتی عوض نشده.</p>
          )}
          <button type="button" className={styles.link} onClick={() => setHistory(true)}>
            همه دفتر قیمت‌ها
          </button>
        </section>
        <p className={styles.keys}>
          <span>
            <kbd>/</kbd> جستجو
          </span>
          <span>
            <kbd>Enter</kbd> یا <kbd>↓</kbd> ثبت و ردیف بعد
          </span>
          <span>
            <kbd>↑</kbd> ردیف قبل، <kbd>Esc</kbd> عدد قبلی
          </span>
        </p>
      </div>

      {/* the ledger */}
      <div ref={ledger} className={styles.main}>
        {catNav(styles.catsWide)}
        {bulk && (
          <p className={styles.previewNote}>
            <b>
              پیش‌نمایش {scopeTitle}، <bdi dir="ltr">{signed(bulk.percent)}</bdi>
            </b>
            <span>تا «ثبت» را نزنی، چیزی عوض نمی‌شود.</span>
          </p>
        )}
        {!book.showPrices && <p className={styles.notice}>قیمت‌ها الان روی منوی مهمان‌ها نشان داده نمی‌شوند (از «تنظیمات کافه» روشن می‌شود).</p>}

        {sections.map((s) => {
          const n = s.lines.filter((l) => isMissing(live[l.id]!)).length
          return (
            <section key={s.id} id={`sec-${s.id}`} data-sec="" data-ink={s.ink} className={styles.group} aria-labelledby={`h-${s.id}`}>
              <div className={styles.gHead}>
                <span className={styles.ink} aria-hidden="true" />
                <h2 id={`h-${s.id}`}>{s.title}</h2>
                <span className={styles.count}>
                  {faNum(s.lines.length)} آیتم{n ? <b> • {faNum(n)} بی‌قیمت</b> : null}
                </span>
                {!bulk && (
                  <button type="button" className={styles.pct} onClick={(e) => openBulk(s.id, e.currentTarget)} aria-label={`تغییر گروهی ${s.title}`}>
                    <b aria-hidden="true">٪</b>
                    <span className={styles.pctWord} aria-hidden="true">
                      تغییر گروهی
                    </span>
                  </button>
                )}
              </div>
              <ul className={styles.rows}>
                {s.lines.map((l) => (
                  <Row key={l.id} line={l} prices={live[l.id]!} was={kept.get(l.id)} last={lastChange.get(l.id)} preview={bulk ? (preview.get(l.id) ?? null) : undefined} flash={flash === l.id} onSave={(p) => saveLine(l, p)} />
                ))}
              </ul>
            </section>
          )
        })}

        {shelves.length > 0 && (
          <section id="sec-choices" data-sec="" className={styles.group} aria-labelledby="h-choices">
            <div className={styles.gHead}>
              <span className={styles.ink} aria-hidden="true" />
              <h2 id="h-choices">فرق قیمت انتخاب‌ها</h2>
            </div>
            <p className={styles.gHint}>روی قیمت هر نوشیدنی اضافه یا کم می‌شود، به هزار تومان: «۲۰» یعنی بیست هزار گران‌تر. برای ارزان‌تر، «−» کنارش را بزن.</p>
            <div className={styles.rows}>
              {shelves.map((sh) => (
                <ul key={sh.id} className={styles.shelf} aria-label={sh.name}>
                  <li className={styles.shelfName}>{sh.name}</li>
                  {sh.options.map((o) => {
                    const v = extras[sh.id]![o.id] ?? null
                    return (
                      <li key={o.id} className={styles.row}>
                        <span className={styles.name}>{o.label}</span>
                        <span className={styles.leader} aria-hidden="true" />
                        <span className={styles.sign} role="group" aria-label={`${o.label}: گران‌تر یا ارزان‌تر`}>
                          {(['+', '−'] as const).map((k) => {
                            const on = Boolean(v) && (k === '+') === (v! > 0)
                            return (
                              <button key={k} type="button" aria-pressed={on} disabled={!v} onClick={() => !on && v && saveShelf(sh, o.id, -v)} aria-label={k === '+' ? 'گران‌تر' : 'ارزان‌تر'}>
                                {k}
                              </button>
                            )
                          })}
                        </span>
                        <Field value={v} signed label={`${sh.name}، ${o.label}: فرق قیمت به هزار تومان`} placeholder="همان" onCommit={(x) => saveShelf(sh, o.id, x)} />
                      </li>
                    )
                  })}
                </ul>
              ))}
            </div>
          </section>
        )}

        {!sections.length && !shelves.length && <p className={styles.none}>{empty}</p>}
      </div>

      <LogSheet open={history} log={log} onClose={() => setHistory(false)} />
      {toast.view}
    </div>
  )
}

/* ------------------------------------------------------------------ one row (and its variants) */

function Row({ line, prices, was, last, preview, flash, onSave }: { line: PriceLine; prices: Prices; was?: Prices; last?: PriceLog; preview?: Prices | null; flash: boolean; onSave: (p: Prices) => void }) {
  const hasVariants = line.variants.length > 0
  const meta = was ? (
    <span className={styles.was}>از {was.price === null ? 'بی‌قیمت' : `${showThousands(was.price)} هزار`}</span>
  ) : line.latin ? (
    <small dir="ltr">{line.latin}</small>
  ) : null
  return (
    <li className={styles.item} data-flash={flash || undefined}>
      <div className={styles.row} data-out={line.out || undefined}>
        <span className={styles.name}>
          {line.title}
          {line.out && <em className={styles.out}>روی منو نیست</em>}
          {meta}
        </span>
        <span className={styles.leader} aria-hidden="true" />
        {last && <span className={styles.when}>{`${whenOf(last.at)}${last.by ? ` • ${last.by}` : ''}`}</span>}
        {preview !== undefined ? (
          <Preview from={prices.price} to={preview ? preview.price : prices.price} />
        ) : (
          <Field value={prices.price} item={line.id} label={`قیمت ${line.title}${hasVariants ? '، پایه' : ''} به هزار تومان`} placeholder="بی‌قیمت" warn={isMissing(prices)} onCommit={(v) => onSave({ ...prices, price: v })} />
        )}
      </div>
      {line.variants.map((v) => (
        <div key={v.id} className={`${styles.row} ${styles.sub}`}>
          <span className={styles.name}>{v.label}</span>
          <span className={styles.leader} aria-hidden="true" />
          {preview !== undefined ? (
            <Preview from={prices.variants[v.id] ?? null} to={preview ? (preview.variants[v.id] ?? null) : (prices.variants[v.id] ?? null)} same="مثل پایه" />
          ) : (
            <Field value={prices.variants[v.id] ?? null} label={`قیمت ${line.title}، ${v.label} به هزار تومان`} placeholder="مثل پایه" onCommit={(x) => onSave({ ...prices, variants: { ...prices.variants, [v.id]: x } })} />
          )}
        </div>
      ))}
    </li>
  )
}

function Preview({ from, to, same = '—' }: { from: number | null; to: number | null; same?: string }) {
  if (from === null) return <span className={styles.preview}>{same}</span>
  if (from === to) return <span className={styles.preview}>{showThousands(from)}</span>
  return (
    <span className={styles.preview}>
      <s>{showThousands(from)}</s>
      <span aria-hidden="true">←</span>
      <b>{showThousands(to)}</b>
    </span>
  )
}

/* ------------------------------------------------------------------ the price field */

/**
 * A price written in thousands. It keeps the shown value until focused; what is typed is read
 * when the field is left (Enter, an arrow, or a tap elsewhere). Esc puts the old number back.
 */
function Field({ value, item, label, placeholder, warn, signed, onCommit }: { value: number | null; item?: number; label: string; placeholder: string; warn?: boolean; signed?: boolean; onCommit: (v: number | null) => void }) {
  const shown = showThousands(value, signed)
  const [draft, setDraft] = useState<string | null>(null)
  const typed = useRef<string | null>(null)
  const [bad, setBad] = useState(false)
  const set = (v: string | null) => ((typed.current = v), setDraft(v))
  const commit = () => {
    const t = typed.current
    set(null)
    if (t === null || t === shown) return
    const v = parseThousands(t, signed)
    if (v === undefined) {
      setBad(true)
      setTimeout(() => setBad(false), 900)
      return
    }
    if (v !== value) onCommit(v)
  }
  return (
    <span className={styles.field} data-empty={value === null || undefined} data-warn={warn || undefined} data-bad={bad || undefined}>
      <input
        data-ledger=""
        data-item={item}
        data-empty={warn ? '' : undefined}
        inputMode="decimal"
        enterKeyHint="next"
        autoComplete="off"
        aria-label={label}
        placeholder={placeholder}
        value={draft ?? shown}
        onFocus={(e) => {
          set(shown)
          const el = e.currentTarget
          requestAnimationFrame(() => el.select())
        }}
        onChange={(e) => set(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            e.preventDefault()
            set(null)
            e.currentTarget.blur()
          } else if (e.key === 'Enter' || e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault()
            move(e.currentTarget, e.key === 'ArrowUp' ? -1 : 1)
          }
        }}
      />
      {(value !== null || draft !== null) && <i aria-hidden="true">هزار</i>}
    </span>
  )
}

/* ------------------------------------------------------------------ the price book */

function LogSheet({ open, log, onClose }: { open: boolean; log: PriceLog[]; onClose: () => void }) {
  const days: [string, PriceLog[]][] = []
  for (const l of log) {
    const d = dayOf(l.at)
    const last = days[days.length - 1]
    if (last && last[0] === d) last[1].push(l)
    else days.push([d, [l]])
  }
  return (
    <Sheet open={open} onClose={onClose} title="دفتر قیمت‌ها" tone="night">
      {log.length ? (
        <div className={styles.book}>
          {days.map(([d, rows]) => (
            <section key={d}>
              <h3 className={styles.bookDay}>{d}</h3>
              <ul>
                {rows.map((r) => (
                  <li key={r.id} className={styles.bookRow}>
                    <span className={styles.bookItem}>
                      {r.item}
                      {r.variant && <small> • {r.variant}</small>}
                    </span>
                    <span className={styles.move}>
                      <s>{money(r.from)}</s> ← <b>{money(r.to)}</b>
                    </span>
                    <span className={styles.bookWho}>
                      {r.by || '—'} • {timeOf(r.at)}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <p className={styles.quiet}>هنوز قیمتی عوض نشده. اولین تغییر اینجا نوشته می‌شود.</p>
      )}
    </Sheet>
  )
}
