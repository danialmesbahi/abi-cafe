'use client'

import { useState, useTransition } from 'react'
import { Sheet, faMoney, faNum } from '../kit'
import kit from '../rooms.module.css'
import { deleteShelfAction, saveShelfAction } from './actions'
import type { DeskShelf } from './data'
import styles from './menudesk.module.css'

const fresh = (): DeskShelf => ({ id: 0, name: '', options: [newOption(), newOption()] })
function newOption() {
  return { id: `new-${Math.random().toString(36).slice(2, 8)}`, label: '', extra: null, outOn: '' }
}

/**
 * «قفسه انتخاب‌ها»: the jars on the shelf behind the bar. Each one is a choice many drinks share
 * (the beans, the milk); its first option is what a guest gets if they pick nothing. A drink
 * takes a jar by ticking it in its «قیمت» tab.
 */
export function Shelves({
  open,
  shelves,
  canPrices,
  onClose,
  onChange,
  onSay,
  onError,
}: {
  open: boolean
  shelves: DeskShelf[]
  canPrices: boolean
  onClose: () => void
  onChange: (s: DeskShelf[]) => void
  onSay: (t: string) => void
  onError: (t: string) => void
}) {
  const [editing, setEditing] = useState<DeskShelf | null>(null)
  const [busy, start] = useTransition()
  const isNew = editing?.id === 0
  const priceLocked = !canPrices && !isNew
  const setOpt = (n: number, patch: Partial<DeskShelf['options'][number]>) => setEditing((s) => (s ? { ...s, options: s.options.map((o, k) => (k === n ? { ...o, ...patch } : o)) } : s))

  function save() {
    const s = editing
    if (!s) return
    start(async () => {
      const r = await saveShelfAction(isNew ? null : s.id, { name: s.name, options: s.options.map((o) => ({ id: o.id, label: o.label, extra: o.extra, outOn: o.outOn })) })
      if (!r.ok) return onError(r.error)
      const saved = { ...s, id: r.id, options: r.options }
      onChange(isNew ? [...shelves, saved] : shelves.map((x) => (x.id === saved.id ? saved : x)))
      setEditing(null)
      onSay(isNew ? `قفسه‌ی «${s.name}» ساخته شد؛ حالا روی هر نوشیدنی تیکش بزن.` : `قفسه‌ی «${s.name}» ذخیره شد.`)
    })
  }
  function remove() {
    const s = editing
    if (!s || isNew) return setEditing(null)
    start(async () => {
      const r = await deleteShelfAction(s.id)
      if (!r.ok) return onError(r.error)
      onChange(shelves.filter((x) => x.id !== s.id))
      setEditing(null)
      onSay(`قفسه‌ی «${s.name}» برداشته شد.`)
    })
  }

  return (
    <Sheet open={open} onClose={() => (setEditing(null), onClose())} title="قفسه انتخاب‌ها">
      {!editing ? (
        <div className={styles.shelves}>
          <p className={kit.hint}>انتخاب‌هایی که چند نوشیدنی با هم دارند، مثل دانه‌ی قهوه یا نوع شیر. مهمان کنار دکمه‌ی + انتخاب می‌کند؛ گزینه‌ی اول پیش‌فرض است.</p>
          <ul className={styles.jars}>
            {shelves.map((s) => (
              <li key={s.id}>
                <button type="button" className={styles.jar} onClick={() => setEditing(s)}>
                  <span className={styles.jarName}>{s.name}</span>
                  <span className={styles.jarOpts}>{s.options.map((o) => o.label).join('، ')}</span>
                </button>
              </li>
            ))}
            <li>
              <button type="button" className={`${styles.jar} ${styles.jarNew}`} onClick={() => setEditing(fresh())}>
                <span className={styles.jarName}>+ قفسه‌ی تازه</span>
              </button>
            </li>
          </ul>
        </div>
      ) : (
        <div className={styles.shelves}>
          <label className={kit.field}>
            <span className={kit.label}>نام قفسه</span>
            <input className={kit.input} value={editing.name} maxLength={30} onChange={(e) => setEditing({ ...editing, name: e.target.value })} placeholder="مثلاً شیر" autoFocus={isNew} />
          </label>
          <div className={kit.field}>
            <span className={kit.label}>گزینه‌ها و فرق قیمت هر کدام (اولی پیش‌فرض)</span>
            <span className={kit.hint}>کلید «+ / −» کنار هر قیمت می‌گوید گران‌تر است یا ارزان‌تر.</span>
            {priceLocked && <p className={styles.lock}>فرق قیمت با کلید «قیمت‌ها» عوض می‌شود؛ اینجا فقط دیده می‌شود.</p>}
            <ul className={styles.variantList}>
              {editing.options.map((o, n) => (
                <li key={o.id} className={styles.optionRow}>
                  <input className={kit.input} value={o.label} maxLength={30} aria-label={`نام گزینه‌ی ${faNum(n + 1)}`} onChange={(e) => setOpt(n, { label: e.target.value })} placeholder={n === 0 ? 'مثلاً شیر معمولی' : 'مثلاً شیر بادام'} />
                  <input
                    className={`${kit.input} ${styles.money}`}
                    inputMode="numeric"
                    dir="ltr"
                    aria-label={`فرق قیمت ${o.label || 'گزینه'}`}
                    placeholder="همان قیمت"
                    value={o.extra === null ? '' : `${o.extra < 0 ? '−' : ''}${faMoney(Math.abs(o.extra))}`}
                    disabled={priceLocked}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/[۰-۹]/g, (c) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c))).replace(/\D/g, '')
                      setOpt(n, { extra: digits ? ((o.extra ?? 0) < 0 ? -1 : 1) * Math.min(100_000_000, Number(digits)) : null })
                    }}
                  />
                  <button
                    type="button"
                    className={styles.sign}
                    disabled={priceLocked || !o.extra}
                    aria-label={(o.extra ?? 0) < 0 ? 'ارزان‌تر است؛ بزن تا گران‌تر شود' : 'گران‌تر است؛ بزن تا ارزان‌تر شود'}
                    onClick={() => setOpt(n, { extra: o.extra ? -o.extra : null })}
                  >
                    {(o.extra ?? 0) < 0 ? '−' : '+'}
                  </button>
                  <button type="button" className={styles.x} disabled={editing.options.length <= 2} onClick={() => setEditing({ ...editing, options: editing.options.filter((_, k) => k !== n) })} aria-label={`حذف گزینه‌ی ${o.label}`}>
                    ×
                  </button>
                </li>
              ))}
            </ul>
            {editing.options.length < 8 && (
              <button type="button" className={kit.btnGhost} onClick={() => setEditing({ ...editing, options: [...editing.options, newOption()] })}>
                + گزینه
              </button>
            )}
          </div>
          <div className={styles.shelfActions}>
            <button type="button" className={kit.btn} disabled={busy} onClick={save}>
              {busy ? 'در حال ذخیره…' : 'ذخیره'}
            </button>
            <button type="button" className={kit.btnGhost} disabled={busy} onClick={() => setEditing(null)}>
              برگشت به قفسه
            </button>
            {!isNew && (
              <button type="button" className={kit.btnDanger} disabled={busy} onClick={remove}>
                برداشتن قفسه
              </button>
            )}
          </div>
        </div>
      )}
    </Sheet>
  )
}
