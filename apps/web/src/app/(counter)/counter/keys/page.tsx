import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { getPayloadClient } from '@/lib/payload'
import { keysOf } from '@/modules/identity/keys'
import { KeyBoard, type PersonVM } from '@/modules/counter/components/KeyBoard'
import { Shell } from '@/modules/counter/components/Shell'
import styles from '@/modules/counter/components/counter.module.css'
import { requireStaff } from '@/modules/counter/session'

export const metadata: Metadata = { title: 'تابلوی کلیدها' }
export const dynamic = 'force-dynamic'

export default async function KeysPage() {
  const staff = await requireStaff('staff')
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'users', limit: 500, depth: 0, sort: 'createdAt', user: staff, overrideAccess: false, pagination: false })
  const people: PersonVM[] = res.docs.map((u) => ({
    id: u.id,
    name: u.name,
    username: u.username ?? null,
    title: u.title ?? null,
    tagInk: u.tagInk ?? 'sky',
    keys: [...keysOf({ ...u, active: true })],
    active: u.active !== false,
    mustChangePassword: Boolean(u.mustChangePassword),
    isMe: u.id === staff.id,
  }))
  const h = await headers()
  const origin = `${h.get('x-forwarded-proto') ?? 'http'}://${h.get('host')}`
  const onBoard = people.filter((p) => p.active).length

  return (
    <Shell staff={staff} here="keys">
      <div className={styles.boardHead}>
        <div>
          <h1 className={styles.boardTitle}>تابلوی کلیدها</h1>
          <p className={styles.boardLine}>
            {onBoard.toLocaleString('fa-IR')} نفر روی تابلو. روی برچسب هر کس بزن تا دسته‌کلیدش باز شود.
          </p>
        </div>
      </div>
      <KeyBoard people={people} loginUrl={`${origin}/counter/login`} />
    </Shell>
  )
}
