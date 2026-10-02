/* eslint-disable @next/next/no-img-element */
import fs from 'node:fs'
import path from 'node:path'
import type { Metadata } from 'next'
import Link from 'next/link'
import { KEY_BY_NAME } from '@/modules/identity/keys'
import { KeyArt } from '@/modules/counter/components/KeyArt'
import { Shell } from '@/modules/counter/components/Shell'
import styles from '@/modules/counter/components/counter.module.css'
import { doorsFor } from '@/modules/counter/doors'
import { requireStaff } from '@/modules/counter/session'

export const metadata: Metadata = { title: 'امروز' }
export const dynamic = 'force-dynamic'

const TZ = 'Asia/Tehran'
const hourNow = () => Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: TZ }).format(new Date()))
const dayLine = () =>
  new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'long', day: 'numeric', month: 'long', timeZone: TZ }).format(new Date())

type Part = 'morning' | 'noon' | 'evening' | 'night'
const partOf = (h: number): Part => (h >= 5 && h < 11 ? 'morning' : h >= 11 && h < 16 ? 'noon' : h >= 16 && h < 20 ? 'evening' : 'night')
const HELLO: Record<Part, string> = { morning: 'صبح بخیر', noon: 'ظهر بخیر', evening: 'عصر بخیر', night: 'شب بخیر' }
/** One line for the hour, said the way you would say it behind the bar. */
const LINE: Record<Part, string> = {
  morning: 'پیشخوان هنوز خنک است و اولین فنجان با توست.',
  noon: 'وسط روز است؛ یک نگاه به درها بینداز و نفسی تازه کن.',
  evening: 'نور عصر روی پیشخوان افتاده؛ شلوغی کم‌کم از راه می‌رسد.',
  night: 'چراغ‌ها روشن‌اند؛ آخرین فنجان‌ها و آخرین نگاه‌ها.',
}

const art = (name: string) => (fs.existsSync(path.join(process.cwd(), 'public', name)) ? name : null)

export default async function TodayPage() {
  const staff = await requireStaff()
  const doors = await doorsFor(staff)
  const h = hourNow()
  const part = partOf(h)
  const night = !(h >= 5 && h < 17)
  const banner = art(night ? '/brand/counter/counter-night.webp' : '/brand/counter/counter-dawn.webp')
  const first = staff.name.trim().split(/\s+/)[0]
  const urgent = doors.filter((d) => d.urgent)

  return (
    <Shell staff={staff} here="today">
      <section className={styles.banner} data-night={night || undefined} aria-label="سلام">
        {/* the counter, alive: the lamp breathes, a cup steams, the sea glints, stars come out at night */}
        <div className={styles.scene} aria-hidden="true">
          {banner && <img src={banner} srcSet={`${banner.replace('.webp', '-900.webp')} 900w, ${banner} 1600w`} sizes="(min-width: 1024px) 1240px, 100vw" alt="" className={styles.bannerArt} />}
          <span className={styles.cone} />
          <span className={styles.bulb} />
          <svg className={styles.wisps} viewBox="0 0 60 80">
            {[14, 30, 46].map((x, i) => (
              <path key={x} d={`M${x} 78 C ${x - 9} 62, ${x + 9} 48, ${x} 32 S ${x - 6} 12, ${x} 2`} style={{ '--i': i } as React.CSSProperties} />
            ))}
          </svg>
          <span className={styles.glints}>
            {Array.from({ length: 9 }, (_, i) => (
              <i key={i} style={{ '--g': i } as React.CSSProperties} />
            ))}
          </span>
          {night && (
            <span className={styles.stars}>
              {Array.from({ length: 12 }, (_, i) => (
                <i key={i} style={{ '--s': i } as React.CSSProperties} />
              ))}
            </span>
          )}
        </div>
        <div className={styles.bannerText}>
          <h1 className={styles.hello}>
            {HELLO[part]}، {first}
          </h1>
          <p className={styles.helloLine}>{LINE[part]}</p>
          <p className={styles.today}>{dayLine()}</p>
          {urgent.length > 0 && (
            <ul className={styles.urgent} aria-label="منتظر تو">
              {urgent.map((d) => (
                <li key={d.key}>
                  <Link href={d.href}>{d.line}</Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <h2 className={styles.sectionTitle}>
        درهای امروز
        <small>هر دری که کلیدش دست توست</small>
      </h2>
      {doors.length ? (
        <div className={styles.doors}>
          {doors.map((d) => {
            const inner = (
              <>
                <span className={styles.doorKey}>
                  <KeyArt name={d.key} size={64} held={!d.soon} />
                </span>
                <span className={styles.doorName}>{d.title}</span>
                <span className={styles.doorLine2}>{d.line}</span>
                {d.advanced && (
                  <span className={styles.advanced} title="فعلاً در پنل پیشرفته باز می‌شود">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                      <path d="M9 7h8v8M17 7 7 17" />
                    </svg>
                    <span className="sr-only">(فعلاً در پنل پیشرفته)</span>
                  </span>
                )}
              </>
            )
            return d.soon ? (
              <div key={d.key} className={styles.doorCard} data-soon>
                {inner}
              </div>
            ) : (
              <Link key={d.key} href={d.href} className={styles.doorCard} data-urgent={d.urgent || undefined}>
                {inner}
              </Link>
            )
          })}
        </div>
      ) : (
        <p className={styles.boardLine}>هنوز کلیدی به دسته‌ات آویزان نشده. از مدیر کافه بخواه.</p>
      )}

      <h2 className={styles.sectionTitle}>
        دسته‌کلید تو
        <small>{staff.keysHeld.length ? `${staff.keysHeld.length.toLocaleString('fa-IR')} کلید` : 'خالی'}</small>
      </h2>
      <div className={styles.ring}>
        {staff.keysHeld.map((k, i) => (
          <span key={k} className={styles.ringKey} style={{ '--i': i } as React.CSSProperties}>
            <KeyArt name={k} size={60} />
            {KEY_BY_NAME[k].label}
          </span>
        ))}
      </div>
    </Shell>
  )
}
