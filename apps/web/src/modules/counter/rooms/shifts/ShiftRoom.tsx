'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import { SHIFT_REASON_MAX, SHIFT_SEGMENTS_MAX, type Absence, type ShiftBoard, type ShiftResult } from '@/modules/shifts/contract'
import { moveDay, overlaps, shiftSegments, tehranMinute, validDay, validMinute } from '@/modules/shifts/time'
import counter from '../../components/counter.module.css'
import kit from '../rooms.module.css'
import { Sheet, useToast } from '../kit'
import { deleteAbsenceAction, deleteShiftAction, saveAbsenceAction, saveShiftAction } from './actions'
import { Timeline } from './Timeline'
import { WeekBook, shortDate } from './WeekBook'
import { absenceDraft, copyDraft, dateLabel, dayWindow, duration, offset, removeDraftPart, replacePart, shiftDraft, splitSegment, spanDuration,
  spanLabel, stamp, type Draft, type Kind } from './timelineLogic'
import styles from './shifts.module.css'

type Props = { board: ShiftBoard; day: string; today: string; person: ShiftBoard['people'][number]; readOnly: boolean }
type Change = { draft: Draft; remove?: boolean }
const newPart = (kind: Kind, start: string): Draft => ({
  kind, segments: [{ start, end: stamp(start.slice(0, 10), offset(start.slice(0, 10), start) + 60) }], reason: '',
})

