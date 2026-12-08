import { useId, type Ref } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { ShiftBoard } from '@/modules/shifts/contract'
import type { coveragePlan } from '@/modules/shifts/coverage'
import c from '../../components/counter.module.css'
import { clock, dateLabel, spanLabel } from './timelineLogic'
import s from './planningDesk.module.css'

export function CoverageResults({ day, since, board, plan, readOnly, startsAtConfirmation, summaryRef,
  updating, working, editNeeds, refresh }: {
  day: string
  since: string
  board: ShiftBoard
  plan: ReturnType<typeof coveragePlan>
  readOnly: boolean
  startsAtConfirmation: boolean
  summaryRef: Ref<HTMLHeadingElement>
  updating: boolean
  working: boolean
  editNeeds: () => void
  refresh: () => void
}) {
  const summaryId = useId()
  const { bands, proposals, hasDayNeeds } = plan
  const people = new Map(board.people.map(person => [person.id, person.name]))
  const roles = [...new Set(bands.map(band => band.role))]
  const shortages = bands.filter(band => band.missing)
  const needs = board.needs ?? []
  const needsAction = (needs.length > 0 || !readOnly) &&
    ((!bands.length && !hasDayNeeds) || (!proposals.length && shortages.length > 0))
  const canRefresh = needs.length > 0 && day >= since.slice(0, 10)
  const message = !needs.length ? 'برای شروع، نقش، تعداد نفرات و ساعت نیروی لازم را مشخص کن.'
    : day < since.slice(0, 10) ? 'این روز گذشته است.'
    : !hasDayNeeds ? 'برای این روز نیروی لازم تعریف نشده است.'
    : !bands.length ? 'بازه‌های موردنیاز این روز به پایان رسیده‌اند.'
    : shortages.length ? toFaDigits(shortages.length) + (proposals.length
      ? ' بازه پس از ثبت پیشنهادها کمبود نیرو دارد.'
      : ' بازه کمبود نیرو دارد.')
    : proposals.length ? 'با ثبت این پیشنهادها، نیروی لازم این بازه‌ها کامل می‌شود.'
    : 'شیفت‌های ثبت‌شده نیروی لازم این بازه‌ها را پوشش می‌دهند.'

  return <>
    <header className={s.planHead} aria-busy={updating}>
      <h3 ref={summaryRef} tabIndex={-1} aria-describedby={summaryId}>{dateLabel(day)}</h3>
      <p id={summaryId}>{message}</p>
      {bands.length > 0 && day === since.slice(0, 10) && <p>
        پوشش از ساعت <time dateTime={since}>{clock(since)}</time> به بعد
      </p>}
      {(needsAction || canRefresh) && <div className={s.planActions}>
        {needsAction && <button type="button" className={c.cBtn} disabled={working} onClick={editNeeds}>
          {needs.length ? 'دیدن نیازهای ثبت‌شده' : 'تعریف نیروی لازم'}
        </button>}
        {canRefresh && <button type="button" className={c.cBtn} disabled={working} onClick={refresh}>
          {updating ? 'در حال به‌روزرسانی…' : 'به‌روزرسانی پیشنهادها'}
        </button>}
      </div>}
    </header>

    {roles.length > 0 && <section className={s.list} aria-label="پوشش نقش‌ها">
      <h3>پوشش نقش‌ها</h3>
      {roles.map(role => <section className={s.roleGroup} key={role} aria-label={role}>
        <h4><bdi>{role}</bdi></h4>
        {bands.filter(band => band.role === role).map(band => <article key={band.start} className={s.coverageBand}
          data-coverage={band.missing ? 'missing' : band.suggested ? 'suggested' : 'covered'}>
          <div className={s.head}>
            <b>{spanLabel(band)}</b>
            <strong>{band.missing ? <>کمبود {toFaDigits(band.missing)} <bdi>{band.role}</bdi></>
              : band.suggested ? 'کامل پس از ثبت' : 'پوشش کامل'}</strong>
          </div>
          <dl className={s.bandCounts}>
            <div><dt>نیروی لازم</dt><dd>{toFaDigits(band.required)} نفر</dd></div>
            <div><dt>در برنامه</dt><dd>{toFaDigits(band.scheduled)} نفر</dd></div>
            <div><dt>پیشنهادی</dt><dd>{toFaDigits(band.suggested)} نفر</dd></div>
          </dl>
          {band.unavailable.length > 0 && <p className={s.muted}>عدم حضور ثبت‌شده •{' '}
            {band.unavailable.map((id, index) => <span key={id}>{index > 0 && '، '}<bdi>{people.get(id)}</bdi></span>)}
          </p>}
        </article>)}
      </section>)}
    </section>}

    {proposals.length > 0 && <section className={s.list} aria-label="شیفت‌های پیشنهادی">
      <h3>شیفت‌های پیشنهادی <small>{toFaDigits(proposals.length)} بازه</small></h3>
      {startsAtConfirmation && <p className={s.muted}>
        بازه‌های «از زمان ثبت» با تأیید تو از همان لحظه شروع می‌شوند. ساعت آغاز بقیه بازه‌ها ثابت است.
      </p>}
      {proposals.map(item => <article className={s.result} key={item.personId + '/' + item.start}>
        <strong><bdi>{people.get(item.personId)}</bdi></strong>
        <span><bdi>{item.role}</bdi></span>
        {startsAtConfirmation && item.start === since ? <b className={s.confirmationTime}>
          از زمان ثبت تا <time dateTime={item.end}>{clock(item.end)}</time>
          {item.end.slice(0, 10) !== item.start.slice(0, 10) && ' • ' + dateLabel(item.end.slice(0, 10))}
        </b> : <b>{spanLabel(item)}</b>}
      </article>)}
    </section>}
  </>
}
