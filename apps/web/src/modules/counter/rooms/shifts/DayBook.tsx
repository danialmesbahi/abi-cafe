import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { Absence, Shift, ShiftBoard } from '@/modules/shifts/contract'
import { overlaps, tehranMinute } from '@/modules/shifts/time'
import counter from '../../components/counter.module.css'
import { ShiftSheet } from './ShiftSheet'
import { Dropdown } from '../menu/Dropdown'
import { CalendarRow, hourText } from './CalendarRow'
import { CalendarBarActions } from './CalendarBarActions'
import { calendarDay, type CalendarEntry } from './calendarLayout'
import { absenceDraft, absencePeriod, dateLabel, dayWindow, offset, stamp, type Draft, spanLabel } from './timelineLogic'
import s from './planner.module.css'

type Props = {
  board: ShiftBoard
  day: string
  today: string
  filter: number | null
  setFilter: (id: number | null) => void
  toolbar: ReactNode
  coverage: ReactNode
  destination: ReactNode
  create: ((kind: 'shift' | 'absence', day: string, start?: number, end?: number, member?: number) => void) | null
  open: (draft: Draft, index: number) => void
  review: (draft: Draft, index: number) => void
  copy: (draft: Draft, index: number) => void
  mayEditAbsence: (absence: Absence) => boolean
  repeatForOthers: (draft: Draft) => void
  manageSeries: (shift: Shift) => void
  requests: () => void
}

