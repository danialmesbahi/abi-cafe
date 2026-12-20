'use client'

import { useEffect, useId, useRef, useState, type RefObject } from 'react'
import type { Absence, Shift, Span } from '@/modules/shifts/contract'
import type { AbsenceQueue } from '@/modules/shifts/requests'
import { toFaDigits } from '@/lib/persian'
import { Icon } from '@/ui/Icon'
import { Empty } from '@/ui/Empty'
import c from '../../components/counter.module.css'
import rooms from '../rooms.module.css'
import { at } from './attendanceView'
import { ShiftSheet } from './ShiftSheet'
import { AbsenceDecisionTimes } from './AbsenceDecisionTimes'
import { readAbsenceRequestsAction } from './actions'
import { requestCalendarTarget, type RequestCalendarTarget } from './calendarContext'
import { absencePeriod, dateLabel, spanLabel } from './timelineLogic'
import s from './planningDesk.module.css'

type Response = Awaited<ReturnType<typeof readAbsenceRequestsAction>>
export type RequestSelection = { queue: AbsenceQueue; mine: boolean; page: number }
export type RequestReturnPoint = { command: string; scrollTop: number; offset?: number }
type Props = {
  close: () => void
  team: boolean
  readOnly: boolean
  me: number
  selection: RequestSelection
  onSelection: (selection: RequestSelection) => void
  returnPoint: RefObject<RequestReturnPoint | null>
  opening?: boolean
  notice?: string
  create: () => void
  openCalendar: (personId: number, target: RequestCalendarTarget) => void
  review: (requestId: number, shiftId: number | null) => void
}

const queues = [
  { key: 'upcoming', label: 'جاری و آینده', empty: 'برای روزهای پیش رو عدم حضوری ثبت نشده است.', personal: 'برای روزهای پیش رو عدم حضوری ثبت نکرده‌ای.' },
  { key: 'conflicts', label: 'تداخل‌ها', empty: 'عدم حضور هم‌زمان با شیفت پیدا نشد.', personal: 'عدم حضور هم‌زمان با شیفت‌هایت پیدا نشد.' },
  { key: 'outcomes', label: 'ردشده‌ها', empty: 'درخواست ردشده‌ای برای تیم ثبت نشده است.', personal: 'درخواست ردشده‌ای نداری.' },
  { key: 'past', label: 'روزهای گذشته', empty: 'برای روزهای گذشته عدم حضوری ثبت نشده است.', personal: 'برای روزهای گذشته عدم حضوری ثبت نکرده‌ای.' },
] as const

function conflictSpans(shift: Shift, request: Span, now: string) {
  return shift.segments.flatMap(part => {
    const start = part.start > request.start ? part.start : request.start
    const end = part.end < request.end ? part.end : request.end
    return start < end && end > now ? [{ start, end }] : []
  })
}

function conflictLabel(span: Span, request: Span) {
  const day = span.start.slice(0, 10)
  return (day !== request.start.slice(0, 10) ? dateLabel(day) + ' • ' : '') + spanLabel(span)
}

