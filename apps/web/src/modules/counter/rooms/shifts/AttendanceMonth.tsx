'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { addMonths, jalaliDayMonth, JALALI_MONTHS } from '@/lib/jalali'
import { toFaDigits } from '@/lib/persian'
import { moveDay } from '@/modules/shifts/time'
import type { Entry } from '@/modules/shifts/attendance/contract'
import { Dropdown } from '../menu/Dropdown'
import counter from '../../components/counter.module.css'
import { AttendanceDays, type DayFilter } from './AttendanceDays'
import { AttendanceEntry } from './AttendanceEntry'
import { AttendanceForms, type Editor } from './AttendanceForms'
import { ShiftChevron } from './ShiftChevron'
import { dayLabel, elapsed, monthBalance, type BalanceSummary, type Clock, type Person, type Plans, type Queue } from './attendanceView'
import { duration } from './timelineLogic'
import s from './attendanceMonth.module.css'

export type MonthSection = 'report' | 'queue' | 'team'

type Props = {
  today: string
  clock: Clock
  person: Person
  people: (Pick<Person, 'id' | 'name' | 'workedMs' | 'targetMinutes'> & BalanceSummary)[]
  plans: Plans
  month: { jy: number; jm: number; start: string; end: string; through: string }
  queue: Queue
  setupLocation: boolean
  queuePage: number
  section: MonthSection
}