export function DayBook({ board, day, today, filter, setFilter, toolbar, coverage, destination, create, open, review, copy, mayEditAbsence, repeatForOthers, manageSeries, requests }: Props) {
  const moving = useRef<{ entry: CalendarEntry; minute: number } | null>(null)
  const [target, setTarget] = useState<{ member?:number; start:number; end:number } | null>(null)
  function endMove() {
    moving.current = null
    setTarget(null)
  }
  function move(minute:number, confirm:boolean, member?:number) {
    const source = moving.current
    if (!source || !board.canManage || !create) return
    const delta = minute - source.minute
    const shifted = source.entry.draft.segments.map(seg => ({
      start: stamp(day,offset(day,seg.start)+delta),
      end: stamp(day,offset(day,seg.end)+delta),
    }))
    const part = shifted[source.entry.part]
    if (confirm) {
      endMove()
      open({...source.entry.draft,personId:member ?? source.entry.draft.personId,segments:shifted},source.entry.part)
    } else {
      const start = Math.max(0,offset(day,part.start))
      const end = Math.min(1440,offset(day,part.end))
      setTarget(old => old && old.member === member && old.start === start && old.end === end ? old : {member,start,end})
    }
  }
  const viewport = useRef<HTMLDivElement>(null)
  const entries = useMemo(() => calendarDay(board,day,filter), [board,day,filter])
  const actionsId = useId()
  const [bar, setBar] = useState<{ key: string; anchor: HTMLButtonElement } | null>(null)
  const closeBar = useCallback(() => setBar(null), [])
  const [list, setList] = useState<'all' | 'conflicts' | null>(null)
  const people = board.people.filter(person => filter === null || person.id === filter)
  const [now, setNow] = useState('')
  useEffect(() => {
    const tick = () => setNow(tehranMinute(new Date()))
    tick()
    const timer = window.setInterval(tick,60000)
    return () => window.clearInterval(timer)
  }, [])
  const firstShift = entries.find(entry => entry.draft.kind === 'shift')
  const firstTimedAbsence = entries.find(entry => entry.start > 0 || entry.end < 1440)
  const firstMinute = (firstShift ?? firstTimedAbsence)?.start ?? 480
  function showTime(minute: number) {
    const frame = viewport.current
    const track = frame?.querySelector<HTMLElement>('[data-agenda-day]')
    if (frame && track) frame.scrollLeft = -(track.clientWidth * minute / 1440)
  }
  const positionedDay = useRef('')
  useLayoutEffect(() => {
    const key = day + '/' + filter
    if (positionedDay.current === key) return
    positionedDay.current = key
    showTime(Math.max(0, firstMinute - 45))
  }, [day, firstMinute, filter])
  const kind = board.canManage ? 'shift' : 'absence'
  const pastPersonalDay = !board.canManage && day < today
  const canAdd = !pastPersonalDay && create
  const nowInDay = now.startsWith(day) ? offset(day, now) : null
  const firstAbsenceMinute = kind === 'absence' && nowInDay !== null ? (Math.floor(nowInDay / 15) + 1) * 15 : 0
  const conflicts = entries.filter(entry => entry.conflict)
  const conflictCount = conflicts.filter(entry => entry.draft.kind === 'absence').length
  const visibleList = list === 'conflicts' ? conflicts : entries
  const dayRange = dayWindow(day)
  const decisions = board.canManage ? [] : board.absences.filter(
    absence => absence.personId === board.meId && absence.rejection && overlaps(absence, dayRange),
  )
  return <section className={s.dayBook} aria-label="تقویم روزانه">
    <div className={s.calendar}>
      <header className={s.top}>
        <h2>{board.canManage ? 'تقویم تیم' : 'تقویم من'}</h2>
        {toolbar}
        {canAdd && <button type="button" className={counter.cBtn+' '+s.add} data-solid data-tone="cream"
          onClick={() => canAdd(kind,day)}><span aria-hidden="true">＋</span>{board.canManage ? 'افزودن شیفت' : 'اعلام عدم حضور من'}</button>}
      </header>
      <div className={s.controls} role="group" aria-label="کارهای تقویم">
        {board.canManage && <Dropdown label="نمایش برنامه" small look="key" prefix="همکار" all="همه همکاران"
          value={filter === null ? '' : String(filter)} options={board.people.map(p=>({k:String(p.id),label:p.name}))}
          onChange={v => setFilter(v ? Number(v) : null)} />}
        <button type="button" className={counter.cBtn} onClick={() => setList('all')}>
          فهرست بازه‌ها ({toFaDigits(entries.length)})
        </button>
        <button type="button" className={counter.cBtn} onClick={requests}>
          درخواست‌های {board.canManage ? 'تیم' : 'من'}
        </button>
        {coverage}
        {board.canManage && conflictCount > 0 && <button type="button" className={counter.cBtn} data-tone="cream" onClick={() => setList('conflicts')}>
          تداخل‌های این روز ({toFaDigits(conflictCount)})
        </button>}
        {destination}
      </div>
      {decisions.length > 0 && <ul className={s.decisions} aria-label="تصمیم درباره عدم حضور">
        {decisions.map(absence => <li key={absence.id}>
          <div><strong>درخواست عدم حضور رد شد</strong><span>{absencePeriod(absence)}</span></div>
          <button type="button" className={counter.cBtn} onClick={() => open(absenceDraft(absence), 0)}>دیدن دلیل رد</button>
        </li>)}
      </ul>}
      <div className={s.guide}>
        {pastPersonalDay && create && <p className={s.notice}>برای اعلام عدم حضور، امروز یا یک روز آینده را انتخاب کن.</p>}
        {canAdd && firstAbsenceMinute < 1440 && <p className={firstAbsenceMinute ? s.notice : s.help}>{firstAbsenceMinute
          ? <>برای اعلام عدم حضور روی ساعت {hourText(firstAbsenceMinute)} به بعد بزن.</>
          : <>برای تعیین ساعت روی ردیف {board.canManage ? 'همکار' : 'خودت'} بزن<span className={s.dragHint}> یا بین دو ساعت بکش</span>.</>}</p>}
        <div className={s.hourJumps} role="group" aria-label="رفتن به ساعت">
          <span>رفتن به</span>
          {[0, 6, 12, 18].map(hour => <button key={hour} type="button" aria-label={'رفتن به ' + hourText(hour*60)}
            onClick={() => showTime(hour * 60)}>{hourText(hour*60).slice(0,2)}</button>)}
        </div>
      </div>
      <div ref={viewport} className={s.viewport} tabIndex={0} role="region" aria-label="جدول ساعت‌های کاری" data-timeline-scroll>
        <div className={s.canvas}>
          <div className={s.headers} aria-hidden="true">
            <span className={s.corner}>همکار</span>
            <div className={s.axis}>
              {Array.from({length:13}, (_, index) => <span key={index} data-hour={index * 2}
                style={{insetInlineStart: index / 12 * 100 + '%'}}>{hourText(index * 120)}</span>)}
            </div>
          </div>
          {people.map(member => <div className={s.resourceRow} key={member.id}>
            <div className={s.resource}>
              <div title={member.name}><strong><bdi>{member.name}</bdi></strong>
                {member.title && <small>{member.title}</small>}
              </div>
              {create && board.canManage && <button type="button" onClick={() => create('shift',day,undefined,undefined,member.id)}
                aria-label={'افزودن شیفت برای ' + member.name} title={'افزودن شیفت برای ' + member.name}>
                <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M10 4v12M4 10h12" />
                </svg>
              </button>}
            </div>
            <CalendarRow member={member.name} date={day}
              entries={entries.filter(entry => entry.draft.personId === member.id)}
              now={nowInDay} manage={board.canManage} minStart={firstAbsenceMinute}
              pick={canAdd && firstAbsenceMinute < 1440 ? (from,to) => canAdd(kind,day,from,to,member.id) : null}
              actionsId={actionsId} activeBar={bar?.key ?? null}
              selectBar={(key, anchor) => setBar(current => current?.anchor === anchor ? null : { key, anchor })}
              barActions={items => bar && <CalendarBarActions id={actionsId} anchor={bar.anchor} entries={items}
                manage={board.canManage && !!create} mayEditAbsence={mayEditAbsence}
                edit={open} copy={copy} repeat={repeatForOthers} manageSeries={manageSeries} close={closeBar} />}
              beginMove={(entry,minute) => { closeBar(); moving.current = {entry,minute} }}
              moving={() => !!moving.current} onMove={(minute,confirm) => move(minute,confirm,member.id)}
              onLeave={() => setTarget(previous => previous?.member === member.id ? null : previous)}
              endMove={endMove} target={target?.member === member.id ? target : null} />
          </div>)}
        </div>
      </div>
      <footer className={s.legend}><span>شیفت</span><span>عدم حضور</span></footer>
    </div>
    <ShiftSheet open={!!list} tone="night" title={(list === 'conflicts' ? 'تداخل‌های این روز' : 'فهرست بازه‌ها') + ' • ' + dateLabel(day)} onClose={() => setList(null)}>
      {!visibleList.length && <p>برای این روز بازه‌ای ثبت نشده است.</p>}
      <div className={s.dayList}>
        {visibleList.map(entry => <button type="button" key={entry.key} onClick={() => {
          setList(null)
          if (list === 'conflicts' && entry.draft.kind === 'shift') review(entry.draft, entry.part)
          else open(entry.draft, entry.part)
        }}>
          <strong><bdi>{entry.name}</bdi></strong>
          <small>{entry.draft.kind === 'absence' ? 'عدم حضور' : 'شیفت'}</small>
          <span>{spanLabel(entry.draft.segments[entry.part])}</span>
        </button>)}
      </div>
    </ShiftSheet>
  </section>
}
