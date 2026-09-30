import Link from 'next/link'
import { Logo } from '@/ui/Logo'
import { HeaderShell } from './HeaderShell'
import { MenuCta } from './MenuCta'
import { NAV } from './nav'
import { NavDialog } from './NavDialog'
import styles from './chrome.module.css'

export function SiteHeader({ instagram }: { instagram?: string | null }) {
  return (
    <>
      <HeaderShell>
        <div className={styles.bar}>
          <Link href="/" className={styles.brand} aria-label="کافه آبی، صفحهٔ اول">
            <Logo variant="paper" height={34} decorative />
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
            <MenuCta className={styles.menuCta} />
            <NavDialog instagram={instagram} />
          </div>
          <span className={styles.awningTrim} aria-hidden="true" />
        </div>
      </HeaderShell>
      <div className={styles.headerSpace} aria-hidden="true" />
    </>
  )
}
