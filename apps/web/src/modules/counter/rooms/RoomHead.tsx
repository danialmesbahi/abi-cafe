import Link from 'next/link'
import { Pending } from '@/ui/Pending'
import { Icon } from '@/ui/Icon'
import { KeyChip, type MarkName } from '../components/KeyArt'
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
  back,
  children,
  compactActions = false,
}: {
  keyName: MarkName
  title: string
  line?: React.ReactNode
  /** a page inside a room goes back to the room (on a wide screen too), not home */
  back?: { href: string; label: string }
  children?: React.ReactNode
  compactActions?: boolean
}) {
  return (
    <header className={styles.head} data-compact-actions={compactActions || undefined}>
      <Link href={back?.href ?? '/counter'} className={styles.back} aria-label={back?.label ?? 'خانه'} data-inside={back ? '' : undefined} {...onHover}>
        <Icon name="chevronRight" size={20} stroke={2.2} />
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
