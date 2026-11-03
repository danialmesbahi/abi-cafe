import Link from 'next/link'
import { notFound } from 'next/navigation'
import { guestMode } from '../server'
import { SECTION_BY_ID, type SectionId } from '../sections'
import styles from './repair.module.css'

/**
 * Every guest section's layout stands behind this: «موتورخانه» decides whether the section is
 * there (on, read-only), under repair (a sign on the door), or not there at all (404).
 */
export async function SectionGate({ id, children }: { id: SectionId; children: React.ReactNode }) {
  const mode = await guestMode(id)
  if (mode === 'off') notFound()
  if (mode === 'maintenance') return <UnderRepair label={SECTION_BY_ID[id].label} />
  return children
}

/** The café's door sign, hung on a string: this part of the site is being mended. */
export function UnderRepair({ label }: { label: string }) {
  return (
    <div className={`wrap ${styles.room}`}>
      <div className={styles.sign} role="status">
        <span className={styles.string} aria-hidden="true" />
        <p className={`display ${styles.title}`}>در دست تعمیر</p>
        <p className={styles.line}>«{label}» را داریم سر و سامان می‌دهیم. کمی بعد سر بزن.</p>
      </div>
      <div className={styles.ways}>
        <Link href="/menu" className="btn btn--clay">
          منو
        </Link>
        <Link href="/" className="btn btn--ghost">
          صفحه اول
        </Link>
      </div>
    </div>
  )
}
