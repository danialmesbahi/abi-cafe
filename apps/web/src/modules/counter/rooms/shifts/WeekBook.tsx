import Link from 'next/link'
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { ShiftBoard } from '@/modules/shifts/contract'
import { tehranMinute } from '@/modules/shifts/time'
import counter from '../../components/counter.module.css'
import { Sheet } from '../kit'
import { Dropdown } from '../menu/Dropdown'
import { CalendarColumn, hourText } from './CalendarColumn'
import { SelectedDayAgenda } from './SelectedDayAgenda'
import { calendarDay, calendarGroups, type CalendarEntry } from './calendarLayout'
import { dateLabel, offset, stamp, type Draft, spanLabel } from './timelineLogic'
import s from './planner.module.css'

const short = new Intl.DateTimeFormat('fa-IR', { month: 'long', day: 'numeric', timeZone: 'UTC' })
const weekday = new Intl.DateTimeFormat('fa-IR', { weekday: 'long', timeZone: 'UTC' })
const number = new Intl.DateTimeFormat('fa-IR', { day: 'numeric', timeZone: 'UTC' })
export const shortDate = (date: string) => short.format(new Date(date + 'T12:00Z'))

type Props = {
  board: ShiftBoard
  today: string
  day: string
  selectDay: (day: string) => void
  allDays: boolean
  setAllDays: (all: boolean) => void
  filter: number | null
  setFilter: (id: number | null) => void
  toolbar: ReactNode
  coverage: ReactNode
  create: ((kind: 'shift' | 'absence', day: string, start?: number, end?: number, member?: number) => void) | null
  open: (draft: Draft, index: number) => void
  repeatForOthers: (draft: Draft) => void
  requests: () => void
}

