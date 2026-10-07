import Link from 'next/link'
import { InstallApp } from '@/ui/InstallApp'
import { Logo } from '@/ui/Logo'
import { membersEnabled } from '@/modules/members/sms'
import type { SiteSetting } from '@/payload-types'
import { NAV } from './nav'
import { OpeningHours } from './OpeningHours'
import styles from './chrome.module.css'

/** The footer is the café's calling card: where, when, and the storefront itself. */
export function SiteFooter({ site }: { site: SiteSetting }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.awning} aria-hidden="true" />

      <div className={`wrap ${styles.footerGrid}`}>
        <div className={styles.footerBrand}>
          <Logo variant="paper" height={84} lazy />
          <p>{site.description}</p>
          <InstallApp app="site" />
        </div>

        <address className={styles.footerVisit}>
          <h2 className="display">سر بزنید</h2>
          <p>
            {site.address ? site.address : site.city}
            {site.mapUrl && (
              <>
                {' '}
                <a href={site.mapUrl} className="link-ink" rel="noopener" target="_blank">
                  مسیر روی نقشه
                </a>
              </>
            )}
          </p>
          {site.phone && (
            <p>
              <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="link-ink num">
                {site.phone}
              </a>
            </p>
          )}
          {site.instagram && (
            <p>
              <a href={`https://instagram.com/${site.instagram}`} className="link-ink latin" rel="noopener" target="_blank">
                @{site.instagram}
              </a>
            </p>
          )}
        </address>

        <div className={styles.footerHours}>
          <h2 className="display">ساعت‌ها</h2>
          <OpeningHours hours={site.hours ?? []} />
        </div>

        <nav aria-label="پیوندهای پایین صفحه" className={styles.footerNav}>
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="link-ink">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/about" className="link-ink">
                درباره آبی
              </Link>
            </li>
            {membersEnabled() && (
              <li>
                <Link href="/me" className="link-ink">
                  کارت آبی
                </Link>
              </li>
            )}
            <li>
              <Link href="/privacy" className="link-ink">
                حریم خصوصی
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <p className={styles.colophon}>کافه آبی، بوشهر</p>
    </footer>
  )
}
