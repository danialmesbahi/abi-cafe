import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { Absence, Shift, ShiftBoard } from '@/modules/shifts/contract'
import type { CoverageBand } from '@/modules/shifts/coverage'
import { overlaps, tehranMinute } from '@/modules/shifts/time'
import counter from '../../components/counter.module.css'
import { ShiftSheet } from './ShiftSheet'
import { Dropdown } from '../menu/Dropdown'
import { CalendarRow, hourText, type CalendarAdjustment } from './CalendarRow'
import { CalendarBarActions } from './CalendarBarActions'
import { calendarDay, type CalendarEntry } from './calendarLayout'
import { absenceDraft, absencePeriod, dateLabel, dayWindow, duration, offset, stamp, type Draft, spanLabel } from './timelineLogic'
import s from './planner.module.css'

type Props = {
  board: ShiftBoard
  day: string
  today: string
  filter: number | null
  focus?: { minute: number }
  setFilter: (id: number | null) => void
  toolbar: ReactNode
  coverage: ReactNode
  coverageBand?: CoverageBand
  returnToCoverage: () => void
  destination: ReactNode
  create: ((kind: 'shift' | 'absence', day: string, start?: number, end?: number, member?: number) => void) | null
  open: (draft: Draft, index: number) => void
  review: (draft: Draft, index: number) => void
  copy: (draft: Draft, index: number) => void
  mayEditAbsence: (absence: Absence) => boolean
  repeatForOthers: (draft: Draft) => void
  manageSeries: (shift: Shift) => void
  manageAbsenceSeries: (absence: Absence) => void
  requests: () => void
}