export function ShiftRoom({ board, day: anchor, today, person: initialPerson, readOnly }: Props) {
  const router = useRouter()
  const toast = useToast()
  const [personId, setPersonId] = useState(initialPerson.id)
  const person = board.people.find(p => p.id === personId) ?? initialPerson
  const [requests, setRequests] = useState(false)
  const [calendar, setCalendar] = useState(false)
  const [jumpDate, setJumpDate] = useState(anchor)
  const [ready, setReady] = useState(false)
  const roster = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    setReady(true)
    if (roster.current && window.matchMedia('(min-width: 701px)').matches) roster.current.open = true
  }, [])
  const [expanded, setExpanded] = useState<string | null>(null)
  const day = expanded ?? anchor
  const [selected, setSelected] = useState(0)
  const [tool, setTool] = useState<'split' | 'copy' | 'copyPart' | 'reselect' | null>(null)
  const [target, setTarget] = useState('')
  const [copiedDay, setCopiedDay] = useState('')
  const [draft, setDraft] = useState<Draft | null>(null)
  const [conflicts, setConflicts] = useState<Absence[]>([])
  const [decision, setDecision] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const lock = useRef(false)
  const own = person.id === board.meId
  const manage = !readOnly && board.canManage
  const days = dayWindow(day)
  const personShifts = board.shifts.filter(s => s.personId === person.id)
  const personAbsences = board.absences.filter(a => a.personId === person.id && overlaps(a, days))
  const parts = personShifts.flatMap(s => s.segments.map((span, index) => ({ span, draft: shiftDraft(s), index })))
    .filter(p => overlaps(p.span, days)).sort((a, b) => a.span.start.localeCompare(b.span.start))
  const daily = (d: string) => board.minutes.find(m => m.personId === person.id && m.day === d)?.minutes ?? 0
  const href = (d: string, period = board.period, id = person.id) =>
    '/counter/shifts?day=' + d + '&period=' + period + '&person=' + id
  const step = board.period === 'week' ? 7 : 1
  function choosePerson(id: number) {
    setPersonId(id)
    const url = new URL(window.location.href)
    if (url.searchParams.get('person') !== String(id)) {
      url.searchParams.set('person', String(id))
      router.replace(url.pathname + url.search, { scroll: false })
    }
  }
  function edit(d: Draft | null) {
    if (lock.current) return
    setDraft(d); setError(''); setConflicts([]); setDecision('')
  }
  function open(d: Draft, index = 0) {
    if (d.personId && d.personId !== person.id) choosePerson(d.personId)
    setSelected(index); setTool(null); setTarget(''); edit(d)
  }
  function eligible(a: Absence) { return own && !readOnly && !a.rejection && a.start > tehranMinute(new Date()) }
  const held = draft?.source ?? draft?.copy?.from
  const latest = held && (draft?.kind === 'shift' ? board.shifts : board.absences).find(row => row.id === held.id)
  const outdated = held && latest?.revision !== held.revision
  const inspecting = readOnly || (draft?.kind === 'shift' ? !manage : !!draft?.source && !eligible(draft.source as Absence))
  const currentPart = draft?.segments[selected] ?? draft?.segments[0]

  let copyIssue = ''
  if (draft?.copy) {
    try {
      if (shiftSegments(draft.segments)[0].start.slice(0, 10) !== draft.copy.day)
        copyIssue = 'آغاز شیفت کپی باید در روز مقصد باشد.'
    } catch (err) { copyIssue = err instanceof Error ? err.message : 'ساعت پاره‌ها را بررسی کن.' }
  }

  function replaceWithLatest() {
    if (!draft || !latest) return
    if (!('segments' in latest)) return open(absenceDraft(latest))
    if ((draft.copy || tool === 'copy' || tool === 'copyPart') && latest.personId !== draft.personId) {
      setError('همکار شیفت مبدأ عوض شده است. برای انتخاب دوباره، کپی را لغو کن.')
      return
    }
    const fresh = shiftDraft(latest)
    if (!draft.copy) {
      if (tool === 'copy' || tool === 'copyPart') {
        const index = latest.segments.findIndex(s => s.start === currentPart?.start && s.end === currentPart?.end)
        edit(fresh)
        setSelected(Math.max(0, index))
        if (tool === 'copyPart' && index < 0) {
          setError('پاره مبدأ تغییر کرده است. پاره را دوباره انتخاب کن.')
          setTool('reselect')
        }
        return
      }
      return open(fresh)
    }
    const { day, selection } = draft.copy
    if (!selection) return open(copyDraft(fresh, day))
    // Parts have no stable ID. Reuse only exact matches, never a new neighbour at the old index.
    const matches = latest.segments.filter(s => selection.some(p => p.start === s.start && p.end === s.end))
    if (matches.length && matches.length === selection.length) return open(copyDraft(fresh, day, matches))
    setTool('reselect')
    setError('پاره مبدأ تغییر کرده است. پاره را دوباره انتخاب کن.')
  }

  async function apply(change: Change, confirm = false) {
    if (lock.current || readOnly) return
    const { draft: d, remove } = change
    const old = d.source
    const owner = d.personId ?? old?.personId ?? person.id
    lock.current = true; setBusy(true); setCopiedDay(''); setError('')
    try {
      let result: ShiftResult
      if (remove && old) {
        result = d.kind === 'shift' ? await deleteShiftAction(old) : await deleteAbsenceAction(old)
      } else if (d.kind === 'shift') {
        result = await saveShiftAction({ personId: owner, segments: d.segments, existing: old, copyFrom: d.copy && { id: d.copy.from.id, revision: d.copy.from.revision },
          ...(confirm ? { reject: { absences: conflicts.map(({ id, revision }) => ({ id, revision })), reason: decision } } : {}) })
      } else result = await saveAbsenceAction({ ...d.segments[0], reason: d.reason, existing: old })
      if (!result.ok) {
        setPersonId(owner); setTool(null); setSelected(i => Math.min(i, d.segments.length - 1)); setDraft(d); setError(result.error); setConflicts(result.conflicts ?? []); setDecision('')
        router.refresh()
        return
      }
      const prior = old && ('segments' in old ? shiftDraft(old) : absenceDraft(old))
      let undo: Change
      if (remove && prior) undo = { draft: { ...prior, source: undefined } }
      else {
        const version = { id: result.id, personId: owner, revision: (old?.revision ?? 0) + 1 }
        const saved = d.kind === 'shift' ? { ...version, segments: d.segments }
          : { ...version, ...d.segments[0], reason: d.reason, rejection: null }
        undo = { draft: { ...(prior ?? d), personId: owner, copy: undefined, source: saved }, remove: !old }
      }
      if (d.copy && !remove) setCopiedDay(d.copy.day)
      setDraft(null); setTool(null); setConflicts([]); setDecision('')
      toast.say(confirm ? 'شیفت ثبت شد. دلیل رد در سابقه عدم حضور ثبت شد.' : remove ? 'بازه حذف شد.' : 'بازه ثبت شد.', () => void apply(undo))
    } catch {
      setPersonId(owner); setDraft(d); setError('پاسخ ثبت نرسید. برنامه را تازه کن و وضعیت را بررسی کن.'); router.refresh()
    } finally { lock.current = false; setBusy(false) }
  }
  function drop(d: Draft) {
    if (d.kind === 'absence' && !d.reason) open(d)
    else void apply({ draft: d })
  }
  const visibleAbsences = personAbsences.filter(a => !a.rejection)
  const absenceParts = visibleAbsences.map(a => ({ draft: absenceDraft(a), index: 0, locked: !eligible(a) }))
  const dayName = dateLabel(day)
  const picker = board.canManage ? <aside className={styles.people} aria-label="انتخاب همکار">
      <details ref={roster}><summary>انتخاب همکار <b>{person.name}</b></summary>
      <div>{board.people.map(p => <button key={p.id} className={counter.cBtn} onClick={() => {
          choosePerson(p.id)
          if (roster.current && window.matchMedia('(max-width: 700px)').matches) roster.current.open = false
        }}
        aria-pressed={p.id === person.id ? 'true' : undefined}>{p.name}<small>{duration(board.minutes.filter(m => m.personId === p.id).reduce((sum, m) => sum + m.minutes, 0))}</small></button>)}</div></details>
    </aside> : null
  const detail = <>
      <section className={styles.card} aria-label={'برنامه ' + person.name}>
        <div className={styles.heading}><div><small>برنامه {person.name}</small><h2>{dayName}</h2></div>
          <div className={styles.total}><small>جمع کار روز</small><strong>{duration(daily(day))}</strong></div></div>
        {readOnly && <p role="status">موتورخانه برنامه را فقط خواندنی کرده است.</p>}
        {!readOnly && <p className={styles.hint}>{manage ? 'برای تنظیم شیفت روی پاره بزن یا روی خط شیفت بکش.' : 'برای دیدن ساعت روی پاره بزن. برای ثبت عدم حضور روی خط عدم حضور بکش.'}</p>}
        <Timeline day={day} kind="shift" name={board.canManage && board.period === 'week' ? person.name : undefined} parts={parts} editable={manage && !busy} onDrop={drop} onEdit={open} />
        {board.period === 'week' && board.canManage && <div className={styles.teamLanes}>
          {board.people.filter(p => p.id !== person.id).map(p => {
            const other = board.shifts.filter(sh => sh.personId === p.id).flatMap(sh => sh.segments.map((span, index) =>
              ({span, draft:shiftDraft(sh), index}))).filter(part => overlaps(part.span, days)).sort((a,b) => a.span.start.localeCompare(b.span.start))
            return <Timeline key={p.id} day={day} kind="shift" name={p.name} parts={other} editable={manage && !busy}
              onDrop={d => drop({...d, personId:p.id})} onEdit={open} />
          })}
        </div>}
        {(own || absenceParts.length > 0) && <Timeline day={day} kind="absence" parts={absenceParts}
          editable={own && !readOnly && !busy} onDrop={drop} onEdit={open} />}
        <div className={styles.tools}>
          {manage && <button className={counter.cBtn} onClick={() => open(newPart('shift', stamp(day, 480)))}>افزودن شیفت</button>}
          {own && !readOnly && <button className={counter.cBtn} onClick={() => open(newPart('absence', stamp(day, 480)))}>ثبت عدم حضور</button>}
        </div>
        {busy && <p role="status">در حال ثبت…</p>}
        {copiedDay && <Link className={counter.cBtn} href={href(copiedDay)}>دیدن روز مقصد</Link>}
      </section>
      <section className={styles.card} aria-label="عدم حضورها"><h3>عدم حضور {person.name}</h3>
        {!personAbsences.length && <p className={styles.hint}>عدم حضوری برای این روز ثبت نشده است.</p>}
        {personAbsences.map(a => <article key={a.id} className={styles.note}>
          <b>{spanLabel(a)}</b><small>{a.rejection ? 'رد شده' : 'در انتظار بررسی'}</small><p>{a.reason}</p>
          {a.rejection && <p>دلیل رد • {a.rejection.reason} ({a.rejection.byName})</p>}
          {eligible(a) && <button className={counter.cBtn} onClick={() => open(absenceDraft(a))}>ویرایش عدم حضور</button>}
          {manage && !a.rejection && personShifts.filter(s => s.segments.some(part => overlaps(part, a))).map(s =>
            <button className={counter.cBtn} key={s.id} onClick={() => void apply({ draft: shiftDraft(s) })}>بررسی تعارض شیفت {spanLabel(s.segments[0])}</button>)}
        </article>)}
      </section>
  </>
  return <div className={styles.room} data-shift-room aria-busy={!ready || busy} inert={!ready}>
    {board.period === 'day' && picker}
    <section className={styles.book} aria-label="دفتر برنامه">
      <nav className={styles.tools} aria-label="بازه نمایش">
        {board.period === 'day' ? <Link className={counter.cBtn} href={href(anchor, 'week')} scroll={false}>هفته</Link> : <button className={styles.dateKey} aria-label="انتخاب تاریخ" onClick={() => setCalendar(true)}>
          {shortDate(board.days[0])} تا {shortDate(board.days[6])} <span aria-hidden="true">⌄</span></button>}
        <div><Link className={counter.cBtn} href={href(moveDay(anchor, -step))} scroll={false} aria-label="دوره قبل">›</Link>
          <Link className={counter.cBtn} href={href(today)} scroll={false}>{board.period === 'week' ? 'این هفته' : 'امروز'}</Link>
          <Link className={counter.cBtn} href={href(moveDay(anchor, step))} scroll={false} aria-label="دوره بعد">‹</Link></div>
      </nav>
      {board.period === 'week' ? <WeekBook board={board} today={today} person={person} selected={expanded}
        picker={picker && <div className={styles.weekPicker}>{picker}</div>} choose={choosePerson} requests={() => setRequests(true)}
        select={(d,id) => {
          if (lock.current) return
          setExpanded(d === expanded && id === person.id ? null : d)
          choosePerson(id); setCopiedDay('')
        }}>{detail}</WeekBook> : detail}

    </section>
    {toast.view}
    <Sheet open={calendar} onClose={() => setCalendar(false)} title="انتخاب تاریخ" tone="night">
      <form className={kit.night} onSubmit={e => { e.preventDefault(); if (validDay(jumpDate)) { setCalendar(false); router.push(href(jumpDate, 'week')) } }}>
        <label className={kit.field}>یکی از روزهای هفته<input className={kit.input} type="date" required value={jumpDate} onChange={e => setJumpDate(e.target.value)} /></label>
        {validDay(jumpDate) && <p>{dateLabel(jumpDate)}</p>}<button className={kit.btnCream}>باز کردن هفته</button>
      </form>
    </Sheet>
    <Sheet open={requests} onClose={() => setRequests(false)} title={board.canManage ? 'درخواست‌های تیم' : 'درخواست‌های من'} tone="night">
      {!board.absences.length && <p>برای این هفته درخواستی ثبت نشده است.</p>}
      {board.absences.map(a => <article className={styles.note} key={a.id}>
        <b>{board.people.find(p => p.id === a.personId)?.name} • {dateLabel(a.start.slice(0,10))}</b>
        <p>{spanLabel(a)} • {a.reason}</p>
        <p>{a.rejection ? 'رد شده • ' + a.rejection.reason + ' • ' + a.rejection.byName : 'در انتظار بررسی'}</p>
        <button className={counter.cBtn} onClick={() => {
          setRequests(false); choosePerson(a.personId)
          const affected = board.days.find(d => overlaps(a, dayWindow(d)))
          if (affected) setExpanded(affected)
        }}>دیدن در برنامه</button>
      </article>)}
    </Sheet>
    <Sheet open={!!draft} title={draft?.kind === 'absence' ? 'عدم حضور' : draft?.copy ? 'کپی شیفت' : inspecting ? 'ساعت شیفت' : 'تنظیم شیفت'} tone="night" onClose={() => edit(null)}>
      {draft && inspecting && currentPart && <div className={styles.note}>
        <b>{spanLabel(currentPart)}</b><p>{duration(spanDuration(currentPart))}</p><p>{draft.reason}</p>
        {draft.source && 'rejection' in draft.source && draft.source.rejection && <p>دلیل رد • {draft.source.rejection.reason}</p>}
      </div>}
      {draft && !inspecting && <form className={styles.editor + ' ' + kit.night} onSubmit={e => { e.preventDefault(); if (!tool && !outdated && !copyIssue) void apply({ draft }, conflicts.length > 0) }}>
        <p>{person.name} • {draft.copy ? dateLabel(draft.copy.day) : dayName} • وقت تهران</p>
        <fieldset disabled={busy}>
          {tool !== 'reselect' && draft.segments.length > 1 && <div className={styles.tools} aria-label="انتخاب پاره">
            {draft.segments.map((_, i) => <button className={counter.cBtn} key={i} type="button" aria-pressed={selected === i}
              onClick={() => { setSelected(i); setTool(null) }}>پاره {toFaDigits(i + 1)}</button>)}</div>}
          {tool !== 'reselect' && currentPart && <div className={styles.segment}>
            {(['start', 'end'] as const).map(key => <label className={kit.field} key={key}>{key === 'start' ? 'آغاز' : 'پایان'}
              <input className={kit.input} type="datetime-local" required step="60" dir="ltr" value={currentPart[key]}
                onChange={e => edit(replacePart(draft, selected, { ...currentPart, [key]: e.target.value }))} />
              {validMinute(currentPart[key]) && <small aria-hidden="true">{dateLabel(currentPart[key].slice(0, 10))}</small>}</label>)}
            {draft.segments.length > 1 && <button className={counter.cBtn} type="button" onClick={() => {
              setSelected(0); setTool(null); edit(removeDraftPart(draft, selected))
            }}>حذف این پاره</button>}
          </div>}
          {draft.kind === 'shift' && !tool && currentPart && <div className={styles.tools}>
            {draft.segments.length < SHIFT_SEGMENTS_MAX && <>
              <button className={counter.cBtn} type="button" onClick={() => {
                const end = draft.segments.at(-1)!.end
                if (validMinute(end)) { setSelected(draft.segments.length); edit({ ...draft, segments: [...draft.segments, newPart('shift', end).segments[0]] }) }
              }}>افزودن پاره</button>
              <button className={counter.cBtn} type="button" disabled={!validMinute(currentPart.start) || !validMinute(currentPart.end) || spanDuration(currentPart) < 2}
                onClick={() => {
                  const base = currentPart.start.slice(0, 10)
                  setTarget(stamp(base, Math.floor((offset(base, currentPart.start) + offset(base, currentPart.end)) / 2)))
                  setTool('split')
                }}>تقسیم پاره</button>
            </>}
            {draft.source && <button className={counter.cBtn} type="button" onClick={() => {
              setTarget(moveDay(day, 1)); setTool('copy')
            }}>کپی شیفت به روز دیگر</button>}
            {draft.source && draft.segments.length > 1 && <button className={counter.cBtn} type="button" onClick={() => {
              setTarget(moveDay(day, 1)); setTool('copyPart')
            }}>کپی همین پاره به روز دیگر</button>}
          </div>}
          {tool && tool !== 'reselect' && <div className={styles.segment}>
            <label>{tool === 'split' ? 'زمان تقسیم' : 'روز مقصد'}
              <input className={kit.input} type={tool === 'split' ? 'datetime-local' : 'date'} dir="ltr" value={target} onChange={e => setTarget(e.target.value)} />
              {validDay(target.slice(0, 10)) && <small aria-hidden="true">{dateLabel(target.slice(0, 10))}</small>}
            </label>
            <div className={styles.tools}><button className={counter.cBtn} type="button" onClick={() => {
              try {
                if (tool === 'split') {
                  edit(splitSegment(draft, selected, target)); setSelected(selected + 1)
                } else {
                  if (!validDay(target) || !draft.segments.every(s => validMinute(s.start) && validMinute(s.end)))
                    throw Error('روز مقصد و ساعت پاره‌ها را بررسی کن.')
                  const parts = tool === 'copyPart' && currentPart ? [currentPart] : draft.segments
                  if (target === parts[0].start.slice(0, 10)) throw Error('روز دیگری را انتخاب کن.')
                  edit(copyDraft(draft, target, parts)); setSelected(0)
                }
                setTool(null)
              } catch (err) { setError(err instanceof Error ? err.message : 'بازه را بررسی کن.') }
            }}>{tool === 'split' ? 'تقسیم در این ساعت' : 'آماده کردن کپی'}</button>
            <button className={counter.cBtn} type="button" onClick={() => setTool(null)}>انصراف</button></div>
          </div>}
          {draft.kind === 'absence' && <label>دلیل عدم حضور<textarea className={kit.textarea} required maxLength={SHIFT_REASON_MAX} value={draft.reason}
            onChange={e => edit({ ...draft, reason: e.target.value })} /></label>}
          {(error || copyIssue) && <p role="alert">{error || copyIssue}</p>}
          {outdated && latest && tool !== 'reselect' && <button className={counter.cBtn} type="button" onClick={replaceWithLatest}>
            جایگزینی پیش‌نویس با نسخه تازه</button>}
          {tool === 'reselect' && latest && 'segments' in latest && <div className={styles.tools}>
            {latest.segments.map((part, i) => <button key={part.start} className={counter.cBtn} type="button" onClick={() => {
              if (draft.copy) open(copyDraft(shiftDraft(latest), draft.copy.day, [part]))
              else { edit(shiftDraft(latest)); setSelected(i); setTool('copyPart') }
            }}>انتخاب پاره {toFaDigits(i + 1)} • {spanLabel(part)}</button>)}
          </div>}
          {conflicts.length > 0 && <section className={styles.note}><h3>عدم حضورهای هم‌زمان</h3>
            {conflicts.map(a => <p key={a.id}>{spanLabel(a)} • {a.reason}</p>)}
            <label>دلیل رد عدم حضور<textarea className={kit.textarea} required maxLength={SHIFT_REASON_MAX} value={decision} onChange={e => setDecision(e.target.value)} /></label>
          </section>}
          <div className={styles.tools}>
            <button className={kit.btnCream} disabled={!!outdated || readOnly || !!tool || !!copyIssue} type="submit">{conflicts.length ? 'رد عدم حضور و ثبت شیفت' : draft.copy ? 'ثبت کپی شیفت' : 'ثبت بازه'}</button>
            <button className={counter.cBtn} type="button" onClick={() => edit(null)}>لغو</button>
            {draft.source && !outdated && !tool && <button className={counter.cBtn} type="button" onClick={() => void apply({ draft, remove: true })}>حذف بازه</button>}
          </div>
        </fieldset>
      </form>}
    </Sheet>
  </div>
}
