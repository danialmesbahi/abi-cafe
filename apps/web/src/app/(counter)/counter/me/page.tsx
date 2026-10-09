import type { Metadata } from 'next'
import { logoutAction } from '@/modules/counter/actions'
import { INK_HEX, KeyChip } from '@/modules/counter/components/KeyArt'
import { NameEditor } from '@/modules/counter/components/NameEditor'
import { PhotoPicker } from '@/modules/counter/components/PhotoPicker'
import { PasswordForm } from '@/modules/counter/components/PasswordForm'
import { Shell } from '@/modules/counter/components/Shell'
import styles from '@/modules/counter/components/counter.module.css'
import { roomsOf } from '@/modules/counter/roomList'
import { photoOf, requireStaff } from '@/modules/counter/session'
import { toFaDigits } from '@/lib/persian'

export const metadata: Metadata = { title: 'من' }
export const dynamic = 'force-dynamic'

/**
 * «من»: a staff badge on its lanyard, then the two things I look after myself. The badge carries
 * my photo and name (each changed right where it sits), my title, my username and the keys the
 * manager gave me; under it one list: my password (folded until needed) and the way out of this
 * device. The sections themselves live in the side panel, so they are not repeated here.
 * On a first sign-in only the new password is asked for.
 */
export default async function MePage() {
  const staff = await requireStaff()
  const first = Boolean(staff.mustChangePassword)
  const rooms = roomsOf(staff)

  return (
    <Shell staff={staff}>
      <div className={styles.mePage}>
        <section className={`${styles.meBox} ${styles.meBadge}`} aria-label="کارت من">
          <span className={styles.meSlot} aria-hidden="true" />
          <div className={styles.meBadgeTop}>
            <PhotoPicker name={staff.name} ink={INK_HEX[staff.tagInk ?? 'sky']} photo={await photoOf(staff)} />
            <div className={styles.meWho}>
              <NameEditor name={staff.name} />
              {staff.title && <p className={styles.meRole}>{staff.title}</p>}
              <p className={styles.meUser}>
                <span>نام کاربری</span>
                <bdi dir="ltr">{staff.username ?? staff.email}</bdi>
              </p>
            </div>
          </div>
          <div className={styles.meKeys}>
            <span className={styles.meKeysHead}>
              {rooms.length ? `${toFaDigits(rooms.length)} کلید` : 'هنوز کلیدی نداری'}
              <small>مدیر کافه می‌دهد</small>
            </span>
            {rooms.length > 0 && (
              <ul className={styles.meKeyRing} aria-label="کلیدهای من">
                {rooms.map((r) => (
                  <li key={r.key} title={r.short} data-soon={r.soon || undefined}>
                    <KeyChip name={r.key} className={styles.meKey} />
                    <span className="sr-only">{r.short}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section className={`${styles.meBox} ${styles.meList}`} aria-label="حساب من">
          <PasswordForm first={first} />
          <div className={styles.meRow}>
            <span className={styles.meRowMark} aria-hidden="true">
              <DoorIcon />
            </span>
            <div className={styles.meRowText}>
              <h2>خروج از این دستگاه</h2>
              <small>حسابت روی این گوشی یا کامپیوتر بسته می‌شود</small>
            </div>
            <SignOut />
          </div>
        </section>
      </div>
    </Shell>
  )
}

function DoorIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" />
      <path d="M9 8 5 12l4 4M5 12h10" />
    </svg>
  )
}

function SignOut() {
  return (
    <form action={logoutAction}>
      <button type="submit" className={`btn btn--ghost-light ${styles.meRowBtn}`} aria-label="خروج از این دستگاه">
        خروج
      </button>
    </form>
  )
}
