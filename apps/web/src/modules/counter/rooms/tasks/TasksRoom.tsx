'use client'

import { useMemo, useState, useTransition } from 'react'
import { NOTE_DETAIL_MAX, NOTE_TEXT_MAX } from '@/modules/team/limits'
import type { MarkVM, NoteVM, PersonVM, TasksBoard } from '@/modules/team/notes'
import { whenFa } from '@/modules/team/when'
import { Avatar } from '../../components/Rail'
import { faNum, useToast } from '../kit'
import kit from '../rooms.module.css'
import { createNoteAction, setNoteActiveAction } from './actions'
import styles from './tasks.module.css'

type Kind = NoteVM['kind']

const TaskIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="4" width="16" height="16" rx="4.5" />
    <path d="m8.5 12 2.4 2.4 4.6-5" />
  </svg>
)
const NoteIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 4h9l3 3v13H6z" />
    <path d="M9 10h6M9 13.5h6M9 17h3.5" />
  </svg>
)

/**
 * «کارها و یادداشت‌ها»: the manager writes one line for everyone or for chosen people, as a
 * task (ticked) or a note (read), once or every day; below, everything that is up, each with
 * its people and what they did: not seen yet, seen at 08:12, done at 09:02.
 */
export function TasksRoom({ board, meId }: { board: TasksBoard; meId: number }) {
  const [notes, setNotes] = useState(board.notes)
  const [marks] = useState(board.marks)
  const [kind, setKind] = useState<Kind>('task')
  const [text, setText] = useState('')
  const [detail, setDetail] = useState('')
  const [moreOpen, setMoreOpen] = useState(false)
  const [everyone, setEveryone] = useState(false)
  const [people, setPeople] = useState<number[]>([])
  const [daily, setDaily] = useState(false)
  const [who, setWho] = useState<number | 'all'>('all')
  const [busy, start] = useTransition()
  const toast = useToast()

  const byId = useMemo(() => new Map(board.people.map((p) => [p.id, p])), [board.people])
  const markOf = useMemo(() => new Map(marks.map((m) => [`${m.note}:${m.person}`, m])), [marks])
  const others = board.people.filter((p) => p.id !== meId)
  const recipients = (n: NoteVM): PersonVM[] => (n.everyone ? board.people.filter((p) => p.id !== n.authorId) : n.people.map((id) => byId.get(id)).filter((p): p is PersonVM => Boolean(p)))
  const shown = who === 'all' ? notes : notes.filter((n) => recipients(n).some((p) => p.id === who))
  const ready = text.trim().length > 0 && (everyone || people.length > 0)

  const togglePerson = (id: number) => {
    setEveryone(false)
    setPeople((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  }

  function send(e: React.FormEvent) {
    e.preventDefault()
    if (!ready || busy) return
    const input = { kind, text: text.trim(), detail: detail.trim(), everyone, people, daily: kind === 'task' && daily }
    start(async () => {
      const r = await createNoteAction(input)
      if (!r.ok) return toast.fail(r.error)
      const me = byId.get(meId)
      setNotes((s) => [{ id: r.id, kind, text: input.text, detail: input.detail, everyone, people: everyone ? [] : people, daily: input.daily, author: me?.name ?? '', authorId: meId, createdAt: r.createdAt }, ...s])
      setText('')
      setDetail('')
      setMoreOpen(false)
      setDaily(false) // the people stay chosen for the next line; «هر روز» never carries over by surprise
      toast.say(kind === 'task' ? 'کار روی صفحه‌شان نشست.' : 'یادداشت روی صفحه‌شان نشست.')
    })
  }

  function remove(n: NoteVM) {
    setNotes((s) => s.filter((x) => x.id !== n.id))
    start(async () => {
      const r = await setNoteActiveAction(n.id, false)
      if (!r.ok) {
        setNotes((s) => [n, ...s].sort((a, b) => b.createdAt.localeCompare(a.createdAt)))
        return toast.fail(r.error)
      }
      toast.say(`«${n.text}» برداشته شد.`, () => {
        setNotes((s) => [n, ...s].sort((a, b) => b.createdAt.localeCompare(a.createdAt)))
        start(async () => void (await setNoteActiveAction(n.id, true)))
      })
    })
  }

  return (
    <div className={styles.room}>
      {/* write */}
      <form className={styles.composer} onSubmit={send} aria-label="نوشتن کار یا یادداشت">
        <div className={styles.kinds} role="radiogroup" aria-label="نوع">
          {(['task', 'note'] as const).map((k) => (
            <button key={k} type="button" role="radio" aria-checked={kind === k} className={styles.kind} data-kind={k} onClick={() => setKind(k)}>
              {k === 'task' ? <TaskIcon /> : <NoteIcon />}
              <span>
                <b>{k === 'task' ? 'کار' : 'یادداشت'}</b>
                <small>{k === 'task' ? 'تیک می‌خورد' : 'خوانده می‌شود'}</small>
              </span>
            </button>
          ))}
        </div>

        <label className={styles.field}>
          <span className="sr-only">{kind === 'task' ? 'کار' : 'یادداشت'}</span>
          <input
            value={text}
            maxLength={NOTE_TEXT_MAX}
            onChange={(e) => setText(e.target.value)}
            placeholder={kind === 'task' ? 'مثلاً: قبل از ۸ دستگاه را روشن و کالیبره کن' : 'مثلاً: از امروز شیر بادام با ۵ هزار تومان اضافه است'}
            enterKeyHint="send"
          />
          {text.length > NOTE_TEXT_MAX - 30 && <small>{faNum(text.length)} / {faNum(NOTE_TEXT_MAX)}</small>}
        </label>
        {moreOpen ? (
          <label className={styles.field}>
            <span className="sr-only">توضیح</span>
            <textarea value={detail} maxLength={NOTE_DETAIL_MAX} rows={3} onChange={(e) => setDetail(e.target.value)} placeholder="توضیح بیشتر (اختیاری)" autoFocus />
          </label>
        ) : (
          <button type="button" className={styles.more} onClick={() => setMoreOpen(true)}>
            + توضیح بیشتر
          </button>
        )}

        <div className={styles.forWho}>
          <p className={styles.label}>برای</p>
          <div className={styles.people} role="group" aria-label="برای چه کسی">
            <button type="button" className={styles.person} aria-pressed={everyone} onClick={() => (setEveryone(!everyone), setPeople([]))}>
              <span className={styles.all} aria-hidden="true">
                همه
              </span>
              همه
            </button>
            {others.map((p) => (
              <button key={p.id} type="button" className={styles.person} aria-pressed={people.includes(p.id)} onClick={() => togglePerson(p.id)}>
                <Avatar me={p} size={28} />
                {p.name}
              </button>
            ))}
          </div>
        </div>

        {kind === 'task' && (
          <div className={styles.repeat} role="radiogroup" aria-label="تکرار">
            <button type="button" role="radio" aria-checked={!daily} onClick={() => setDaily(false)}>
              یک بار
            </button>
            <button type="button" role="radio" aria-checked={daily} onClick={() => setDaily(true)}>
              هر روز
              <small>هر صبح دوباره باز می‌شود</small>
            </button>
          </div>
        )}

        <button type="submit" className={`${kit.btnCream} ${styles.send}`} disabled={!ready || busy}>
          {everyone ? 'بفرست برای همه' : people.length ? `بفرست برای ${people.length === 1 ? byId.get(people[0]!)?.name : `${faNum(people.length)} نفر`}` : 'بفرست'}
        </button>
      </form>

      {/* what is up */}
      <section className={styles.list} aria-labelledby="sent-title">
        <div className={styles.listHead}>
          <h2 id="sent-title" className={styles.listTitle}>
            روی صفحه‌ی افراد
          </h2>
          <span className={styles.count}>{faNum(notes.length)}</span>
        </div>
        {others.length > 0 && notes.length > 0 && (
          <div className={kit.chips} role="group" aria-label="نشان دادن برای">
            <button type="button" className={kit.chip} aria-pressed={who === 'all'} onClick={() => setWho('all')}>
              همه
            </button>
            {others.map((p) => (
              <button key={p.id} type="button" className={kit.chip} aria-pressed={who === p.id} onClick={() => setWho(p.id)}>
                {p.name}
              </button>
            ))}
          </div>
        )}

        {shown.length ? (
          <ul className={styles.cards}>
            {shown.map((n) => {
              const to = recipients(n)
              const states = to.map((p) => ({ p, m: markOf.get(`${n.id}:${p.id}`) as MarkVM | undefined }))
              const done = states.filter((s) => s.m?.doneAt).length
              const seen = states.filter((s) => s.m?.seenAt).length
              const doneWord = n.kind === 'task' ? 'انجام داد' : 'خواند'
              return (
                <li key={n.id} className={styles.card} data-kind={n.kind}>
                  <div className={styles.cardTop}>
                    <span className={styles.cardIcon} aria-hidden="true">
                      {n.kind === 'task' ? <TaskIcon /> : <NoteIcon />}
                    </span>
                    <div className={styles.cardText}>
                      <p className={styles.cardLine}>{n.text}</p>
                      {n.detail && <p className={styles.cardDetail}>{n.detail}</p>}
                      <p className={styles.cardMeta}>
                        {n.kind === 'task' ? 'کار' : 'یادداشت'}
                        {n.daily && <span className={styles.daily}>هر روز</span>}
                        <span>{n.everyone ? 'برای همه' : `برای ${to.map((p) => p.name).join('، ')}`}</span>
                        <span>{whenFa(n.createdAt)}</span>
                        {n.authorId !== meId && n.author && <span>از {n.author}</span>}
                      </p>
                    </div>
                    <button type="button" className={styles.remove} onClick={() => remove(n)} aria-label={`برداشتن «${n.text}»`}>
                      ×
                    </button>
                  </div>

                  <div className={styles.progress} aria-label={`${faNum(done)} از ${faNum(to.length)} ${doneWord}، ${faNum(seen)} دید`}>
                    <span className={styles.bar}>
                      <i style={{ inlineSize: `${to.length ? (done / to.length) * 100 : 0}%` }} />
                    </span>
                    <span>
                      {faNum(done)} از {faNum(to.length)} {doneWord}
                      {n.daily && ' امروز'}
                    </span>
                  </div>

                  <ul className={styles.who}>
                    {states.map(({ p, m }) => {
                      const state = m?.doneAt ? 'done' : m?.seenAt ? 'seen' : 'new'
                      return (
                        <li key={p.id} className={styles.whoRow} data-state={state}>
                          <Avatar me={p} size={28} />
                          <span className={styles.whoName}>{p.name}</span>
                          <span className={styles.state}>{m?.doneAt ? `${doneWord} ${whenFa(m.doneAt)}` : m?.seenAt ? `دید ${whenFa(m.seenAt)}` : 'هنوز ندیده'}</span>
                        </li>
                      )
                    })}
                  </ul>
                </li>
              )
            })}
          </ul>
        ) : (
          <p className={styles.empty}>{notes.length ? 'برای این نفر چیزی روی صفحه نیست.' : 'هنوز کار یا یادداشتی نگذاشته‌ای. بالا بنویس و بفرست؛ همان لحظه روی صفحه‌ی خانه‌شان می‌آید.'}</p>
        )}
      </section>
      {toast.view}
    </div>
  )
}
