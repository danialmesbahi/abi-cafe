import type { Rejection } from '@/modules/shifts/contract'
import { absencePeriod } from './timelineLogic'
import s from './absenceConflictDecision.module.css'

export function AbsenceDecisionTimes({ partial }: { partial: NonNullable<Rejection['partial']> }) {
  return <dl className={s.ranges}>
    <div>
      <dt>زمان ردشده</dt>
      <dd>{partial.overridden.map(absencePeriod).join('، ')}</dd>
    </div>
    <div className={s.kept}>
      <dt>عدم حضور حفظ‌شده در زمان تصمیم</dt>
      <dd>{partial.kept.map(absencePeriod).join('، ')}</dd>
    </div>
  </dl>
}
