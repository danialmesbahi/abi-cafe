'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import type { PeerNoteDesk, SentNoteVM } from '@/modules/team/peerNotes'
import { isUrgent, URGENT_LABEL } from '@/modules/team/priority'
import { whenFa } from '@/modules/team/when'
import rows from '../../components/forYou.module.css'
import { faNum, useToast } from '../kit'
import { setPeerNoteActiveAction } from '../tasks/peerActions'
import { TaskComposer } from '../tasks/TaskComposer'
import styles from './notes.module.css'

const PenIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 4h9l3 3v6" />
    <path d="M6 4v16h6" />
    <path d="m14.5 20 .5-2.5 5-5 2 2-5 5-2.5.5Z" />
  </svg>
)

/** Who the note went to, in one short line: up to two names, then a count. */
function toLine(note: SentNoteVM) {
  if (!note.names.length) return `برای ${faNum(note.to)} نفر`
  if (note.names.length <= 2) return `برای ${note.names.join(' و ')}`
  return `برای ${note.names[0]} و ${faNum(note.names.length - 1)} نفر دیگر`
}

/**
 * «یادداشت برای همکار»: the room every member opens from the side panel and the home's «بخش‌ها». Any colleague
 * leaves a note (never a task) for one person, several, everyone, or a group by role and shift window, «فوری» if it
 * cannot wait. Below the pen, the notes this person sent lately, how many have read each, and «پس گرفتن» for a
 * note sent by mistake.
 */
export function NotesRoom({ desk, serverNow }: { desk: PeerNoteDesk; serverNow: number }) {
  const router = useRouter()
  const toast = useToast()
  const [open, setOpen] = useState(false)
  const [version, setVersion] = useState(0)
  const [busy, start] = useTransition()
  const [sent, setSent] = useState(desk.sent)
  const [seenDesk, setSeenDesk] = useState(desk)
  if (seenDesk !== desk) {
    setSeenDesk(desk)
    setSent(desk.sent)
  }
  const live = sent.filter((note) => note.active)

  function takeBack(note: SentNoteVM, active: boolean, offerUndo = true) {
    start(async () => {
      try {
        const result = await setPeerNoteActiveAction(note.id, active)
        if (!result.ok) return toast.fail(result.error)
        setSent((current) => current.map((entry) => entry.id === note.id ? { ...entry, active } : entry))
        toast.say(active ? `«${note.text}» دوباره روی صفحه‌شان نشست.` : `«${note.text}» پس گرفته شد.`,
          !active && offerUndo ? () => takeBack(note, true, false) : undefined)
        router.refresh()
      } catch {
        toast.fail('ارتباط برقرار نشد. دوباره امتحان کن.')
      }
    })
  }

  return (
    <div className={styles.room}>
      <button type="button" className={styles.pen} onClick={() => setOpen(true)} disabled={!desk.people.length}>
        <span className={styles.penMark}><PenIcon /></span>
        <span className={styles.penText}>
          <b>یادداشت تازه بنویس</b>
          <small>{desk.people.length ? 'برای یک نفر، چند نفر، همه یا یک شیفت؛ اگر صبر نمی‌کند، فوری.' : 'همکار فعال دیگری ثبت نشده است.'}</small>
        </span>
      </button>

      <section className={styles.sent} aria-labelledby="peer-sent-title">
        <h2 id="peer-sent-title" className={styles.sentTitle}>
          یادداشت‌هایی که فرستادی
          <span className={rows.count}>{faNum(live.length)}</span>
          <small>{`${faNum(desk.sentDays)} روز اخیر`}</small>
        </h2>
        {sent.length ? (
          <ul className={rows.list}>
            {sent.map((note) => {
              const all = note.to > 0 && note.read >= note.to
              return (
                <li key={note.id} className={rows.item} data-kind="note" data-done={!note.active || undefined}
                  data-urgent={(note.active && isUrgent(note)) || undefined}>
                  <article className={rows.row} aria-labelledby={`peer-sent-${note.id}`}>
                    <span className={rows.noteMark} data-on={all || undefined} aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 4h9l3 3v13H6zM10 11h5m-5 4h5" />
                      </svg>
                    </span>
                    <div className={rows.body}>
                      <h3 className={rows.text} id={`peer-sent-${note.id}`}>
                        {isUrgent(note) && note.active && <span className={rows.urgentChip}>{URGENT_LABEL}</span>}
                        {note.text}
                      </h3>
                      {note.detail && <p className={rows.detail}>{note.detail}</p>}
                      <div className={rows.meta}>
                        {note.active
                          ? <span className={styles.read} data-all={all || undefined}>
                              {all ? 'همه خواندند' : `${faNum(note.read)} از ${faNum(note.to)} خواندند`}
                            </span>
                          : <span>پس گرفته شد</span>}
                        <span>{toLine(note)}</span>
                        <span>{whenFa(note.createdAt, new Date(serverNow))}</span>
                      </div>
                    </div>
                    <button type="button" className={rows.action} data-tone="quiet" disabled={busy}
                      onClick={() => takeBack(note, !note.active)}
                      aria-label={`${note.active ? 'پس گرفتن' : 'دوباره فرستادن'} «${note.text}»`}>
                      {note.active ? 'پس گرفتن' : 'دوباره بفرست'}
                    </button>
                  </article>
                </li>
              )
            })}
          </ul>
        ) : (
          <p className={styles.empty}>هنوز یادداشتی نفرستادی. اولی را با قلم بالا بنویس.</p>
        )}
      </section>

      <TaskComposer key={version} variant="peer" open={open} onClose={() => setOpen(false)}
        others={desk.people} schedule={desk.schedule} asOf={serverNow}
        onCreated={(note) => {
          setOpen(false)
          setVersion((v) => v + 1)
          toast.say(note.people.length === 1 ? 'یادداشت روی صفحه‌اش نشست.' : 'یادداشت روی صفحه‌شان نشست.')
          router.refresh()
        }}
      />
      {toast.view ?? <div className="sr-only" role="status" />}
    </div>
  )
}
