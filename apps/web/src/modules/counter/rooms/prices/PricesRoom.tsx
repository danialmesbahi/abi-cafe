'use client'

/* eslint-disable @next/next/no-img-element */
import Image from 'next/image'
import { useEffect, useMemo, useState, useTransition } from 'react'
import { normalizeFa, toLatinDigits } from '@/lib/persian'
import { Sheet, faMoney, faNum, useToast } from '../kit'
import kit from '../rooms.module.css'
import { bulkPriceAction, setPriceAction } from './actions'
import type { PriceBook, PriceLine, PriceLog } from './data'
import styles from './prices.module.css'
import { ShelfPrices } from './ShelfPrices'

type Prices = { price: number | null; variants: Record<string, number | null> }
const pricesOf = (l: PriceLine): Prices => ({ price: l.price, variants: Object.fromEntries(l.variants.map((v) => [v.id, v.price])) })
const money = (n: number | null) => (n === null ? '—' : faMoney(n))
const STEPS = [
  { v: 1000, label: 'هزار' },
  { v: 5000, label: 'پنج‌هزار' },
  { v: 10000, label: 'ده‌هزار' },
]
const roundTo = (p: number | null, percent: number, step: number) => (p === null ? null : Math.max(0, Math.round((p * (1 + percent / 100)) / step) * step))

/**
 * «قیمت‌ها»: the café's printed menu, the one on the tables, with every price a tag you can
 * change. A brass register takes the new number; the line gets a red «تازه» stamp; the
 * change is written in the price book. Raising a whole category is one sheet away.
 */
