'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import type { PeerNoteDesk, SentNoteVM } from '@/modules/team/peerNotes'
import { isUrgent, URGENT_LABEL } from '@/modules/team/priority'
import { whenFa } from '@/modules/team/when'
import { faNum, useToast } from '../rooms/kit'
import { setPeerNoteActiveAction } from '../rooms/tasks/peerActions'
import { TaskComposer } from '../rooms/tasks/TaskComposer'
import styles from './forYou.module.css'

const PenIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
 * «یادداشت برای همکار»: the shared notepad at the foot of «برای تو». Any colleague leaves a note (never a task)
 * for one person, several, everyone, or a group by role and shift window, «فوری» if it cannot wait. Below the
 * pen, the notes this person sent this week, how many have read each, and «پس گرفتن» for a note sent by mistake.
 */
export function PeerNotes({ desk, serverNow }: { desk: PeerNoteDesk; serverNow: number }) {
  const router = useRouter()
  const toast = useToast()
  const [open, setOpen] = useState(false)
  const [version, setVersion] = useState(0)
  const [sentOpen, setSentOpen] = useState(false)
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
    <section className={styles.peer} aria-labelledby="peer-notes">
      <h3 id="peer-notes" className="sr-only">یادداشت برای همکارها</h3>
      <button type="button" className={styles.peerPen} onClick={() => setOpen(true)} disabled={!desk.people.length}>
        <span className={styles.peerPenMark}><PenIcon /></span>
        <span className={styles.peerPenText}>
          <b>یادداشت برای همکار</b>
          <small>{desk.people.length ? 'برای یک نفر، چند نفر یا یک شیفت؛ فوری هم می‌شود.' : 'همکار فعال دیگری ثبت نشده است.'}</small>
        </span>
      </button>

      {sent.length > 0 && (
        <div className={styles.activity}>
          <button type="button" className={styles.doneToggle} aria-expanded={sentOpen}
            aria-controls={sentOpen ? 'peer-sent' : undefined} onClick={() => setSentOpen(!sentOpen)}>
            یادداشت‌هایی که فرستادی <span className={styles.count}>{faNum(live.length)}</span>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          {sentOpen && (
            <ul id="peer-sent" className={styles.list}>
              {sent.map((note) => {
                const all = note.to > 0 && note.read >= note.to
                return (
                  <li key={note.id} className={styles.item} data-kind="note" data-done={!note.active || undefined}
                    data-urgent={(note.active && isUrgent(note)) || undefined}>
                    <article className={styles.row} aria-labelledby={`peer-sent-${note.id}`}>
                      <span className={styles.noteMark} data-on={all || undefined} aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 4h9l3 3v13H6zM10 11h5m-5 4h5" />
                        </svg>
                      </span>
                      <div className={styles.body}>
                        <h4 className={styles.text} id={`peer-sent-${note.id}`}>
                          {isUrgent(note) && note.active && <span className={styles.urgentChip}>{URGENT_LABEL}</span>}
                          {note.text}
                        </h4>
                        {note.detail && <p className={styles.detail}>{note.detail}</p>}
                        <div className={styles.meta}>
                          {note.active
                            ? <span className={styles.peerRead} data-all={all || undefined}>
                                {all ? 'همه خواندند' : `${faNum(note.read)} از ${faNum(note.to)} خواندند`}
                              </span>
                            : <span>پس گرفته شد</span>}
                          <span>{toLine(note)}</span>
                          <span>{whenFa(note.createdAt, new Date(serverNow))}</span>
                        </div>
                      </div>
                      <button type="button" className={styles.action} data-tone="quiet" disabled={busy}
                        onClick={() => takeBack(note, !note.active)}
                        aria-label={`${note.active ? 'پس گرفتن' : 'دوباره فرستادن'} «${note.text}»`}>
                        {note.active ? 'پس گرفتن' : 'دوباره بفرست'}
                      </button>
                    </article>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      )}

      <TaskComposer key={version} variant="peer" open={open} onClose={() => setOpen(false)}
        others={desk.people} schedule={desk.schedule} asOf={serverNow}
        onCreated={(note) => {
          setOpen(false)
          setVersion((v) => v + 1)
          toast.say(note.people.length === 1 ? 'یادداشت روی صفحه‌اش نشست.' : 'یادداشت روی صفحه‌شان نشست.')
          router.refresh()
        }}
      />
      {toast.view}
    </section>
  )
}
