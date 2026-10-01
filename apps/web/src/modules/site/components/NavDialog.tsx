'use client'

import Link from 'next/link'
import { useSitePath } from '@/i18n/useSitePath'
import { useEffect, useRef } from 'react'
import { track } from '@/modules/analytics/client'
import { toFaDigits } from '@/lib/persian'
import { NAV } from './nav'
import styles from './chrome.module.css'

/**
 * Full-screen navigation: a sheet of paper under the café's cobalt light frame.
 * Native <dialog> gives focus trapping, Esc and inert background for free.
 */
export function NavDialog({ instagram }: { instagram?: string | null }) {
  const ref = useRef<HTMLDialogElement>(null)
  const pathname = useSitePath()

  useEffect(() => {
    ref.current?.close()
  }, [pathname])

  return (
    <>
      <button
        type="button"
        className={styles.navToggle}
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
      >
        <span className={styles.navToggleLines} aria-hidden="true" />
        <span className="sr-only">فهرست</span>
      </button>

      <dialog ref={ref} className={styles.navDialog} aria-label="فهرست سایت">
        <div className={styles.navFrame} aria-hidden="true" />
        <div className={styles.navSheet}>
          <form method="dialog" className={styles.navClose}>
            <button type="submit" aria-label="بستن فهرست">
              <span aria-hidden="true">×</span>
            </button>
          </form>
          <ol className={styles.navList}>
            <li style={{ '--i': 0 } as React.CSSProperties}>
              <Link href="/" className={styles.navItem} onClick={() => track('nav_click', { to: 'home' })}>
                <span className={styles.navNum}>{toFaDigits('00')}</span>
                <span className={`display tile-cut ${styles.navLabel}`}>خانه</span>
              </Link>
            </li>
            {NAV.map((n, i) => (
              <li key={n.href} style={{ '--i': i + 1 } as React.CSSProperties}>
                <Link
                  href={n.href}
                  className={styles.navItem}
                  aria-current={pathname.startsWith(n.href) ? 'page' : undefined}
                  onClick={() => track('nav_click', { to: n.key })}
                >
                  <span className={styles.navNum}>{toFaDigits(String(i + 1).padStart(2, '0'))}</span>
                  <span className={`display tile-cut ${styles.navLabel}`}>{n.label}</span>
                  <span className={styles.navHint}>{n.hint}</span>
                </Link>
              </li>
            ))}
          </ol>
          <div className={styles.navFoot}>
            <Link href="/voices/record" className="btn">
              صدای خودت را بگذار
            </Link>
            {instagram && (
              <a href={`https://instagram.com/${instagram}`} className="link-ink latin" rel="noopener" target="_blank">
                @{instagram}
              </a>
            )}
          </div>
        </div>
      </dialog>
    </>
  )
}
