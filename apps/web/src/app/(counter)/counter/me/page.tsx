import type { Metadata } from 'next'
import Link from 'next/link'
import { holds } from '@/modules/identity/keys'
import { logoutAction } from '@/modules/counter/actions'
import { INK_HEX, KeyChip } from '@/modules/counter/components/KeyArt'
import { NameEditor } from '@/modules/counter/components/NameEditor'
import { PhotoPicker } from '@/modules/counter/components/PhotoPicker'
import { PasswordForm } from '@/modules/counter/components/PasswordForm'
import { Shell } from '@/modules/counter/components/Shell'
import { onHover } from '@/modules/counter/components/now'
import styles from '@/modules/counter/components/counter.module.css'
import { roomsOf } from '@/modules/counter/roomList'
import { photoOf, requireStaff } from '@/modules/counter/session'
import { toFaDigits } from '@/lib/persian'

export const metadata: Metadata = { title: 'من' }
export const dynamic = 'force-dynamic'

/**
 * «من»: who I am behind the counter, and the few things I look after myself. A card of me (my
 * photo, my name, my title and username, and the way out of this device) beside what I can
 * change (my password, folded until needed) and the sections I can open (each one a shortcut).
 * On a first sign-in only the new password is asked for.
 */
export default async function MePage() {
  const staff = await requireStaff()
  const first = Boolean(staff.mustChangePassword)
  const rooms = roomsOf(staff)

  return (
    <Shell staff={staff}>
      <div className={styles.mePage}>
        <section className={`${styles.meBox} ${styles.meCardMe}`} aria-label="من">
          <PhotoPicker name={staff.name} ink={INK_HEX[staff.tagInk ?? 'sky']} photo={await photoOf(staff)} />
          <NameEditor name={staff.name} />
          {staff.title && <p className={styles.meRole}>{staff.title}</p>}
          <p className={styles.meUser}>
            <span>نام کاربری</span>
            <bdi dir="ltr">{staff.username ?? staff.email}</bdi>
          </p>
          <SignOut className={styles.meOut} />
        </section>

        <div className={styles.meMain}>
          <PasswordForm first={first} />

          {!first && (
            <section className={styles.meBox} aria-labelledby="my-rooms">
              <div className={styles.meBoxHead}>
                <h2 id="my-rooms">بخش‌های من</h2>
                <small>{rooms.length ? `${toFaDigits(rooms.length)} بخش • مدیر کافه تعیین می‌کند` : 'مدیر کافه تعیین می‌کند'}</small>
              </div>
              {rooms.length ? (
                <ul className={styles.meRooms}>
                  {rooms.map((r) =>
                    r.soon ? (
                      <li key={r.key}>
                        <span className={styles.meRoom} data-soon="">
                          <KeyChip name={r.key} className={styles.meRoomMark} />
                          <span>{r.short}</span>
                          <small>به‌زودی</small>
                        </span>
                      </li>
                    ) : (
                      <li key={r.key}>
                        <Link href={r.href as never} className={styles.meRoom} {...onHover}>
                          <KeyChip name={r.key} className={styles.meRoomMark} />
                          <span>{r.short}</span>
                        </Link>
                      </li>
                    ),
                  )}
                </ul>
              ) : (
                <p className={styles.meNote}>هنوز به بخشی دسترسی نداری؛ از مدیر کافه بخواه برایت باز کند.</p>
              )}
            </section>
          )}

          {!first && holds(staff, 'staff') && (
            <a href="/admin" className={`${styles.meBox} ${styles.meRow} ${styles.meLink}`}>
              <span className={styles.meRowMark} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
                  <circle cx="16" cy="7" r="2" />
                  <circle cx="8" cy="17" r="2" />
                </svg>
              </span>
              <span className={styles.meRowText}>
                <strong>پنل فنی</strong>
                <small>برای کارهای خیلی کم‌پیش‌آمد؛ فقط با دسترسی «کارکنان»</small>
              </span>
              <svg className={styles.meLinkGo} viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M14 6l-6 6 6 6" />
              </svg>
            </a>
          )}

          {/* on a phone the way out comes last, after everything else on the page */}
          <SignOut className={styles.meOutEnd} />
        </div>
      </div>
    </Shell>
  )
}

function SignOut({ className }: { className: string }) {
  return (
    <form action={logoutAction} className={className}>
      <button type="submit" className="btn btn--ghost-light">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" />
          <path d="M9 8 5 12l4 4M5 12h10" />
        </svg>
        خروج از این دستگاه
      </button>
    </form>
  )
}
