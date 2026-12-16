import type { Metadata } from 'next'
import Link from 'next/link'
import { KEY_BY_NAME } from '@/modules/identity/keys'
import { KeyChip, TAG_FACE } from '@/modules/counter/components/KeyArt'
import { LogoutKey } from '@/modules/counter/components/LogoutKey'
import { MeTaskScore } from '@/modules/counter/components/MeTaskScore'
import { NameEditor } from '@/modules/counter/components/NameEditor'
import { PhotoPicker } from '@/modules/counter/components/PhotoPicker'
import { PasswordForm } from '@/modules/counter/components/PasswordForm'
import { Shell } from '@/modules/counter/components/Shell'
import { onHover } from '@/modules/counter/components/now'
import styles from '@/modules/counter/components/counter.module.css'
import { RING_ORDER, roomsOf } from '@/modules/counter/roomList'
import { photosOf, requireStaff } from '@/modules/counter/session'
import { getStaffTaskScore } from '@/modules/team/notes'
import { toFaDigits } from '@/lib/persian'

export const metadata: Metadata = { title: 'من' }
export const dynamic = 'force-dynamic'

/**
 * «من», in the side panel's own language: night boxes of flat rows (a small tinted mark, the
 * words, one compact key), quiet group names, nothing decorative.
 *  - beside me (one column; the start column on a wide screen): my photo, name and title; then
 *    «حساب من» (name, username, password) with the way out of this device as its last row;
 *  - «دسترسی‌های من»: every section I hold, by group as in the side panel (a row opens it). On a
 *    wide screen it stands in its own column, two rows abreast.
 * On a first sign-in only the new password (and the way out) is asked for.
 */
export default async function MePage() {
  const staff = await requireStaff()
  const first = Boolean(staff.mustChangePassword)
  const [photo, score] = await Promise.all([
    photosOf(staff),
    first ? Promise.resolve(null) : getStaffTaskScore(staff),
  ])
  const rooms = roomsOf(staff)
  const groups = RING_ORDER.map((g) => ({ ...g, rooms: rooms.filter((r) => r.ring === g.ring) })).filter((g) => g.rooms.length)

  return (
    <Shell staff={staff}>
      <div className={styles.mePage} data-first={first || undefined}>
        <div className={styles.meSide}>
          <header className={`${styles.meBox} ${styles.meHead}`}>
            <PhotoPicker name={staff.name} ink={TAG_FACE[staff.tagInk ?? 'sky'] ?? TAG_FACE.sky!} photo={photo.face} large={photo.full} />
            <div className={styles.meWho}>
              <h1 className={styles.meName}>{staff.name}</h1>
              <p className={styles.meRole}>{staff.title || 'پشت پیشخوان کافه آبی'}</p>
            </div>
          </header>

          {!first && score && <MeTaskScore score={score} />}

          <section className={`${styles.meBox} ${styles.meList}`} aria-labelledby="me-account">
            <h2 id="me-account" className={styles.meGroup}>
              حساب من
            </h2>
            {!first && <NameEditor name={staff.name} />}
            {!first && (
              <div className={styles.meItem}>
                <div className={styles.meRow}>
                  <span className={styles.meRowMark} aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="3.6" />
                      <path d="M15.6 12v1.4a2.4 2.4 0 0 0 4.8 0V12a8.4 8.4 0 1 0-3.3 6.7" />
                    </svg>
                  </span>
                  <div className={styles.meRowText}>
                    <h3>نام کاربری</h3>
                    <p className={styles.meValue}>
                      <bdi dir="ltr">{staff.username ?? staff.email}</bdi>
                    </p>
                  </div>
                  <small className={styles.meFixed}>فقط با مدیر کافه</small>
                </div>
              </div>
            )}
            <PasswordForm first={first} />
            <LogoutKey />
          </section>
        </div>

        {!first && (
          <section className={`${styles.meBox} ${styles.meList} ${styles.meAccess}`} aria-labelledby="me-access">
            <h2 id="me-access" className={styles.meGroup}>
              دسترسی‌های من
              <small>{rooms.length ? `${toFaDigits(rooms.length)} بخش • مدیر کافه تعیین می‌کند` : 'مدیر کافه تعیین می‌کند'}</small>
            </h2>
            {groups.length ? (
              groups.map((g) => (
                <div key={g.ring} className={styles.meRing} role="group" aria-label={g.label}>
                  <span className={styles.meRingName} aria-hidden="true">
                    {g.label}
                  </span>
                  <ul className={styles.meDoors}>
                    {g.rooms.map((r) => {
                      const inner = (
                        <>
                          <KeyChip name={r.key} className={styles.meDoorMark} />
                          <span className={styles.meDoorText}>
                            <strong>{r.title}</strong>
                            <small>{r.key === 'shifts' ? 'برنامه کاری و عدم حضور' : r.key === 'attendance' ? 'ثبت ورود و خروج و کارکرد ماه' : r.key === 'notes' ? 'یادداشت برای یک نفر، چند نفر یا یک شیفت' : KEY_BY_NAME[r.key].hint}</small>
                          </span>
                        </>
                      )
                      return (
                        <li key={r.key}>
                          {r.soon ? (
                            <span className={styles.meDoor} data-soon="">
                              {inner}
                              <em className={styles.meSoon}>به‌زودی</em>
                            </span>
                          ) : (
                            <Link href={r.href as never} className={styles.meDoor} {...onHover}>
                              {inner}
                              <svg className={styles.meDoorGo} viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                                <path d="M14 6l-6 6 6 6" />
                              </svg>
                            </Link>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))
            ) : (
              <p className={styles.meNote}>هنوز به بخشی دسترسی نداری؛ از مدیر کافه بخواه برایت باز کند.</p>
            )}
          </section>
        )}
      </div>
    </Shell>
  )
}
