'use client'

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react'
import { formatPrice, toFaDigits } from '@/lib/persian'
import { clearTray, setQty, useTray } from './trayStore'
import styles from './menu.module.css'

/**
 * The table's tray. On a phone it is a key on the dock at the thumb (always there, empty or not);
 * on a desktop a bar floats above the bottom edge while there is something on it;
 * opening it shows the list with quantities and the total, and one tap turns it into a
 * large, high-contrast card to show the barista.
 */
export function Tray({ showPrices }: { showPrices: boolean }) {
  const { items, count, total, hasUnpriced } = useTray()
  const ref = useRef<HTMLDialogElement>(null)
  const [barista, setBarista] = useState(false)
  const [bump, setBump] = useState(0)
  const prev = useRef(count)

  useEffect(() => {
    if (count > prev.current) setBump((b) => b + 1)
    prev.current = count
    if (count === 0 && ref.current?.open) ref.current.close()
  }, [count])

  const open = () => {
    setBarista(false)
    ref.current?.showModal()
  }
  const totalText = showPrices && total > 0 ? `${formatPrice(total)} تومان${hasUnpriced ? ' +' : ''}` : null

  return (
    <>
      <div className={styles.trayBar} data-full={count > 0 || undefined} id="abi-tray">
        <button type="button" className={styles.trayBtn} data-key onClick={open} aria-haspopup="dialog" disabled={count === 0}>
          <span className={styles.trayIcon} key={bump} aria-hidden="true" data-tray-target>
            <svg viewBox="0 0 32 24" width="30" height="22">
              <ellipse cx="16" cy="17" rx="14" ry="5" fill="none" stroke="currentColor" strokeWidth="2.2" />
              <path d="M9 14c0-5 3-8 7-8s7 3 7 8" fill="none" stroke="currentColor" strokeWidth="2.2" />
            </svg>
            <span className={styles.trayCount}>{toFaDigits(count)}</span>
          </span>
          <span className={styles.trayLabel}>سینی من</span>
          {totalText && <span className={`num ${styles.trayTotal}`}>{totalText}</span>}
        </button>
      </div>

      <dialog
        ref={ref}
        className={`${styles.sheet} ${styles.traySheet}`}
        aria-label="سینی"
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close()
        }}
        data-barista={barista || undefined}
      >
        {barista ? (
          <div className={styles.barista}>
            <p className={styles.baristaHello}>سلام! لطفاً این‌ها را برای ما آماده کنید:</p>
            <ul>
              {items.map((l) => (
                <li key={l.key}>
                  <span className={`num ${styles.baristaQty}`}>{toFaDigits(l.qty)}×</span>
                  <span>
                    {l.title}
                    {l.variant && <small>{l.variant}</small>}
                  </span>
                </li>
              ))}
            </ul>
            {totalText && <p className={`num ${styles.baristaTotal}`}>جمع: {totalText}</p>}
            <button type="button" className="btn btn--cream" onClick={() => setBarista(false)}>
              بازگشت به سینی
            </button>
          </div>
        ) : (
          <div className={styles.trayBody}>
            <div className={styles.trayHead}>
              <h2 className={styles.sheetTitle}>سینی من</h2>
              <button type="button" className={styles.sheetClose} onClick={() => ref.current?.close()} aria-label="بستن">
                ×
              </button>
            </div>
            <p className={styles.fine}>این سفارش جایی ثبت نمی‌شود؛ یادداشتی است برای شما و هم‌میزی‌هایتان. آخر کار آن را به باریستا نشان دهید.</p>
            <ul className={styles.trayList}>
              {items.map((l) => (
                <li key={l.key}>
                  {l.art ? <img src={l.art} alt="" width={52} height={52} className={styles.trayArt} /> : <span className={styles.trayArt} />}
                  <span className={styles.trayName}>
                    {l.title}
                    {l.variant && <small>{l.variant}</small>}
                    {showPrices && l.price !== null && <small className="num">{formatPrice(l.price * l.qty)} تومان</small>}
                  </span>
                  <span className={styles.qty} role="group" aria-label={`تعداد ${l.title}`}>
                    <button type="button" onClick={() => setQty(l.key, l.qty + 1)} aria-label="یکی بیشتر">
                      +
                    </button>
                    <span className="num" aria-live="polite">
                      {toFaDigits(l.qty)}
                    </span>
                    <button type="button" onClick={() => setQty(l.key, l.qty - 1)} aria-label={l.qty === 1 ? 'حذف' : 'یکی کمتر'}>
                      {l.qty === 1 ? '×' : '−'}
                    </button>
                  </span>
                </li>
              ))}
            </ul>
            <div className={styles.trayFooter}>
              {totalText && (
                <p className={styles.trayTotalRow}>
                  <span>جمع</span>
                  <span className="num">{totalText}</span>
                </p>
              )}
              <button type="button" className={styles.addBig} data-key onClick={() => setBarista(true)}>
                نشان دادن به باریستا
              </button>
              <button type="button" className={styles.clearBtn} onClick={clearTray}>
                خالی کردن سینی
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