export function AttendanceMonth({ today, clock, person, people, plans, month, queue, queuePage, section, setupLocation }: Props) {
  const router = useRouter()
  const [editor, setEditor] = useState<Editor | null>(() => setupLocation ? { kind: 'fence', site: clock.site } : null)
  const [dayFilter, setDayFilter] = useState<DayFilter>('activity')
  const [notice, setNotice] = useState('')
  const [refreshing, startRefresh] = useTransition()
  const manage = clock.canManage && !clock.readOnly && !refreshing
  const shortDate = (day: string) => toFaDigits(jalaliDayMonth(day))
  const monthName = JALALI_MONTHS[month.jm - 1] + ' ' + toFaDigits(month.jy)
  const hasDuty = person.balanceMs !== null
  const headline = monthBalance(person, month, today)
  const dateOptions = Array.from({ length: 31 }, (_, i) => moveDay(month.start, i))
    .filter(day => day <= month.end && day <= today).map(day => ({ k: day, label: shortDate(day) }))
  const sections: { key: MonthSection; name: string }[] = [
    { key: 'report', name: 'گزارش ماه' },
    { key: 'queue', name: clock.canManage ? 'صف بررسی' : 'پیگیری نوبت‌ها' },
  ]
  if (clock.canManage) sections.push({ key: 'team', name: 'کارکرد تیم' })

  function href({ delta = 0, member = person.id, through = month.through, page = 1, tab = section }: {
    delta?: number; member?: number; through?: string; page?: number; tab?: MonthSection
  } = {}) {
    const { jy, jm } = addMonths(month.jy, month.jm, delta)
    const query = new URLSearchParams({ view: 'month', month: jy + '-' + jm })
    if (clock.canManage) query.set('person', String(member))
    if (!delta) query.set('through', through)
    if (tab !== 'report') query.set('section', tab)
    if (tab === 'queue' && page > 1) query.set('queue', String(page))
    return '/counter/shifts?' + query
  }

  function openDays(filter: DayFilter) {
    setDayFilter(filter)
    const heading = document.getElementById('work-days')
    heading?.focus({ preventScroll: true })
    heading?.scrollIntoView({ block: 'start' })
  }

  function review(row: Entry) {
    const name = people.find(p => p.id === row.personId)?.name ?? person.name
    setEditor({ kind: 'review', row, name })
  }

  const compared = person.daily.flatMap(day => day.shifts)
  const comparedEntry = compared.some(shift => shift.arrivalMs !== null)
  const comparedExit = compared.some(shift => shift.departureMs !== null)
  const deviations = [
    { filter: 'late', label: 'تأخیر ورود', time: comparedEntry ? elapsed(person.deviations.lateIn) : '—' },
    { filter: 'early', label: 'خروج زودتر', time: comparedExit ? elapsed(person.deviations.earlyOut) : '—' },
    { filter: 'earlyIn', label: 'ورود زودتر', time: comparedEntry ? elapsed(person.deviations.earlyIn) : '—' },
    { filter: 'lateOut', label: 'ماندن بعد از شیفت', time: comparedExit ? elapsed(person.deviations.lateOut) : '—' },
  ] as const

  return <div className={s.room}>
    <nav className={s.sections} aria-label="بخش‌های کارکرد ماه">
      {sections.map(({ key, name }) => <Link key={key} href={href({ tab: key })} scroll={false}
        aria-current={key === section ? 'page' : undefined}>{name}</Link>)}
    </nav>

    {section !== 'queue' && <div className={s.filters} aria-label="بازه گزارش" role="group">
      <div className={s.monthStep}>
        <Link href={href({ delta: -1 })} className={counter.cBtn} aria-label="ماه قبل" title="ماه قبل">
          <ShiftChevron direction="previous" />
        </Link>
        <strong>{monthName}</strong>
        {month.end < today
          ? <Link href={href({ delta: 1 })} className={counter.cBtn} aria-label="ماه بعد" title="ماه بعد"><ShiftChevron direction="next" /></Link>
          : <button type="button" disabled className={counter.cBtn} aria-label="ماه بعد"><ShiftChevron direction="next" /></button>}
      </div>
      <div className={s.selectors}>
        {clock.canManage && section === 'report' && <Dropdown label="همکار" look="key" prefix="همکار" small
          value={String(person.id)} options={people.map(p => ({ k: String(p.id), label: p.name }))}
          onChange={value => router.push(href({ member: Number(value) }), { scroll: false })} />}
        <Dropdown label="پایان بازه" look="key" prefix="تا روز" small value={month.through}
          options={dateOptions} onChange={value => router.push(href({ through: value }), { scroll: false })} />
      </div>
    </div>}

    {notice && <p className={s.notice} role="status">{notice}</p>}
    {clock.readOnly && <p className={s.notice} role="status">دفتر فقط خواندنی است.</p>}

    {section === 'report' && <>
      <div className={s.overview}>
        <section className={s.summary} aria-label="جمع کارکرد">
          <div className={s.panelHead}>
            <div>
              <h2>{clock.canManage ? person.name : 'کارکرد من'}</h2>
              <p className={s.muted}>از {shortDate(month.start)} تا {shortDate(month.through)}</p>
            </div>
            <button type="button" className={counter.cBtn} onClick={() => openDays(dayFilter)}>
              ریز روزها <ShiftChevron direction="next" />
            </button>
          </div>
          <div className={s.totals}>
            <div>
              <span>کارکرد تأییدشده</span>
              <strong>{elapsed(person.workedMs)}</strong>
            </div>
            <div>
              <span>{hasDuty && person.missingPlanDays ? 'موظفی معلوم' : 'موظفی دوره'}</span>
              <strong>{hasDuty ? duration(person.targetMinutes) : 'تعیین نشده'}</strong>
            </div>
          </div>
          {hasDuty ? <div className={s.net}><span>{headline.period}</span><b>{headline.amount}</b></div>
            : <p className={s.net}>برای محاسبه مانده، ساعت موظفی باید تعیین شود.</p>}
          {hasDuty && <dl className={s.dailyTotals}>
            <div><dt>جمع اضافه‌کاری روزها</dt><dd>{elapsed(person.overtimeMs)}</dd></div>
            <div><dt>جمع کسری کار روزها</dt><dd>{elapsed(person.shortageMs)}</dd></div>
          </dl>}
          {person.missingPlanDays > 0 && hasDuty && <p className={s.muted}>
            {toFaDigits(person.missingPlanDays)} روزِ این بازه موظفی ندارد.
          </p>}
          {manage && <div className={s.actions}>
            <button type="button" className={counter.cBtn} onClick={() => setEditor({ kind: 'plan', id: person.id, name: person.name, plans })}>
              تنظیم موظفی
            </button>
            <button type="button" className={counter.cBtn} onClick={() => setEditor({ kind: 'fence', site: clock.site })}>
              محدوده محل کافه
            </button>
          </div>}
        </section>

        <section className={s.punctuality} aria-labelledby="work-punctuality">
          <div className={s.panelHead}><h2 id="work-punctuality">ورود و خروج نسبت به شیفت</h2></div>
          <div className={s.deviations}>
            {deviations.map(({ filter, label, time }) => <button key={filter} type="button"
              aria-label={'دیدن روزهای ' + label} aria-controls="work-days" onClick={() => openDays(filter)}>
              <span>{label}</span>
              <b>{time}</b>
              <ShiftChevron direction="next" />
            </button>)}
          </div>
          {!comparedEntry && !comparedExit && <p className={s.muted}>هنوز ثبت حضوری برای مقایسه با شیفت وجود ندارد.</p>}
          {person.deviations.withoutRecord > 0 && <button type="button" className={s.exceptionLink}
            onClick={() => openDays('unconfirmed')}>
            {toFaDigits(person.deviations.withoutRecord)} بازه شیفت بدون حضور تأییدشده <ShiftChevron direction="next" />
          </button>}
          {(person.pendingCount > 0 || person.incompleteCount > 0) && <Link className={s.exceptionLink} href={href({ tab: 'queue' })} scroll={false}>
            {[person.pendingCount > 0 && toFaDigits(person.pendingCount) + ' در انتظار بررسی',
              person.incompleteCount > 0 && toFaDigits(person.incompleteCount) + ' بدون ثبت خروج'].filter(Boolean).join(' • ')}
            <ShiftChevron direction="next" />
          </Link>}
        </section>
      </div>
      <AttendanceDays person={person} filter={dayFilter} setFilter={setDayFilter} review={manage ? review : undefined} />
    </>}

    {section === 'team' && <section className={s.breakdown}>
      <div className={s.panelHead}>
        <div>
          <h2>کارکرد تیم</h2>
          <p className={s.muted}>تا {dayLabel(month.through)}</p>
        </div>
      </div>
      <div className={s.teamList}>
        {people.map(member => {
          const memberBalance = monthBalance(member, month, today)
          return <Link className={s.teamRow} href={href({ member: member.id, tab: 'report' })} key={member.id} scroll={false}>
            <strong>{member.name}</strong>
            <span className={s.dayTime}><small>کارکرد تأییدشده</small><b>{elapsed(member.workedMs)}</b></span>
            <span className={s.dayTime}><small>موظفی دوره</small><b>{member.balanceMs === null ? 'تعیین نشده' : duration(member.targetMinutes)}</b></span>
            <small className={s.teamBalance}>{member.balanceMs === null ? 'مانده قابل محاسبه نیست' : memberBalance.period + ' • ' + memberBalance.amount}</small>
            <ShiftChevron direction="next" />
          </Link>
        })}
      </div>
    </section>}

    {section === 'queue' && <section className={s.breakdown}>
      <div className={s.panelHead}>
        <div>
          <h2>{clock.canManage ? 'صف بررسی تیم' : 'پیگیری نوبت‌های من'}</h2>
          <p className={s.muted}>نوبت‌های باز و در انتظار بررسی از همه ماه‌ها</p>
        </div>
      </div>
      {!queue.entries.length && <p className={s.empty}>نوبتی در صف نیست.</p>}
      <div className={s.queueList}>
        {queue.entries.map(row => <AttendanceEntry key={row.id} row={row}
          name={clock.canManage ? people.find(member => member.id === row.personId)?.name : undefined} review={manage ? review : undefined} />)}
      </div>
      {(queuePage > 1 || queue.nextPage) && <div className={s.actions}>
        {queuePage > 1 && <Link className={counter.cBtn} href={href({ page: queuePage - 1 })}>صفحه قبل</Link>}
        {queue.nextPage && <Link className={counter.cBtn} href={href({ page: queue.nextPage })}>صفحه بعد</Link>}
      </div>}
    </section>}

    {editor && <AttendanceForms editor={editor} today={today} close={() => setEditor(null)}
      saved={message => {
        setNotice(message)
        setEditor(null)
        startRefresh(() => router.refresh())
      }} />}
  </div>
}
