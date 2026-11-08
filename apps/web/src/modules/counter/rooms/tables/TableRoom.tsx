'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState, useTransition } from 'react'
import { createPortal } from 'react-dom'
import { TABLE_NAME_MAX, type TableState } from '@/modules/tables/limits'
import keys from '../../components/counter.module.css'
import { faNum, useToast } from '../kit'
import kit from '../rooms.module.css'
import { CallDutySheet } from './CallDutySheet'
import { blockTableAction, createTableAction, pauseTableAction, renameTableAction } from './actions'
import type { Table, TablesBoard } from './data'
import styles from './tables.module.css'

type Filter = 'live' | 'active' | 'paused' | 'blocked'
const FILTERS: { v: Filter; label: string }[] = [
  { v: 'live', label: 'همه' },
  { v: 'active', label: 'روشن' },
  { v: 'paused', label: 'خاموش' },
  { v: 'blocked', label: 'مسدود' },
]
const inFilter = (t: Table, f: Filter) => (f === 'live' ? t.state !== 'blocked' : t.state === f)

const dayOf = (iso: string) => new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Tehran' }).format(new Date(iso))
/** what a scan of this card does now, in a line */
const STATE_HINT: Record<TableState, string> = {
  active: 'هر اسکن این کارت، بازدید منو از همین میز شمرده می‌شود.',
  paused: 'منو با این کارت باز می‌شود، ولی بازدیدش به حساب این میز نمی‌آید.',
  blocked: 'این کارت دیگر هیچ‌وقت به حساب میز نمی‌آید. منو باز می‌شود، بی‌میز.',
}
const tidy = (s: string) => s.replace(/\s+/g, ' ').trim()

/**
 * «میزها و QR», laid out like «امروز» with nothing of its own but the counter's: a side that
 * stays put (a field that makes a table, its state as four keys, the list with today's scans)
 * and beside it the table in hand: its card as it stands on the table, the lever that switches
 * its QR off for a while, its numbers, and the way to block the card for good (the table's name
 * typed first). Cards print one per A6 page. On a phone the list is the page; a table opens over it.
 */
