/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { InstallApp } from '@/ui/InstallApp'
import { membersEnabled } from '@/modules/members/sms'
import type { SiteSetting } from '@/payload-types'
import { NAV } from './nav'
import { FooterMode } from './FooterMode'
import { FooterRoom, OpenNow, Pendant } from './FooterLive'
import { hoursRows } from './footerHours'
import styles from './footer.module.css'

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
)

/**
 * «زیر نهنگ»: the page ends under the café's own ceiling (design/references/11.jpg). The
 * humpback swims in front of the cobalt light frame that holds the footer, with
 * the whale-tail necklace hanging from the frame's far corner as the way back up. On the site's paper by day;
 * after sunset the frame's light strip comes on and lights the whale (FooterRoom).
 */
export function SiteFooter({ site, hidden = [] }: { site: SiteSetting; hidden?: string[] }) {
  const hours = site.hours ?? []
  const rows = hoursRows(hours)
  // sections switched off in «موتورخانه» leave the footer too
  const links = [
    ...NAV.filter((n) => !hidden.includes(n.key)).map((n) => ({ href: n.href, label: n.label })),
    ...(hidden.includes('about') ? [] : [{ href: '/about', label: 'درباره آبی' }]),
    ...(membersEnabled() && !hidden.includes('members') ? [{ href: '/me', label: 'کارت آبی' }] : []),
  ]

  return (
    <FooterRoom>
      <div className={styles.ceiling}>
        <div className={styles.hang}>
          <img
            className={styles.whale}
            src="/brand/footer/whale-640.webp"
            srcSet="/brand/footer/whale-640.webp 640w, /brand/footer/whale-1000.webp 1000w"
            sizes="(min-width: 900px) 500px, 82vw"
            alt=""
            width={640}
            height={269}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>

      <div className={styles.frame}>
        <div className={styles.grid}>
          <div className={styles.lead}>
            <h2 className={styles.slogan}>آبی منتظرته</h2>
            <OpenNow hours={hours} />
            {site.instagram && (
              <a href={`https://instagram.com/${site.instagram}`} className={styles.insta} rel="noopener" target="_blank">
                <span className={styles.instaName}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
                  </svg>
                  اینستاگرام آبی
                </span>
                <span className="latin" dir="ltr">
                  @{site.instagram}
                </span>
              </a>
            )}
          </div>

          <div className={`${styles.cell} ${styles.hours}`}>
            <h3 className={styles.label}>ساعت‌ها</h3>
            {rows.length ? (
              rows.map((r) => (
                <p key={r.days} className={styles.value}>
                  {r.days}
                  <br />
                  {r.time}
                </p>
              ))
            ) : (
              <p className={styles.value}>به‌زودی؛ در اینستاگرام بپرسید</p>
            )}
          </div>

          <address className={`${styles.cell} ${styles.where}`}>
            <h3 className={styles.label}>کجا</h3>
            <p className={styles.value}>{site.address || site.city}</p>
            {site.mapUrl && (
              <a href={site.mapUrl} className={styles.map} rel="noopener" target="_blank">
                مسیر روی نقشه
                <Arrow />
              </a>
            )}
            {site.phone && (
              <a href={`tel:${site.phone.replace(/\s/g, '')}`} className={`${styles.map} num`}>
                {site.phone}
              </a>
            )}
          </address>

          <nav aria-label="پیوندهای پایین صفحه" className={styles.pages}>
            <h3 className={styles.label}>در سایت</h3>
            <ul>
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <Pendant />
      </div>

      <div className={styles.foot}>
        <p className={styles.sign}>
          <img src="/brand/logo-mark.svg" alt="" width={22} height={24} loading="lazy" className={styles.mark} />
          کافه آبی، کافه گالری در {site.city || 'بوشهر'}
        </p>
        <div className={styles.small}>
          <InstallApp app="site" />
          <Link href="/privacy">حریم خصوصی</Link>
        </div>
        <FooterMode />
      </div>
    </FooterRoom>
  )
}
