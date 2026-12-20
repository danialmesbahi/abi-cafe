'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useRef, useState, useTransition } from 'react'
import { jalaliDayMonth, JALALI_MONTHS } from '@/lib/jalali'
import { toFaDigits } from '@/lib/persian'
import { moveDay } from '@/modules/shifts/time'
import type { Entry } from '@/modules/shifts/attendance/contract'
import { Icon } from '@/ui/Icon'
import { Empty } from '@/ui/Empty'
import { Dropdown } from '../menu/Dropdown'
import c from '../../components/counter.module.css'
import { PersonButton } from '../../people/PersonSheet'
import pp from '../../people/people.module.css'
import { AttendanceDays, type DayFilter } from './AttendanceDays'
import { AttendanceForms, type Editor } from './AttendanceForms'
import { AttendanceSections } from './AttendanceSections'
import { attendanceMonthHref, attendanceReceiptHref, type AttendanceLinkOptions, type AttendanceSection, type AttendanceWindow } from './attendanceRoute'
import { elapsed, monthBalance, type BalanceSummary, type Clock, type Person, type Plans } from './attendanceView'
import { duration } from './timelineLogic'
import s from './attendanceMonth.module.css'

type Props = {
  today: string
  clock: Clock
  person: Person
  people: (Pick<Person, 'id' | 'name' | 'workedMs' | 'workedWithoutTargetMs' | 'targetMinutes'> &
    BalanceSummary & { withoutReceipt: number })[]
  plans: Plans
  month: AttendanceWindow
  setupLocation: boolean
  asOf: number
  receiptDay?: string
  receiptId?: number
  relocatedReceiptHref?: string
  section: Exclude<AttendanceSection, 'queue'>
}

function followUpLabels(person: Pick<BalanceSummary, 'pendingCount' | 'incompleteCount'>) {
  return [
    person.pendingCount > 0 && toFaDigits(person.pendingCount) + ' نوبت در انتظار بررسی',
    person.incompleteCount > 0 && toFaDigits(person.incompleteCount) + ' نوبت بدون ثبت خروج',
  ].filter(Boolean).join('، ')
}

