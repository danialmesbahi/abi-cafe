'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState, useTransition } from 'react'
import { addMonths, jalaliDayMonth, JALALI_MONTHS } from '@/lib/jalali'
import { toFaDigits } from '@/lib/persian'
import { moveDay } from '@/modules/shifts/time'
import type { Entry } from '@/modules/shifts/attendance/contract'
import type { AttendanceQueue } from '@/modules/shifts/attendance/recordState'
import { Dropdown } from '../menu/Dropdown'
import c from '../../components/counter.module.css'
import { AttendanceDays, type DayFilter } from './AttendanceDays'
import { AttendanceEntry } from './AttendanceEntry'
import { AttendanceForms, type Editor } from './AttendanceForms'
import { carryCalendarContext, shiftWorkspaceHref } from './calendarContext'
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
  queue: Queue | null
  setupLocation: boolean
  queuePage: number
  queueState: AttendanceQueue
  asOf: number
  section: MonthSection
}

export function AttendanceMonth({ today, clock, person, people, plans, month, queue, queuePage, queueState, asOf, section, setupLocation }: Props) {
  const router = useRouter()
  const currentQuery = useSearchParams()
  const [editor, setEditor] = useState<Editor | null>(() => setupLocation ? { kind: 'fence', site: clock.site } : null)
  const [dayFilter, setDayFilter] = useState<DayFilter>('activity')
  const [notice, setNotice] = useState('')
  const [refreshing, startRefresh] = useTransition()
  const manage = clock.canManage && !clock.readOnly && !refreshing
  const shortDate = (day: string) => toFaDigits(jalaliDayMonth(day))
  const monthName = JALALI_MONTHS[month.jm - 1] + ' ' + toFaDigits(month.jy)
  const hasDuty = person.balanceMs !== null
  const headline = monthBalance(person, month, today)
  const dateOptions = Array.from({ length: 31 }, (_, index) => moveDay(month.start, index))
    .filter(day => day <= month.end && day <= today)
    .map(day => ({ k: day, label: shortDate(day) }))
  const queueName = clock.canManage ? 'بررسی نوبت‌های حضور' : 'پیگیری نوبت‌های من'
  const sections: { key: MonthSection; name: string }[] = [
    { key: 'report', name: 'گزارش فردی' },
    { key: 'queue', name: queueName },
  ]
  if (clock.canManage) sections.splice(1, 0, { key: 'team', name: 'کارکرد تیم' })

  function href({ delta = 0, member = person.id, through = month.through, page = 1, tab = section, state = queueState }: {
    delta?: number; member?: number; through?: string; page?: number; tab?: MonthSection; state?: AttendanceQueue
  } = {}) {
    const { jy, jm } = addMonths(month.jy, month.jm, delta)
    const query = new URLSearchParams({ view: 'month', month: jy + '-' + jm })
    if (clock.canManage) query.set('person', String(member))
    if (!delta) query.set('through', through)
    if (tab !== 'report') query.set('section', tab)
    if (tab === 'queue') {
      if (page > 1) query.set('queue', String(page))
      if (state === 'active') query.set('queueState', state)
    }
    return shiftWorkspaceHref(carryCalendarContext(query, currentQuery, 'month', 'month'))
  }

  function openDays(filter: DayFilter) {
    setDayFilter(filter)
    const heading = document.getElementById('work-days')
    heading?.focus({ preventScroll: true })
    heading?.scrollIntoView({ block: 'start' })
  }

  function review(row: Entry) {
    const name = people.find(member => member.id === row.personId)?.name ?? person.name
    setEditor({ kind: 'review', row, name })
  }

  const compared = person.daily.flatMap(day => day.shifts)
  const comparedEntry = compared.some(shift => shift.arrivalMs !== null)
  const comparedExit = compared.some(shift => shift.departureMs !== null)
  const deviations = [
    { filter: 'late', label: 'تأخیر ورود', time: comparedEntry ? elapsed(person.deviations.lateIn) : null },
    { filter: 'early', label: 'خروج زودتر', time: comparedExit ? elapsed(person.deviations.earlyOut) : null },
    { filter: 'earlyIn', label: 'ورود زودتر', time: comparedEntry ? elapsed(person.deviations.earlyIn) : null },
    { filter: 'lateOut', label: 'ماندن بعد از شیفت', time: comparedExit ? elapsed(person.deviations.lateOut) : null },
  ] as const
  const followUp = [
    person.pendingCount > 0 && toFaDigits(person.pendingCount) + ' نوبت در انتظار بررسی',
    person.incompleteCount > 0 && toFaDigits(person.incompleteCount) + ' نوبت بدون ثبت خروج',
  ].filter(Boolean).join('، ')

  const controls = <div className={s.filters} aria-label="بازه گزارش" role="group">
    <div className={s.monthStep}>
      <Link href={href({ delta: -1 })} className={c.cBtn} aria-label="ماه قبل" title="ماه قبل">
        <ShiftChevron direction="previous" />
      </Link>
      <strong>{monthName}</strong>
      {month.end < today
        ? <Link href={href({ delta: 1 })} className={c.cBtn} aria-label="ماه بعد" title="ماه بعد"><ShiftChevron direction="next" /></Link>
        : <button type="button" disabled className={c.cBtn} aria-label="ماه بعد"><ShiftChevron direction="next" /></button>}
    </div>
    {clock.canManage && section === 'report' && <Dropdown label="همکار" look="key" prefix="همکار" small
      value={String(person.id)} options={people.map(member => ({ k: String(member.id), label: member.name }))}
      onChange={value => router.push(href({ member: Number(value) }), { scroll: false })} />}
  </div>

  const cutoff = <Dropdown label="پایان بازه" look="key" prefix="تا روز" small value={month.through}
    options={dateOptions} onChange={value => router.push(href({ through: value }), { scroll: false })} />

  return <div className={s.room}>
    <nav className={s.sections} aria-label="بخش‌های کارکرد ماه">
      {sections.map(({ key, name }) => <Link key={key} href={href({ tab: key })} scroll={false}
        aria-current={key === section ? 'page' : undefined}>{name}</Link>)}
    </nav>

    {notice && <p className={s.notice} role="status">{notice}</p>}
    {clock.readOnly && <p className={s.notice} role="status">کارکرد در حالت مشاهده است.</p>}

    {section === 'report' && <>
      <section className={s.workbook} aria-label="جمع کارکرد">
        {controls}
        <div className={s.summary}>
          <div className={s.panelHead}>
            <div>
              <h2>{person.id === clock.meId ? 'کارکرد من' : person.name}</h2>
              <p className={s.muted}>از {shortDate(month.start)} تا {shortDate(month.through)}</p>
            </div>
            <button type="button" className={c.cBtn} onClick={() => openDays('activity')}>
              دیدن کارکرد روزها <ShiftChevron direction="next" />
            </button>
          </div>

          <dl className={s.totals}>
            <div><dt>ساعت کارِ تأییدشده</dt><dd>{elapsed(person.workedMs)}</dd></div>
            <div><dt>ساعت کاری مورد انتظار{hasDuty && person.missingPlanDays > 0 && ' (روزهای تعیین‌شده)'}</dt>
              <dd>{hasDuty ? duration(person.targetMinutes) : 'تعیین نشده'}</dd></div>
          </dl>

          {hasDuty ? <div className={s.net}><b>{headline.amount}</b><span>{headline.period}</span></div>
            : <p className={s.net}>بعد از تعیین ساعت کاری، اختلاف ساعت‌ها اینجا نمایش داده می‌شود.</p>}
          {hasDuty && person.missingPlanDays > 0 && <p className={s.muted}>
            برای {toFaDigits(person.missingPlanDays)} روز ساعت کاری تعیین نشده.
          </p>}
          {person.activeCount > 0 && <p className={s.muted}>
            {toFaDigits(person.activeCount)} نوبت در حال کار است. ساعت آن پس از ثبت خروج و تأیید حساب می‌شود.
          </p>}
          {followUp && <Link className={s.exceptionLink} href={href({ tab: 'queue', state: 'review' })} scroll={false}>
            {followUp}<ShiftChevron direction="next" />
          </Link>}
        </div>
        <details className={s.disclosure}>
          <summary>{manage ? 'بازه گزارش و تنظیمات حضور' : 'تغییر روز پایان گزارش'}</summary>
          <div className={s.actions}>
            {cutoff}
            {manage && <>
              <button type="button" className={c.cBtn} onClick={() => setEditor({ kind: 'plan', id: person.id, name: person.name, plans })}>
                تنظیم ساعت کاری
              </button>
              <button type="button" className={c.cBtn} onClick={() => setEditor({ kind: 'fence', site: clock.site })}>
                تنظیم محدوده کافه
              </button>
            </>}
          </div>
        </details>
      </section>

      <AttendanceDays person={person} asOf={asOf} filter={dayFilter} setFilter={setDayFilter} review={manage ? review : undefined} insights={
        <details className={s.disclosure}>
          <summary>تأخیر، اضافه‌کاری و اختلاف ساعت‌ها</summary>
          <div className={s.insights}>
            {hasDuty && <dl className={s.dailyTotals}>
              <div><dt>جمع اضافه‌کاری روزها</dt><dd>{elapsed(person.overtimeMs)}</dd></div>
              <div><dt>جمع کسری کار روزها</dt><dd>{elapsed(person.shortageMs)}</dd></div>
            </dl>}
            <div className={s.deviations}>
              {deviations.map(({ filter, label, time }) => <button key={filter} type="button"
                aria-label={'دیدن روزهای ' + label} onClick={() => setDayFilter(filter)}>
                <span>{label}</span><b>{time ?? 'بدون مقایسه'}</b><ShiftChevron direction="next" />
              </button>)}
            </div>
            {person.deviations.withoutRecord > 0 && <button type="button" className={s.exceptionLink}
              onClick={() => setDayFilter('unconfirmed')}>
              {toFaDigits(person.deviations.withoutRecord)} بازه شیفت بدون حضور تأییدشده <ShiftChevron direction="next" />
            </button>}
          </div>
        </details>
      } />
    </>}

    {section === 'team' && <section className={s.workbook} aria-labelledby="work-team">
      {controls}
      <div className={s.summary}>
        <div className={s.panelHead}>
          <div>
            <h2 id="work-team">کارکرد تیم</h2>
            <p className={s.muted}>روی نام همکار بزن تا گزارش روزهایش را ببینی.</p>
          </div>
          {cutoff}
        </div>
        <div className={s.teamList}>
          {people.map(member => {
            const memberBalance = monthBalance(member, month, today)
            return <Link className={s.teamRow} href={href({ member: member.id, tab: 'report' })} key={member.id} scroll={false}>
              <strong>{member.name}</strong>
              <span className={s.dayTime}><small>ساعت کارِ تأییدشده</small><b>{elapsed(member.workedMs)}</b></span>
              <span className={s.dayTime}><small>ساعت کاری مورد انتظار</small><b>{member.balanceMs === null ? 'تعیین نشده' : duration(member.targetMinutes)}</b></span>
              <small className={s.teamBalance}>{member.balanceMs === null ? 'اختلاف ساعت‌ها هنوز مشخص نیست' : memberBalance.amount}</small>
              <ShiftChevron direction="next" />
            </Link>
          })}
        </div>
      </div>
    </section>}

    {section === 'queue' && queue && <section className={s.breakdown} aria-labelledby="work-queue">
      <div className={s.panelHead}>
        <div>
          <h2 id="work-queue">{queueName}</h2>
          <p className={s.muted}>{queueState === 'active'
            ? 'نوبت‌هایی که ورودشان ثبت شده و هنوز در جریان‌اند.'
            : 'نوبت‌های منتظر تأیید و خروج‌های فراموش‌شده از همه ماه‌ها.'}</p>
        </div>
      </div>
      <nav className={s.sections} aria-label="وضعیت نوبت حضور">
        <Link href={href({ state: 'review' })} scroll={false} aria-current={queueState === 'review' ? 'page' : undefined}>نیازمند بررسی</Link>
        <Link href={href({ state: 'active' })} scroll={false} aria-current={queueState === 'active' ? 'page' : undefined}>در حال کار</Link>
      </nav>
      {!queue.entries.length && <p className={s.empty}>{queueState === 'active'
        ? (clock.canManage ? 'در حال حاضر هیچ همکاری در حال کار نیست.' : 'نوبت در حال کار نداری.')
        : 'نوبتی برای بررسی وجود ندارد.'}</p>}
      <div className={s.queueList}>
        {queue.entries.map(row => <AttendanceEntry key={row.id} row={row} asOf={queue.asOf}
          name={clock.canManage ? people.find(member => member.id === row.personId)?.name : undefined}
          review={manage && queueState === 'review' ? review : undefined} />)}
      </div>
      {(queuePage > 1 || queue.nextPage) && <div className={s.actions}>
        {queuePage > 1 && <Link className={c.cBtn} href={href({ page: queuePage - 1 })}>صفحه قبل</Link>}
        {queue.nextPage && <Link className={c.cBtn} href={href({ page: queue.nextPage })}>صفحه بعد</Link>}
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
