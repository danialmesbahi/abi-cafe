import type { Metadata } from 'next'
import Link from 'next/link'
import { KEY_BY_NAME } from '@/modules/identity/keys'
import { logoutAction } from '@/modules/counter/actions'
import { INK_HEX, KeyChip } from '@/modules/counter/components/KeyArt'
import { NameEditor } from '@/modules/counter/components/NameEditor'
import { PhotoPicker } from '@/modules/counter/components/PhotoPicker'
import { PasswordForm } from '@/modules/counter/components/PasswordForm'
import { Shell } from '@/modules/counter/components/Shell'
import { onHover } from '@/modules/counter/components/now'
import styles from '@/modules/counter/components/counter.module.css'
import { RING_ORDER, roomsOf } from '@/modules/counter/roomList'
import { photoOf, requireStaff } from '@/modules/counter/session'
import { toFaDigits } from '@/lib/persian'

export const metadata: Metadata = { title: 'من' }
export const dynamic = 'force-dynamic'

/**
 * «من», drawn in the side panel's own language (flat rows, a tinted mark, quiet group names):
 *  - who I am: my photo (the camera on the circle changes it), my name and my title;
 *  - «حساب من»: my name, my username and my password, each a row with its own action;
 *  - «دسترسی‌های من»: every section I hold, by group, with what it is for (a row opens it);
 *  - the way out of this device, a clear red key at the end.
 * On a wide screen the access list stands in its own column. On a first sign-in only the new
 * password is asked for.
 */
export default async function MePage() {
  const staff = await requireStaff()
  const first = Boolean(staff.mustChangePassword)
  const rooms = roomsOf(staff)
  const groups = RING_ORDER.map((g) => ({ ...g, rooms: rooms.filter((r) => r.ring === g.ring) })).filter((g) => g.rooms.length)

  return (
    <Shell staff={staff}>
      <div className={styles.mePage} data-first={first || undefined}>
        <header className={`${styles.meBox} ${styles.meHead}`}>
          <PhotoPicker name={staff.name} ink={INK_HEX[staff.tagInk ?? 'sky']} photo={await photoOf(staff)} />
          <div className={styles.meWho}>
            <h1 className={styles.meName}>{staff.name}</h1>
            <p className={styles.meRole}>{staff.title || 'پشت پیشخوان کافه آبی'}</p>
          </div>
        </header>

        <section className={`${styles.meBox} ${styles.meList} ${styles.meAccount}`} aria-labelledby="me-account">
          <h2 id="me-account" className={styles.meGroup}>
            حساب من
          </h2>
          {!first && <NameEditor name={staff.name} />}
          {!first && (
            <div className={styles.meRow}>
              <span className={styles.meRowMark} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="3.6" />
                  <path d="M15.6 12v1.4a2.4 2.4 0 0 0 4.8 0V12a8.4 8.4 0 1 0-3.3 6.7" />
                </svg>
              </span>
              <div className={styles.meRowText}>
                <h3>نام کاربری</h3>
                <p className={styles.meValue}>
                  <bdi dir="ltr">{staff.username ?? staff.email}</bdi>
                </p>
                <small>با آن وارد می‌شوی؛ فقط مدیر کافه عوضش می‌کند.</small>
              </div>
            </div>
          )}
          <PasswordForm first={first} />
        </section>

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
                            <small>{KEY_BY_NAME[r.key].hint}</small>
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
                              <svg className={styles.meDoorGo} viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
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

        <form action={logoutAction} className={styles.meExit}>
          <button type="submit" className="btn btn--red">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" />
              <path d="M9 8 5 12l4 4M5 12h10" />
            </svg>
            خروج از این دستگاه
          </button>
          <small>فقط همین گوشی یا کامپیوتر از حسابت بیرون می‌آید.</small>
        </form>
      </div>
    </Shell>
  )
}
