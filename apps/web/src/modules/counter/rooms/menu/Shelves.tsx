'use client'

/* eslint-disable @next/next/no-img-element */
import { useState, useTransition } from 'react'
import { faMoney, faNum } from '../kit'
import kit from '../rooms.module.css'
import { deleteShelfAction, saveShelfAction } from './actions'
import type { DeskItem, DeskShelf } from './data'
import R from './room.module.css'

const fresh = (): DeskShelf => ({ id: 0, name: '', options: [newOption(), newOption()] })
function newOption() {
  return { id: `new-${Math.random().toString(36).slice(2, 8)}`, label: '', extra: null, outOn: '' }
}

/**
 * «قفسه انتخاب‌ها»: the jars on the shelf behind the bar. Each one is a choice many drinks share
 * (the beans, the milk); its first option is what a guest gets if they pick nothing. A drink
 * takes a jar by ticking it in its «قیمت و انتخاب‌ها».
 * Laid out as a list and the open jar beside it (one or the other on a phone), the jar on the
 * receipt's paper like an open item: its name, its options as rows (the first marked as the
 * default, each with what it adds or takes off), and the drinks that offer it.
 */
export function ShelvesView({
  shelves,
  items,
  wide,
  canPrices,
  onChange,
  onOpen,
  onSay,
  onError,
}: {
  shelves: DeskShelf[]
  items: DeskItem[]
  wide: boolean
  canPrices: boolean
  onChange: (s: DeskShelf[]) => void
  onOpen: (i: DeskItem) => void
  onSay: (t: string) => void
  onError: (t: string) => void
}) {
  const [picked, setPicked] = useState<number | null>(null)
  const [draft, setDraft] = useState<DeskShelf | null>(null)
  const [sure, setSure] = useState(false)
  // «ارزان‌تر» chosen before a number is written
  const [neg, setNeg] = useState<Record<string, boolean>>({})
  const [busy, start] = useTransition()
  // a wide screen always has a jar open; a phone shows the list until one is picked
  const base = picked === 0 ? null : (shelves.find((s) => s.id === picked) ?? (wide ? shelves[0] : undefined) ?? null)
  const editing = draft ?? base
  const isNew = editing?.id === 0
  const dirty = isNew ? Boolean(editing!.name.trim() || editing!.options.some((o) => o.label.trim())) : Boolean(draft) && JSON.stringify(draft) !== JSON.stringify(base)
  const priceLocked = !canPrices && !isNew
  const users = editing && !isNew ? items.filter((i) => i.choices.includes(editing.id)) : []

  const edit = (patch: Partial<DeskShelf>) => setDraft({ ...(editing as DeskShelf), ...patch })
  const setOpt = (n: number, patch: Partial<DeskShelf['options'][number]>) => edit({ options: editing!.options.map((o, k) => (k === n ? { ...o, ...patch } : o)) })
  function moveOpt(n: number, dir: -1 | 1) {
    const list = [...editing!.options]
    const m = n + dir
    if (m < 0 || m >= list.length) return
    ;[list[n], list[m]] = [list[m]!, list[n]!]
    edit({ options: list })
  }
  /** another jar (or a new one); a jar with unsaved changes keeps them until saved or let go */
  function pick(id: number) {
    if (dirty) return onError('اول تغییرهای این قفسه را ذخیره کن یا «رها کن» را بزن.')
    setSure(false)
    setDraft(id === 0 ? fresh() : null)
    setPicked(id)
  }

  function save() {
    const s = editing
    if (!s) return
    if (!s.name.trim()) return onError('نام قفسه را بنویس.')
    start(async () => {
      const r = await saveShelfAction(isNew ? null : s.id, { name: s.name, options: s.options.map((o) => ({ id: o.id, label: o.label, extra: o.extra, outOn: o.outOn })) })
      if (!r.ok) return onError(r.error)
      const saved = { ...s, id: r.id, options: r.options }
      onChange(isNew ? [...shelves, saved] : shelves.map((x) => (x.id === saved.id ? saved : x)))
      setDraft(null)
      setPicked(r.id)
      onSay(isNew ? `قفسه «${s.name}» ساخته شد؛ حالا در «قیمت و انتخاب‌ها» هر نوشیدنی تیکش بزن.` : `قفسه «${s.name}» ذخیره شد.`)
    })
  }
  function remove() {
    const s = editing
    if (!s || isNew) return
    start(async () => {
      const r = await deleteShelfAction(s.id)
      if (!r.ok) return onError(r.error)
      onChange(shelves.filter((x) => x.id !== s.id))
      setDraft(null)
      setSure(false)
      setPicked(null)
      onSay(`قفسه «${s.name}» برداشته شد.`)
    })
  }

  const list = (
    <section className={R.jarList} aria-label="قفسه‌ها">
      <button type="button" className={R.jarNew} onClick={() => pick(0)} aria-current={isNew || undefined}>
        + قفسه تازه
      </button>
      {shelves.map((s) => {
        const n = items.filter((i) => i.choices.includes(s.id)).length
        return (
          <button key={s.id} type="button" className={R.jarCard} aria-current={(editing?.id === s.id && !isNew) || undefined} onClick={() => pick(s.id)}>
            <b>{s.name}</b>
            <span>{s.options.map((o) => o.label).join('، ')}</span>
            <small>{n ? `در ${faNum(n)} نوشیدنی` : 'هنوز روی هیچ نوشیدنی نیست'}</small>
          </button>
        )
      })}
    </section>
  )

  const editor = editing && (
    <section className={`${R.jarPaper} ${kit.night}`} aria-label={isNew ? 'قفسه تازه' : `قفسه «${editing.name}»`}>
      <header className={R.jarHead}>
        {!wide && (
          <button type="button" className={R.jarBack} onClick={() => (dirty ? onError('اول ذخیره کن یا «رها کن» را بزن.') : (setPicked(null), setDraft(null)))}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
            همه قفسه‌ها
          </button>
        )}
        <h3>{isNew ? 'قفسه تازه' : editing.name || 'بی‌نام'}</h3>
      </header>

      <label className={kit.field}>
        <span className={kit.label}>نام قفسه</span>
        <input className={kit.input} value={editing.name} maxLength={30} onChange={(e) => edit({ name: e.target.value })} placeholder="مثلاً شیر" autoFocus={isNew} />
      </label>

      <div className={R.optBlock}>
        <p className={R.optTitle}>گزینه‌ها</p>
        <p className={kit.hint}>مهمان کنار دکمه + یکی را انتخاب می‌کند. اولی پیش‌فرض است؛ با فلش‌ها ترتیب را عوض کن. فرق قیمت را با «گران‌تر» یا «ارزان‌تر» بنویس، یا خالی بگذار تا همان قیمت بماند.</p>
        {priceLocked && <p className={R.optLock}>فرق قیمت‌ها با کلید «قیمت‌ها» عوض می‌شود؛ اینجا فقط دیده می‌شوند.</p>}
        <ol className={R.optList}>
          {editing.options.map((o, n) => {
            const less = o.extra ? o.extra < 0 : Boolean(neg[o.id])
            return (
              <li key={o.id} className={R.optRow} data-default={n === 0 || undefined}>
                <span className={R.optMark}>{n === 0 ? 'پیش‌فرض' : faNum(n + 1)}</span>
                <input className={kit.input} value={o.label} maxLength={30} aria-label={`نام گزینه ${faNum(n + 1)}`} onChange={(e) => setOpt(n, { label: e.target.value })} placeholder={n === 0 ? 'مثلاً شیر معمولی' : 'مثلاً شیر بادام'} />
                <span className={R.optPrice}>
                  <span className={R.optSign} role="radiogroup" aria-label={`فرق قیمت ${o.label || 'گزینه'}`}>
                    <button type="button" role="radio" aria-checked={!less} disabled={priceLocked} onClick={() => (setNeg((x) => ({ ...x, [o.id]: false })), setOpt(n, { extra: o.extra ? Math.abs(o.extra) : o.extra }))}>
                      گران‌تر
                    </button>
                    <button type="button" role="radio" aria-checked={less} disabled={priceLocked} onClick={() => (setNeg((x) => ({ ...x, [o.id]: true })), setOpt(n, { extra: o.extra ? -Math.abs(o.extra) : o.extra }))}>
                      ارزان‌تر
                    </button>
                  </span>
                  <input
                    className={`${kit.input} ${R.optMoney}`}
                    inputMode="numeric"
                    dir="ltr"
                    aria-label={`چقدر ${less ? 'ارزان‌تر' : 'گران‌تر'} (تومان)`}
                    placeholder="همان قیمت"
                    value={o.extra === null ? '' : faMoney(Math.abs(o.extra))}
                    disabled={priceLocked}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/[۰-۹]/g, (c) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c))).replace(/\D/g, '')
                      setOpt(n, { extra: digits ? (less ? -1 : 1) * Math.min(100_000_000, Number(digits)) : null })
                    }}
                  />
                </span>
                <span className={R.optKeys}>
                  <button type="button" onClick={() => moveOpt(n, -1)} disabled={n === 0} aria-label={`«${o.label || 'گزینه'}» یکی بالاتر`}>
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m6 14 6-6 6 6" />
                    </svg>
                  </button>
                  <button type="button" onClick={() => moveOpt(n, 1)} disabled={n === editing.options.length - 1} aria-label={`«${o.label || 'گزینه'}» یکی پایین‌تر`}>
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m6 10 6 6 6-6" />
                    </svg>
                  </button>
                  <button type="button" onClick={() => edit({ options: editing.options.filter((_, k) => k !== n) })} disabled={editing.options.length <= 2} aria-label={`حذف گزینه «${o.label || faNum(n + 1)}»`}>
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                      <path d="M7 7l10 10M17 7 7 17" />
                    </svg>
                  </button>
                </span>
              </li>
            )
          })}
        </ol>
        {editing.options.length < 8 && (
          <button type="button" className={R.optAdd} onClick={() => edit({ options: [...editing.options, newOption()] })}>
            + گزینه دیگر
          </button>
        )}
      </div>

      {!isNew && (
        <div className={R.optBlock}>
          <p className={R.optTitle}>نوشیدنی‌هایی که این قفسه را دارند</p>
          {users.length ? (
            <div className={R.jarUsers}>
              {users.map((i) => (
                <button key={i.id} type="button" onClick={() => onOpen(i)}>
                  {i.title}
                </button>
              ))}
            </div>
          ) : (
            <p className={kit.hint}>هنوز هیچ. هر نوشیدنی را باز کن و در «قیمت و انتخاب‌ها» این قفسه را تیک بزن.</p>
          )}
        </div>
      )}

      <footer className={R.jarBar}>
        {sure ? (
          <>
            <span data-warn="">قفسه «{editing.name}» از همه نوشیدنی‌ها برداشته شود؟</span>
            <button type="button" className={kit.btnGhost} onClick={() => setSure(false)} disabled={busy}>
              نه
            </button>
            <button type="button" className={kit.btnDanger} onClick={remove} disabled={busy}>
              بله، بردار
            </button>
          </>
        ) : (
          <>
            {!isNew && (
              <button type="button" className={R.jarDelete} onClick={() => setSure(true)} disabled={busy}>
                برداشتن قفسه
              </button>
            )}
            <span>{busy ? 'در حال ذخیره…' : dirty ? 'تغییرها ذخیره نشده' : isNew ? 'نام و گزینه‌ها را بنویس' : 'همه چیز ذخیره است'}</span>
            {dirty && (
              <button type="button" className={kit.btnGhost} onClick={() => (setDraft(null), isNew && setPicked(null))} disabled={busy}>
                رها کن
              </button>
            )}
            <button type="button" className={kit.btn} onClick={save} disabled={busy || !dirty || !editing.name.trim()}>
              {isNew ? 'بساز' : 'ذخیره'}
            </button>
          </>
        )}
      </footer>
    </section>
  )

  return (
    <>
      <header className={R.head}>
        <h2 className={R.headTitle}>قفسه انتخاب‌ها</h2>
        <span className={R.headMeta}>انتخاب‌هایی که چند نوشیدنی با هم دارند، مثل نوع شیر یا دانه قهوه</span>
      </header>
      <div className={R.jars}>
        {(wide || !editing) && list}
        {editor}
      </div>
    </>
  )
}