export function TableRoom({ board }: { board: TablesBoard }) {
  const router = useRouter()
  const [tables, setTables] = useState(board.tables)
  const [selected, setSelected] = useState<number | null>(board.tables.find((t) => t.state !== 'blocked')?.id ?? null)
  const [reading, setReading] = useState(false)
  const [filter, setFilter] = useState<Filter>('live')
  const [name, setName] = useState('')
  const [making, setMaking] = useState(false)
  const [printing, setPrinting] = useState<number[] | null>(null)
  const [duties, setDuties] = useState(false)
  const [, start] = useTransition()
  const nameRef = useRef<HTMLInputElement>(null)
  const toast = useToast()
  useEffect(() => setTables(board.tables), [board.tables])

  const t = tables.find((x) => x.id === selected) ?? null
  const shown = useMemo(() => tables.filter((x) => inFilter(x, filter)), [tables, filter])
  const live = tables.filter((x) => x.state !== 'blocked')
  const count = (f: Filter) => tables.filter((x) => inFilter(x, f)).length

  function open(id: number) {
    setSelected(id)
    setReading(true)
    window.scrollTo({ top: 0 })
  }

  function create(e: React.FormEvent) {
    e.preventDefault()
    const n = tidy(name)
    if (!n || making) return
    setMaking(true)
    start(async () => {
      const r = await createTableAction(n)
      setMaking(false)
      if (!r.ok) return toast.fail(r.error)
      setName('')
      if (filter !== 'live' && filter !== 'active') setFilter('live')
      setSelected(r.id)
      setReading(true)
      toast.say(`«${n}» ساخته شد. کارتش را چاپ کن.`)
      router.refresh()
    })
  }

  function setPaused(x: Table, paused: boolean, undo = true) {
    const was = x.state
    const now: TableState = paused ? 'paused' : 'active'
    setTables((all) => all.map((y) => (y.id === x.id ? { ...y, state: now } : y)))
    start(async () => {
      const r = await pauseTableAction(x.id, paused)
      if (!r.ok) {
        setTables((all) => all.map((y) => (y.id === x.id ? { ...y, state: was } : y)))
        return toast.fail(r.error)
      }
      toast.say(paused ? `QR «${x.name}» خاموش شد. منو باز می‌شود، ولی به حساب میز نمی‌آید.` : `QR «${x.name}» دوباره روشن شد.`, undo ? () => setPaused({ ...x, state: now }, !paused, false) : undefined)
      router.refresh()
    })
  }

  function print(ids: number[]) {
    if (!ids.length) return
    setPrinting(ids)
    // the cards are drawn first, then the printer is asked
    requestAnimationFrame(() => requestAnimationFrame(() => window.print()))
  }

  return (
    <>
      <CallDutySheet open={duties} onClose={() => setDuties(false)} duties={board.duties} people={board.people} />
      <div className={`${kit.night} ${styles.room}`} data-reading={reading || undefined}>
        <aside className={styles.side} aria-label="فهرست میزها">
          <form className={styles.maker} onSubmit={create}>
            <TableGlyph />
            <input
              ref={nameRef}
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={TABLE_NAME_MAX}
              placeholder="میز تازه: مثلاً میز ۵"
              aria-label="نام یا شماره میز تازه"
              autoComplete="off"
              enterKeyHint="done"
            />
            <button type="submit" className={styles.make} disabled={making || !tidy(name)} aria-busy={making} aria-label="ساختن میز">
              <PlusGlyph />
            </button>
          </form>

          <div className={styles.filters} role="group" aria-label="وضعیت">
            {FILTERS.map((f) => (
              <button key={f.v} type="button" className={styles.filter} aria-pressed={filter === f.v} onClick={() => setFilter(f.v)}>
                {f.label}
                <i>{faNum(count(f.v))}</i>
              </button>
            ))}
          </div>

          <button type="button" className={styles.dutyKey} onClick={() => setDuties(true)}>
            زنگ میزها: کی جواب می‌دهد؟
          </button>

          <div className={styles.listPanel}>
            {shown.length ? (
              <ul className={styles.list}>
                {shown.map((x) => (
                  <li key={x.id}>
                    <button type="button" className={styles.row} aria-current={x.id === selected || undefined} onClick={() => open(x.id)}>
                      <span className={styles.dot} data-s={x.state} aria-hidden="true" />
                      <span className={styles.rowText}>
                        <b>{x.name}</b>
                        <small>{x.state === 'blocked' ? (x.blockedAt ? `مسدود از ${dayOf(x.blockedAt)}` : 'مسدود') : x.state === 'paused' ? 'QR خاموش' : `${faNum(x.week)} اسکن در ۷ روز`}</small>
                      </span>
                      {x.state !== 'blocked' && (
                        <span className={styles.rowNum}>
                          <b data-zero={x.today === 0 || undefined}>{faNum(x.today)}</b>
                          <small>امروز</small>
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.nothing}>{filter === 'blocked' ? 'هیچ کارتی مسدود نشده.' : tables.length ? 'میزی با این وضعیت نیست.' : 'هنوز میزی نیست.'}</p>
            )}
            {live.length > 0 && filter !== 'blocked' && (
              <button type="button" className={`${keys.cBtn} ${styles.printAll}`} onClick={() => print(live.map((x) => x.id))}>
                <PrintGlyph />
                چاپ همه کارت‌ها ({faNum(live.length)})
              </button>
            )}
          </div>

          {board.local && (
            <p className={styles.warn} role="note">
              این نسخه روی «{board.site}» است. QRهای چاپی فقط روی همین شبکه کار می‌کنند؛ کارت‌های میز را از سایت اصلی چاپ کن.
            </p>
          )}
        </aside>

        <div className={styles.main}>
          {t ? (
            <Dossier
              key={t.id}
              t={t}
              onBack={() => setReading(false)}
              onPause={(paused) => setPaused(t, paused)}
              onPrint={() => print([t.id])}
              onSaid={toast.say}
              onFail={toast.fail}
              onChanged={() => router.refresh()}
              onBlocked={() => {
                setTables((all) => all.map((y) => (y.id === t.id ? { ...y, state: 'blocked', qr: null, blockedAt: new Date().toISOString() } : y)))
                toast.say(`QR «${t.name}» برای همیشه مسدود شد.`)
                router.refresh()
              }}
            />
          ) : (
            <div className={kit.empty}>
              {tables.length ? 'میزی را از فهرست باز کن.' : 'هنوز میزی نیست. برای هر میز یک کارت QR بساز و چاپ کن؛ بازدید منو از هر میز جدا شمرده می‌شود.'}
              {!tables.length && (
                <button type="button" className={kit.btn} onClick={() => nameRef.current?.focus()}>
                  میز تازه
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {printing && <PrintCards tables={live.filter((x) => printing.includes(x.id))} site={board.site} onDone={() => setPrinting(null)} />}
      {toast.view}
    </>
  )
}

/* ------------------------------------------------------------------ the table in hand */

function Dossier({
  t,
  onBack,
  onPause,
  onPrint,
  onSaid,
  onFail,
  onChanged,
  onBlocked,
}: {
  t: Table
  onBack: () => void
  onPause: (paused: boolean) => void
  onPrint: () => void
  onSaid: (text: string) => void
  onFail: (text: string) => void
  onChanged: () => void
  onBlocked: () => void
}) {
  const [renaming, setRenaming] = useState(false)
  const [name, setName] = useState(t.name)
  const [blocking, setBlocking] = useState(false)
  const [typed, setTyped] = useState('')
  const [busy, setBusy] = useState(false)
  useEffect(() => setName(t.name), [t.name])
  const blocked = t.state === 'blocked'
  const link = t.url.replace(/^https?:\/\//, '')

  async function rename(e: React.FormEvent) {
    e.preventDefault()
    const n = tidy(name)
    if (!n || n === t.name || busy) return
    setBusy(true)
    const r = await renameTableAction(t.id, n)
    setBusy(false)
    if (!r.ok) return onFail(r.error)
    setRenaming(false)
    onSaid(`نام میز «${n}» شد. QR همان ماند.`)
    onChanged()
  }

  async function block(e: React.FormEvent) {
    e.preventDefault()
    if (tidy(typed) !== t.name || busy) return
    setBusy(true)
    const r = await blockTableAction(t.id, typed)
    setBusy(false)
    if (!r.ok) return onFail(r.error)
    onBlocked()
  }

  return (
    <article className={styles.dossier} aria-labelledby="table-title">
      <button type="button" className={styles.back} onClick={onBack}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m9 6 6 6-6 6" />
        </svg>
        همه میزها
      </button>

      <section className={styles.card}>
        <header className={styles.top}>
          <div className={styles.titleBox}>
            <h2 id="table-title" className={styles.title}>
              {t.name}
            </h2>
            <p className={styles.meta}>
              {blocked ? `مسدود${t.blockedAt ? ` از ${dayOf(t.blockedAt)}` : ''}` : `ساخته ${dayOf(t.createdAt)}`} • کد <span dir="ltr">{t.code}</span>
            </p>
          </div>
          {!blocked && (
            <button type="button" className={kit.btn} onClick={onPrint}>
              <PrintGlyph />
              چاپ کارت
            </button>
          )}
        </header>

        {blocked ? (
          <p className={styles.retired}>{STATE_HINT.blocked}</p>
        ) : (
          <>
            <div className={styles.face}>
              {/* the card as it stands on the table (and as it prints) */}
              <figure className={styles.tent} data-off={t.state === 'paused' || undefined} aria-label={`کارت ${t.name}`}>
                <span className={styles.tentKicker}>منوی آبی</span>
                <span className={styles.qr} dangerouslySetInnerHTML={{ __html: t.qr ?? '' }} aria-hidden="true" />
                <span className={styles.tentName}>{t.name}</span>
              </figure>
              <div className={styles.faceText}>
                <button type="button" role="switch" aria-checked={t.state === 'active'} className={styles.switchRow} onClick={() => onPause(t.state === 'active')}>
                  <span className={styles.switchText}>
                    <b>{t.state === 'active' ? 'QR روشن است' : 'QR خاموش است'}</b>
                    <small>{STATE_HINT[t.state]}</small>
                  </span>
                  <span className={styles.lever} aria-hidden="true">
                    <span />
                  </span>
                </button>
                <div className={styles.share}>
                  <span className={styles.shareLabel}>نشانی کارت</span>
                  <span className={styles.link} dir="ltr">
                    {link}
                  </span>
                </div>
              </div>
            </div>

            <div className={styles.keys}>
              <button type="button" className={keys.cBtn} onClick={() => navigator.clipboard?.writeText(t.url).then(() => onSaid('نشانی کپی شد.'), () => onFail('کپی نشد؛ نشانی را از روی کارت بخوان.'))}>
                <CopyGlyph />
                کپی نشانی
              </button>
              <button type="button" className={keys.cBtn} aria-expanded={renaming} onClick={() => (setRenaming((v) => !v), setName(t.name))}>
                <PenGlyph />
                تغییر نام
              </button>
            </div>

            {renaming && (
              <form className={styles.rename} onSubmit={rename}>
                <label className={kit.label} htmlFor="tb-rename">
                  نام یا شماره میز
                </label>
                <div className={styles.renameRow}>
                  <input id="tb-rename" className={kit.input} value={name} onChange={(e) => setName(e.target.value)} maxLength={TABLE_NAME_MAX} autoComplete="off" autoFocus />
                  <button type="submit" className={kit.btn} disabled={busy || !tidy(name) || tidy(name) === t.name}>
                    نگه دار
                  </button>
                </div>
                <span className={kit.hint}>QR همان می‌ماند. اگر نام روی کارت چاپ شده، کارت تازه چاپ کن.</span>
              </form>
            )}
          </>
        )}
      </section>

      <p className={styles.tally} aria-label="اسکن‌های این کارت">
        <span>
          <b>{faNum(t.today)}</b> امروز
        </span>
        <span>
          <b>{faNum(t.week)}</b> ۷ روز
        </span>
        <span>
          <b>{faNum(t.month)}</b> ۳۰ روز
        </span>
      </p>
      <p className={styles.note}>{t.guests ? `${faNum(t.guests)} مهمان در ۳۰ روز گذشته منو را از این میز باز کرده‌اند.` : 'در ۳۰ روز گذشته کسی منو را از این میز باز نکرده.'}</p>

      {!blocked && (
        <section className={styles.danger} aria-labelledby="tb-block">
          <div className={styles.dangerHead}>
            <span className={styles.dangerText}>
              <b id="tb-block">مسدود کردن برای همیشه</b>
              <small>برای کارتی که گم شده یا از آن کپی گرفته‌اند. برای خاموشی چندروزه، همان کلید بالا کافی است.</small>
            </span>
            {!blocking && (
              <button type="button" className={keys.cBtn} data-tone="red" aria-expanded={false} onClick={() => setBlocking(true)}>
                مسدود کردن…
              </button>
            )}
          </div>
          {blocking && (
            <form className={styles.confirm} onSubmit={block}>
              <p className={kit.hint}>برنمی‌گردد. QR این کارت دیگر هیچ‌وقت به حساب میز نمی‌آید و برای همین میز باید کارت تازه بسازی و چاپ کنی.</p>
              <label className={kit.label} htmlFor="tb-typed">
                برای تأیید، نام میز را بنویس: «{t.name}»
              </label>
              <input id="tb-typed" className={kit.input} value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="off" autoFocus />
              <div className={styles.confirmKeys}>
                <button type="submit" className={`${keys.cBtn} ${styles.final}`} data-tone="red" data-solid disabled={busy || tidy(typed) !== t.name}>
                  برای همیشه مسدود کن
                </button>
                <button type="button" className={keys.cBtn} onClick={() => (setBlocking(false), setTyped(''))}>
                  نه، بماند
                </button>
              </div>
            </form>
          )}
        </section>
      )}
    </article>
  )
}

/** What the printer gets: one A6 card per table, each on its own page, straight in <body>. */
function PrintCards({ tables, site, onDone }: { tables: Table[]; site: string; onDone: () => void }) {
  useEffect(() => {
    const done = () => onDone()
    window.addEventListener('afterprint', done)
    return () => window.removeEventListener('afterprint', done)
  }, [onDone])
  return createPortal(
    <div className={styles.print} aria-hidden="true">
      {tables.map((x) => (
        <div key={x.id} className={styles.printCard}>
          <p className={styles.printTitle}>منوی آبی</p>
          <p className={styles.printLine}>دوربین گوشی را روی کد بگیرید</p>
          <div className={styles.printQr} dangerouslySetInnerHTML={{ __html: x.qr ?? '' }} />
          <p className={styles.printUrl} dir="ltr">
            {site}/m/{x.code}
          </p>
          <p className={styles.printName}>{x.name}</p>
        </div>
      ))}
    </div>,
    document.body,
  )
}

const icon = { viewBox: '0 0 24 24', width: 20, height: 20, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const
function PrintGlyph() {
  return (
    <svg {...icon}>
      <path d="M7 9V4h10v5M7 17H5a1 1 0 0 1-1-1v-5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5a1 1 0 0 1-1 1h-2" />
      <path d="M7 14h10v6H7z" />
    </svg>
  )
}
function PlusGlyph() {
  return (
    <svg {...icon} strokeWidth={2.4}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}
function TableGlyph() {
  return (
    <svg {...icon}>
      <rect x="4.5" y="4.5" width="5.5" height="5.5" rx="1" />
      <rect x="14" y="4.5" width="5.5" height="5.5" rx="1" />
      <rect x="4.5" y="14" width="5.5" height="5.5" rx="1" />
      <path d="M14 14h2.2v2.2M19.5 14v.01M17.3 17.3h2.2v2.2M14 19.5h2.2" />
    </svg>
  )
}
function CopyGlyph() {
  return (
    <svg {...icon}>
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </svg>
  )
}
function PenGlyph() {
  return (
    <svg {...icon}>
      <path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z" />
      <path d="m13.5 6.5 4 4" />
    </svg>
  )
}