export function PricesRoom({ book }: { book: PriceBook }) {
  const [live, setLive] = useState<Record<number, Prices>>(() => Object.fromEntries(book.sections.flatMap((s) => s.lines.map((l) => [l.id, pricesOf(l)]))))
  const [fresh, setFresh] = useState<Set<number>>(new Set())
  const [log, setLog] = useState<PriceLog[]>(book.log)
  const [editing, setEditing] = useState<PriceLine | null>(null)
  const [bulk, setBulk] = useState(false)
  const [history, setHistory] = useState(false)
  const [q, setQ] = useState('')
  const [, start] = useTransition()
  const toast = useToast()

  const needle = normalizeFa(q)
  const sections = book.sections
    .map((s) => ({ ...s, lines: s.lines.filter((l) => !needle || normalizeFa(`${l.title} ${l.latin}`).includes(needle)) }))
    .filter((s) => s.lines.length)
  const missing = book.sections.flatMap((s) => s.lines).filter((l) => live[l.id]!.price === null && !l.variants.length).length

  function save(line: PriceLine, next: Prices) {
    const was = live[line.id]!
    setLive((s) => ({ ...s, [line.id]: next }))
    setFresh((f) => new Set(f).add(line.id))
    setEditing(null)
    const entries: PriceLog[] = []
    if (was.price !== next.price) entries.push({ id: -Date.now(), item: line.title, variant: '', from: was.price, to: next.price, by: 'تو', at: new Date().toISOString() })
    for (const v of line.variants)
      if (was.variants[v.id] !== next.variants[v.id]) entries.push({ id: -Date.now() - entries.length, item: line.title, variant: v.label, from: was.variants[v.id] ?? null, to: next.variants[v.id] ?? null, by: 'تو', at: new Date().toISOString() })
    setLog((l) => [...entries, ...l])
    start(async () => {
      const r = await setPriceAction(line.id, next.price, Object.entries(next.variants).map(([id, price]) => ({ id, price })))
      if (!r.ok) {
        setLive((s) => ({ ...s, [line.id]: was }))
        setLog((l) => l.filter((e) => !entries.includes(e)))
        toast.fail(r.error)
        return
      }
      const main = entries.find((e) => !e.variant)
      toast.say(main ? `«${line.title}»: ${money(main.from)} ← ${money(main.to)}` : `قیمت‌های «${line.title}» ثبت شد.`, () => {
        setLive((s) => ({ ...s, [line.id]: was }))
        start(async () => {
          const back = await setPriceAction(line.id, was.price, Object.entries(was.variants).map(([id, price]) => ({ id, price })))
          if (!back.ok) toast.fail(back.error)
        })
      })
    })
  }

  return (
    <>
      <div className={styles.toolbar}>
        <label className={styles.search}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4.5 4.5" />
          </svg>
          <span className="sr-only">جستجو</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="کدام قیمت؟" />
        </label>
        <button type="button" className={kit.btnCream} onClick={() => setBulk(true)}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 17 10 11l4 4 6-7" />
            <path d="M15 8h5v5" />
          </svg>
          تغییر گروهی
        </button>
        <button type="button" className={styles.bookBtn} onClick={() => setHistory(true)}>
          دفتر قیمت‌ها
          <span>{faNum(log.length)}</span>
        </button>
      </div>

      {!book.showPrices && <p className={styles.notice}>قیمت‌ها الان روی منوی مهمان‌ها نشان داده نمی‌شوند (از «تنظیمات کافه» روشن می‌شود).</p>}
      {missing > 0 && <p className={styles.notice}>{faNum(missing)} آیتم هنوز قیمت ندارد؛ روی منو بی‌قیمت دیده می‌شود.</p>}

      {/* the printed menu */}
      <article className={styles.paper}>
        <header className={styles.paperHead}>
          <Image src="/brand/art/dhow.webp" alt="" width={64} height={78} sizes="64px" className={`${styles.stamp} ${styles.stampA}`} />
          <p className={styles.paperKicker}>کافه آبی، بوشهر</p>
          <h2 className={styles.paperTitle}>منوی امروز</h2>
          <p className={styles.paperNote}>{book.unitNote}</p>
          <Image src="/brand/art/whaleshark.webp" alt="" width={64} height={78} sizes="64px" className={`${styles.stamp} ${styles.stampB}`} />
        </header>
        <div className={styles.columns}>
          {sections.map((s) => (
            <section key={s.id} className={styles.section} aria-label={s.title}>
              <h3 className={styles.sectionTitle}>{s.title}</h3>
              <ul className={styles.lines}>
                {s.lines.map((l) => {
                  const p = live[l.id]!
                  return (
                    <li key={l.id}>
                      <button type="button" className={styles.line} onClick={() => setEditing(l)} data-out={l.out || undefined} aria-label={`${l.title}، ${p.price === null ? 'بی‌قیمت' : `${money(p.price)} تومان`}. بزن تا قیمت عوض شود`}>
                        <span className={styles.name}>
                          {l.title}
                          {l.latin && <small dir="ltr">{l.latin}</small>}
                        </span>
                        <span className={styles.leader} aria-hidden="true" />
                        <span className={styles.price} data-empty={p.price === null || undefined}>
                          {p.price === null ? (l.variants.length ? '' : 'بی‌قیمت') : money(p.price)}
                        </span>
                        {fresh.has(l.id) && <span className={styles.freshStamp}>تازه</span>}
                      </button>
                      {l.variants.length > 0 && (
                        <ul className={styles.variants}>
                          {l.variants.map((v) => (
                            <li key={v.id}>
                              <span>{v.label}</span>
                              <span className={styles.leader} aria-hidden="true" />
                              <span className={styles.vprice}>{money(p.variants[v.id] ?? p.price)}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
          {!sections.length && <p className={styles.none}>قیمتی با این نام روی منو نیست.</p>}
        </div>
      </article>
      {!needle && <ShelfPrices shelves={book.shelves} />}

      <Register line={editing} prices={editing ? live[editing.id]! : null} onClose={() => setEditing(null)} onSave={save} />
      <BulkSheet
        open={bulk}
        book={book}
        live={live}
        onClose={() => setBulk(false)}
        onApply={(input, preview) => {
          setBulk(false)
          const was = live
          setLive((s) => ({ ...s, ...preview }))
          setFresh((f) => new Set([...f, ...Object.keys(preview).map(Number)]))
          start(async () => {
            const r = await bulkPriceAction(input)
            if (!r.ok) {
              setLive(was)
              toast.fail(r.error)
              return
            }
            toast.say(`${faNum(r.changed)} آیتم قیمت تازه گرفت. دفتر قیمت‌ها همه را نوشته است.`)
          })
        }}
      />
      <LogSheet open={history} log={log} onClose={() => setHistory(false)} />
      {toast.view}
    </>
  )
}

/* ------------------------------------------------------------------ the brass register */

function Register({ line, prices, onClose, onSave }: { line: PriceLine | null; prices: Prices | null; onClose: () => void; onSave: (l: PriceLine, p: Prices) => void }) {
  const [draft, setDraft] = useState<Prices | null>(prices)
  const [row, setRow] = useState<string>('main')
  const [last, setLast] = useState<number | null>(null)
  if (line && line.id !== last) {
    setLast(line.id)
    setDraft(prices)
    setRow('main')
  }
  if (!line && last !== null) setLast(null)

  const value = draft ? (row === 'main' ? draft.price : (draft.variants[row] ?? null)) : null
  const set = (v: number | null) => setDraft((d) => (d ? (row === 'main' ? { ...d, price: v } : { ...d, variants: { ...d.variants, [row]: v } }) : d))
  const press = (k: string) => {
    const cur = value === null ? '' : String(value)
    if (k === 'back') return set(cur.length > 1 ? Number(cur.slice(0, -1)) : null)
    if (k === 'clear') return set(null)
    if (k === '+') return set((value ?? 0) + 5000)
    if (k === '-') return set(Math.max(0, (value ?? 0) - 5000))
    const next = (cur === '0' ? '' : cur) + k
    if (next.length > 9) return
    set(Number(next))
  }

  useEffect(() => {
    if (!line) return
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return
      const d = toLatinDigits(e.key)
      if (/^\d$/.test(d)) (e.preventDefault(), press(d))
      else if (e.key === 'Backspace') (e.preventDefault(), press('back'))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const rows = line ? [{ id: 'main', label: line.variants.length ? 'قیمت پایه' : 'قیمت', old: prices?.price ?? null, now: draft?.price ?? null }, ...line.variants.map((v) => ({ id: v.id, label: v.label, old: prices?.variants[v.id] ?? null, now: draft?.variants[v.id] ?? null }))] : []
  const changed = rows.some((r) => r.old !== r.now)

  return (
    <Sheet open={Boolean(line)} onClose={onClose} title={line ? line.title : ''}>
      {line && draft && (
        <>
          <div className={styles.register}>
            <div className={styles.display} aria-live="polite">
              <span className={styles.displayLabel}>{rows.find((r) => r.id === row)?.label}</span>
              <span className={styles.displayNum}>{value === null ? '—' : faMoney(value)}</span>
              <span className={styles.displayUnit}>تومان</span>
            </div>
            {rows.length > 1 && (
              <div className={styles.rows} role="radiogroup" aria-label="کدام قیمت">
                {rows.map((r) => (
                  <button key={r.id} type="button" role="radio" aria-checked={row === r.id} className={styles.rowBtn} onClick={() => setRow(r.id)}>
                    <span>{r.label}</span>
                    <b>{r.id !== 'main' && r.now === null ? `مثل پایه` : money(r.now)}</b>
                  </button>
                ))}
              </div>
            )}
            <div className={styles.keypad}>
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '000', '0', 'back'].map((k) => (
                <button key={k} type="button" className={styles.key} data-k={k} onClick={() => press(k)} aria-label={k === 'back' ? 'پاک کردن یک رقم' : undefined}>
                  {k === 'back' ? '⌫' : k.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]!)}
                </button>
              ))}
              <button type="button" className={styles.keyWide} onClick={() => press('-')}>
                − ۵٬۰۰۰
              </button>
              <button type="button" className={styles.keyWide} onClick={() => press('+')}>
                + ۵٬۰۰۰
              </button>
              <button type="button" className={styles.keyWide} onClick={() => press('clear')}>
                {row === 'main' ? 'بی‌قیمت' : 'مثل پایه'}
              </button>
            </div>
          </div>
          {changed && (
            <ul className={styles.diff}>
              {rows
                .filter((r) => r.old !== r.now)
                .map((r) => (
                  <li key={r.id}>
                    <span>{r.label}</span>
                    <s>{money(r.old)}</s>
                    <span aria-hidden="true">←</span>
                    <b>{money(r.now)}</b>
                  </li>
                ))}
            </ul>
          )}
          <div className={kit.sheetActions}>
            <button type="button" className={kit.btn} disabled={!changed} onClick={() => onSave(line, draft)}>
              ثبت قیمت
            </button>
          </div>
        </>
      )}
    </Sheet>
  )
}

/* ------------------------------------------------------------------ change many at once */

function BulkSheet({
  open,
  book,
  live,
  onClose,
  onApply,
}: {
  open: boolean
  book: PriceBook
  live: Record<number, Prices>
  onClose: () => void
  onApply: (input: { categoryId: number | null; percent: number; step: number }, preview: Record<number, Prices>) => void
}) {
  const [cat, setCat] = useState<number | null>(null)
  const [percent, setPercent] = useState(10)
  const [step, setStep] = useState(1000)
  const [sure, setSure] = useState(false)
  const lines = book.sections.filter((s) => cat === null || s.id === cat).flatMap((s) => s.lines)
  const preview = useMemo(() => {
    const out: Record<number, Prices> = {}
    for (const l of lines) {
      const p = live[l.id]!
      out[l.id] = { price: roundTo(p.price, percent, step), variants: Object.fromEntries(Object.entries(p.variants).map(([k, v]) => [k, roundTo(v, percent, step)])) }
    }
    return out
  }, [lines, live, percent, step])
  const moved = lines.filter((l) => preview[l.id]!.price !== live[l.id]!.price)
  return (
    <Sheet open={open} onClose={() => (setSure(false), onClose())} title="تغییر گروهی قیمت‌ها" wide>
      <div className={kit.field}>
        <span className={kit.label}>کجا؟</span>
        <div className={styles.choices}>
          <button type="button" className={styles.choice} aria-pressed={cat === null} onClick={() => setCat(null)}>
            همه‌ی منو
          </button>
          {book.sections.map((s) => (
            <button key={s.id} type="button" className={styles.choice} aria-pressed={cat === s.id} onClick={() => setCat(s.id)}>
              {s.title}
            </button>
          ))}
        </div>
      </div>
      <div className={kit.field}>
        <span className={kit.label}>چند درصد؟</span>
        <div className={styles.percent}>
          <button type="button" className={styles.stepBtn} onClick={() => setPercent((p) => Math.max(-50, p - 1))} aria-label="یک درصد کمتر">
            −
          </button>
          <output className={styles.percentNum}>
            {percent > 0 ? '+' : ''}
            {faNum(percent)}٪
          </output>
          <button type="button" className={styles.stepBtn} onClick={() => setPercent((p) => Math.min(200, p + 1))} aria-label="یک درصد بیشتر">
            +
          </button>
        </div>
        <div className={styles.choices}>
          {[5, 10, 15, 20, 25, 30].map((n) => (
            <button key={n} type="button" className={styles.choice} aria-pressed={percent === n} onClick={() => setPercent(n)}>
              {faNum(n)}٪
            </button>
          ))}
        </div>
      </div>
      <div className={kit.field}>
        <span className={kit.label}>گرد کردن به</span>
        <div className={styles.choices}>
          {STEPS.map((s) => (
            <button key={s.v} type="button" className={styles.choice} aria-pressed={step === s.v} onClick={() => setStep(s.v)}>
              هر {s.label} تومان
            </button>
          ))}
        </div>
      </div>
      <div className={styles.preview}>
        <p className={kit.label}>پیش‌نمایش: {faNum(moved.length)} قیمت عوض می‌شود</p>
        <ul>
          {moved.slice(0, 60).map((l) => (
            <li key={l.id}>
              <span>{l.title}</span>
              <s>{money(live[l.id]!.price)}</s>
              <span aria-hidden="true">←</span>
              <b>{money(preview[l.id]!.price)}</b>
            </li>
          ))}
        </ul>
      </div>
      <div className={kit.sheetActions}>
        {sure ? (
          <>
            <button type="button" className={kit.btnGhost} onClick={() => setSure(false)}>
              نه، صبر کن
            </button>
            <button type="button" className={kit.btn} onClick={() => (setSure(false), onApply({ categoryId: cat, percent, step }, Object.fromEntries(moved.map((l) => [l.id, preview[l.id]!]))))}>
              بله، {faNum(moved.length)} قیمت عوض شود
            </button>
          </>
        ) : (
          <button type="button" className={kit.btn} disabled={!moved.length || !percent} onClick={() => setSure(true)}>
            اعمال روی {cat === null ? 'همه‌ی منو' : book.sections.find((s) => s.id === cat)?.title}
          </button>
        )}
      </div>
    </Sheet>
  )
}

/* ------------------------------------------------------------------ the price book (a receipt roll) */

const dayOf = (iso: string) => new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Asia/Tehran' }).format(new Date(iso))
const timeOf = (iso: string) => new Intl.DateTimeFormat('fa-IR', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Tehran' }).format(new Date(iso))

function LogSheet({ open, log, onClose }: { open: boolean; log: PriceLog[]; onClose: () => void }) {
  const days: [string, PriceLog[]][] = []
  for (const l of log) {
    const d = dayOf(l.at)
    const last = days[days.length - 1]
    if (last && last[0] === d) last[1].push(l)
    else days.push([d, [l]])
  }
  return (
    <Sheet open={open} onClose={onClose} title="دفتر قیمت‌ها">
      {log.length ? (
        <div className={styles.roll}>
          {days.map(([d, rows]) => (
            <section key={d}>
              <h3 className={styles.rollDay}>{d}</h3>
              <ul>
                {rows.map((r) => (
                  <li key={r.id} className={styles.rollRow}>
                    <span className={styles.rollItem}>
                      {r.item}
                      {r.variant && <small> • {r.variant}</small>}
                    </span>
                    <span className={styles.rollMove}>
                      <s>{money(r.from)}</s> ← <b>{money(r.to)}</b>
                    </span>
                    <span className={styles.rollWho}>
                      {r.by || '—'} • {timeOf(r.at)}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <p className={styles.rollEnd}>— پایان رسید —</p>
        </div>
      ) : (
        <p className={kit.hint}>هنوز قیمتی عوض نشده. اولین تغییر اینجا نوشته می‌شود.</p>
      )}
    </Sheet>
  )
}
