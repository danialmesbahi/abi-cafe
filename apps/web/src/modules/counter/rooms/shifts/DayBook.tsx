import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { ShiftBoard } from '@/modules/shifts/contract'
import { tehranMinute } from '@/modules/shifts/time'
import counter from '../../components/counter.module.css'
import { ShiftSheet } from './ShiftSheet'
import { Dropdown } from '../menu/Dropdown'
import { CalendarColumn, hourText } from './CalendarColumn'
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
  create: ((kind: 'shift' | 'absence', day: string, start?: number, end?: number, member?: number) => void) | null
  open: (draft: Draft, index: number) => void
  repeatForOthers: (draft: Draft) => void
  requests: () => void
}

export function DayBook({ board, day, filter, setFilter, toolbar, coverage, create, open, repeatForOthers, requests }: Props) {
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
  const columns = board.canManage ? board.people.filter(person => filter === null || person.id === filter) : [undefined]
  const [now, setNow] = useState('')
  useEffect(() => {
    const tick = () => setNow(tehranMinute(new Date()))
    tick()
    const timer = window.setInterval(tick,60000)
    return () => window.clearInterval(timer)
  }, [])
  const firstMinute = entries[0]?.start ?? 480
  const positionedDay = useRef('')
  useLayoutEffect(() => {
    const el = viewport.current
    const key = day + '/' + filter
    if (!el || positionedDay.current === key) return
    const column = el.querySelector<HTMLElement>('[data-agenda-day]')
    if (!column) return
    positionedDay.current = key
    el.scrollLeft = 0
    el.scrollTop = Math.max(0,firstMinute-30)/1440 * column.clientHeight
  }, [day,firstMinute,filter])
  const kind = board.canManage ? 'shift' : 'absence'
  return <section className={s.dayBook} aria-label="تقویم روزانه">
    <div className={s.calendar}>
      <header className={s.top}>
        <h2>{board.canManage ? 'تقویم تیم' : 'تقویم من'}</h2>
        {toolbar}
        {create && <button type="button" className={counter.cBtn+' '+s.add} data-solid data-tone="cream"
          onClick={() => create(kind,day)}><span aria-hidden="true">＋</span>{board.canManage ? 'افزودن شیفت' : 'اعلام عدم حضور من'}</button>}
      </header>
      {(board.canManage || entries.length > 0) && <div className={s.controls}>
        {board.canManage && <Dropdown label="نمایش برنامه" small look="key" prefix="همکار" all="همه همکاران"
        value={filter === null ? '' : String(filter)} options={board.people.map(p=>({k:String(p.id),label:p.name}))}
        onChange={v => setFilter(v ? Number(v) : null)} />}
        {entries.length > 0 && <button type="button" className={counter.cBtn} onClick={() => setListOpen(true)}>
          فهرست بازه‌ها ({toFaDigits(entries.length)})
        </button>}
      </div>}
      {create && <p className={s.help}>
        <span>برای {board.canManage ? 'ساخت شیفت' : 'اعلام عدم حضور'} بین دو ساعت بکش.{board.canManage && ' برای جابه‌جایی، خود شیفت را بگیر.'}</span>
        <span>روی ساعت خالی بزن.</span>
      </p>}
      <div ref={viewport} className={s.viewport} tabIndex={0} role="region" aria-label="جدول ساعت‌های کاری"
        data-team-day={board.canManage || undefined} data-mode="day">
        <div className={s.canvas} style={{'--days':columns.length} as CSSProperties}>
          <div className={s.headers} role="group" aria-label="ستون‌های برنامه روز">
            <span className={s.corner}>ساعت</span>
            {columns.map(member => <strong className={s.dayTitle} key={member?.id ?? day}>
              {member ? <><bdi>{member.name}</bdi><small>{member.title}</small></> : dateLabel(day)}</strong>)}
          </div>
          <div className={s.grid}>
            <div className={s.axis} aria-hidden="true">{Array.from({length:24},(_,h)=><span key={h}>{hourText(h*60)}</span>)}</div>
            {columns.map(member => <CalendarColumn key={day+'/'+member?.id} member={member?.name} date={day}
              entries={member ? entries.filter(entry => entry.draft.personId === member.id) : entries}
              now={now.startsWith(day) ? offset(day,now) : null} manage={board.canManage}
              pick={create ? (from,to) => create(kind,day,from,to,member?.id) : null}
              edit={entry => open(entry.draft,entry.part)}
              inspectGroup={entry => setInspected({key:entry.key,member:member?.id})}
              beginMove={(entry,minute) => { moving.current = {entry,minute} }}
              moving={() => !!moving.current} onMove={(minute,confirm) => move(minute,confirm,member?.id)}
              endMove={endMove} target={target && target.member === member?.id ? target : null} />)}
          </div>
        </div>
      </div>
      <footer className={s.legend}><span>شیفت</span><span>عدم حضور</span></footer>
    </div>
    <ShiftSheet open={listOpen} tone="night" title={'فهرست بازه‌ها • ' + dateLabel(day)} onClose={() => setListOpen(false)}>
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
    <div className={s.extras}>{coverage}
      <button className={counter.cBtn} onClick={requests}>درخواست‌های {board.canManage ? 'تیم' : 'من'} ({toFaDigits(board.absences.length)})</button>
      {board.canManage && create && <button className={counter.cBtn} onClick={() => create('absence', day)}>اعلام عدم حضور من</button>}
    </div>
  </section>
}
