/* eslint-disable @next/next/no-img-element */
import fs from 'node:fs'
import path from 'node:path'
import type { Metadata } from 'next'
import Link from 'next/link'
import { INK_LIGHT, KeyChip, KeyGlyph } from '@/modules/counter/components/KeyArt'
import { Shell } from '@/modules/counter/components/Shell'
import styles from '@/modules/counter/components/counter.module.css'
import { doorsFor } from '@/modules/counter/doors'
import { ForYou } from '@/modules/counter/components/ForYou'
import { notesForMe } from '@/modules/team/notes'
import { peerNoteDesk } from '@/modules/team/peerNotes'
import { requireStaff } from '@/modules/counter/session'
import { InstallApp } from '@/ui/InstallApp'
import { Pending } from '@/ui/Pending'
import { onHover } from '@/modules/counter/components/now'
import { LocationPermission } from '@/modules/counter/rooms/shifts/LocationPermission'

export const metadata: Metadata = { title: 'خانه' }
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
  const [doors, forMe, peer] = await Promise.all([doorsFor(staff), notesForMe(staff), peerNoteDesk(staff)])
  const h = hourNow()
  const part = partOf(h)
  const night = !(h >= 5 && h < 17)
  const banner = art(night ? '/brand/counter/counter-night.webp' : '/brand/counter/counter-dawn.webp')
  const first = staff.name.trim().split(/\s+/)[0]
  const urgent = doors.filter((d) => d.urgent)
  const open = doors.filter((d) => !d.soon)
  const soon = doors.filter((d) => d.soon)

  return (
    <Shell staff={staff}>
      <section className={styles.banner} data-night={night || undefined} data-work={forMe.length > 0 || undefined} aria-label="سلام">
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
                  <Link href={d.href}>
                    {d.stat} {d.line}
                    <Pending />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* an installed counter that never asked for location asks here, so «ورود و خروج» works when it is needed */}
      {doors.some((d) => d.key === 'attendance') && <LocationPermission variant="home" />}

      {/* what the manager and colleagues left for this person, ticked or read right here, and a note for a colleague */}
      <ForYou items={forMe} meId={staff.id} meName={staff.name} serverNow={Date.now()} peer={peer} />

      <h2 className={styles.sectionTitle}>
        بخش‌ها
        <small>هر چه امروز به آن دسترسی داری</small>
      </h2>
      {open.length ? (
        <div className={styles.doors}>
          {open.map((d, i) => (
            <Link
              key={d.key}
              href={d.href}
              className={styles.doorCard}
              {...onHover}
              data-urgent={d.urgent || undefined}
              style={{ '--ink': INK_LIGHT[d.ink] ?? INK_LIGHT.sky, '--i': i } as React.CSSProperties}
            >
              <span className={styles.cardTop}>
                <KeyChip name={d.key} className={styles.doorKey} />
                {d.urgent ? (
                  <span className={styles.flag}>منتظر تو</span>
                ) : (
                  <svg className={styles.go} viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14 7l-5 5 5 5" />
                  </svg>
                )}
              </span>
              <span className={styles.doorName}>{d.title}</span>
              <span className={styles.doorLive}>
                {d.stat && <b className={styles.doorStat}>{d.stat}</b>}
                <span className={styles.doorLine2}>{d.line}</span>
              </span>
              <Pending />
            </Link>
          ))}
        </div>
      ) : (
        <p className={styles.boardLine}>هنوز به بخشی دسترسی نداری. از مدیر کافه بخواه.</p>
      )}
      {soon.length > 0 && (
        <p className={styles.soonRow}>
          <span>به‌زودی:</span>
          {soon.map((d) => (
            <span key={d.key} className={styles.soonDoor}>
              <KeyGlyph name={d.key} size={18} />
              {d.title}
            </span>
          ))}
        </p>
      )}

      {/* «پیشخوان» as its own app on this phone (shown only where it isn't installed yet) */}
      <InstallApp app="counter" />
    </Shell>
  )
}
