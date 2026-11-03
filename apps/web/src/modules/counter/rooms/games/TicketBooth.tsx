'use client'

/* eslint-disable @next/next/no-img-element */
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState, useTransition } from 'react'
import { PASS_BATCH_MAX, avatarSrc } from '@abi/contracts/games'
import { toFaDigits } from '@/lib/persian'
import { Sheet, faNum, useDialog, useToast } from '../kit'
import kit from '../rooms.module.css'
import type { Ticket } from './data'
import { issuePassesAction, replacePassAction, revokePassAction } from './actions'
import styles from './tickets.module.css'

const clock = new Intl.DateTimeFormat('fa-IR', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Tehran' })
const dayKey = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tehran' })
const at = (iso: string) => clock.format(new Date(iso))
/** «تا ۲۰:۱۵ فردا» */
function until(iso: string) {
  const d = new Date(iso)
  const tomorrow = dayKey.format(d) !== dayKey.format(new Date())
  return `تا ${at(iso)}${tomorrow ? ' فردا' : ''}`
}
/** «۱۲۳۴ ۵۶۷۸» */
const showCode = (code: string) => toFaDigits(`${code.slice(0, 4)} ${code.slice(4)}`)

type Batch = { id: string; tickets: Ticket[]; issuedAt: string; by: string }

/**
 * «باجه‌ی بلیت»: after a table orders, one tap tears off a strip of tickets, one per person.
 * Each is shown big for a phone to scan (the counter's own screen, no printer needed), or printed
 * on the receipt printer. The list below is today's tickets, live: who came in, who is waiting.
 */
export function TicketBooth({ tickets }: { tickets: Ticket[] }) {
  const router = useRouter()
  const [count, setCount] = useState(2)
  const [, start] = useTransition()
  const [busy, setBusy] = useState(false)
  const [show, setShow] = useState<{ batch: string; id: number } | null>(null)
  const [printing, setPrinting] = useState<string | null>(null)
  const [asking, setAsking] = useState<Ticket | null>(null)
  const toast = useToast()

  const batches = useMemo(() => {
    const out: Batch[] = []
    const by = new Map<string, Batch>()
    for (const t of tickets) {
      let b = by.get(t.batch)
      if (!b) {
        b = { id: t.batch, tickets: [], issuedAt: t.issuedAt, by: t.by }
        by.set(t.batch, b)
        out.push(b)
      }
      b.tickets.push(t)
      if (t.issuedAt < b.issuedAt) b.issuedAt = t.issuedAt
    }
    for (const b of out) b.tickets.sort((x, y) => x.seat - y.seat)
    return out
  }, [tickets])

  // the list follows the café: who scanned, who is still waiting (faster while a ticket is up)
  useEffect(() => {
    const t = setInterval(() => document.visibilityState === 'visible' && router.refresh(), show ? 2500 : 8000)
    return () => clearInterval(t)
  }, [router, show])

  function issue() {
    setBusy(true)
    start(async () => {
      const r = await issuePassesAction(count)
      setBusy(false)
      if (!r.ok) return toast.fail(r.error)
      router.refresh()
      const first = r.tickets[0]
      if (first) setShow({ batch: first.batch, id: first.id })
      if (navigator.vibrate) navigator.vibrate(12)
    })
  }

  function oneMore(batch: string) {
    start(async () => {
      const r = await issuePassesAction(1, batch)
      if (!r.ok) return toast.fail(r.error)
      router.refresh()
      if (r.tickets[0]) setShow({ batch, id: r.tickets[0].id })
    })
  }

  function revoke(t: Ticket) {
    setAsking(null)
    const back = t.state === 'active' ? 'active' : 'new'
    start(async () => {
      const r = await revokePassAction(t.id)
      if (!r.ok) return toast.fail(r.error)
      router.refresh()
      toast.say(`بلیت نفر ${faNum(t.seat)} باطل شد.`, () =>
        start(async () => {
          const u = await revokePassAction(t.id, back)
          if (!u.ok) toast.fail(u.error)
          router.refresh()
        }),
      )
    })
  }

  function replace(t: Ticket) {
    start(async () => {
      const r = await replacePassAction(t.id)
      if (!r.ok) return toast.fail(r.error)
      router.refresh()
      if (r.tickets[0]) setShow({ batch: t.batch, id: r.tickets[0].id })
    })
  }

  function print(batch: string) {
    setPrinting(batch)
    requestAnimationFrame(() => requestAnimationFrame(() => window.print()))
  }

  const showing = show ? batches.find((b) => b.id === show.batch) : undefined

  return (
    <div className={styles.booth}>
      <section className={styles.machine} aria-labelledby="tb-new">
        <div className={styles.machineText}>
          <h2 id="tb-new" className={styles.machineTitle}>
            بلیت تازه
          </h2>
          <p className={styles.machineLine}>برای هر نفر یک بلیت. هر بلیت فقط روی یک گوشی باز می‌شود و از اولین اسکن ۲۴ ساعت کار می‌کند.</p>
        </div>
        <div className={styles.machineRow}>
          <div className={styles.stepper} role="group" aria-label="چند نفر؟">
            <button type="button" className={`btn btn--ghost-light btn--round ${styles.step}`} onClick={() => setCount((c) => Math.min(PASS_BATCH_MAX, c + 1))} disabled={count >= PASS_BATCH_MAX} aria-label="یک نفر بیشتر">
              +
            </button>
            <output className={styles.count} aria-live="polite">
              <b>{faNum(count)}</b>
              <span>نفر</span>
            </output>
            <button type="button" className={`btn btn--ghost-light btn--round ${styles.step}`} onClick={() => setCount((c) => Math.max(1, c - 1))} disabled={count <= 1} aria-label="یک نفر کمتر">
              −
            </button>
          </div>
          <button type="button" className={`btn btn--cream ${styles.issue}`} onClick={issue} disabled={busy} aria-busy={busy}>
            <TicketGlyph />
            {faNum(count)} بلیت بده
          </button>
        </div>
      </section>

      <section aria-labelledby="tb-today">
        <h2 id="tb-today" className={styles.listTitle}>
          بلیت‌های امروز
        </h2>
        {batches.length === 0 ? (
          <p className={styles.empty}>امروز هنوز بلیتی داده نشده.</p>
        ) : (
          <div className={styles.tables}>
            {batches.map((b) => {
              const waiting = b.tickets.filter((t) => t.state === 'new')
              return (
                <article key={b.id} className={styles.table}>
                  <header className={styles.tableHead}>
                    <div>
                      <h3 className={styles.tableName}>میز ساعت {at(b.issuedAt)}</h3>
                      <p className={styles.tableMeta}>
                        {faNum(b.tickets.length)} بلیت{b.by ? ` • ${b.by}` : ''}
                        {waiting.length ? ` • ${faNum(waiting.length)} منتظر اسکن` : ''}
                      </p>
                    </div>
                    <div className={styles.tableKeys}>
                      {waiting.length > 0 && (
                        <button type="button" className={`btn btn--ghost-light btn--round ${styles.iconKey}`} onClick={() => setShow({ batch: b.id, id: waiting[0]!.id })} aria-label="نشان دادن بلیت‌ها برای اسکن" title="نشان بده">
                          <QrGlyph />
                        </button>
                      )}
                      {waiting.length > 0 && (
                        <button type="button" className={`btn btn--ghost-light btn--round ${styles.iconKey}`} onClick={() => print(b.id)} aria-label="چاپ بلیت‌های این میز" title="چاپ">
                          <PrintGlyph />
                        </button>
                      )}
                      {b.tickets.length < PASS_BATCH_MAX && (
                        <button type="button" className={`btn btn--ghost-light btn--round ${styles.iconKey}`} onClick={() => oneMore(b.id)} aria-label="یک بلیت دیگر برای این میز" title="یک نفر دیگر">
                          +
                        </button>
                      )}
                    </div>
                  </header>
                  <ul className={styles.rows}>
                    {b.tickets.map((t) => (
                      <li key={t.id} className={styles.row} data-state={t.state}>
                        <span className={styles.seat} aria-label={`نفر ${faNum(t.seat)}`}>
                          {faNum(t.seat)}
                        </span>
                        {t.state === 'active' || (t.name && t.state !== 'new') ? (
                          <img className={styles.avatar} src={avatarSrc(t.avatar)} alt="" width={44} height={44} />
                        ) : (
                          <span className={styles.avatarEmpty} aria-hidden="true" />
                        )}
                        <span className={styles.who}>
                          <b>{t.name || (t.state === 'new' ? 'منتظر اسکن' : t.state === 'active' ? 'هنوز اسم نگذاشته' : 'بی‌نام')}</b>
                          <small>
                            {t.state === 'new' && t.code && <span dir="ltr">{showCode(t.code)}</span>}
                            {t.state === 'active' && <span className={styles.on}>در بخش بازی • {until(t.expiresAt)}</span>}
                            {t.state === 'over' && 'وقتش تمام شد'}
                            {t.state === 'revoked' && 'باطل شد'}
                          </small>
                        </span>
                        <span className={styles.rowKeys}>
                          {t.state === 'new' && (
                            <button type="button" className={`btn btn--ghost-light btn--round ${styles.iconKey}`} onClick={() => setShow({ batch: b.id, id: t.id })} aria-label={`نشان دادن بلیت نفر ${faNum(t.seat)}`}>
                              <QrGlyph />
                            </button>
                          )}
                          {t.state === 'active' && (
                            <button type="button" className={`btn btn--ghost-light btn--round ${styles.iconKey}`} onClick={() => replace(t)} aria-label={`بلیت تازه به جای بلیت نفر ${faNum(t.seat)}`} title="گوشی عوض شده؟ بلیت تازه">
                              <SwapGlyph />
                            </button>
                          )}
                          {(t.state === 'new' || t.state === 'active') && (
                            <button
                              type="button"
                              className={`btn btn--ghost-light btn--round ${styles.iconKey} ${styles.iconDanger}`}
                              onClick={() => (t.state === 'active' ? setAsking(t) : revoke(t))}
                              aria-label={`باطل کردن بلیت نفر ${faNum(t.seat)}`}
                              title="باطل کن"
                            >
                              ×
                            </button>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              )
            })}
          </div>
        )}
      </section>

      {showing && show && <Showcase batch={showing} id={show.id} onMove={(id) => setShow({ batch: showing.id, id })} onClose={() => setShow(null)} onPrint={() => print(showing.id)} />}

      <Sheet open={!!asking} onClose={() => setAsking(null)} title="بلیت باطل شود؟" tone="night">
        {asking && (
          <>
            <p className={styles.askLine}>
              {asking.name ? `«${asking.name}»` : `نفر ${faNum(asking.seat)}`} الان در بخش بازی است. با باطل شدن بلیت، دیگر نمی‌تواند وارد شود.
            </p>
            <div className={kit.sheetActions}>
              <button type="button" className={kit.btnDanger} onClick={() => revoke(asking)}>
                باطل کن
              </button>
              <button type="button" className={kit.btnGhost} onClick={() => setAsking(null)}>
                نه، بماند
              </button>
            </div>
          </>
        )}
      </Sheet>

      {printing && <PrintStrip batch={batches.find((b) => b.id === printing)} onDone={() => setPrinting(null)} />}
      {toast.view}
    </div>
  )
}

/**
 * One ticket at a time, big, for a guest to scan off the counter's screen. When it is scanned
 * it takes a stamp and the next one comes up by itself.
 */
function Showcase({ batch, id, onMove, onClose, onPrint }: { batch: Batch; id: number; onMove: (id: number) => void; onClose: () => void; onPrint: () => void }) {
  const dialog = useDialog(true, onClose)
  const list = batch.tickets.filter((t) => t.state !== 'revoked' && t.state !== 'over')
  const index = Math.max(0, list.findIndex((t) => t.id === id))
  const t = list[index]
  const scanned = t && t.state === 'active'
  const lastCode = useRef<string | null>(null)
  if (t?.code) lastCode.current = t.code

  // scanned → next waiting ticket after a breath; none left → close
  useEffect(() => {
    if (!scanned) return
    const next = list.find((x, i) => i > index && x.state === 'new') ?? list.find((x) => x.state === 'new')
    const timer = setTimeout(() => (next ? onMove(next.id) : onClose()), 1600)
    return () => clearTimeout(timer)
  }, [scanned, index, list, onMove, onClose])

  if (!t) return null
  const go = (d: number) => {
    const n = list[(index + d + list.length) % list.length]
    if (n) onMove(n.id)
  }
  return (
    <dialog className={styles.show} {...dialog} aria-label={`بلیت نفر ${faNum(t.seat)} از ${faNum(batch.tickets.length)}`}>
      <div className={styles.showIn}>
        <div className={styles.showTop}>
          <span className={styles.showCount}>
            نفر {faNum(t.seat)} از {faNum(batch.tickets.length)}
          </span>
          <button type="button" className={styles.showClose} onClick={onClose} aria-label="بستن">
            ×
          </button>
        </div>
        <div className={styles.bigTicket} data-scanned={scanned || undefined}>
          <div className={styles.bigStub} aria-hidden="true">
            <span>{faNum(t.seat)}</span>
          </div>
          <div className={styles.bigBody}>
            <p className={styles.bigKicker}>بلیت بازی کافه آبی</p>
            {t.qr ? <div className={styles.bigQr} dangerouslySetInnerHTML={{ __html: t.qr }} role="img" aria-label="کد QR بلیت" /> : <div className={styles.bigQr} />}
            <p className={styles.bigCode} dir="ltr">
              {lastCode.current ? showCode(lastCode.current) : ''}
            </p>
            <p className={styles.bigLine}>با دوربین گوشی اسکن کن، یا کد را در «بازی‌ها»ی سایت بزن.</p>
          </div>
          {scanned && (
            <span className={styles.stamp} role="status">
              اسکن شد
            </span>
          )}
        </div>
        <div className={styles.showKeys}>
          <button type="button" className={`btn btn--cream btn--round ${styles.showArrow}`} onClick={() => go(-1)} disabled={list.length < 2} aria-label="بلیت قبلی">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
          <button type="button" className="btn btn--ghost-light" onClick={onPrint}>
            <PrintGlyph />
            چاپ این میز
          </button>
          <button type="button" className={`btn btn--cream btn--round ${styles.showArrow}`} onClick={() => go(1)} disabled={list.length < 2} aria-label="بلیت بعدی">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
        </div>
      </div>
    </dialog>
  )
}

/** The strip the receipt printer gets: every waiting ticket of a table, 72mm wide. */
function PrintStrip({ batch, onDone }: { batch?: Batch; onDone: () => void }) {
  useEffect(() => {
    const done = () => onDone()
    window.addEventListener('afterprint', done)
    return () => window.removeEventListener('afterprint', done)
  }, [onDone])
  if (!batch) return null
  return (
    <div className={styles.print} aria-hidden="true">
      {batch.tickets
        .filter((t) => t.state === 'new' && t.qr && t.code)
        .map((t) => (
          <div key={t.id} className={styles.printTicket}>
            <p className={styles.printHead}>کافه آبی • بلیت بازی</p>
            <p className={styles.printSeat}>
              نفر {faNum(t.seat)} از {faNum(batch.tickets.length)}
            </p>
            <div className={styles.printQr} dangerouslySetInnerHTML={{ __html: t.qr! }} />
            <p className={styles.printCode} dir="ltr">
              {showCode(t.code!)}
            </p>
            <p className={styles.printLine}>با دوربین گوشی اسکن کن. هر بلیت برای یک نفر است و از اولین اسکن ۲۴ ساعت کار می‌کند.</p>
          </div>
        ))}
    </div>
  )
}

function TicketGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z" />
      <path d="M14.5 8v1.6M14.5 11.2v1.6M14.5 14.4V16" />
    </svg>
  )
}
function QrGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="4" width="6" height="6" rx="1" />
      <rect x="14" y="4" width="6" height="6" rx="1" />
      <rect x="4" y="14" width="6" height="6" rx="1" />
      <path d="M14 14h2v2M20 14v.01M18 18h2v2M14 20h2" />
    </svg>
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
function SwapGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 9a7 7 0 0 1 12.5-3.5L19 7M19 3v4h-4M19 15a7 7 0 0 1-12.5 3.5L5 17M5 21v-4h4" />
    </svg>
  )
}
