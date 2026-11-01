'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState, useTransition } from 'react'
import { createPortal } from 'react-dom'
import { TABLE_NAME_MAX, STATE_LABEL } from '@/modules/tables/limits'
import { Sheet, faNum, useToast } from '../kit'
import kit from '../rooms.module.css'
import { blockTableAction, createTableAction, pauseTableAction, renameTableAction } from './actions'
import type { Table, TablesBoard } from './data'
import styles from './tables.module.css'

const day = new Intl.DateTimeFormat('fa-IR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Tehran' })

/**
 * «میزها و QR»: every table's card on the counter, just as it stands on the table: cream paper,
 * the café's name, the QR, the table's name. A new table is one line on the side; each card prints
 * on its own A6 page. A card can be switched off for a while (the menu still opens, the visit is
 * not the table's) or blocked for good, which asks for the table's name to be typed first.
 */
export function TableRoom({ board }: { board: TablesBoard }) {
  const router = useRouter()
  const [, start] = useTransition()
  const [name, setName] = useState('')
  const [busy, setBusy] = useState(false)
  const [open, setOpen] = useState<Table | null>(null)
  const [printing, setPrinting] = useState<number[] | null>(null)
  const toast = useToast()

  const live = board.tables.filter((t) => t.state !== 'blocked')
  const blocked = board.tables.filter((t) => t.state === 'blocked')
  const on = live.filter((t) => t.state === 'active')
  const today = live.reduce((n, t) => n + t.today, 0)
  const week = live.reduce((n, t) => n + t.week, 0)

  function create(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    start(async () => {
      const r = await createTableAction(name)
      setBusy(false)
      if (!r.ok) return toast.fail(r.error)
      toast.say(`«${name.trim()}» ساخته شد. کارتش را چاپ کن.`)
      setName('')
      router.refresh()
    })
  }

  function pause(t: Table, paused: boolean) {
    start(async () => {
      const r = await pauseTableAction(t.id, paused)
      if (!r.ok) return toast.fail(r.error)
      router.refresh()
      toast.say(paused ? `QR «${t.name}» خاموش شد. منو باز می‌شود ولی به حساب میز نمی‌آید.` : `QR «${t.name}» دوباره روشن شد.`, () =>
        start(async () => {
          const u = await pauseTableAction(t.id, !paused)
          if (!u.ok) toast.fail(u.error)
          router.refresh()
        }),
      )
    })
  }

  function print(ids: number[]) {
    if (!ids.length) return
    setPrinting(ids)
    requestAnimationFrame(() => requestAnimationFrame(() => window.print()))
  }

  return (
    <div className={styles.room}>
      <div className={styles.side}>
        <div className={styles.tally}>
          <span>
            <b>{faNum(on.length)}</b> میز روشن
          </span>
          <span>
            <b>{faNum(today)}</b> اسکن امروز
          </span>
          <span>
            <b>{faNum(week)}</b> در ۷ روز
          </span>
        </div>

        <form className={styles.maker} onSubmit={create}>
          <label className={styles.makerLabel} htmlFor="tb-name">
            میز تازه
          </label>
          <div className={styles.makerRow}>
            <input
              id="tb-name"
              className={styles.makerInput}
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={TABLE_NAME_MAX}
              placeholder="مثلاً میز ۵ یا کنار پنجره"
              autoComplete="off"
              enterKeyHint="done"
            />
            <button type="submit" className="btn btn--cream" disabled={busy || !name.trim()} aria-busy={busy}>
              بساز
            </button>
          </div>
          <p className={styles.makerHint}>هر میز یک QR ثابت می‌گیرد. اسمش را بعداً هم می‌شود عوض کرد، بی‌آنکه کارت چاپ‌شده عوض شود.</p>
        </form>

        {live.length > 0 && (
          <button type="button" className={`btn btn--ghost-light ${styles.printAll}`} onClick={() => print(live.map((t) => t.id))}>
            <PrintGlyph />
            چاپ همه کارت‌ها ({faNum(live.length)})
          </button>
        )}

        {board.local && (
          <p className={styles.warn} role="note">
            این نسخه روی «{board.site}» است. QRهای چاپی فقط روی همین شبکه کار می‌کنند؛ کارت‌های میز را از سایت اصلی چاپ کن.
          </p>
        )}
      </div>

      <section className={styles.main} aria-labelledby="tb-cards">
        <h2 id="tb-cards" className="sr-only">
          کارت میزها
        </h2>
        {live.length === 0 ? (
          <p className={styles.empty}>هنوز میزی نیست. اولین میز را از «میز تازه» بساز.</p>
        ) : (
          <ul className={styles.cards}>
            {live.map((t) => (
              <li key={t.id} className={styles.card} data-state={t.state}>
                <button type="button" className={styles.tent} onClick={() => setOpen(t)} aria-label={`${t.name}: باز کردن`}>
                  <span className={styles.tentKicker}>منوی آبی</span>
                  <span className={styles.qr} dangerouslySetInnerHTML={{ __html: t.qr ?? '' }} aria-hidden="true" />
                  <span className={styles.tentName}>{t.name}</span>
                  {t.state === 'paused' && <span className={styles.ribbon}>خاموش</span>}
                </button>
                <dl className={styles.counts}>
                  <div>
                    <dt>امروز</dt>
                    <dd>{faNum(t.today)}</dd>
                  </div>
                  <div>
                    <dt>۷ روز</dt>
                    <dd>{faNum(t.week)}</dd>
                  </div>
                  <div>
                    <dt>۳۰ روز</dt>
                    <dd>{faNum(t.month)}</dd>
                  </div>
                </dl>
                <div className={styles.keys}>
                  <button type="button" className={`btn btn--ghost-light btn--round ${styles.iconKey}`} onClick={() => print([t.id])} aria-label={`چاپ کارت ${t.name}`} title="چاپ کارت">
                    <PrintGlyph />
                  </button>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={t.state === 'active'}
                    className={styles.toggle}
                    onClick={() => pause(t, t.state === 'active')}
                    aria-label={`QR ${t.name} ${t.state === 'active' ? 'روشن است' : 'خاموش است'}`}
                  >
                    <span className={styles.lever} aria-hidden="true" />
                    {t.state === 'active' ? 'روشن' : 'خاموش'}
                  </button>
                  <button type="button" className={`btn btn--ghost-light btn--round ${styles.iconKey}`} onClick={() => setOpen(t)} aria-label={`بیشتر برای ${t.name}`} title="نام و مسدود کردن">
                    <DotsGlyph />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {blocked.length > 0 && (
          <details className={styles.retired}>
            <summary>
              مسدودها برای همیشه ({faNum(blocked.length)})
            </summary>
            <ul>
              {blocked.map((t) => (
                <li key={t.id}>
                  <b>{t.name}</b>
                  <small>
                    {t.blockedAt ? `از ${day.format(new Date(t.blockedAt))}` : ''} • کد <span dir="ltr">{t.code}</span>
                  </small>
                </li>
              ))}
            </ul>
          </details>
        )}
      </section>

      <TableSheet
        table={open}
        onClose={() => setOpen(null)}
        onDone={(text) => {
          setOpen(null)
          toast.say(text)
          router.refresh()
        }}
        onFail={toast.fail}
      />
      {printing && <PrintCards tables={live.filter((t) => printing.includes(t.id))} site={board.site} onDone={() => setPrinting(null)} />}
      {toast.view}
    </div>
  )
}

/** One table's drawer: its name, its address, and the way to retire its card for good. */
function TableSheet({ table, onClose, onDone, onFail }: { table: Table | null; onClose: () => void; onDone: (text: string) => void; onFail: (text: string) => void }) {
  const [name, setName] = useState('')
  const [typed, setTyped] = useState('')
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    setName(table?.name ?? '')
    setTyped('')
  }, [table])

  async function rename(e: React.FormEvent) {
    e.preventDefault()
    if (!table) return
    setBusy(true)
    const r = await renameTableAction(table.id, name)
    setBusy(false)
    if (!r.ok) return onFail(r.error)
    onDone(`نام میز «${name.trim()}» شد.`)
  }

  async function block() {
    if (!table) return
    setBusy(true)
    const r = await blockTableAction(table.id, typed)
    setBusy(false)
    if (!r.ok) return onFail(r.error)
    onDone(`QR «${table.name}» برای همیشه مسدود شد.`)
  }

  const match = !!table && typed.replace(/\s+/g, ' ').trim() === table.name
  return (
    <Sheet open={!!table} onClose={onClose} title={table?.name ?? ''}>
      {table && (
        <div className={styles.sheet}>
          <p className={kit.hint}>
            {STATE_LABEL[table.state]} • {faNum(table.guests)} مهمان در ۳۰ روز • <span dir="ltr">{table.url.replace(/^https?:\/\//, '')}</span>
          </p>

          <form className={kit.field} onSubmit={rename}>
            <label className={kit.label} htmlFor="tb-rename">
              نام یا شماره میز
            </label>
            <input id="tb-rename" className={kit.input} value={name} onChange={(e) => setName(e.target.value)} maxLength={TABLE_NAME_MAX} autoComplete="off" />
            <span className={kit.hint}>QR همان می‌ماند. اگر نام روی کارت چاپ شده، کارت تازه چاپ کن.</span>
            <div className={kit.sheetActions}>
              <button type="submit" className={kit.btn} disabled={busy || !name.trim() || name.trim() === table.name}>
                نگه دار
              </button>
            </div>
          </form>

          <section className={styles.danger} aria-labelledby="tb-block">
            <h3 id="tb-block" className={styles.dangerTitle}>
              مسدود کردن برای همیشه
            </h3>
            <p className={kit.hint}>
              برای کارتی که گم شده یا از آن کپی گرفته‌اند. QR این میز دیگر هیچ‌وقت به حساب میز نمی‌آید و برنمی‌گردد؛ منو باز می‌شود ولی بازدیدش بی‌میز ثبت می‌شود. برای همین میز باید کارت تازه بسازی و چاپ کنی. برای خاموشی چندروزه، کلید «روشن / خاموش» کافی است.
            </p>
            <label className={kit.label} htmlFor="tb-typed">
              برای تأیید، نام میز را بنویس: «{table.name}»
            </label>
            <input id="tb-typed" className={kit.input} value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="off" />
            <div className={kit.sheetActions}>
              <button type="button" className={kit.btnDanger} onClick={block} disabled={busy || !match}>
                برای همیشه مسدود کن
              </button>
              <button type="button" className={kit.btnGhost} onClick={onClose}>
                نه، بماند
              </button>
            </div>
          </section>
        </div>
      )}
    </Sheet>
  )
}

/** What the printer gets: one A6 card per table, each on its own page. */
function PrintCards({ tables, site, onDone }: { tables: Table[]; site: string; onDone: () => void }) {
  useEffect(() => {
    const done = () => onDone()
    window.addEventListener('afterprint', done)
    return () => window.removeEventListener('afterprint', done)
  }, [onDone])
  return createPortal(
    <div className={styles.print} aria-hidden="true">
      {tables.map((t) => (
        <div key={t.id} className={styles.printCard}>
          <p className={styles.printTitle}>منوی آبی</p>
          <p className={styles.printLine}>دوربین گوشی را روی کد بگیرید</p>
          <div className={styles.printQr} dangerouslySetInnerHTML={{ __html: t.qr ?? '' }} />
          <p className={styles.printUrl} dir="ltr">
            {site}/m/{t.code}
          </p>
          <p className={styles.printName}>{t.name}</p>
        </div>
      ))}
    </div>,
    document.body,
  )
}

function PrintGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 9V4h10v5M7 17H5a1 1 0 0 1-1-1v-5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5a1 1 0 0 1-1 1h-2" />
      <path d="M7 14h10v6H7z" />
    </svg>
  )
}
function DotsGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <circle cx="6" cy="12" r="1.8" />
      <circle cx="12" cy="12" r="1.8" />
      <circle cx="18" cy="12" r="1.8" />
    </svg>
  )
}