export function RequestsDesk({ close, team, readOnly, me, selection, onSelection, returnPoint, opening, notice, create, openCalendar, review }: Props) {
  const { queue, page } = selection
  const mine = !team || selection.mine
  const prefix = useId()
  const desk = useRef<HTMLDivElement>(null)
  const loading = useRef<HTMLDivElement>(null)
  const followRead = useRef(false)
  const [retry, setRetry] = useState(0)
  const [loaded, setLoaded] = useState<{ key: string; response: Response } | null>(null)
  const loadKey = [queue, page, mine, retry].join('/')
  const response = loaded?.key === loadKey ? loaded.response : null
  const period = queues.find(item => item.key === queue)!
  const history = queue === 'past'
  const pagination = response?.ok && (page > 1 || response.data.hasNextPage)

  useEffect(() => {
    let current = true
    async function load() {
      let result: Response
      try {
        result = await readAbsenceRequestsAction(queue, page, mine)
      } catch {
        result = { ok: false, error: 'دریافت درخواست‌ها ممکن نشد.' }
      }
      if (current) setLoaded({ key: loadKey, response: result })
    }
    void load()
    return () => { current = false }
  }, [queue, page, mine, loadKey])

  useEffect(() => {
    if (!followRead.current) return
    if (!response) {
      loading.current?.focus()
      return
    }
    followRead.current = false
    // Leave focus alone if the person tabbed to another control during the read.
    if (document.activeElement === loading.current) desk.current?.querySelector<HTMLElement>('[data-request-start]')?.focus()
  }, [response])

  function remember(command: HTMLButtonElement) {
    const body = desk.current?.closest<HTMLElement>('[data-sheet-body]')
    const name = command.dataset.requestCommand
    if (!body || !name) return
    returnPoint.current = { command: name, scrollTop: body.scrollTop, offset: body.contains(command)
      ? command.getBoundingClientRect().top - body.getBoundingClientRect().top : undefined }
  }

  useEffect(() => {
    const saved = returnPoint.current
    const dialog = desk.current?.closest('dialog')
    const body = desk.current?.closest<HTMLElement>('[data-sheet-body]')
    if (!saved || !dialog || !body || !response?.ok || opening) return
    returnPoint.current = null
    const command = dialog.querySelector<HTMLButtonElement>('[data-request-command="' + saved.command + '"]')
    body.scrollTop = saved.scrollTop
    if (command && saved.offset !== undefined)
      body.scrollTop += command.getBoundingClientRect().top - body.getBoundingClientRect().top - saved.offset
    const selectedFilter = dialog.querySelector<HTMLButtonElement>('[data-request-filter][aria-pressed="true"]')
    const focus = command ?? selectedFilter
    focus?.focus({ preventScroll: true })
  }, [response, opening, returnPoint])

  function select(next: AbsenceQueue, own: boolean, index: number, fromPagination = false) {
    if (next === queue && own === mine && index === page) return
    followRead.current = fromPagination
    // Don't display the previous result when moving back to a previously opened page.
    setLoaded(null)
    onSelection({ queue: next, mine: own, page: index })
  }

  return <ShiftSheet open onClose={close} tone="night" title={mine ? 'درخواست‌های من' : 'درخواست‌های تیم'}
    footer={mine && queue === 'upcoming' && !readOnly && <button type="button" className={c.cBtn + ' ' + s.primary} data-solid data-tone="cream"
      data-request-command="create" disabled={opening}
      onClick={event => { remember(event.currentTarget); create() }}>اعلام عدم حضور من</button>}
    bar={<div className={s.requestFilters}>
      <div className={s.tabs + ' ' + s.requestTabs} role="group" aria-label="وضعیت درخواست‌ها">
        {queues.map(({ key, label }) => <button key={key} type="button" data-request-filter aria-pressed={queue === key}
          disabled={opening} onClick={() => select(key, mine, 1)}>{label}</button>)}
      </div>
      {team && <div className={s.requestScope} role="group" aria-label="محدوده درخواست‌ها">
        <button type="button" className={c.cBtn} aria-pressed={!mine} disabled={opening}
          onClick={() => select(queue, false, 1)}>همه همکاران</button>
        <button type="button" className={c.cBtn} aria-pressed={mine} disabled={opening}
          onClick={() => select(queue, true, 1)}>درخواست‌های من</button>
      </div>}
    </div>}>
    <div ref={loading} role="status" tabIndex={-1}>
      {!response && <p className={s.empty + ' ' + s.requestLoading}>در حال دریافت درخواست‌ها…</p>}
    </div>
    <div ref={desk} className={s.desk} aria-busy={!response || opening}>
      {notice && <p className={s.requestNotice} role="status">{notice}</p>}
      {response && (!response.ok ? <div className={s.empty}>
        <p role="alert">{response.error}</p>
        <button type="button" className={c.cBtn} data-request-start onClick={() => {
          followRead.current = true
          setRetry(attempt => attempt + 1)
        }}>دریافت دوباره</button>
      </div> : <>
        {response.data.rows.length === 0 && <Empty surface="staff" line className={s.empty} role="status" data-request-start tabIndex={-1}>
          {page > 1 ? 'این صفحه در حال حاضر خالی است.' : mine ? period.personal : period.empty}
        </Empty>}
        {response.data.rows.map(({ item, name, shifts }, index) => {
          const { now } = response.data
          const conflicts = shifts.flatMap(shift => {
            const spans = conflictSpans(shift, item, now)
            return spans.length ? [{ shift, spans }] : []
          })
          const crossed = conflicts.length > 0
          const destination = requestCalendarTarget(item, conflicts.flatMap(conflict => conflict.spans), now)
          const destinationLabel = crossed || destination.day !== item.start.slice(0, 10) ? prefix + '-day-' + item.id : undefined
          const editable = item.personId === me && !item.rejection && item.start > now && !readOnly
          const state = item.rejection?.partial ? 'بخشی رد شده' : item.rejection ? 'رد شده'
            : crossed ? 'تداخل با شیفت' : history ? 'گذشته' : 'عدم حضور ثبت شده'
          const when = absencePeriod(item)
          return <article key={item.id} className={s.request}>
            <div className={s.head}>
              <h3 data-request-start={index === 0 ? '' : undefined} tabIndex={index === 0 ? -1 : undefined}
                aria-describedby={index === 0 && pagination ? prefix + '-page' : undefined}>
                {mine ? when : <bdi>{name}</bdi>}
              </h3>
              <span className={s.badge} data-warning={crossed || !!item.rejection}>{state}</span>
            </div>
            {!mine && <p className={s.when}>{when}</p>}
            {crossed && <div className={s.clashes}>
              {conflicts.map(({ shift, spans }) => {
                const overlapId = prefix + '-' + item.id + '-' + shift.id
                return <div className={s.clash} key={shift.id}>
                  <p id={overlapId}><b>بازه تداخل</b> • {spans.map(span => conflictLabel(span, item)).join('، ')}</p>
                  {team && !readOnly && <button type="button" className={c.cBtn} data-tone="cream" data-solid
                    data-request-command={'review-' + item.id + '-' + shift.id} aria-describedby={overlapId} disabled={opening}
                    onClick={event => { remember(event.currentTarget); review(item.id, shift.id) }}>بررسی شیفت</button>}
                </div>
              })}
            </div>}
            <p>{item.reason}{item.series && <small className={s.muted}> • عدم حضور تکرارشونده</small>}</p>
            {item.rejection && <div className={s.decision + ' ' + s.requestDecision}>
              <div className={s.head}>
                <b>دلیل رد از طرف <bdi>{item.rejection.byName}</bdi></b>
                {Number.isFinite(Date.parse(item.rejection.at)) && <time className={s.muted} dateTime={item.rejection.at}>
                  {at(item.rejection.at)}
                </time>}
              </div>
              <p>{item.rejection.reason}</p>
              {item.rejection.partial && <AbsenceDecisionTimes partial={item.rejection.partial} />}
            </div>}
            {(editable || !item.rejection) && <div className={s.actions}>
              {editable && <button type="button" className={c.cBtn} data-request-command={'edit-' + item.id} disabled={opening}
                onClick={event => { remember(event.currentTarget); review(item.id, null) }}>
                {item.series ? 'ویرایش همین نوبت' : 'ویرایش عدم حضور'}
              </button>}
              {!item.rejection && <>
                <button type="button" className={c.cBtn} disabled={opening} aria-describedby={destinationLabel}
                  onClick={() => openCalendar(item.personId, destination)}>
                  دیدن در برنامه <Icon name="chevronLeft" size={18} stroke={2.2} />
                </button>
                {destinationLabel && <span id={destinationLabel} className="sr-only">{dateLabel(destination.day)}</span>}
              </>}
            </div>}
          </article>
        })}
        {pagination && <nav className={s.actions} aria-label="صفحه‌های درخواست‌ها">
          {page > 1 && <button type="button" className={c.cBtn} disabled={opening}
            onClick={() => select(queue, mine, page - 1, true)}>صفحه قبل</button>}
          <span className={s.muted} id={prefix + '-page'}>صفحه {toFaDigits(page)}</span>
          {response.data.hasNextPage && <button type="button" className={c.cBtn} disabled={opening}
            onClick={() => select(queue, mine, page + 1, true)}>صفحه بعد</button>}
        </nav>}
      </>)}
    </div>
  </ShiftSheet>
}
