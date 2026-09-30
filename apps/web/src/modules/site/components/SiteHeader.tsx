import Link from 'next/link'
import { Logo } from '@/ui/Logo'
import { NAV } from './nav'
import { MenuCta } from './MenuCta'
import { NavDialog } from './NavDialog'
import styles from './chrome.module.css'

export function SiteHeader({ instagram }: { instagram?: string | null }) {
  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link href="/" className={styles.brand} aria-label="کافه آبی، صفحهٔ اول">
          <Logo variant="mark" height={40} decorative />
          <span className={`display ${styles.brandWord}`}>کافه آبی</span>
        </Link>

        <nav className={styles.desktopNav} aria-label="بخش‌های اصلی">
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={styles.navLink}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.headerActions}>
          <MenuCta className={`btn btn--clay ${styles.menuCta}`} />
          <NavDialog instagram={instagram} />
        </div>
      </div>
    </header>
  )
}
