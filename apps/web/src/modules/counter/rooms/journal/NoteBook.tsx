'use client'

import { JOURNAL_LIMITS } from '@abi/contracts/constants'
import { useRouter } from 'next/navigation'
import { useEffect, useState, useTransition } from 'react'
import { faNum, formatDate } from '@/lib/persian'
import { Button } from '@/ui/Button'
import { Empty } from '@/ui/Empty'
import { Emblem } from '@/ui/Emblem'
import { Face } from '@/ui/Face'
import { Field, Textarea } from '@/ui/Field'
import { Segment, Segmented } from '@/ui/Segmented'
import { useToast } from '@/ui/Toast'
import { answerNoteAction, decideNoteAction, deleteNoteAction } from './actions'
import type { BookNote, NoteStatus } from './data'
import s from './book.module.css'

const PAGES: { v: NoteStatus; label: string; empty: string }[] = [
  { v: 'pending', label: 'نخوانده', empty: 'همه یادداشت‌ها خوانده شده‌اند.' },
  { v: 'approved', label: 'در دفتر', empty: 'هنوز یادداشتی در دفتر نیست.' },
  { v: 'rejected', label: 'کنار', empty: 'چیزی کنار گذاشته نشده.' },
]
const SAID: Record<NoteStatus, string> = { approved: 'رفت توی دفتر؛ روی سایت است.', rejected: 'کنار گذاشته شد. کسی نمی‌بیندش.', pending: 'برگشت به نخوانده‌ها.' }

/** «دفتر یادبود» at the counter: the book itself, lying open; every guest's note is read here before anyone else sees it. */
export function NoteBook({ notes }: { notes: BookNote[] }) {
  const router = useRouter()
  const [list, setList] = useState(notes)
  useEffect(() => setList(notes), [notes])
  const [page, setPage] = useState<NoteStatus>(notes.some((n) => n.status === 'pending') || !notes.length ? 'pending' : 'approved')
  const [answering, setAnswering] = useState<number | null>(null)
  const [words, setWords] = useState('')
  const [sure, setSure] = useState<number | null>(null)
  const [busy, start] = useTransition()
  const { say, fail, view } = useToast()
  const count = (v: NoteStatus) => list.filter((n) => n.status === v).length
  const shown = list.filter((n) => n.status === page)

  const decide = (n: BookNote, status: NoteStatus, undo = true) => {
    const was = n.status
    setList((l) => l.map((x) => (x.id === n.id ? { ...x, status } : x)))
    start(async () => {
      const r = await decideNoteAction(n.id, status)
      if (!r.ok) {
        setList((l) => l.map((x) => (x.id === n.id ? { ...x, status: was } : x)))
        return fail(r.error)
      }
      say(SAID[status], undo ? () => decide({ ...n, status }, was, false) : undefined)
      router.refresh()
    })
  }
  const answer = (n: BookNote) =>
    start(async () => {
      const r = await answerNoteAction(n.id, words)
      if (!r.ok) return fail(r.error)
      setAnswering(null)
      setWords('')
      say('جواب کافه زیرش نشست.')
      router.refresh()
    })

  return (
    <>
      <Segmented label="یادداشت‌ها" look="track" className={s.pages}>
        {PAGES.map((p) => (
          <Segment key={p.v} on={page === p.v} count={faNum(count(p.v))} alert={p.v === 'pending' && count('pending') > 0} onClick={() => setPage(p.v)}>
            {p.label}
          </Segment>
        ))}
      </Segmented>
      {shown.length === 0 ? (
        <Empty surface="staff">{PAGES.find((p) => p.v === page)!.empty}</Empty>
      ) : (
        <ul className={s.book}>
          {shown.map((n) => (
            <li key={n.id} className={s.entry}>
              <p className={s.who}>
                {n.byCafe ? (
                  <span className={s.seal} aria-hidden="true">
                    <Emblem name="cup" size={24} />
                  </span>
                ) : (
                  <Face name={n.who.name} photo={n.who.face} ink="var(--abi-600)" size={38} />
                )}
                <span>
                  <b>{n.who.name}</b>
                  <small>
                    {n.story && (
                      <a href={`/journal/${n.story.slug}#note-${n.id}`} target="_blank" rel="noreferrer">
                        {n.story.title}
                      </a>
                    )}
                    <time dateTime={n.at}>{formatDate(n.at)}</time>
                    {n.readBy && !n.byCafe && <span>خوانده شده توسط {n.readBy}</span>}
                  </small>
                </span>
              </p>
              {n.to && (
                <p className={s.to}>
                  در جواب {n.to.name}: {n.to.body}
                </p>
              )}
              <p className={s.body}>{n.body}</p>
              {answering === n.id ? (
                <form
                  className={s.answer}
                  onSubmit={(e) => {
                    e.preventDefault()
                    answer(n)
                  }}
                >
                  <Field surface="staff" label="جواب کافه آبی" count={[words.length, JOURNAL_LIMITS.noteMax]} hint={n.status === 'approved' ? undefined : 'یادداشت مهمان هم با این جواب در دفتر می‌نشیند.'}>
                    {(wire) => <Textarea surface="staff" {...wire} autoFocus rows={2} maxLength={JOURNAL_LIMITS.noteMax} value={words} onChange={(e) => setWords(e.target.value)} />}
                  </Field>
                  <span className={s.keys}>
                    <Button surface="staff" variant="navy" type="submit" disabled={busy || words.trim().length < JOURNAL_LIMITS.noteMin}>
                      بنویس زیرش
                    </Button>
                    <Button surface="staff" variant="ghost" onClick={() => setAnswering(null)}>
                      بی‌خیال
                    </Button>
                  </span>
                </form>
              ) : (
                <p className={s.keys}>
                  {n.status !== 'approved' && (
                    <Button surface="staff" variant="navy" onClick={() => decide(n, 'approved')}>
                      بگذار در دفتر
                    </Button>
                  )}
                  {!n.byCafe && n.status !== 'rejected' && (
                    <Button surface="staff" variant="ghost" onClick={() => (setAnswering(n.id), setWords(''))}>
                      جواب بده
                    </Button>
                  )}
                  {n.status !== 'rejected' && (
                    <Button surface="staff" variant="ghost" onClick={() => decide(n, 'rejected')}>
                      کنار بگذار
                    </Button>
                  )}
                  {n.status === 'rejected' && (
                    <Button
                      surface="staff"
                      variant="textDanger"
                      onClick={() =>
                        sure !== n.id
                          ? setSure(n.id)
                          : start(async () => {
                              const r = await deleteNoteAction(n.id)
                              if (!r.ok) return fail(r.error)
                              setList((l) => l.filter((x) => x.id !== n.id))
                              say('پاک شد.')
                            })
                      }
                    >
                      {sure === n.id ? 'بله، برای همیشه پاک شود' : 'پاک کن'}
                    </Button>
                  )}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
      {view}
    </>
  )
}
