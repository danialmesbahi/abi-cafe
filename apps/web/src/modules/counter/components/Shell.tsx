import Link from 'next/link'
import { holds } from '@/modules/identity/keys'
import { Pending } from '@/ui/Pending'
import type { Staff } from '../session'
import { INK_HEX } from './KeyArt'
import styles from './counter.module.css'

const ICON = {
  today: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8" />
    </>
  ),
  keys: (
    <>
      <circle cx="8" cy="12" r="4.5" />
      <path d="M12.5 12H21M18 12v3.5M15 12v2.5" />
    </>
  ),
  me: (
    <>
      <circle cx="12" cy="8.5" r="3.6" />
      <path d="M5 20c1-4 3.8-6 7-6s6 2 7 6" />
    </>
  ),
}

/**
 * The frame of «پشت پیشخوان». Phones and tablets: a top bar and one floating bar at the thumb.
 * Laptops and monitors (≥1024px): the same pieces become a side panel, content gets the room.
 */
export function Shell({ staff, here, children }: { staff: Staff; here: 'today' | 'keys' | 'me'; children: React.ReactNode }) {
  const item = (href: string, id: keyof typeof ICON, label: string) => (
    <Link href={href} className={styles.navItem} aria-current={here === id ? 'page' : undefined}>
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {ICON[id]}
      </svg>
      <span>{label}</span>
      <Pending />
    </Link>
  )
  return (
    <div className={styles.shell}>
      <aside className={styles.side}>
        <Link href="/counter" className={styles.brand}>
          <svg viewBox="0 0 48 20" width="34" height="14" aria-hidden="true">
            <circle cx="9" cy="10" r="7.5" fill="none" stroke="currentColor" strokeWidth="2.6" />
            <path d="M16.5 10H45M38 10v6M32 10v4" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
          پشت پیشخوان
          <Pending />
        </Link>
        <nav className={styles.nav} aria-label="پشت پیشخوان">
          {item('/counter', 'today', 'امروز')}
          {holds(staff, 'staff') && item('/counter/keys', 'keys', 'کلیدها')}
          {item('/counter/me', 'me', 'من')}
        </nav>
        <Link href="/counter/me" className={styles.meChip} aria-label={`من: ${staff.name}`}>
          <span className={styles.dot} style={{ background: INK_HEX[staff.tagInk ?? 'sky'] }} aria-hidden="true">
            {staff.name.trim().charAt(0)}
          </span>
          <span className={styles.meText}>
            <span>{staff.name}</span>
            {staff.title && <small>{staff.title}</small>}
          </span>
          <Pending />
        </Link>
      </aside>
      <main id="main" className={styles.page}>
        {children}
      </main>
    </div>
  )
}
