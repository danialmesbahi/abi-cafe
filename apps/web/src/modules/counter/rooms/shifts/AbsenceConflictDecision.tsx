'use client'

import { useId } from 'react'
import { SHIFT_REASON_MAX, type Absence, type AbsenceDecisionScope, type Span } from '@/modules/shifts/contract'
import kit from '../rooms.module.css'
import { absencePeriod } from './timelineLogic'
import s from './absenceConflictDecision.module.css'

type Conflict = { request: Absence; intersecting: readonly Span[]; remaining: readonly Span[] }
type Props = {
  conflicts: readonly Conflict[]
  scope: AbsenceDecisionScope
  onScope: (scope: AbsenceDecisionScope) => void
  reason: string
  onReason: (reason: string) => void
}

const scopes = [
  { value: 'overlap', label: 'فقط زمان تداخل' },
  { value: 'whole', label: 'کل درخواست' },
] as const

function SpanList({ spans }: { spans: readonly Span[] }) {
  return <ul role="list" className={s.spans}>
    {spans.map(span => <li key={span.start + '/' + span.end}>{absencePeriod(span)}</li>)}
  </ul>
}

export function AbsenceConflictDecision({ conflicts, scope, onScope, reason, onReason }: Props) {
  const id = useId()
  if (!conflicts.length) return null
  const canKeepTime = conflicts.some(conflict => conflict.remaining.length > 0)
  const keepTime = canKeepTime && scope === 'overlap'

  return <section className={s.panel} aria-labelledby={id + '-title'}>
    <h3 id={id + '-title'}>عدم حضورهای هم‌زمان</h3>
    {canKeepTime && <fieldset className={s.scope} aria-describedby={id + '-effect'}>
      <legend>کدام زمان رد شود؟</legend>
      <div className={s.choices}>
        {scopes.map(option => <label key={option.value} className={s.choice}>
          <input type="radio" name={id + '-scope'} checked={scope === option.value}
            onChange={() => onScope(option.value)} />
          <span>{option.label}</span>
        </label>)}
      </div>
    </fieldset>}
    <p id={id + '-effect'} className={s.hint} role="status">
      {keepTime ? 'با ثبت شیفت، زمان‌های هم‌زمان رد می‌شوند. بازه‌های دیگر در برنامه می‌مانند.'
        : 'با ثبت شیفت، این درخواست‌ها به‌طور کامل رد می‌شوند.'}
    </p>
    <ul role="list" className={s.requests}>
      {conflicts.map(({ request, intersecting, remaining }) => <li className={s.request} key={request.id}>
        <p className={s.reason}><bdi>{request.reason}</bdi></p>
        <dl className={s.ranges}>
          <div>
            <dt>{keepTime ? 'زمانی که رد می‌شود' : 'زمان هم‌زمان با شیفت'}</dt>
            <dd><SpanList spans={intersecting} /></dd>
          </div>
          {remaining.length > 0 && (keepTime ? <div className={s.kept}>
            <dt>در برنامه می‌ماند</dt>
            <dd><SpanList spans={remaining} /></dd>
          </div> : <div>
            <dt>کل بازه‌ای که رد می‌شود</dt>
            <dd>{absencePeriod(request)}</dd>
          </div>)}
        </dl>
        {keepTime && !remaining.length && <p className={s.hint}>این درخواست کامل رد می‌شود.</p>}
      </li>)}
    </ul>
    <label htmlFor={id + '-reason'} className={s.field}>دلیل رد عدم حضور</label>
    <textarea id={id + '-reason'} className={kit.textarea + ' ' + s.input} rows={2}
      required maxLength={SHIFT_REASON_MAX} value={reason} onChange={event => onReason(event.target.value)} />
  </section>
}
