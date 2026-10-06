'use client'

import { useRouter } from 'next/navigation'
import { useRef, useState, useTransition } from 'react'
import { setNameAction } from '../actions'
import { useToast } from '../rooms/kit'
import styles from './counter.module.css'

/** «من»: my name, written by me. A tap on the pen turns it into a field; Enter keeps it. */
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

  return editing ? (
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
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path d="M7 7l10 10M17 7 7 17" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </button>
        <button type="submit" className={styles.nameOk} disabled={busy} aria-label="ثبت نام">
          {busy ? (
            <span className={styles.siSpin} aria-hidden="true" />
          ) : (
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M5 12.5 10 17l9-10" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
      </div>
      {view}
    </form>
  ) : (
    <div className={styles.nameRow}>
      <h1 className={styles.boardTitle}>{shown}</h1>
      <button type="button" className={`btn btn--ghost-light btn--round ${styles.namePen}`} onClick={open} aria-label="نوشتن نام من">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 20h4L19 9l-4-4L4 16z" />
          <path d="M13.5 6.5l4 4" />
        </svg>
      </button>
      {view}
    </div>
  )
}