export function DayBook({ board, day, today, filter, focus, setFilter, toolbar, coverage, coverageBand, returnToCoverage,
  destination, create, open, review, copy, mayEditAbsence, repeatForOthers, manageSeries, manageAbsenceSeries, requests }: Props) {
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
  const coverageHeading = useRef<HTMLHeadingElement>(null)
  const people = useMemo(() => board.people.filter(person => coverageBand
    ? person.title?.trim() === coverageBand.role
    : filter === null || person.id === filter), [board.people, coverageBand, filter])
  const entries = useMemo(() => {
    const result = calendarDay(board, day, coverageBand ? null : filter)
    if (!coverageBand) return result
    const visibleIds = new Set(people.map(person => person.id))
    return result.filter(entry => visibleIds.has(entry.draft.personId!))
  }, [board, day, filter, coverageBand, people])
  const coverageRange = coverageBand ? { start: offset(day, coverageBand.start), end: offset(day, coverageBand.end) } : null
  const actionsId = useId()
  const keyboardHintId = useId()
  const coverageHeadingId = useId()
  const [bar, setBar] = useState<{ key: string; anchor: HTMLButtonElement } | null>(null)
  const [stagedAdjustment, setAdjustment] = useState<CalendarAdjustment | null>(null)
  const adjustment = create && stagedAdjustment && entries.some(entry => entry.key === stagedAdjustment.entry.key)
    ? stagedAdjustment : null
  const closeBar = useCallback(() => setBar(null), [])
  const [list, setList] = useState<'all' | 'conflicts' | null>(null)
  const focusedPersonId = board.canManage ? coverageBand ? null : filter : board.meId
  const dayTotal = focusedPersonId === null ? null : board.minutes.find(
    total => total.personId === focusedPersonId && total.day === day,
  )?.minutes ?? 0
  function canAdjust(entry: CalendarEntry) {
    const source = entry.draft.source
    return !!source && ('segments' in source ? board.canManage && !!create : mayEditAbsence(source))
  }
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
  const showTime = useCallback((minute: number, lead = 0) => {
    const frame = viewport.current
    const track = frame?.querySelector<HTMLElement>('[data-agenda-day]')
    if (!frame || !track?.clientWidth) return false
    const pixelsPerMinute = track.clientWidth / 1440
    const frozenWidth = track.previousElementSibling?.getBoundingClientRect().width ?? 0
    const visibleWidth = Math.max(0, frame.clientWidth - frozenWidth)
    const leadWidth = Math.min(lead * pixelsPerMinute, visibleWidth / 4)
    frame.scrollLeft = Math.min(0, leadWidth - minute * pixelsPerMinute)
    return true
  }, [])
  const positionedDay = useRef('')
  const positionedFocus = useRef<Props['focus'] | CoverageBand>(undefined)
  useLayoutEffect(() => {
    const key = day + '/' + filter
    const target = coverageBand ?? focus
    const minute = coverageBand ? offset(day, coverageBand.start) : focus?.minute
    if (target && target !== positionedFocus.current && minute !== undefined && Number.isFinite(minute)) {
      if (showTime(Math.max(0, Math.min(minute, 1440)), 45)) {
        positionedFocus.current = target
        positionedDay.current = key
      }
      return
    }
    if (positionedDay.current === key) return
    if (showTime(Math.max(0, firstMinute - 45))) positionedDay.current = key
  }, [day, firstMinute, filter, focus, coverageBand, people.length, showTime])
  useEffect(() => {
    if (!coverageBand) return
    const frame = requestAnimationFrame(() => {
      const heading = coverageHeading.current
      const firstRow = viewport.current?.querySelector('[data-agenda-day]')
      if (!heading) return
      if (firstRow && firstRow.getBoundingClientRect().bottom > window.innerHeight)
        heading.closest('section')?.scrollIntoView({ block: 'center' })
      heading.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(frame)
  }, [coverageBand])
  const kind = board.canManage ? 'shift' : 'absence'
  const pastPersonalDay = !board.canManage && day < today
  const canAdd = !pastPersonalDay && create
  const nowInDay = now.startsWith(day) ? offset(day, now) : null
  const firstAbsenceMinute = kind === 'absence' && nowInDay !== null ? (Math.floor(nowInDay / 15) + 1) * 15 : 0
  const conflicts = entries.filter(entry => entry.conflict)
  const conflictCount = conflicts.filter(entry => entry.draft.kind === 'absence').length
  const visibleList = list === 'conflicts' ? conflicts : entries
  function openEntry(draft: Draft, part: number) {
    const entry = entries.find(item => item.draft === draft && item.part === part)
    if (draft.kind === 'shift' && entry?.conflict) review(draft, part)
    else open(draft, part)
  }
  const dayRange = dayWindow(day)
  const decisions = board.canManage ? [] : board.absences.flatMap(absence => {
    if (absence.personId !== board.meId || !absence.rejection) return []
    const affected = (absence.rejection.partial?.overridden ?? [absence]).filter(span => overlaps(span, dayRange))
    return affected.length ? [{ absence, affected }] : []
  })
  return <section className={s.dayBook} aria-label="تقویم روزانه">
    <div className={s.calendar}>
      <header className={s.top}>
        <h2>{board.canManage ? 'تقویم تیم' : 'تقویم من'}</h2>
        {toolbar}
        {canAdd && !coverageBand && <button type="button" className={counter.cBtn+' '+s.add} data-solid data-tone="cream"
          onClick={() => canAdd(kind,day)}><span aria-hidden="true">＋</span>{board.canManage ? 'افزودن شیفت' : 'اعلام عدم حضور من'}</button>}
      </header>
      <div className={s.controls} role="group" aria-label="کارهای تقویم">
        {board.canManage && !coverageBand && <Dropdown label="نمایش برنامه" small look="key" prefix="همکار" all="همه همکاران"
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
      {coverageBand && coverageRange && <section className={s.coverageReview}
        aria-label="بررسی پوشش در تقویم" aria-describedby={coverageHeadingId}>
        <div>
          <h3 id={coverageHeadingId} ref={coverageHeading} tabIndex={-1}>پوشش <bdi>{coverageBand.role}</bdi></h3>
          <p>{spanLabel(coverageBand)}</p>
          {!people.length && <p>برای این نقش همکار ثبت نشده است.</p>}
        </div>
        <div className={s.coverageActions}>
          {canAdd && people.length > 0 && <button type="button" className={counter.cBtn} data-solid data-tone="cream"
            onClick={() => canAdd('shift', day, coverageRange.start, coverageRange.end)}>افزودن شیفت همین بازه</button>}
          <button type="button" className={counter.cBtn} onClick={returnToCoverage}>بازگشت به پیشنهادها</button>
        </div>
      </section>}
      {decisions.length > 0 && <ul className={s.decisions} aria-label="تصمیم درباره عدم حضور">
        {decisions.map(({ absence, affected }) => <li key={absence.id}>
          <div>
            <strong>{absence.rejection?.partial ? 'بخشی از عدم حضور رد شد' : 'درخواست عدم حضور رد شد'}</strong>
            <span>{affected.map(absencePeriod).join('، ')}</span>
          </div>
          <button type="button" className={counter.cBtn} onClick={() => open(absenceDraft(absence), 0)}>دیدن دلیل رد</button>
        </li>)}
      </ul>}
      <div className={s.guide}>
        {pastPersonalDay && create && !adjustment && <p className={s.notice}>برای اعلام عدم حضور، امروز یا یک روز آینده را انتخاب کن.</p>}
        {canAdd && firstAbsenceMinute < 1440 && !adjustment && <p className={firstAbsenceMinute ? s.notice : s.help}>{firstAbsenceMinute
          ? <>برای اعلام عدم حضور روی ساعت {hourText(firstAbsenceMinute)} به بعد بزن.</>
          : <>برای تعیین ساعت روی ردیف {board.canManage ? 'همکار' : 'خودت'} بزن<span className={s.dragHint}> یا بین دو ساعت بکش</span>.</>}</p>}
        <output className={adjustment ? s.keyboardPreview : 'sr-only'} role="status" data-keyboard-preview={adjustment ? '' : undefined}>
          {adjustment && <>پیش‌نویس • <b>{spanLabel(adjustment.span)}</b></>}
        </output>
        <div className={s.hourJumps} role="group" aria-label="رفتن به ساعت">
          <span>رفتن به</span>
          {[0, 6, 12, 18].map(hour => <button key={hour} type="button" aria-label={'رفتن به ' + hourText(hour*60)}
            onClick={() => showTime(hour * 60)}>{hourText(hour*60).slice(0,2)}</button>)}
        </div>
      </div>
      <span className="sr-only" id={keyboardHintId}>پیکان چپ یک دقیقه جلو و راست یک دقیقه عقب می‌برد.
        با شیفت ساعت پایان و با آلت ساعت آغاز را تغییر بده. اینتر فرم ثبت تغییر را باز می‌کند و اسکیپ پیش‌نویس را لغو می‌کند.</span>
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
              <div title={[member.name, member.title].filter(Boolean).join(' • ')}><strong><bdi>{member.name}</bdi></strong>
                {dayTotal !== null && member.id === focusedPersonId
                  ? <small data-day-total title={duration(dayTotal)}>
                    جمع شیفت روز <b aria-hidden="true"><bdi dir="ltr">{hourText(dayTotal)}</bdi></b>
                    <span className="sr-only">{duration(dayTotal)}</span>
                  </small>
                  : member.title && <small>{member.title}</small>}
              </div>
              {create && board.canManage && <button type="button" onClick={() => create('shift',day,coverageRange?.start,coverageRange?.end,member.id)}
                aria-label={'افزودن شیفت برای ' + member.name} title={'افزودن شیفت برای ' + member.name}>
                <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M10 4v12M4 10h12" />
                </svg>
              </button>}
            </div>
            <CalendarRow member={member.name} date={day}
              entries={entries.filter(entry => entry.draft.personId === member.id)}
              now={nowInDay} manage={board.canManage} minStart={firstAbsenceMinute}
              coverageRange={coverageRange}
              pick={canAdd && firstAbsenceMinute < 1440 ? (from,to) => canAdd(kind,day,from,to,member.id) : null}
              actionsId={actionsId} activeBar={bar?.key ?? null}
              keyboardHintId={keyboardHintId}
              adjustment={adjustment?.entry.draft.personId === member.id ? adjustment : null}
              changeAdjustment={setAdjustment} canAdjust={canAdjust}
              confirmAdjustment={(draft, part) => {
                closeBar()
                if (draft.kind === 'shift') review(draft, part)
                else open(draft, part)
              }}
              selectBar={(key, anchor) => setBar(current => current?.anchor === anchor ? null : { key, anchor })}
              barActions={items => bar && <CalendarBarActions id={actionsId} anchor={bar.anchor} entries={items}
                manage={board.canManage && !!create} mayEditAbsence={mayEditAbsence}
                edit={openEntry} copy={copy} repeat={repeatForOthers} manageSeries={manageSeries}
                manageAbsenceSeries={manageAbsenceSeries} close={closeBar} />}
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
          openEntry(entry.draft, entry.part)
        }}>
          <strong><bdi>{entry.name}</bdi></strong>
          <small>{entry.draft.kind === 'absence' ? 'عدم حضور' : 'شیفت'}</small>
          <span>{spanLabel(entry.draft.segments[entry.part])}</span>
        </button>)}
      </div>
    </ShiftSheet>
  </section>
}
