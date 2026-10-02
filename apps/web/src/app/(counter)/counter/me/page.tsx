import type { Metadata } from 'next'
import { KEY_BY_NAME, holds } from '@/modules/identity/keys'
import { logoutAction } from '@/modules/counter/actions'
import { KeyArt } from '@/modules/counter/components/KeyArt'
import { PasswordForm } from '@/modules/counter/components/PasswordForm'
import { Shell } from '@/modules/counter/components/Shell'
import styles from '@/modules/counter/components/counter.module.css'
import { requireStaff } from '@/modules/counter/session'

export const metadata: Metadata = { title: 'من' }
export const dynamic = 'force-dynamic'

export default async function MePage() {
  const staff = await requireStaff()
  const first = Boolean(staff.mustChangePassword)

  return (
    <Shell staff={staff} here="me">
      <div className={styles.boardHead}>
        <div>
          <h1 className={styles.boardTitle}>{staff.name}</h1>
          <p className={styles.boardLine}>
            {staff.title ? `${staff.title} · ` : ''}
            <span dir="ltr">{staff.username ?? staff.email}</span>
          </p>
        </div>
      </div>

      <PasswordForm first={first} />

      {!first && (
        <>
          <h2 className={styles.sectionTitle}>
            دسته‌کلید من
            <small>کلیدها را مدیر کافه آویزان می‌کند</small>
          </h2>
          <div className={styles.ring}>
            {staff.keysHeld.length ? (
              staff.keysHeld.map((k, i) => (
                <span key={k} className={styles.ringKey} style={{ '--i': i } as React.CSSProperties}>
                  <KeyArt name={k} size={60} />
                  {KEY_BY_NAME[k].label}
                </span>
              ))
            ) : (
              <span className={styles.boardLine}>هنوز کلیدی نداری.</span>
            )}
          </div>
        </>
      )}

      {!first && holds(staff, 'staff') && (
        <p className={styles.boardLine} style={{ marginTop: 26 }}>
          برای کارهای خیلی کم‌پیش‌آمد، {' '}
          <a href="/admin" style={{ color: 'var(--abi-200)', fontWeight: 800 }}>
            پنل فنی
          </a>{' '}
          هم هست؛ فقط کسی که کلید «کارکنان» دارد به آن راه دارد.
        </p>
      )}

      <form action={logoutAction} style={{ marginTop: 26 }}>
        <button type="submit" className={styles.ghostBtn} style={{ color: 'var(--cream)', borderColor: 'var(--cream)', width: '100%' }}>
          خروج از این دستگاه
        </button>
      </form>
    </Shell>
  )
}
