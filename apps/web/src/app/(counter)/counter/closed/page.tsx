import type { Metadata } from 'next'
import { KEY_BY_NAME, KEY_NAMES, type KeyName } from '@/modules/identity/keys'
import { requireStaff } from '@/modules/counter/session'
import styles from '@/modules/engine/components/engine.module.css'
import { Button } from '@/ui/Button'

export const metadata: Metadata = { title: 'در دست تعمیر' }
export const dynamic = 'force-dynamic'

/** A room under repair in «موتورخانه»: its door is still on the home page, the room shows this sign. */
export default async function ClosedRoom({ searchParams }: { searchParams: Promise<{ room?: string }> }) {
  await requireStaff()
  const room = (await searchParams).room
  const label = room && KEY_NAMES.includes(room as KeyName) ? KEY_BY_NAME[room as KeyName].label : 'این اتاق'
  return (
    <div className={styles.closed}>
      <div className={styles.closedSign} role="status">
        <span className={styles.closedChain} aria-hidden="true" />
        <p className={styles.closedTitle}>در دست تعمیر</p>
        <p className={styles.closedLine}>«{label}» را داریم سر و سامان می‌دهیم. کمی بعد دوباره سر بزن.</p>
      </div>
      <Button surface="staff" variant="text" href="/counter">
        برگرد به خانه
      </Button>
    </div>
  )
}
