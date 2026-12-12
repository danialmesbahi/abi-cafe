'use client'

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react'
import { formatPrice, toFaDigits } from '@/lib/persian'
import { clearTray, setQty, syncTray, useTray, type TrayStock } from './trayStore'
import styles from './menu.module.css'
import p from './popups.module.css'
import { closeIcon, useFold } from './popFold'
import { withTax } from '../tax'

/**
 * The table's tray. On a phone it is a key on the dock at the thumb (always there, empty or not);
 * on a desktop a bar floats above the bottom edge while there is something on it.
 * Opening it shows a piece of the table (popups.module.css): the round tray from above with what is
 * on it, the list with quantities and the total under it; one tap turns it into a large,
 * high-contrast card to show the barista.
 * `stock` is what the menu says now; a line that has sold out since it was picked is struck
 * through and left out of the total and the barista's card.
 * `taxPercent` is the counter's VAT («تنظیمات کافه»): every total the guest sees includes it, and
 * the open tray and the barista's card spell it out (what was picked, the tax, what to pay).
 */
export function Tray({ showPrices, stock, taxPercent }: { showPrices: boolean; stock?: Map<string, TrayStock>; taxPercent: number }) {
  const { items, live, count, total, hasUnpriced } = useTray()
  const ref = useRef<HTMLDialogElement>(null)
  const [barista, setBarista] = useState(false)
  const [bump, setBump] = useState(0)
  const prev = useRef(count)

  useEffect(() => {
    if (count > prev.current) setBump((b) => b + 1)
    prev.current = count
    if (items.length === 0 && ref.current?.open) ref.current.close()
  }, [count, items.length])

  useEffect(() => {
    if (stock) syncTray(stock)
  }, [stock, items.length])

  const [isOpen, setOpen] = useState(false)
  useFold(ref, isOpen && !barista)
  const open = () => {
    setBarista(false)
    ref.current?.showModal()
    ref.current?.focus()
    setOpen(true)
  }
  // the tray from above holds up to four drawings; the rest is a number in the middle
  const onPlatter = items.filter((l): l is typeof l & { art: string } => !!l.art).slice(0, 4)
  const rest = items.length - onPlatter.length
  const bill = withTax(total, taxPercent)
  const more = hasUnpriced ? ' +' : ''
  const totalText = showPrices && total > 0 ? `${formatPrice(bill.total)} تومان${more}` : null
  // the bill under the list: what was picked, the tax on it, what to pay (only when there is tax)
  const billLines =
    totalText && bill.tax > 0 ? (
      <dl className={p.bill}>
        <div>
          <dt>جمع سفارش</dt>
          <dd className="num">{formatPrice(bill.subtotal)} تومان{more}</dd>
        </div>
        <div>
          <dt>مالیات بر ارزش افزوده {toFaDigits(taxPercent)}٪</dt>
          <dd className="num">{formatPrice(bill.tax)} تومان{more}</dd>
        </div>
        <div data-total>
          <dt>جمع کل</dt>
          <dd className="num">{totalText}</dd>
        </div>
      </dl>
    ) : null

  return (
    <>
      <div className={styles.trayBar} data-full={items.length > 0 || undefined} id="abi-tray">
        <button type="button" className={styles.trayBtn} data-key onClick={open} aria-haspopup="dialog" disabled={items.length === 0}>
          <span className={styles.trayIcon} aria-hidden="true" data-tray-target>
            {/* a round tray with a cup on it, in three-quarter view, drawn as the die beside it on
                the dock (its paper, its two sky sides, the navy rim, the saffron light) */}
            <svg viewBox="0 0 32 32" width="28" height="28" className={styles.die3d}>
              <path d="M2.8 21.6a13.2 5 0 0 0 26.4 0v2.2a13.2 5 0 0 1-26.4 0z" className={styles.dieRight} />
              <ellipse cx="16" cy="21.6" rx="13.2" ry="5" className={styles.dieTop} />
              <ellipse cx="16" cy="21.6" rx="10.2" ry="3.6" className={styles.dieLeft} />
              <path d="M10.8 11.4h9.4l-1.2 8a3.5 1.3 0 0 1-7 0z" className={styles.dieTop} />
              <path d="M16.6 11.4h3.6l-1.2 8a3.5 1.3 0 0 1-2.6 1.2z" className={styles.dieRight} />
              <path d="M20 13.4c2.6-.4 3.6 1 3.2 2.4-.4 1.4-2 2-3.8 1.8" className={styles.dieRim} />
              <path d="M2.8 21.6a13.2 5 0 0 0 26.4 0v2.2a13.2 5 0 0 1-26.4 0zM2.8 21.6a13.2 5 0 0 1 26.4 0M10.8 11.4h9.4l-1.2 8a3.5 1.3 0 0 1-7 0z" className={styles.dieRim} />
              <ellipse cx="15.5" cy="11.4" rx="4.7" ry="1.5" className={styles.dieSun} />
              <ellipse cx="15.5" cy="11.4" rx="4.7" ry="1.5" className={styles.dieRim} />
            </svg>
          </span>
          <span className={styles.trayLabel}>سینی من</span>
          {count > 0 && (
            <span className={`num ${styles.trayCount}`} key={bump}>
              {toFaDigits(count)}
            </span>
          )}
          {totalText && <span className={`num ${styles.trayTotal}`}>{totalText}</span>}
        </button>
      </div>

      <dialog
        ref={ref}
        className={`${p.pop} ${p.tray}`}
        tabIndex={-1}
        aria-label="سینی"
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close()
        }}
        onClose={() => setOpen(false)}
        data-barista={barista || undefined}
      >
        {barista ? (
          <div className={p.barista}>
            <p>سلام! لطفاً این‌ها را برای ما آماده کنید:</p>
            <ul>
              {live.map((l) => (
                <li key={l.key}>
                  <span className="num">{toFaDigits(l.qty)}×</span>
                  <span>
                    {l.title}
                    {l.variant && <small>{l.variant}</small>}
                  </span>
                </li>
              ))}
            </ul>
            {billLines ?? (totalText && <p className="num">جمع: {totalText}</p>)}
            <button type="button" className="btn btn--cream" onClick={() => setBarista(false)}>
              بازگشت به سینی
            </button>
          </div>
        ) : (
          <>
            {/* the tray itself, from above, on the cloth: what is on it, as it was drawn */}
            <div className={p.cloth} data-cloth>
              <div className={p.bar}>
                <button type="button" className={`btn btn--ghost btn--round ${p.close}`} onClick={() => ref.current?.close()} aria-label="بستن">
                  {closeIcon}
                </button>
              </div>
              <div className={p.platter} aria-hidden="true">
                {onPlatter.map((l, i) => (
                  <img key={l.key} src={l.art} alt="" width={64} height={64} style={{ '--a': `${(i * 360) / onPlatter.length + 30}deg`, '--r': onPlatter.length > 1 ? '-52%' : '0px' } as React.CSSProperties} />
                ))}
                {rest > 0 && <span className="num">+{toFaDigits(rest)}</span>}
              </div>
            </div>
            <div className={p.paper}>
              <div className={p.trayHead}>
                <h2 className={p.title}>سینی من</h2>
                {totalText && (
                  <span className={`num ${p.total}`}>
                    {totalText}
                    {bill.tax > 0 && <small>با {toFaDigits(taxPercent)}٪ مالیات</small>}
                  </span>
                )}
              </div>
              <p className={p.fine}>این سفارش جایی ثبت نمی‌شود؛ یادداشتی است برای شما و هم‌میزی‌هایتان. آخر کار آن را به باریستا نشان دهید.</p>
              <ul className={p.list}>
                {items.map((l) => (
                  <li key={l.key} data-out={l.out || undefined}>
                    {l.art ? <img src={l.art} alt="" width={44} height={44} className={p.thumb} /> : <span className={p.thumb} />}
                    <span className={p.name}>
                      {l.title}
                      {l.variant && <small>{l.variant}</small>}
                      {l.out ? (
                        <small className={p.out}>فعلاً تمام شد؛ از سینی برش دارید</small>
                      ) : (
                        showPrices && l.price !== null && <small className="num">{formatPrice(l.price * l.qty)} تومان</small>
                      )}
                    </span>
                    <span className={p.qty} role="group" aria-label={`تعداد ${l.title}`}>
                      <button type="button" className="btn btn--ghost btn--round" onClick={() => setQty(l.key, l.qty + 1)} aria-label="یکی بیشتر" disabled={l.out}>
                        +
                      </button>
                      <span className="num" aria-live="polite">
                        {toFaDigits(l.qty)}
                      </span>
                      <button type="button" className="btn btn--ghost btn--round" onClick={() => setQty(l.key, l.qty - 1)} aria-label={l.qty === 1 ? 'حذف' : 'یکی کمتر'}>
                        {l.qty === 1 ? '×' : '−'}
                      </button>
                    </span>
                  </li>
                ))}
              </ul>
              {billLines}
              <div className={p.action}>
                <button type="button" className={`btn ${p.go}`} data-key onClick={() => setBarista(true)} disabled={count === 0}>
                  نشان دادن به باریستا
                </button>
                <button type="button" className={p.clear} onClick={clearTray}>
                  خالی کردن سینی
                </button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  )
}
