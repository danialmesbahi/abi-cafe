import { Fragment, type ReactNode } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { ShiftBoard, Span } from '@/modules/shifts/contract'
import { overlaps } from '@/modules/shifts/time'
import { KeyGlyph } from '../../components/KeyArt'
import todayUI from '../today/today.module.css'
import stats from '../reports/stats.module.css'
import counter from '../../components/counter.module.css'
import { Dropdown } from '../menu/Dropdown'
import { clock, dateLabel, dayWindow, duration, offset } from './timelineLogic'
import s from './planner.module.css'

const short = new Intl.DateTimeFormat('fa-IR', { month: 'long', day: 'numeric', timeZone: 'UTC' })
const weekday = new Intl.DateTimeFormat('fa-IR', { weekday: 'long', timeZone: 'UTC' })
export const shortDate = (date: string) => short.format(new Date(date + 'T12:00Z'))

type Props = {
  board: ShiftBoard
  today: string
  selected: string | null
  person: ShiftBoard['people'][number]
  filter: number | null
  setFilter: (id: number | null) => void
  toolbar: ReactNode
  actions: ReactNode
  coverage: ReactNode
  select: (day: string, id: number) => void
  create: ((day: string) => void) | null
  requests: () => void
  children: ReactNode
}

function Rail({ day, spans, unavailable }: { day: string; spans: Span[]; unavailable: Span[] }) {
  const blocks = (values: Span[], absence: boolean) => values.map((part, index) => {
    const start = Math.max(0, offset(day, part.start))
    const end = Math.min(1440, offset(day, part.end))
    return <i key={index} data-absence={absence || undefined}
      style={{insetInlineStart: start / 14.4 + '%', inlineSize: (end - start) / 14.4 + '%'}} />
  })
  return <span className={s.rail} aria-hidden="true">{blocks(spans,false)}{blocks(unavailable,true)}</span>
}

