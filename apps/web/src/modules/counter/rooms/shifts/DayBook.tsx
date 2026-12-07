import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { ShiftBoard } from '@/modules/shifts/contract'
import { tehranMinute } from '@/modules/shifts/time'
import counter from '../../components/counter.module.css'
import { ShiftSheet } from './ShiftSheet'
import { Dropdown } from '../menu/Dropdown'
import { CalendarRow, hourText } from './CalendarRow'
import { calendarDay, calendarGroups, type CalendarEntry } from './calendarLayout'
import { dateLabel, offset, stamp, type Draft, spanLabel } from './timelineLogic'
import s from './planner.module.css'

type Props = {
  board: ShiftBoard
  day: string
  filter: number | null
  setFilter: (id: number | null) => void
  toolbar: ReactNode
  coverage: ReactNode
  destination: ReactNode
  create: ((kind: 'shift' | 'absence', day: string, start?: number, end?: number, member?: number) => void) | null
  open: (draft: Draft, index: number) => void
  repeatForOthers: (draft: Draft) => void
  requests: () => void
}

export function DayBook({ board, day, filter, setFilter, toolbar, coverage, destination, create, open, repeatForOthers, requests }: Props) {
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
  const [inspected, setInspected] = useState<{ key:string; member?:number } | null>(null)
  const [listOpen, setListOpen] = useState(false)
  const group = inspected && calendarGroups(entries.filter(entry =>
    !inspected.member || entry.draft.personId === inspected.member))
    .find(run => run.entries.some(entry => entry.key === inspected.key))
  const people = board.people.filter(person => filter === null || person.id === filter)
  const [now, setNow] = useState('')
  useEffect(() => {
    const tick = () => setNow(tehranMinute(new Date()))
    tick()
    const timer = window.setInterval(tick,60000)
    return () => window.clearInterval(timer)
  }, [])
  const firstMinute = entries[0]?.start ?? 480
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
  return <section className={s.dayBook} aria-label="تقویم روزانه">
    <div className={s.calendar}>
      <header className={s.top}>
        <h2>{board.canManage ? 'تقویم تیم' : 'تقویم من'}</h2>
        {toolbar}
        {create && <button type="button" className={counter.cBtn+' '+s.add} data-solid data-tone="cream"
          onClick={() => create(kind,day)}><span aria-hidden="true">＋</span>{board.canManage ? 'افزودن شیفت' : 'اعلام عدم حضور من'}</button>}
      </header>
      <div className={s.controls} role="group" aria-label="کارهای تقویم">
        {board.canManage && <Dropdown label="نمایش برنامه" small look="key" prefix="همکار" all="همه همکاران"
          value={filter === null ? '' : String(filter)} options={board.people.map(p=>({k:String(p.id),label:p.name}))}
          onChange={v => setFilter(v ? Number(v) : null)} />}
        <button type="button" className={counter.cBtn} onClick={() => setListOpen(true)}>
          فهرست بازه‌ها ({toFaDigits(entries.length)})
        </button>
        <button type="button" className={counter.cBtn} onClick={requests}>
          درخواست‌های {board.canManage ? 'تیم' : 'من'}
        </button>
        {coverage}
        {destination}
      </div>
      <div className={s.guide}>
        {create && <p className={s.help}>برای تعیین ساعت روی ردیف {board.canManage ? 'همکار' : 'خودت'} بزن یا بین دو ساعت بکش.</p>}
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
              now={now.startsWith(day) ? offset(day,now) : null} manage={board.canManage}
              pick={create ? (from,to) => create(kind,day,from,to,member.id) : null}
              edit={entry => open(entry.draft,entry.part)}
              inspectGroup={entry => setInspected({key:entry.key,member:member.id})}
              beginMove={(entry,minute) => { moving.current = {entry,minute} }}
              moving={() => !!moving.current} onMove={(minute,confirm) => move(minute,confirm,member.id)}
              onLeave={() => setTarget(previous => previous?.member === member.id ? null : previous)}
              endMove={endMove} target={target?.member === member.id ? target : null} />
          </div>)}
        </div>
      </div>
      <footer className={s.legend}><span>شیفت</span><span>عدم حضور</span></footer>
    </div>
    <ShiftSheet open={listOpen} tone="night" title={'فهرست بازه‌ها • ' + dateLabel(day)} onClose={() => setListOpen(false)}>
      {!entries.length && <p>برای این روز بازه‌ای ثبت نشده است.</p>}
      <div className={s.dayList}>
        {entries.map(entry => <button type="button" key={entry.key} onClick={() => {
          setListOpen(false)
          open(entry.draft,entry.part)
        }}>
          <strong><bdi>{entry.name}</bdi></strong>
          <small>{entry.draft.kind === 'absence' ? 'عدم حضور' : 'شیفت'}</small>
          <span>{spanLabel(entry.draft.segments[entry.part])}</span>
        </button>)}
      </div>
    </ShiftSheet>
    <ShiftSheet open={!!group} tone="night" title={'برنامه ' + dateLabel(day)} onClose={() => setInspected(null)}>
      {group && <div className={s.roster}>
        {group.entries.map(entry => <article key={entry.key}>
          <header><strong>{entry.name}</strong><small>{entry.title}</small></header>
          <p>{entry.draft.kind === 'absence' ? 'عدم حضور' : 'شیفت'} • {spanLabel(entry.draft.segments[entry.part])}</p>
          {entry.draft.kind === 'absence' && <p>{entry.draft.reason}</p>}
          {entry.conflict && <p>تداخل شیفت و عدم حضور</p>}
          <div><button className={counter.cBtn} onClick={() => { setInspected(null); open(entry.draft,entry.part) }}>
            {entry.draft.kind === 'shift' && create && board.canManage ? 'ویرایش شیفت' : 'جزئیات'}</button>
          {entry.draft.kind === 'shift' && create && board.canManage && <button className={counter.cBtn}
            onClick={() => { setInspected(null); repeatForOthers(entry.draft) }}>همین شیفت برای همکار دیگر</button>}</div>
        </article>)}
      </div>}
    </ShiftSheet>
  </section>
}
