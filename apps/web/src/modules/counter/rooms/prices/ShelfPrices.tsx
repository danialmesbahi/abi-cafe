'use client'

import { useState, useTransition } from 'react'
import { Sheet, faMoney, useToast } from '../kit'
import kit from '../rooms.module.css'
import { setShelfPricesAction } from './actions'
import type { PriceShelf } from './data'
import styles from './prices.module.css'

type Extras = Record<string, number | null>
const extrasOf = (s: PriceShelf): Extras => Object.fromEntries(s.options.map((o) => [o.id, o.extra]))
const signed = (n: number | null) => (!n ? 'همان' : `${n > 0 ? '+' : '−'}${faMoney(Math.abs(n))}`)

/**
 * The back of the printed menu: what each choice changes in a drink's price. A dearer milk
 * adds (+), a cheaper line of beans takes off (−); the guest's card adds them up at the + key.
 */
export function ShelfPrices({ shelves }: { shelves: PriceShelf[] }) {
  const [live, setLive] = useState<Record<number, Extras>>(() => Object.fromEntries(shelves.map((s) => [s.id, extrasOf(s)])))
  const [editing, setEditing] = useState<PriceShelf | null>(null)
  const [, start] = useTransition()
  const toast = useToast()
  if (!shelves.length) return null

  function save(shelf: PriceShelf, next: Extras) {
    const was = live[shelf.id]!
    setLive((s) => ({ ...s, [shelf.id]: next }))
    setEditing(null)
    const send = (x: Extras) => setShelfPricesAction(shelf.id, Object.entries(x).map(([id, extra]) => ({ id, extra })))
    start(async () => {
      const r = await send(next)
      if (!r.ok) {
        setLive((s) => ({ ...s, [shelf.id]: was }))
        return toast.fail(r.error)
      }
      toast.say(`فرق قیمت‌های «${shelf.name}» ثبت شد.`, () => {
        setLive((s) => ({ ...s, [shelf.id]: was }))
        start(async () => {
          const back = await send(was)
          if (!back.ok) toast.fail(back.error)
        })
      })
    })
  }

  return (
    <>
      <article className={styles.paper} aria-label="فرق قیمت انتخاب‌ها">
        <header className={styles.paperHead}>
          <p className={styles.paperKicker}>پشت منو</p>
          <h2 className={styles.paperTitle}>فرق قیمت انتخاب‌ها</h2>
          <p className={styles.paperNote}>روی قیمت هر نوشیدنی اضافه (+) یا کم (−) می‌شود.</p>
        </header>
        <div className={styles.columns}>
          {shelves.map((s) => (
            <section key={s.id} className={styles.section} aria-label={s.name}>
              <h3 className={styles.sectionTitle}>{s.name}</h3>
              <ul className={styles.lines}>
                {s.options.map((o) => (
                  <li key={o.id}>
                    <button type="button" className={styles.line} onClick={() => setEditing(s)} aria-label={`${s.name}، ${o.label}: ${signed(live[s.id]![o.id] ?? null)}. بزن تا عوض شود`}>
                      <span className={styles.name}>{o.label}</span>
                      <span className={styles.leader} aria-hidden="true" />
                      <span className={`num ${styles.price}`} data-empty={!live[s.id]![o.id] || undefined}>
                        {signed(live[s.id]![o.id] ?? null)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </article>
      <ShelfRegister shelf={editing} extras={editing ? live[editing.id]! : null} onClose={() => setEditing(null)} onSave={save} />
      {toast.view}
    </>
  )
}

function ShelfRegister({ shelf, extras, onClose, onSave }: { shelf: PriceShelf | null; extras: Extras | null; onClose: () => void; onSave: (s: PriceShelf, x: Extras) => void }) {
  const [draft, setDraft] = useState<Extras | null>(extras)
  const [row, setRow] = useState('')
  const [last, setLast] = useState<number | null>(null)
  if (shelf && shelf.id !== last) {
    setLast(shelf.id)
    setDraft(extras)
    setRow(shelf.options[0]?.id ?? '')
  }
  if (!shelf && last !== null) setLast(null)

  const value = draft?.[row] ?? null
  const set = (v: number | null) => setDraft((d) => (d ? { ...d, [row]: v === 0 ? null : v } : d))
  const press = (k: string) => {
    const sign = (value ?? 0) < 0 ? -1 : 1
    const cur = value === null ? '' : String(Math.abs(value))
    if (k === 'back') return set(cur.length > 1 ? sign * Number(cur.slice(0, -1)) : null)
    if (k === 'clear') return set(null)
    if (k === 'sign') return set(value === null ? null : -value)
    if (k === '+') return set((value ?? 0) + 5000)
    if (k === '-') return set((value ?? 0) - 5000)
    const next = (cur === '0' ? '' : cur) + k
    if (next.length > 9) return
    set(sign * Number(next))
  }
  const changed = shelf && draft && extras ? shelf.options.some((o) => (draft[o.id] ?? null) !== (extras[o.id] ?? null)) : false

  return (
    <Sheet open={Boolean(shelf)} onClose={onClose} title={shelf ? `${shelf.name}: فرق قیمت` : ''}>
      {shelf && draft && (
        <>
          <div className={styles.register}>
            <div className={styles.display} aria-live="polite">
              <span className={styles.displayLabel}>{shelf.options.find((o) => o.id === row)?.label}</span>
              <span className={styles.displayNum}>{signed(value)}</span>
              <span className={styles.displayUnit}>{value ? (value > 0 ? 'تومان گران‌تر' : 'تومان ارزان‌تر') : 'قیمت'}</span>
            </div>
            <div className={styles.rows} role="radiogroup" aria-label="کدام گزینه">
              {shelf.options.map((o) => (
                <button key={o.id} type="button" role="radio" aria-checked={row === o.id} className={styles.rowBtn} onClick={() => setRow(o.id)}>
                  <span>{o.label}</span>
                  <b>{signed(draft[o.id] ?? null)}</b>
                </button>
              ))}
            </div>
            <div className={styles.keypad}>
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '000', '0', 'back'].map((k) => (
                <button key={k} type="button" className={styles.key} data-k={k} onClick={() => press(k)} aria-label={k === 'back' ? 'پاک کردن یک رقم' : undefined}>
                  {k === 'back' ? '⌫' : k.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]!)}
                </button>
              ))}
              <button type="button" className={styles.keyWide} onClick={() => press('sign')} disabled={!value}>
                {(value ?? 0) < 0 ? 'گران‌تر کن (+)' : 'ارزان‌تر کن (−)'}
              </button>
              <button type="button" className={styles.keyWide} onClick={() => press('+')}>
                + ۵٬۰۰۰
              </button>
              <button type="button" className={styles.keyWide} onClick={() => press('clear')}>
                همان قیمت
              </button>
            </div>
          </div>
          <div className={kit.sheetActions}>
            <button type="button" className={kit.btn} disabled={!changed} onClick={() => onSave(shelf, draft)}>
              ثبت فرق قیمت‌ها
            </button>
          </div>
        </>
      )}
    </Sheet>
  )
}