export function WeekBook({ board, today, day, selectDay, allDays, setAllDays, filter, setFilter, toolbar, coverage, create, open, repeatForOthers, requests }: Props) {
  const moving = useRef<{ entry: CalendarEntry; date: string; minute: number } | null>(null)
  const [target, setTarget] = useState<{ date:string; member?:number; start:number; end:number } | null>(null)
  function endMove() {
    moving.current = null
    setTarget(null)
  }
  function move(date:string, minute:number, confirm:boolean, member?:number) {
    const source = moving.current
    if (!source || !board.canManage || !create) return
    const delta = offset(source.date,stamp(date,minute)) - source.minute
    const shifted = source.entry.draft.segments.map(seg => ({
      start: stamp(source.date,offset(source.date,seg.start)+delta),
      end: stamp(source.date,offset(source.date,seg.end)+delta),
    }))
    const part = shifted[source.entry.part]
    if (confirm) {
      endMove()
      selectDay(date)
      open({...source.entry.draft,personId:member ?? source.entry.draft.personId,segments:shifted},source.entry.part)
    } else {
      const start = Math.max(0,offset(date,part.start))
      const end = Math.min(1440,offset(date,part.end))
      setTarget(old => old?.date === date && old.member === member && old.start === start && old.end === end ? old : {date,member,start,end})
    }
  }
  const viewport = useRef<HTMLDivElement>(null)
  const agenda = useMemo(() => board.days.map(date => ({ date, entries:calendarDay(board,date,filter) })), [board,filter])
  const [inspected, setInspected] = useState<{date:string; key:string; member?:number} | null>(null)
  const group = inspected && calendarGroups((agenda.find(d => d.date === inspected.date)?.entries ?? [])
    .filter(entry => !inspected.member || entry.draft.personId === inspected.member))
    .find(run => run.entries.some(entry => entry.key === inspected.key))
  const visible = allDays ? agenda : agenda.filter(d => d.date === day)
  const teamWeek = allDays && board.canManage && filter === null
  const teamDay = !allDays && board.canManage
  const selectedAgenda = agenda.find(entry => entry.date === day)
  const columns = visible.flatMap(({date,entries}) => {
    const people = teamDay ? board.people.filter(p=>filter === null || p.id === filter) : [undefined]
    return people.map(member => ({
      date, member, key:member ? date+'/'+member.id : date,
      entries:member ? entries.filter(entry=>entry.draft.personId===member.id) : entries,
    }))
  })
  const [now, setNow] = useState('')
  useEffect(() => {
    const tick = () => setNow(tehranMinute(new Date()))
    tick()
    const timer = window.setInterval(tick,60000)
    return () => window.clearInterval(timer)
  }, [])
  const starts = visible.flatMap(d => d.entries.map(e => e.start))
  const firstMinute = starts.length ? Math.min(...starts) : 480
  const previousView = useRef('')
  useLayoutEffect(() => {
    const el = viewport.current
    const key = [board.days[0], allDays ? 'week' : day, filter].join('/')
    if (!el) { previousView.current = ''; return }
    if (previousView.current === key) return
    previousView.current = key
    const column = el.querySelector<HTMLElement>('[data-agenda-day="'+day+'"]')
    if (!column) return
    el.scrollTop = Math.max(0,firstMinute-30)/1440 * column.clientHeight
    if (allDays && el.scrollWidth > el.clientWidth) {
      const bounds = el.getBoundingClientRect()
      const rect = column.getBoundingClientRect()
      el.scrollLeft += Math.min(0,rect.left - bounds.left) + Math.max(0,rect.right - bounds.right)
    }
  }, [allDays,day,board.days,firstMinute,filter])
  const kind = board.canManage ? 'shift' : 'absence'
  function dayButton(date: string, count?: number) {
    const noon = new Date(date+'T12:00Z')
    return <button type="button" key={date} className={s.date} data-week-day={date}
      aria-pressed={day === date} aria-current={date === today ? 'date' : undefined}
      aria-label={dateLabel(date) + (date === today ? '، امروز' : '') +
        (count ? '، ' + toFaDigits(count) + ' شیفت' : '')}
      onClick={() => { selectDay(date); if (!teamWeek) setAllDays(false) }}>
      <span>{weekday.format(noon)}</span><b>{number.format(noon)}</b>
      {count !== undefined && <small className={s.shiftCount} aria-hidden="true">{count ? toFaDigits(count) + ' شیفت' : '—'}</small>}
    </button>
  }
  return <section className={s.week} aria-label="دفتر هفته">
    <div className={s.calendar}>
      <header className={s.top}>
        <h2>{board.canManage ? 'تقویم تیم' : 'تقویم من'}</h2>
        {toolbar}
        {create && <button type="button" className={counter.cBtn+' '+s.add} data-solid data-tone="cream"
          onClick={() => create(kind,day)}><span aria-hidden="true">＋</span>{board.canManage ? 'افزودن شیفت' : 'اعلام عدم حضور من'}</button>}
      </header>
      <div className={s.controls}>
        <div className={s.switcher} role="group" aria-label="نمای تقویم">
          <button type="button" aria-pressed={allDays} onClick={() => setAllDays(true)}>هفته</button>
          <button type="button" aria-pressed={!allDays} onClick={() => setAllDays(false)}>روز</button>
        </div>
        {board.canManage && <Dropdown label="نمایش برنامه" small look="key" prefix="همکار" all="همه همکاران"
          value={filter === null ? '' : String(filter)} options={board.people.map(p=>({k:String(p.id),label:p.name}))}
          onChange={v => setFilter(v ? Number(v) : null)} />}
      </div>
      {!teamWeek && create && <p className={s.help}>
        <span>برای {board.canManage ? 'ساخت شیفت' : 'اعلام عدم حضور'} بین دو ساعت بکش.{board.canManage && ' برای جابه‌جایی، خود شیفت را بگیر.'}</span>
        <span>روی ساعت خالی بزن.{allDays && ' برای دیدن یک روز، تاریخش را لمس کن.'}</span>
      </p>}
      {!allDays && <div className={s.strip} role="group" aria-label="انتخاب روز هفته">{board.days.map(date => dayButton(date))}</div>}
      {teamWeek && selectedAgenda ? <>
        <div className={s.strip + ' ' + s.teamWeekStrip} role="group" aria-label="انتخاب روز هفته">
          {agenda.map(({ date, entries }) => dayButton(date, new Set(entries
            .filter(entry => entry.draft.kind === 'shift').map(entry => entry.draft.source!.id)).size))}
        </div>
        <SelectedDayAgenda day={day} entries={selectedAgenda.entries} editable={!!create}
          showTimeline={() => setAllDays(false)} open={entry => open(entry.draft, entry.part)} />
      </> : <div ref={viewport} className={s.viewport} tabIndex={0} role="region" aria-label="جدول ساعت‌های کاری"
        data-team-day={teamDay || undefined} data-mode={allDays ? 'week' : 'day'}>
        <div className={s.canvas} style={{'--days':columns.length} as CSSProperties}>
          <div className={s.headers} role="group" aria-label={allDays ? 'انتخاب روز هفته' : 'روز انتخابی'}>
            <span className={s.corner}>ساعت</span>
            {columns.map(d => allDays ? dayButton(d.date) : <strong className={s.dayTitle} key={d.key}>
              {d.member ? <><span>{d.member.name}</span><small>{d.member.title}</small></> : dateLabel(d.date)}</strong>)}
          </div>
          <div className={s.grid}>
            <div className={s.axis} aria-hidden="true">{Array.from({length:24},(_,h)=><span key={h}>{hourText(h*60)}</span>)}</div>
            {columns.map(({key,date,entries,member}) => <CalendarColumn key={key} member={member?.name} date={date} selected={day === date} entries={entries}
              now={now.startsWith(date) ? offset(date,now) : null} manage={board.canManage}
              pick={create ? (from,to) => create(kind,date,from,to,member?.id) : null}
              edit={entry => { selectDay(date); open(entry.draft,entry.part) }}
              inspectGroup={entry => { selectDay(date); setInspected({date,key:entry.key,member:member?.id}) }}
              beginMove={(entry,minute) => { moving.current = {entry,date,minute} }}
              moving={() => !!moving.current} onMove={(minute,confirm) => move(date,minute,confirm,member?.id)}
              endMove={endMove} target={target?.date === date && target.member === member?.id ? target : null} />)}
          </div>
        </div>
      </div>}
      {!allDays && visible[0]?.entries.length > 0 && <details className={s.dayList}>
        <summary>فهرست بازه‌های {shortDate(day)} ({toFaDigits(visible[0].entries.length)})</summary>
        {visible[0].entries.map(entry => <button type="button" key={entry.key}
          onClick={() => open(entry.draft,entry.part)}>
          <b>{entry.name}</b><span>{hourText(entry.start)} تا {hourText(entry.end)}</span>
          <small>{entry.draft.kind === 'absence' ? 'عدم حضور' : 'شیفت'}</small>
        </button>)}
      </details>}
      <footer className={s.legend}><span>شیفت</span><span>عدم حضور</span></footer>
    </div>
    <Sheet open={!!group} tone="night" title={inspected ? 'برنامه ' + dateLabel(inspected.date) : 'برنامه همکاران'} onClose={() => setInspected(null)}>
      {group && <div className={s.roster}>
        {allDays && board.canManage && <button className={counter.cBtn} data-solid data-tone="cream"
          onClick={() => { setInspected(null); setAllDays(false) }}>دیدن برنامه به تفکیک همکار</button>}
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
    </Sheet>
    <div className={s.extras}>{coverage}
      <button className={counter.cBtn} onClick={requests}>درخواست‌های {board.canManage ? 'تیم' : 'من'} ({toFaDigits(board.absences.length)})</button>
      {board.canManage && create && <button className={counter.cBtn} onClick={() => create('absence', day)}>اعلام عدم حضور من</button>}
      <Link className={s.textButton} href={'/counter/shifts?period=day&day='+day+(filter ? '&person='+filter : '')}>خط زمان {shortDate(day)} ‹</Link>
    </div>
  </section>
}
