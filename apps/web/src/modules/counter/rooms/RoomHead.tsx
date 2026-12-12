import Link from 'next/link'
import { Pending } from '@/ui/Pending'
import type { KeyName } from '@/modules/identity/keys'
import { KeyChip } from '../components/KeyArt'
import { onHover } from '../components/now'
import styles from './rooms.module.css'

/**
 * The top of every page, in the side panel's language: one slim row with the way home (phones
 * and tablets only; on a wide screen the side panel's «خانه» is always there), the section's
 * mark, its name and one quiet line, and any keys of its own at the end. Each room brings its own
 * world below this; the head keeps them one family.
 */
export function RoomHead({
  keyName,
  title,
  line,
  children,
  compactActions = false,
}: {
  keyName: KeyName
  title: string
  line?: React.ReactNode
  children?: React.ReactNode
  compactActions?: boolean
}) {
  return (
    <header className={styles.head} data-compact-actions={compactActions || undefined}>
      <Link href="/counter" className={styles.back} aria-label="خانه" {...onHover}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 6l6 6-6 6" />
        </svg>
        <Pending />
      </Link>
      <KeyChip name={keyName} className={styles.headKey} />
      <div className={styles.headText}>
        <h1 className={styles.title}>{title}</h1>
        {line && <p className={styles.line}>{line}</p>}
      </div>
      {children && <div className={styles.headActions}>{children}</div>}
    </header>
  )
}
