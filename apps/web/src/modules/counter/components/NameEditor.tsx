'use client'

import { useRouter } from 'next/navigation'
import { useRef, useState, useTransition } from 'react'
import { Icon } from '@/ui/Icon'
import { useToast } from '@/ui/Toast'
import { setNameAction } from '../actions'
import styles from './counter.module.css'

/**
 * «من»: my name, a row of «حساب من». «ویرایش» turns the value into a field in place; Enter or the
 * tick keeps it, Esc or the × leaves it.
 */
export function NameEditor({ name }: { name: string }) {
  const router = useRouter()
  const [shown, setShown] = useState(name)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(name)
  const [busy, start] = useTransition()
  const field = useRef<HTMLInputElement>(null)
  const { say, fail, view } = useToast()

  const open = () => {
    setDraft(shown)
    setEditing(true)
    requestAnimationFrame(() => field.current?.select())
  }
  const save = (e: React.FormEvent) => {
    e.preventDefault()
    if (draft.trim() === shown) return setEditing(false)
    start(async () => {
      const res = await setNameAction(draft)
      if (!res.ok) return fail(res.error)
      setShown(res.name)
      setEditing(false)
      say('نامت عوض شد.')
      router.refresh()
    })
  }

  return (
    <div className={styles.meItem}>
      <div className={styles.meRow}>
        <span className={styles.meRowMark} aria-hidden="true">
          <Icon name="person" size={20} stroke={1.9} />
        </span>
        <div className={styles.meRowText}>
          <h3 id="name-title">نام</h3>
          {!editing && <p className={styles.meValue}>{shown}</p>}
        </div>
        {!editing && (
          <button type="button" className={`${styles.cBtn} ${styles.meRowBtn}`} onClick={open} aria-label="ویرایش نام">
            <PenIcon />
            ویرایش
          </button>
        )}
      </div>
      {editing && (
        // the name in the site's pill field, with its two small keys inside: keep (Enter) or leave (Esc)
        <form className={styles.nameForm} onSubmit={save}>
          <label className="sr-only" htmlFor="my-name">
            نام من
          </label>
          <div className={styles.nightBox}>
            <input
              ref={field}
              id="my-name"
              className={`${styles.nightInput} ${styles.nameInput}`}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === 'Escape' && setEditing(false)}
              maxLength={40}
              autoComplete="name"
              enterKeyHint="done"
              disabled={busy}
            />
            <button type="button" className={styles.nightEye} onClick={() => setEditing(false)} disabled={busy} aria-label="بی‌خیال">
              <Icon name="close" size={13.5} stroke={2.9} />
            </button>
            <button type="submit" className={styles.nameOk} disabled={busy} aria-label="ثبت نام">
              {busy ? (
                <span className={styles.siSpin} aria-hidden="true" />
              ) : (
                <Icon name="check" size={18} stroke={2.6} />
              )}
            </button>
          </div>
        </form>
      )}
      {view}
    </div>
  )
}

export function PenIcon() {
  return (
    <Icon name="pen" size={16} />
  )
}
