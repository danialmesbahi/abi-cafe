'use client'

import { JOURNAL_LIMITS } from '@abi/contracts/constants'
import Link from 'next/link'
import { useState } from 'react'
import { faNum, formatDate } from '@/lib/persian'
import { Button } from '@/ui/Button'
import { Empty } from '@/ui/Empty'
import { Emblem } from '@/ui/Emblem'
import { Face } from '@/ui/Face'
import { Field, Textarea } from '@/ui/Field'
import { Icon } from '@/ui/Icon'
import type { NoteVM, StoryState } from '../guests'
import { journalCall, warmToken } from '../journalClient'
import { useLife } from './StoryLife'
import s from './guestbook.module.css'

/** A slip to write on: for the book itself, or an answer under someone's note. */
function Slip({ parent, to, onDone }: { parent?: number; to?: string; onDone?: () => void }) {
  const { slug, set, say } = useLife()
  const [text, setText] = useState('')
  const [error, setError] = useState<string>()
  const [busy, setBusy] = useState(false)
  const words = text.trim()

  const send = async () => {
    if (busy) return
    if (words.length < JOURNAL_LIMITS.noteMin) return setError('اول چیزی بنویس.')
    setBusy(true)
    const r = await journalCall<StoryState>('note', { method: 'POST', reason: 'comment', signed: true, body: { slug, body: words, parent } })
    setBusy(false)
    if (r.ok) {
      set(r.data)
      setText('')
      setError(undefined)
      say('رسید. همین که خواندیمش، همه می‌بینندش.')
      onDone?.()
    } else if (r.words) setError(r.words)
  }

  return (
    <form
      className={s.slip}
      onSubmit={(e) => {
        e.preventDefault()
        void send()
      }}
    >
      <Field label={to ? `جواب به ${to}` : 'یادداشت تو'} error={error} count={[text.length, JOURNAL_LIMITS.noteMax]} hint={to ? undefined : 'با اسم کارت آبی‌ات می‌ماند و بعد از خوانده شدن دیده می‌شود.'}>
        {(wire) => (
          <Textarea
            {...wire}
            rows={to ? 2 : 3}
            maxLength={JOURNAL_LIMITS.noteMax}
            value={text}
            autoFocus={Boolean(to)}
            onFocus={warmToken}
            onChange={(e) => (setText(e.target.value), setError(undefined))}
            placeholder={to ? undefined : 'چه چیزی از این نوشته با تو ماند؟'}
          />
        )}
      </Field>
      <div className={s.slipKeys}>
        <Button type="submit" variant="blue" aria-disabled={busy}>
          {busy ? 'می‌فرستیم…' : 'بنویس در دفتر'}
        </Button>
        {onDone && (
          <Button variant="text" onClick={onDone}>
            بی‌خیال
          </Button>
        )}
      </div>
    </form>
  )
}

function Note({ note, mine, waiting, onAnswer, onRemove, children }: { note: NoteVM; mine?: boolean; waiting?: boolean; onAnswer?: () => void; onRemove?: () => void; children?: React.ReactNode }) {
  return (
    <li id={`note-${note.id}`} className={s.note} data-waiting={waiting || undefined} data-cafe={note.byCafe || undefined}>
      {note.byCafe ? (
        <span className={s.seal} aria-hidden="true">
          <Emblem name="cup" size={26} />
        </span>
      ) : (
        <Face name={note.who.name} photo={note.who.face} ink="var(--abi-600)" size={40} />
      )}
      <div className={s.noteBody}>
        <p className={s.noteWho}>
          <strong>{note.who.name}</strong>
          {waiting ? <span>منتظر خواندن</span> : <time dateTime={note.at}>{formatDate(note.at)}</time>}
        </p>
        <p data-selectable>{note.body}</p>
        {(onAnswer || mine) && (
          <p className={s.noteKeys}>
            {onAnswer && (
              <Button variant="text" onClick={onAnswer}>
                جواب بده
              </Button>
            )}
            {mine && (
              <Button variant="text" onClick={onRemove}>
                پس بگیر
              </Button>
            )}
          </p>
        )}
        {children}
      </div>
    </li>
  )
}

/** «دفتر یادبود»: what guests wrote about this story, with the café's answers. Notes come with the page itself, so they are read by search engines and by a phone with no script. */
export function Guestbook({ notes, open }: { notes: NoteVM[]; open: boolean }) {
  const { state, set, say, fail } = useLife()
  const [answering, setAnswering] = useState<number | null>(null)
  const [gone, setGone] = useState<number[]>([])
  const mine = state?.mine ?? []
  const own = new Set(mine.map((n) => n.id))
  const waiting = (parent: number | null) => mine.filter((n) => n.waiting && n.parent === parent)
  const shown = notes.filter((n) => !gone.includes(n.id))
  const total = shown.reduce((a, n) => a + 1 + n.answers.filter((x) => !gone.includes(x.id)).length, 0)

  const remove = async (id: number) => {
    const r = await journalCall('note?id=' + id, { method: 'DELETE', reason: 'comment' })
    if (!r.ok) return void (r.words && fail(r.words))
    setGone((g) => [...g, id])
    if (state) set({ ...state, mine: mine.filter((n) => n.id !== id) })
    say('یادداشتت برداشته شد.')
  }
  const asNote = (n: (typeof mine)[number]): NoteVM => ({ id: n.id, body: n.body, at: n.at, byCafe: false, who: { name: 'تو', face: '' }, answers: [] })
  const waitingRow = (n: (typeof mine)[number]) => <Note key={n.id} note={asNote(n)} waiting mine onRemove={() => void remove(n.id)} />

  if (!open && !shown.length) return null
  return (
    <section className={s.book} aria-labelledby="notes-title">
      <h2 id="notes-title" className={`display ${s.bookTitle}`}>
        دفتر یادبود
        {total > 0 && <span className={s.total}>{faNum(total)} یادداشت</span>}
      </h2>
      {open ? <Slip /> : <p className={s.shut}>دفتر این نوشته بسته است و یادداشت تازه نمی‌گیرد.</p>}
      {shown.length + waiting(null).length > 0 ? (
        <ul className={s.notes}>
          {waiting(null).map(waitingRow)}
          {shown.map((n) => (
            <Note key={n.id} note={n} mine={own.has(n.id)} onRemove={() => void remove(n.id)} onAnswer={open ? () => setAnswering(answering === n.id ? null : n.id) : undefined}>
              {answering === n.id && <Slip parent={n.id} to={n.who.name} onDone={() => setAnswering(null)} />}
              {n.answers.length + waiting(n.id).length > 0 && (
                <ul className={s.answers}>
                  {n.answers
                    .filter((a) => !gone.includes(a.id))
                    .map((a) => (
                      <Note key={a.id} note={a} mine={own.has(a.id)} onRemove={() => void remove(a.id)} />
                    ))}
                  {waiting(n.id).map(waitingRow)}
                </ul>
              )}
            </Note>
          ))}
        </ul>
      ) : (
        <Empty line>هنوز کسی چیزی ننوشته. صفحه اول این دفتر مال توست.</Empty>
      )}
      <p className={s.voice}>
        <Icon name="mic" size={20} />
        <span>
          نوشتن سخت است؟ <Link href="/voices/record">صدایت را برای کافه بگذار</Link>
        </span>
      </p>
    </section>
  )
}
