'use client'

import { useId } from 'react'
import { SHIFT_REASON_MAX, type Absence, type AbsenceDecisionScope, type Span } from '@/modules/shifts/contract'
import { Textarea } from '@/ui/Field'
import { Card } from '@/ui/Card'
import { Chip, ChipRow } from '@/ui/Chip'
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

  return <Card as="section" className={s.panel} aria-labelledby={id + '-title'}>
    <h3 id={id + '-title'}>عدم حضورهای هم‌زمان</h3>
    {canKeepTime && <fieldset className={s.scope} aria-describedby={id + '-effect'}>
      <legend id={id + '-scope'}>کدام زمان رد شود؟</legend>
      <ChipRow radio wrap aria-labelledby={id + '-scope'}>
        {scopes.map(option => <Chip key={option.value} kind="radio" surface="staff" on={scope === option.value}
          onClick={() => onScope(option.value)}>{option.label}</Chip>)}
      </ChipRow>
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
    <Textarea surface="staff" id={id + '-reason'} className={s.input} rows={2}
      required maxLength={SHIFT_REASON_MAX} value={reason} onChange={event => onReason(event.target.value)} />
  </Card>
}
