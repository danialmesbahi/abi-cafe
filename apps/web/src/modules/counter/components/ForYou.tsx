'use client'

import { useEffect, useState, useTransition } from 'react'
import type { ForMeItem } from '@/modules/team/notes'
import { whenFa } from '@/modules/team/when'
import { faNum, useToast } from '../rooms/kit'
import { markNoteAction, seenNotesAction } from '../rooms/tasks/actions'
import styles from './forYou.module.css'

/**
 * «برای تو»: on the home page, what the manager left for this person. A task is ticked here,
 * a note is answered with «خواندم»; opening the page already tells the manager «دید».
 * Done things fold into one line at the bottom (a daily task comes back tomorrow morning).
 */
export function ForYou({ items: first }: { items: ForMeItem[] }) {
  const [items, setItems] = useState(first)
  const [showDone, setShowDone] = useState(false)
  const [, start] = useTransition()
  const toast = useToast()

  // the page showed them: «دید» for the manager, once
  useEffect(() => {
    const unseen = first.filter((i) => !i.seenAt).map((i) => i.id)
    if (unseen.length) void seenNotesAction(unseen)
  }, [first])

  if (!items.length) return null
  const open = items.filter((i) => !i.doneAt)
  const done = items.filter((i) => i.doneAt)

  function mark(item: ForMeItem, isDone: boolean) {
    const set = (doneAt: string | null) => setItems((s) => s.map((i) => (i.id === item.id ? { ...i, doneAt } : i)))
    set(isDone ? new Date().toISOString() : null)
    if (isDone && navigator.vibrate) navigator.vibrate(12)
    start(async () => {
      const r = await markNoteAction(item.id, isDone)
      if (!r.ok) {
        set(item.doneAt)
        return toast.fail(r.error)
      }
      if (isDone)
        toast.say(item.kind === 'task' ? 'انجام شد؛ مدیر هم می‌بیند.' : 'خوانده شد.', () => {
          set(null)
          start(async () => void (await markNoteAction(item.id, false)))
        })
    })
  }

  return (
    <section className={styles.box} aria-labelledby="for-you">
      <div className={styles.head}>
        <h2 id="for-you" className={styles.title}>
          برای تو
        </h2>
        {open.length > 0 ? <span className={styles.count}>{faNum(open.length)}</span> : <span className={styles.clear}>همه انجام شد</span>}
      </div>

      {open.length > 0 && (
        <ul className={styles.list}>
          {open.map((i) => (
            <li key={i.id} className={styles.item} data-kind={i.kind}>
              {i.kind === 'task' ? (
                <button type="button" className={styles.task} onClick={() => mark(i, true)} aria-label={`انجام شد: ${i.text}`}>
                  <span className={styles.tick} aria-hidden="true" />
                  <Body item={i} />
                </button>
              ) : (
                <div className={styles.note}>
                  <span className={styles.noteMark} aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 4h9l3 3v13H6z" />
                      <path d="M9 10h6M9 13.5h6M9 17h3.5" />
                    </svg>
                  </span>
                  <Body item={i} />
                  <button type="button" className={styles.read} onClick={() => mark(i, true)}>
                    خواندم
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      {done.length > 0 && (
        <>
          <button type="button" className={styles.doneToggle} aria-expanded={showDone} onClick={() => setShowDone(!showDone)}>
            {faNum(done.length)} انجام‌شده‌ی امروز
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          {showDone && (
            <ul className={styles.list}>
              {done.map((i) => (
                <li key={i.id} className={styles.item} data-done>
                  <button type="button" className={styles.task} onClick={() => mark(i, false)} aria-label={`برگرداندن: ${i.text}`}>
                    <span className={styles.tick} data-on aria-hidden="true" />
                    <Body item={i} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
      {toast.view}
    </section>
  )
}

function Body({ item }: { item: ForMeItem }) {
  return (
    <span className={styles.body}>
      <span className={styles.text}>{item.text}</span>
      {item.detail && <span className={styles.detail}>{item.detail}</span>}
      <small className={styles.meta}>
        {[item.author && `از ${item.author}`, item.daily && 'هر روز', whenFa(item.createdAt)].filter(Boolean).join(' • ')}
      </small>
    </span>
  )
}
