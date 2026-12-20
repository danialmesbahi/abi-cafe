'use client'

import { useState, useTransition } from 'react'
import { CALL_REASONS, type CallReason } from '@/modules/tables/limits'
import { Sheet } from '@/ui/Sheet'
import { useToast } from '@/ui/Toast'
import kit from '../rooms.module.css'
import { setCallDutyAction } from './actions'
import styles from './tables.module.css'

/** Who hears a table's bell: for each reason a guest can call for, the people who answer it. */
export function CallDutySheet({ open, onClose, duties, people }: { open: boolean; onClose: () => void; duties: Record<CallReason, number[]>; people: { id: number; name: string }[] }) {
  const [held, setHeld] = useState(duties)
  const [, start] = useTransition()
  const toast = useToast()

  const toggle = (reason: CallReason, id: number) => {
    const was = held[reason]
    const next = was.includes(id) ? was.filter((x) => x !== id) : [...was, id]
    setHeld((h) => ({ ...h, [reason]: next }))
    start(async () => {
      const done = await setCallDutyAction(reason, next)
      if (!done.ok) {
        setHeld((h) => ({ ...h, [reason]: was }))
        toast.fail(done.error)
      }
    })
  }

  return (
    <>
      <Sheet open={open} onClose={onClose} title="زنگ میزها: کی جواب می‌دهد؟" tone="night">
        <p className={styles.dutyHint}>هر کس اینجا انتخاب شود، زنگ همان دلیل را روی هر صفحه پیشخوان که باز باشد می‌شنود. باید صفحه‌اش باز و روشن باشد.</p>
        {CALL_REASONS.map((r) => (
          <section key={r.key} className={styles.duty}>
            <h3>{r.label}</h3>
            <div className={kit.chips} role="group" aria-label={r.label}>
              {people.map((p) => (
                <button key={p.id} type="button" className={kit.chip} aria-pressed={held[r.key].includes(p.id)} onClick={() => toggle(r.key, p.id)}>
                  {p.name}
                </button>
              ))}
            </div>
            {held[r.key].length === 0 && <p className={styles.dutyEmpty}>هنوز کسی نیست؛ زنگ این دلیل به جایی نمی‌رسد.</p>}
          </section>
        ))}
      </Sheet>
      {toast.view}
    </>
  )
}