export function AttendanceMonth({
  today, clock, person, people, plans, month, asOf, receiptDay, receiptId, relocatedReceiptHref, section, setupLocation,
}: Props) {
  const router = useRouter()
  const currentQuery = useSearchParams()
  const [editor, setEditor] = useState<Editor | null>(() => setupLocation ? { kind: 'fence', site: clock.site } : null)
  const [dayFilter, setDayFilter] = useState<DayFilter>('activity')
  const [notice, setNotice] = useState<{ message: string; href?: string }>()
  const noticeHref = notice?.href
  const [receiptFocus, setReceiptFocus] = useState(0)
  const [refreshing, startRefresh] = useTransition()
  const noticeLink = useRef<HTMLAnchorElement>(null)
  const focusNotice = useRef(false)
  const requestedReceiptId = currentQuery.get('receiptId')
  const teamFilter = currentQuery.get('teamFilter') === 'follow-up' ? 'follow-up' : 'all'
  const manage = clock.canManage && !clock.readOnly && !refreshing
  const shortDate = (day: string) => toFaDigits(jalaliDayMonth(day))
  const monthName = JALALI_MONTHS[month.jm - 1] + ' ' + toFaDigits(month.jy)
  const hasDuty = person.balanceMs !== null
  const provisionalDuty = person.daily.some(day => day.targetMinutes !== null && day.provisional)
  const headline = monthBalance(person, month, today)
  const dateOptions = Array.from({ length: 31 }, (_, index) => moveDay(month.start, index))
    .filter(day => day <= month.end && day <= today)
    .map(day => ({ k: day, label: shortDate(day) }))

  useEffect(() => {
    if (receiptDay) setDayFilter('activity')
  }, [person.id, receiptDay, requestedReceiptId])

  useEffect(() => {
    // The action can refresh this report before the manager has seen its confirmation.
    if (relocatedReceiptHref && !editor && !refreshing && !noticeHref) {
      router.replace(relocatedReceiptHref, { scroll: false })
    }
  }, [editor, noticeHref, refreshing, relocatedReceiptHref, router])

  useEffect(() => {
    const link = noticeLink.current
    if (editor || refreshing || !focusNotice.current || !link) return
    focusNotice.current = false
    link.focus({ preventScroll: true })
    link.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }, [editor, notice, refreshing])

  function href(options: AttendanceLinkOptions = {}) {
    return attendanceMonthHref(currentQuery, month, clock.canManage, { tab: section, member: person.id, ...options })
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
  const followUp = followUpLabels(person)
  const needsFollowUp = people.filter(member => member.pendingCount || member.incompleteCount || member.withoutReceipt)
  const team = teamFilter === 'follow-up' ? needsFollowUp : people

  const controls = <div className={s.filters} aria-label="بازه گزارش" role="group">
    <div className={s.monthStep}>
      <Link href={href({ delta: -1 })} className={c.cBtn} aria-label="ماه قبل" title="ماه قبل">
        <Icon name="chevronRight" size={18} stroke={2.2} />
      </Link>
      <strong>{monthName}</strong>
      {month.end < today
        ? <Link href={href({ delta: 1 })} className={c.cBtn} aria-label="ماه بعد" title="ماه بعد"><Icon name="chevronLeft" size={18} stroke={2.2} /></Link>
        : <button type="button" disabled className={c.cBtn} aria-label="ماه بعد"><Icon name="chevronLeft" size={18} stroke={2.2} /></button>}
    </div>
    {clock.canManage && section === 'report' && <Dropdown label="همکار" look="key" prefix="همکار" small
      value={String(person.id)} options={people.map(member => ({ k: String(member.id), label: member.name }))}
      onChange={value => router.push(href({ member: Number(value) }), { scroll: false })} />}
  </div>

  const cutoff = <Dropdown label="پایان بازه" look="key" prefix="تا روز" small value={month.through}
    options={dateOptions} onChange={value => router.push(href({ through: value }), { scroll: false })} />

  return <div className={s.room}>
    <AttendanceSections section={section} manager={clock.canManage} href={tab => href({ tab })} />

    {notice && (noticeHref ? <div className={s.queueNotice + ' ' + s.receiptCue}>
      <p className={s.notice} role="status">{notice.message}</p>
      <Link ref={noticeLink} className={c.cBtn} href={noticeHref} scroll={false} onNavigate={event => {
        setDayFilter('activity')
        const destination = new URL(noticeHref, window.location.href)
        if (destination.searchParams.get('receiptId') === String(receiptId) && destination.searchParams.get('receiptDay') === receiptDay)
          setReceiptFocus(value => value + 1)
        if (destination.href === window.location.href) event.preventDefault()
      }}>دیدن رسید در کارکرد روز</Link>
    </div> : <p className={s.notice} role="status">{notice.message}</p>)}
    {relocatedReceiptHref && !noticeHref && !editor && !refreshing && <div className={s.queueNotice + ' ' + s.receiptCue}>
      <p className={s.notice} role="status">در حال باز کردن روز رسید…</p>
      <Link className={c.cBtn} href={relocatedReceiptHref} replace scroll={false}>باز کردن روز رسید</Link>
    </div>}
    {clock.readOnly && <p className={s.notice} role="status">کارکرد در حالت مشاهده است.</p>}

    {section === 'report' && <>
      <section className={s.workbook} aria-label="جمع کارکرد">
        {controls}
        <div className={s.summary}>
          <div className={s.panelHead}>
            <div>
              <h2>
                {person.id === clock.meId ? 'کارکرد من' : <PersonButton person={{ id: person.id, name: person.name }} className={pp.name44}>{person.name}</PersonButton>}
              </h2>
              <p className={s.muted}>از {shortDate(month.start)} تا {shortDate(month.through)}</p>
            </div>
            <button type="button" className={c.cBtn} onClick={() => openDays('activity')}>
              دیدن کارکرد روزها <Icon name="chevronLeft" size={18} stroke={2.2} />
            </button>
          </div>

          <dl className={s.totals}>
            <div><dt>ساعت کارِ تأییدشده</dt><dd>{elapsed(person.workedMs)}</dd></div>
            <div><dt>ساعت کاری مورد انتظار{hasDuty && person.missingPlanDays > 0 && ' (روزهای تعیین‌شده)'}</dt>
              <dd className={s.dutyValue}>
                <span>{hasDuty ? duration(person.targetMinutes) : 'تعیین نشده'}</span>
                {manage && <button type="button" className={c.cBtn + ' ' + s.dutyAction}
                  onClick={() => setEditor({ kind: 'plan', id: person.id, name: person.name, plans })}>
                  تنظیم ساعت کاری
                </button>}
              </dd>
            </div>
          </dl>

          {hasDuty ? <div className={s.net}><b>{headline.amount}</b><span>{headline.period}</span></div>
            : <p className={s.net}>بعد از تعیین ساعت کاری، اختلاف ساعت‌ها اینجا نمایش داده می‌شود.</p>}
          {hasDuty && person.missingPlanDays > 0 && <p className={s.muted}>
            برای {toFaDigits(person.missingPlanDays)} روز ساعت کاری تعیین نشده. مانده از روزهایی حساب می‌شود که موظفی‌شان تعیین شده است.
          </p>}
          {person.workedWithoutTargetMs > 0 && <p className={s.muted}>
            {elapsed(person.workedWithoutTargetMs)} از کار تأییدشده مربوط به روزهایی با موظفی نامشخص است.
          </p>}
          {person.activeCount > 0 && <Link className={s.exceptionLink} href={href({ tab: 'queue', scope: 'report', state: 'active' })}>
            {toFaDigits(person.activeCount)} نوبت در حال کار <Icon name="chevronLeft" size={18} stroke={2.2} />
          </Link>}
          {followUp && <Link className={s.exceptionLink} href={href({ tab: 'queue', scope: 'report' })}>
            <span className={s.followUpLabel}><strong>{manage ? 'بررسی نوبت‌های این بازه' : 'دیدن نوبت‌های این بازه'}</strong><small>{followUp}</small></span>
            <Icon name="chevronLeft" size={18} stroke={2.2} />
          </Link>}
          {person.deviations.withoutReceipt > 0 && <button type="button" className={s.exceptionLink}
            onClick={() => openDays('withoutReceipt')}>
            {toFaDigits(person.deviations.withoutReceipt)} بازه بدون رسید هم‌زمان <Icon name="chevronLeft" size={18} stroke={2.2} />
          </button>}
        </div>
        <details className={s.disclosure}>
          <summary>{manage ? 'بازه گزارش و تنظیمات حضور' : 'تغییر روز پایان گزارش'}</summary>
          <div className={s.actions}>
            {cutoff}
            {manage && <button type="button" className={c.cBtn} onClick={() => setEditor({ kind: 'fence', site: clock.site })}>
              تنظیم محدوده کافه
            </button>}
          </div>
        </details>
      </section>

      <AttendanceDays person={person} asOf={asOf} filter={dayFilter} setFilter={setDayFilter} receiptDay={receiptDay} receiptId={receiptId}
        receiptHref={receipt => attendanceReceiptHref(currentQuery, receipt, today, { manager: clock.canManage, report: month })}
        receiptFocus={receiptFocus} review={manage ? review : undefined} insights={
        <details className={s.disclosure}>
          <summary>تأخیر، اضافه‌کاری و اختلاف ساعت‌ها</summary>
          <div className={s.insights}>
            {hasDuty && <>
              {provisionalDuty && <p className={s.muted}>جمع اختلاف روزها موقت است و با پایان روز یا تکمیل نوبت‌ها می‌تواند تغییر کند.</p>}
              <dl className={s.dailyTotals}>
                <div><dt>جمع اضافه‌کاری روزها</dt><dd>{elapsed(person.overtimeMs)}</dd></div>
                <div><dt>جمع کسری کار روزها</dt><dd>{elapsed(person.shortageMs)}</dd></div>
              </dl>
            </>}
            <div className={s.deviations}>
              {deviations.map(({ filter, label, time }) => <button key={filter} type="button"
                aria-label={'دیدن روزهای ' + label} onClick={() => openDays(filter)}>
                <span>{label}</span><b>{time ?? 'بدون مقایسه'}</b><Icon name="chevronLeft" size={18} stroke={2.2} />
              </button>)}
            </div>
            {person.deviations.ambiguousSegments > 0 && <button type="button" className={s.exceptionLink}
              onClick={() => openDays('ambiguous')}>
              {toFaDigits(person.deviations.ambiguousSegments)} بازه نیازمند تطبیق ساعت شیفت <Icon name="chevronLeft" size={18} stroke={2.2} />
            </button>}
            {person.deviations.withoutRecord > 0 && <button type="button" className={s.exceptionLink}
              onClick={() => openDays('unconfirmed')}>
              {toFaDigits(person.deviations.withoutRecord)} بازه شیفت بدون حضور تأییدشده <Icon name="chevronLeft" size={18} stroke={2.2} />
            </button>}
          </div>
        </details>
      } />
    </>}

    {section === 'team' && <section className={s.workbook} aria-labelledby="work-team">
      {controls}
      <div className={s.summary}>
        <div className={s.panelHead}>
          <h2 id="work-team">کارکرد تیم</h2>
          {cutoff}
        </div>
        <div className={s.teamFilters}>
          <Dropdown label="نمایش همکاران" look="key" small value={teamFilter}
            options={[
              { k: 'all', label: 'همه همکاران' },
              { k: 'follow-up', label: 'نیازمند پیگیری (' + toFaDigits(needsFollowUp.length) + ')' },
            ]} onChange={value => router.push(href({ teamFilter: value === 'follow-up' ? 'follow-up' : 'all' }), { scroll: false })} />
          <p className={s.muted} role="status">{toFaDigits(team.length)} همکار در این فهرست</p>
        </div>
        {!team.length && <Empty surface="staff" line className={s.empty}>
          {teamFilter === 'follow-up' ? 'در بازه انتخابی موردی برای پیگیری نیست.' : 'همکاری برای نمایش در این گزارش نیست.'}
        </Empty>}
        <div className={s.teamList}>
          {team.map(member => {
            const memberBalance = monthBalance(member, month, today)
            const followUp = followUpLabels(member)
            return <Link className={s.teamRow} href={href({ member: member.id, tab: 'report' })} key={member.id} scroll={false}>
              <span className={s.teamPerson}>
                <strong>{member.name}</strong>
                {followUp && <small>{followUp}</small>}
                {member.withoutReceipt > 0 && <small>{toFaDigits(member.withoutReceipt)} بازه بدون رسید هم‌زمان</small>}
              </span>
              <span className={s.dayTime}><small>ساعت کارِ تأییدشده</small><b>{elapsed(member.workedMs)}</b></span>
              <span className={s.dayTime}><small>ساعت کاری مورد انتظار</small><b>{member.balanceMs === null ? 'تعیین نشده' : duration(member.targetMinutes)}</b></span>
              <span className={s.teamBalance}>
                <span>{member.balanceMs === null ? 'اختلاف ساعت‌ها هنوز مشخص نیست'
                  : (member.hasProvisionalDays ? 'موقت • ' : '') + memberBalance.amount}</span>
                {member.workedWithoutTargetMs > 0 && <span>
                  {elapsed(member.workedWithoutTargetMs)} کار با موظفی نامشخص
                </span>}
              </span>
              <Icon name="chevronLeft" size={18} stroke={2.2} />
            </Link>
          })}
        </div>
      </div>
    </section>}

    {editor && <AttendanceForms editor={editor} today={today} close={() => setEditor(null)}
      saved={(message, receipt) => {
        setNotice({ message, href: receipt ? attendanceReceiptHref(currentQuery, receipt, today, {
          manager: clock.canManage, report: month,
        }) : undefined })
        focusNotice.current = !!receipt
        setEditor(null)
        startRefresh(() => router.refresh())
      }} />}
  </div>
}
