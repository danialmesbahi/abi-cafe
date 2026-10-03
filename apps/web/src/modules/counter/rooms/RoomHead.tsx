import Link from 'next/link'
import { Pending } from '@/ui/Pending'
import type { KeyName } from '@/modules/identity/keys'
import { KeyArt } from '../components/KeyArt'
import styles from './rooms.module.css'

/**
 * The top of every room: the way back to the doors, the room's key, its name and one live line.
 * Each room brings its own world below this; the head keeps them one family.
 */
export function RoomHead({
  keyName,
  title,
  line,
  children,
}: {
  keyName: KeyName
  title: string
  line?: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <header className={styles.head}>
      <Link href="/counter" className={styles.back}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 6l6 6-6 6" />
        </svg>
        درها
        <Pending />
      </Link>
      <div className={styles.headRow}>
        <span className={styles.headKey} aria-hidden="true">
          <KeyArt name={keyName} size={74} />
        </span>
        <div className={styles.headText}>
          <h1 className={styles.title}>{title}</h1>
          {line && <p className={styles.line}>{line}</p>}
        </div>
        {children && <div className={styles.headActions}>{children}</div>}
      </div>
    </header>
  )
}