export function WeekBook({ board, today, selected, person, filter, setFilter, toolbar, actions, coverage, select, create, requests, children }: Props) {
  const people = board.people.filter(p => filter === null || p.id === filter)
  const absences = board.absences.filter(a => !a.rejection && (filter === null || filter===a.personId))
  const conflicts = absences.flatMap(a => {
    const when = board.days.find(day => {
      const window=dayWindow(day)
      return board.shifts.some(shift => shift.personId===a.personId && shift.segments.some(part=>
        overlaps(part, a) && overlaps(part,window) && overlaps(a,window)))
    })
    return when ? [{absence:a,day:when}] : []
  })
  const assigned = board.minutes.filter(m => m.minutes > 0 && (filter === null || filter===m.personId))
  const total = board.minutes.filter(m => filter === null || m.personId === filter).reduce((sum,m) => sum + m.minutes, 0)
  return <section className={s.ledger} aria-label="دفتر هفته">
    <aside className={s.station}>
      {toolbar}
      <div className={s.actions}>{actions}</div>
      <div className={s.secondaryTools}>{board.canManage && <Dropdown label="نمایش برنامه" small look="key" prefix="همکار" all="همه همکاران"
        value={filter === null ? '' : String(filter)} options={board.people.map(p=>({k:String(p.id),label:p.name}))}
        onChange={v=>setFilter(v ? Number(v) : null)} />}
      {coverage}<button className={counter.cBtn} onClick={requests}>درخواست‌ها <b>{toFaDigits(board.absences.length)}</b></button></div>
    </aside>
    <div className={s.main}>
      <div className={todayUI.tally} aria-label="خلاصه هفته">
        <span><b>{toFaDigits(new Set(assigned.map(m=>m.personId)).size)}</b> نفر</span>
        <span><b>{toFaDigits(new Set(assigned.map(m=>m.day)).size)}</b> روز کاری</span>
        <span><b>{toFaDigits(absences.length)}</b> عدم حضور</span>
      </div>
      {conflicts.length > 0 && <section className={todayUI.tray} aria-label="تداخل با شیفت">
        <div className={todayUI.panelHead}><h3 className={todayUI.panelTitle}>تداخل با شیفت</h3><b className={todayUI.trayCount}>{toFaDigits(conflicts.length)}</b></div>
        <ul className={todayUI.trayList}>{conflicts.map(({absence,day})=><li key={absence.id}><button className={todayUI.chip}
          onClick={()=>{if(selected!==day || person.id!==absence.personId) select(day,absence.personId); document.getElementById('shift-day-'+day)?.scrollIntoView({block:'nearest'})}}>
          <span className={todayUI.chipText}><small>{shortDate(day)} • {absence.reason}</small>{board.people.find(p=>p.id===absence.personId)?.name}</span>
        </button></li>)}</ul>
      </section>}
      <div className={s.board+' '+stats.card}>
      <header className={s.boardHead}><h2><KeyGlyph name="shifts" size={20}/>{board.canManage ? 'برنامه تیم' : 'برنامه من • ' + person.name}</h2><span>جمع شیفت‌ها <b>{duration(total)}</b></span></header>
      <div className={s.scale}><span>روز</span><div aria-label="ساعت به وقت تهران">{['۰۰','۰۶','۱۲','۱۸','۲۴'].map(n=><span key={n}>{n}</span>)}</div><span/></div>
      {board.days.map(day=>{
        const window=dayWindow(day)
        const rows=people.map(p=>({
          person:p,
          spans:board.shifts.filter(sh=>sh.personId===p.id).flatMap(sh=>sh.segments).filter(part=>overlaps(part,window)).sort((a,b)=>a.start.localeCompare(b.start)),
          unavailable:board.absences.filter(a=>a.personId===p.id && !a.rejection && overlaps(a,window)),
        })).filter(row=>row.spans.length || row.unavailable.length)
        const owner=filter ?? rows[0]?.person.id ?? person.id
        const times=(part:Span)=>(part.start<window.start?'۰۰:۰۰':clock(part.start))+' تا '+(part.end>=window.end?'۲۴:۰۰':clock(part.end))
        return <Fragment key={day}>
          <div id={'shift-day-'+day} className={s.agendaRow} data-week-day={day} data-expanded={selected===day} data-today={day===today || undefined}>
            <button className={s.dayStamp} onClick={()=>select(day,selected===day?person.id:owner)} aria-expanded={selected===day} aria-label={'برنامه '+dateLabel(day)}>
              <b>{weekday.format(new Date(day+'T12:00Z'))}</b><span>{day===today?'امروز • ':''}{shortDate(day)}</span>
            </button>
            <div className={s.events}>
              {rows.map(({person:p,spans,unavailable})=><button key={p.id} className={s.assignment} data-week-person={p.id}
                data-current={p.id===person.id} aria-expanded={selected===day && p.id===person.id} onClick={()=>select(day,p.id)}>
                <Rail day={day} spans={spans} unavailable={unavailable}/>
                <span className={s.caption}>{board.canManage && <b>{p.name}</b>}
                  {spans.map(part=><span key={part.start}>{times(part)}</span>)}
                  {unavailable.map(a=><span key={a.id} className={s.absent}>عدم حضور • {times(a)}</span>)}
                </span>
              </button>)}
              {!rows.length && <button className={s.emptyDay} data-week-person={owner} data-current={owner===person.id} aria-expanded={selected===day}
                onClick={()=>select(day,owner)}>شیفتی ثبت نشده</button>}
            </div>
            {create ? <button type="button" className={s.plus} aria-label={'افزودن شیفت برای '+dateLabel(day)} onClick={()=>create(day)}>+</button>
              : <button type="button" className={s.plus} aria-label={'جزئیات '+dateLabel(day)} onClick={()=>select(day,owner)} aria-expanded={selected===day}>‹</button>}
          </div>
          {selected===day && <section className={s.detail} aria-label={'جزئیات '+dateLabel(day)}>{children}</section>}
        </Fragment>
      })}
    </div></div>
  </section>
}
