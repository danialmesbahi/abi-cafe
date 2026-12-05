'use client'

import { ShiftChevron } from './ShiftChevron'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { addMonths, JALALI_MONTHS } from '@/lib/jalali'
import { toFaDigits } from '@/lib/persian'
import { instant, moveDay } from '@/modules/shifts/time'
import type { Entry } from '@/modules/shifts/attendance/contract'
import stats from '../reports/stats.module.css'
import { Dropdown } from '../menu/Dropdown'
import counter from '../../components/counter.module.css'
import { AttendanceEntry } from './AttendanceEntry'
import { AttendanceForms, type Editor } from './AttendanceForms'
import {
  balance,
  dayLabel,
  elapsed,
  monthBalance,
  type BalanceSummary,
  type Clock,
  type Person,
  type Plans,
  type Queue,
} from './attendanceView'
import { duration } from './timelineLogic'
import s from './attendance.module.css'

type Props = {
  today: string
  clock: Clock
  person: Person
  people: (Pick<Person, 'id' | 'name'> & BalanceSummary)[]
  plans: Plans
  month: { jy: number; jm: number; start: string; end: string; through: string }
  queue: Queue
  setupLocation: boolean
  queuePage: number
}

export function AttendanceMonth({ today, clock, person, people, plans, month, queue, queuePage, setupLocation }: Props) {
  const router = useRouter()
  const [editor, setEditor] = useState<Editor | null>(() => setupLocation ? {kind:'fence',site:clock.site} : null)
  const [section,setSection] = useState<'days' | 'queue' | 'team'>('days')
  const [dayFilter,setDayFilter] = useState('all')
  const [notice, setNotice] = useState('')
  const [refreshing, startRefresh] = useTransition()
  const manage = clock.canManage && !clock.readOnly && !refreshing
  const headline = monthBalance(person, month, today)
  const monthName = JALALI_MONTHS[month.jm - 1] + ' ' + toFaDigits(month.jy)
  const visibleDays = person.daily.slice().reverse().map(day => {
    const start = instant(day.day + 'T00:00')
    const end = instant(moveDay(day.day, 1) + 'T00:00')
    const rows = person.entries.filter(e => Date.parse(e.start) < end && (e.end ? Date.parse(e.end) > start : Date.parse(e.start) >= start))
    return {day,rows}
  }).filter(({day,rows}) => {
    if (dayFilter === 'recorded') return rows.some(row => row.status !== 'void')
    if (dayFilter === 'late') return day.shifts.some(part => (part.arrivalMs ?? 0) > 0)
    if (dayFilter === 'earlyIn') return day.shifts.some(part => (part.arrivalMs ?? 0) < 0)
    if (dayFilter === 'lateOut') return day.shifts.some(part => (part.departureMs ?? 0) > 0)
    if (dayFilter === 'early') return day.shifts.some(part => (part.departureMs ?? 0) < 0)
    return true
  })
  function href(delta = 0, member = person.id, through = month.through, page = queuePage) {
    const { jy, jm } = addMonths(month.jy, month.jm, delta)
    const query = new URLSearchParams({
      view: 'month',
      month: jy + '-' + jm,
      person: String(member),
      queue: String(page),
    })
    if (!delta) query.set('through', through)
    return '/counter/shifts?' + query
  }
  function review(row: Entry) {
    const name = people.find((p) => p.id === row.personId)?.name ?? person.name
    setEditor({ kind: 'review', row, name })
  }
  return (
    <div className={stats.room + ' ' + s.reportDesk}>
    <aside className={stats.side} aria-label="بازه و بخش‌های کارکرد">
      <section className={stats.rangePanel}><div className={s.bar}>
        <h2>{clock.canManage ? 'کارکرد همکاران' : 'کارکرد من'}</h2>
        <div className={s.controls}>
          <Link href={href(-1)} aria-label="ماه قبل" title="ماه قبل">
            <ShiftChevron direction="previous" />
          </Link>
          <b>{monthName}</b>
          {month.end < today && (
            <Link href={href(1)} aria-label="ماه بعد" title="ماه بعد">
              <ShiftChevron direction="next" />
            </Link>
          )}
        </div>
      </div>
      <div className={s.filters}>
        {clock.canManage && <Dropdown label="همکار" look="key" prefix="همکار"
          value={String(person.id)} options={people.map(p=>({k:String(p.id),label:p.name}))}
          onChange={v=>router.push(href(0,Number(v)),{scroll:false})}/>}
        <Dropdown label="تا تاریخ" look="key" prefix="تا" value={month.through}
          options={Array.from({length:31},(_,i)=>moveDay(month.start,i)).filter(day=>day<=month.end && day<=today).map(day=>({k:day,label:dayLabel(day)}))}
          onChange={v=>router.push(href(0,person.id,v),{scroll:false})}/>
      </div>
      </section>
      <nav className={stats.views} aria-label="جزئیات گزارش">
        {([
          ['days','ریز روزها',toFaDigits(person.daily.length)+' روز'],
          ['queue',clock.canManage?'صف بررسی تیم':'پیگیری نوبت‌ها','نوبت‌های باز'],
          ...(clock.canManage ? [['team','مانده تیم',toFaDigits(people.length)+' نفر'] as const] : [])
        ] as const).map(([key,label,detail])=><button key={key} className={stats.viewKey} aria-current={section===key?'true':undefined}
          onClick={()=>setSection(key)}><span>{label}</span><em>{detail}</em></button>)}
      </nav>
    </aside>
    <div className={stats.main}>
      {section==='days' && <div className={s.reportSummary}>
        <section className={s.ticket}>
          <header>
            <i className={s.mark} aria-hidden="true">
              {person.name.slice(0, 1)}
            </i>
            <b>برگ کارکرد {person.name}</b>
            <span>{monthName}</span>
          </header>
          <div className={s.body}>
            <h2><span className={s.balancePeriod}>کارکرد تأییدشده تا {dayLabel(month.through)}</span>{elapsed(person.workedMs)}</h2>
            {person.balanceMs !== null && <p>موظفی دوره • {duration(person.targetMinutes)}</p>}
            {person.balanceMs !== null && <p>{headline.period} • {headline.amount}</p>}
          </div>
          <footer>
            {person.missingPlanDays > 0 && <span>{toFaDigits(person.missingPlanDays)} روز این دوره هنوز موظفی ندارد.</span>}
            {manage && <button className={counter.cBtn} data-tone="cream" data-solid onClick={()=>setEditor({kind:'plan',id:person.id,name:person.name,plans})}>تنظیم ساعت کاری استاندارد</button>}
          </footer>
        </section>
        <section className={s.panel}>
          <h2>کارکرد این ماه</h2>
          <div className={stats.kpis} data-n="3">
            {[
              ['اضافه‌کاری',elapsed(person.overtimeMs)], ['کسری کار',elapsed(person.shortageMs)],
              ['تأخیر ورود',elapsed(person.deviations.lateIn)], ['ورود زودتر',elapsed(person.deviations.earlyIn)],
              ['خروج زودتر',elapsed(person.deviations.earlyOut)], ['ماندن بعد از شیفت',elapsed(person.deviations.lateOut)]
            ].map(([label,value])=>{
              const filter: string | undefined = ({'تأخیر ورود':'late','خروج زودتر':'early','ورود زودتر':'earlyIn','ماندن بعد از شیفت':'lateOut'} as Record<string,string>)[label]
              const content=<><span className={stats.kpiLabel}>{label}</span><b className={stats.kpiValue} title={value}>{value}</b></>
              return filter ? <button key={label} type="button" className={stats.kpi+' '+s.kpiAction}
                aria-label={'دیدن روزهای '+label} onClick={()=>{setDayFilter(filter); const list=document.getElementById('work-days'); list?.focus({preventScroll:true}); list?.scrollIntoView({block:'start'})}}>{content}<span className={stats.kpiHint}>دیدن روزها <ShiftChevron direction="next" /></span></button>
                : <div className={stats.kpi} key={label}>{content}</div>
            })}
          </div>
          <details className={s.exceptions}><summary>وضعیت ثبت‌ها</summary>
            <p>بازه پایان‌یافته بدون حضور تأییدشده • {toFaDigits(person.deviations.withoutRecord)}</p>
            <p>نوبت در انتظار بررسی • {toFaDigits(person.pendingCount)}</p>
            <p>ورود بی‌خروج • {toFaDigits(person.incompleteCount)}</p>
          </details>
          {manage && (
            <div className={s.controls}>
              <button onClick={() => setEditor({ kind: 'fence', site: clock.site })}>محدوده محل کافه</button>
            </div>
          )}
          {clock.readOnly && <p>دفتر فقط خواندنی است.</p>}
        </section>
      </div>}
      <p className={s.message} role="status">
        {notice}
      </p>
      {section==='team' && clock.canManage && (
        <section className={s.panel}>
          <h2>مانده همه همکاران تا {dayLabel(month.through)}</h2>
          {people.map((p) => {
            const row = monthBalance(p, month, today)
            return (
              <Link className={s.teamRow} href={href(0, p.id)} onClick={()=>setSection('days')} key={p.id} scroll={false}>
                <b>{p.name}</b>
                <span>
                  {row.period} • {row.amount}
                </span>
              </Link>
            )
          })}
        </section>
      )}
      {section==='queue' && <section className={s.panel}>
        <h2>{clock.canManage ? 'صف بررسی تیم' : 'پیگیری نوبت‌های من'}</h2>
        <small>نوبت‌های باز و در انتظار بررسی از همه ماه‌ها</small>
        {!queue.entries.length && <p>نوبتی در صف نیست.</p>}
        {queue.entries.map((row) => (
          <AttendanceEntry
            key={row.id}
            row={row}
            name={people.find((p) => p.id === row.personId)?.name}
            review={manage ? review : undefined}
          />
        ))}
        <div className={s.controls}>
          {queuePage > 1 && <Link href={href(0, person.id, month.through, queuePage - 1)}>صفحه قبل صف</Link>}
          {queue.nextPage && <Link href={href(0, person.id, month.through, queue.nextPage)}>ادامه صف</Link>}
        </div>
      </section>}
      {section==='days' && <section className={s.panel}>
        <h2 id="work-days" tabIndex={-1}>ریز کارکرد روزانه</h2>
        <Dropdown label="نمایش روزها" look="key" prefix="نمایش روزها" value={dayFilter} onChange={setDayFilter}
          options={[{k:'all',label:'همه روزها'},{k:'recorded',label:'دارای ثبت حضور'},{k:'late',label:'با تأخیر ورود'},{k:'early',label:'با خروج زودتر'},{k:'earlyIn',label:'با ورود زودتر'},{k:'lateOut',label:'با ماندن بعد از شیفت'}]}/>
        {!visibleDays.length && <p>روزی با این وضعیت در بازه انتخابی نیست.</p>}
        {visibleDays.map(({day:d,rows}) => {
            return (
              <details className={s.day} key={person.id + '-' + d.day}>
                <summary>
                  <b>{dayLabel(d.day)}</b>
                  <span>{balance(d.targetMinutes === null ? null : d.workedMs - d.targetMinutes * 60000)}</span>
                  {rows.some((row) => row.status !== 'void' && !row.end) && <small> • خروج ناقص</small>}
                  {rows.some((row) => row.status === 'pending' && row.end) && <small> • در انتظار بررسی</small>}
                </summary>
                <p>
                  کارکرد تأییدشده • {elapsed(d.workedMs)} • موظفی •{' '}
                  {d.targetMinutes === null ? 'تعیین نشده' : duration(d.targetMinutes)}
                </p>
                {d.shifts.map(part => <p key={part.start}>
                  شیفت {toFaDigits(part.start.slice(11))} تا {toFaDigits(part.end.slice(11))}
                  {part.end.slice(0, 10) !== d.day && ' روز بعد'}
                  {part.arrivalMs !== null && ' • ' + (part.arrivalMs === 0 ? 'ورود سر ساعت' : elapsed(Math.abs(part.arrivalMs)) + (part.arrivalMs > 0 ? ' تأخیر ورود' : ' ورود زودتر'))}
                  {part.departureMs !== null && ' • ' + (part.departureMs === 0 ? 'خروج سر ساعت' : elapsed(Math.abs(part.departureMs)) + (part.departureMs < 0 ? ' خروج زودتر' : ' ماندن بعد از شیفت'))}
                  {part.ended && !part.attended && ' • بدون حضور تأییدشده'}
                </p>)}
                {rows.map((row) => (
                  <AttendanceEntry key={row.id} row={row} review={manage ? review : undefined} />
                ))}
                {!rows.length && <small>نوبتی ثبت نشده است.</small>}
              </details>
            )
          })}
      </section>}
    </div>
      {editor && (
        <AttendanceForms
          editor={editor}
          today={today}
          close={() => setEditor(null)}
          saved={(msg) => {
            setNotice(msg)
            setEditor(null)
            startRefresh(() => router.refresh())
          }}
        />
      )}
    </div>
  )
}
