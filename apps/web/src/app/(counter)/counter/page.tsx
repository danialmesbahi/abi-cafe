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

function hello(h: number) {
  if (h >= 5 && h < 11) return 'صبح بخیر'
  if (h >= 11 && h < 16) return 'ظهر بخیر'
  if (h >= 16 && h < 20) return 'عصر بخیر'
  return 'شب بخیر'
}

const art = (name: string) => (fs.existsSync(path.join(process.cwd(), 'public', name)) ? name : null)

export default async function TodayPage() {
  const staff = await requireStaff()
  const doors = await doorsFor(staff)
  const h = hourNow()
  const banner = art(h >= 5 && h < 17 ? '/brand/counter/counter-dawn.webp' : '/brand/counter/counter-night.webp')
  const first = staff.name.trim().split(/\s+/)[0]

  return (
    <Shell staff={staff} here="today">
      <section className={styles.banner} aria-label="سلام">
        {banner && <img src={banner} srcSet={`${banner.replace('.webp', '-900.webp')} 900w, ${banner} 1600w`} sizes="(min-width: 960px) 920px, 100vw" alt="" className={styles.bannerArt} />}
        <div className={styles.bannerText}>
          <h1 className={styles.hello}>
            {hello(h)}، {first}
          </h1>
          <p className={styles.today}>{dayLine()}</p>
        </div>
      </section>

      <h2 className={styles.sectionTitle}>
        درهایی که باز می‌کنی
        <small>فقط آن‌هایی که کلیدشان دست توست</small>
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
