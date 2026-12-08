'use client'

import { useId, useRef, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import type { AttendanceResult, Entry } from '@/modules/shifts/attendance/contract'
import { toFaDigits, toLatinDigits } from '@/lib/persian'
import { onePosition, positionMessage } from './position'
import { instant, validMinute } from '@/modules/shifts/time'
import { reviewAttendanceAction, saveAttendanceFenceAction, saveDutyPlanAction } from './attendanceActions'
import { at, dayLabel, local, weekdays, type Clock, type Plans } from './attendanceView'
import { duration } from './timelineLogic'
import counter from '../../components/counter.module.css'
import { Dropdown } from '../menu/Dropdown'
import { ShiftSheet } from './ShiftSheet'
import { ClockField } from './ClockField'
import s from './attendance.module.css'

export type Editor =
  | { kind: 'review'; row: Entry; name: string }
  | { kind: 'plan'; id: number; name: string; plans: Plans }
  | { kind: 'fence'; site: Clock['site'] }

const durationErrors = {
  hours: 'ساعت روزانه را به صورت عددی از ۰ تا ۲۴ وارد کن.',
  minutes: 'دقیقه را به صورت عددی از ۰ تا ۵۹ وارد کن. اگر دقیقه اضافه ندارد، ۰ بگذار.',
  total: 'ساعت کاری روزانه حداکثر ۲۴ ساعت است. برای ۲۴ ساعت، دقیقه باید صفر باشد.',
}

export function AttendanceForms({
  editor,
  today,
  close,
  saved,
}: {
  editor: Editor
  today: string
  close: () => void
  saved: (msg: string, receipt?: Entry) => void
}) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [durationError, setDurationError] = useState<keyof typeof durationErrors>()
  const durationHelp = useId()
  const lock = useRef(false)
  const [effective, setEffective] = useState(today)
  const [decision, setDecision] = useState('approve')
  const [enabled, setEnabled] = useState(editor.kind === 'fence' && !!editor.site?.fence)
  const plans = editor.kind === 'plan' ? editor.plans : []
  const plan = plans.find((p) => p.effective <= effective)
  const row = editor.kind === 'review' ? editor.row : null
  const [startTime, setStartTime] = useState(() => row ? local(row.start).slice(11) : '')
  const [endTime, setEndTime] = useState(() => row?.end ? local(row.end).slice(11) : '')
  const fence = editor.kind === 'fence' ? editor.site?.fence : null
  const [center, setCenter] = useState({ latitude: String(fence?.latitude ?? ''), longitude: String(fence?.longitude ?? '') })
  const [locating, setLocating] = useState(false)
  const [positionHint, setPositionHint] = useState('')
  async function locateCafe() {
    setLocating(true)
    setPositionHint('')
    try {
      const position = await onePosition()
      if (!position.ok) {
        setPositionHint(positionMessage[position.error] + ' مختصات را هم می‌توانی دستی وارد کنی.')
        return
      }
      const { sample } = position
      setCenter({latitude:String(sample.latitude), longitude:String(sample.longitude)})
      setPositionHint('دقت مکان حدود ' + toFaDigits(Math.ceil(sample.accuracy)) + ' متر است. مرکز و شعاع را پیش از ذخیره بررسی کن.')
    } finally { setLocating(false) }
  }
  async function save(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault()
    if (lock.current) return
    const fields = new FormData(ev.currentTarget)
    const str = (k: string) => String(fields.get(k) ?? '')
    lock.current = true
    setBusy(true)
    setError('')
    try {
      let result: AttendanceResult<unknown>
      let message: string
      let receipt: Entry | undefined
      if (editor.kind === 'review') {
        const original = editor.row
        const input = {
          id: original.id,
          revision: original.revision,
          personId: original.personId,
          reason: str('reason'),
        }
        let reviewed: AttendanceResult<Entry>
        if (decision === 'void') reviewed = await reviewAttendanceAction({ ...input, decision: 'void' })
        else {
          const start = str('startDay') + 'T' + startTime
          const end = str('endDay') + 'T' + endTime
          if (!validMinute(start) || !validMinute(end)) {
            setError('تاریخ و ساعت ورود و خروج را به وقت تهران بنویس.')
            return
          }
          reviewed = await reviewAttendanceAction({
            ...input,
            decision: 'approve',
            ...(start !== local(original.start) ? { start: new Date(instant(start)).toISOString() } : {}),
            ...(!original.end || end !== local(original.end) ? { end: new Date(instant(end)).toISOString() } : {}),
          })
        }
        result = reviewed
        if (reviewed.ok) receipt = reviewed.data
        message = 'تصمیم ثبت شد و کارکرد دوباره محاسبه شد.'
      } else if (editor.kind === 'plan') {
        const existing = plans.find((p) => p.effective === effective)
        const hours = toLatinDigits(str('hours').trim())
        const minutes = toLatinDigits(str('minutes').trim())
        if (!/^\d{1,2}$/.test(hours) || Number(hours) > 24) {
          setDurationError('hours')
          return
        }
        if (!/^\d{1,2}$/.test(minutes) || Number(minutes) > 59) {
          setDurationError('minutes')
          return
        }
        const dailyMinutes = Number(hours) * 60 + Number(minutes)
        if (dailyMinutes > 1440) {
          setDurationError('total')
          return
        }
        const days = fields.getAll('weekday').map(Number)
        if (dailyMinutes > 0 && !days.length) {
          setError('دست‌کم یک روز کاری انتخاب کن.')
          return
        }
        result = await saveDutyPlanAction({
          personId: editor.id,
          effective,
          expected: existing ? { id: existing.id, revision: existing.revision } : null,
          dailyMinutes,
          weekdays: days,
        })
        message = 'موظفی از ' + dayLabel(effective) + ' ثبت شد.'
      } else {
        const site = editor.site
        result = await saveAttendanceFenceAction({
          expected: site ? { id: site.id, revision: site.revision } : null,
          fence: enabled
            ? { latitude: Number(str('latitude')), longitude: Number(str('longitude')), radius: Number(str('radius')) }
            : null,
        })
        message = 'تنظیم محدوده برای ثبت‌های بعدی ذخیره شد.'
      }
      if (!result.ok) {
        setError(result.error + ' برای دریافت آخرین وضعیت، فرم را ببند و دوباره باز کن.')
        router.refresh()
        return
      }
      saved(message, receipt)
    } catch {
      setError('پاسخ ثبت نرسید. فرم را ببند و آخرین وضعیت را بررسی کن.')
      router.refresh()
    } finally {
      lock.current = false
      setBusy(false)
    }
  }
  return (
    <ShiftSheet
      open
      tone="night"
      onClose={() => {
        if (!lock.current) close()
      }}
      title={
        editor.kind === 'fence' ? 'محدوده محل کافه' : (editor.kind === 'plan' ? 'موظفی ' : 'بررسی نوبت ') + editor.name
      }
    >
      <form className={s.form} onSubmit={save}>
        <fieldset disabled={busy || locating}>
          {editor.kind === 'review' && row && (
            <>
              <p>ورود ثبت‌شده • {at(row.start)}</p>
              <Dropdown label="تصمیم" value={decision} onChange={setDecision}
                options={[{k:'approve',label:'تأیید یا اصلاح ساعت'},{k:'void',label:'ابطال نوبت'}]}/>
              {decision === 'approve' && (
                <>
                  <div className={s.pair}>
                    <label>روز ورود
                      <input type="date" dir="ltr" name="startDay" defaultValue={local(row.start).slice(0,10)} required />
                    </label>
                    <ClockField label="ساعت ورود" value={startTime} onChange={setStartTime} />
                  </div>
                  <div className={s.pair}>
                    <label>روز خروج
                      <input type="date" dir="ltr" name="endDay" defaultValue={row.end ? local(row.end).slice(0,10) : local(row.start).slice(0,10)} required />
                    </label>
                    <ClockField label="ساعت خروج" value={endTime} onChange={setEndTime} />
                  </div>
                  <small>ساعت‌ها به وقت تهران‌اند. مثلاً ۸ یا ۸۳۰ وارد کن.</small>
                </>
              )}
              <label>
                دلیل تصمیم
                <textarea name="reason" required maxLength={500} />
              </label>
            </>
          )}
          {editor.kind === 'plan' && (
            <>
              <label>
                تاریخ اثر
                <input
                  name="effective"
                  type="date"
                  min={today}
                  required
                  value={effective}
                  onChange={(e) => {
                    setEffective(e.target.value)
                    setDurationError(undefined)
                  }}
                />
              </label>
              {effective && <small>{dayLabel(effective)}</small>}
              <div key={effective} className={s.form}>
                <div className={s.pair}>
                  <label>
                    ساعت روزانه
                    <input
                      name="hours"
                      type="text"
                      inputMode="numeric"
                      dir="ltr"
                      defaultValue={plan ? toFaDigits(Math.floor(plan.dailyMinutes / 60)) : ''}
                      aria-invalid={durationError === 'hours' || durationError === 'total'}
                      aria-describedby={durationError ? durationHelp : undefined}
                      onChange={() => setDurationError(undefined)}
                    />
                  </label>
                  <label>
                    دقیقه اضافه بر ساعت
                    <input
                      name="minutes"
                      type="text"
                      inputMode="numeric"
                      dir="ltr"
                      defaultValue={toFaDigits(plan ? plan.dailyMinutes % 60 : 0)}
                      aria-invalid={durationError === 'minutes' || durationError === 'total'}
                      aria-describedby={durationError ? durationHelp : undefined}
                      onChange={() => setDurationError(undefined)}
                    />
                  </label>
                </div>
                {durationError && <p id={durationHelp} role="alert">{durationErrors[durationError]}</p>}
                <fieldset className={s.days}>
                  <legend>روزهای کاری</legend>
                  {weekdays.map((n, i) => (
                    <label key={n}>
                      <input type="checkbox" name="weekday" value={i} defaultChecked={plan?.weekdays.includes(i)} />
                      {n}
                    </label>
                  ))}
                </fieldset>
              </div>
              <p>موظفی از ابتدای روز انتخابی تا نسخه بعدی حساب می‌شود. برای پایان موظفی، مدت روزانه را صفر بگذار.</p>
              {plans.length > 0 && (
                <details>
                  <summary>سابقه موظفی</summary>
                  {plans.map((p) => (
                    <p key={p.id}>
                      {dayLabel(p.effective)} • {duration(p.dailyMinutes)} •{' '}
                      {p.weekdays.map((i) => weekdays[i]).join('، ')}
                    </p>
                  ))}
                </details>
              )}
            </>
          )}
          {editor.kind === 'fence' && (
            <>
              <label className={s.check}>
                <input type="checkbox" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} />
                بررسی محدوده محل کافه
              </label>
              {enabled ? (
                <>
                  <button type="button" onClick={()=>void locateCafe()}>{locating ? 'در حال دریافت مکان…' : 'استفاده از مکان فعلی من در کافه'}</button>
                  {positionHint && <p role="status">{positionHint}</p>}
                  <div className={s.pair}>
                    {(['latitude', 'longitude'] as const).map((key, i) => (
                      <label key={key}>
                        {i ? 'طول جغرافیایی مرکز' : 'عرض جغرافیایی مرکز'}
                        <input
                          type="number"
                          step="any"
                          dir="ltr"
                          required
                          min={i ? -180 : -90}
                          max={i ? 180 : 90}
                          name={key}
                          value={center[key]}
                          onChange={e => setCenter({...center,[key]:e.target.value})}
                        />
                      </label>
                    ))}
                  </div>
                  <label>
                    شعاع به متر
                    <input
                      type="number"
                      step="1"
                      required
                      min="1"
                      max="1000"
                      name="radius"
                      defaultValue={fence?.radius}
                    />
                  </label>
                </>
              ) : (
                <p>برای ثبت ورود و خروج، ابتدا محدوده محل کافه را فعال کن.</p>
              )}
            </>
          )}
          {error && <p role="alert">{error}</p>}
          <button className={counter.cBtn} data-solid data-tone="brass"
            disabled={editor.kind === 'review' && decision === 'approve' && (!startTime || !endTime)}>
            {busy
              ? 'در حال ثبت…'
              : editor.kind === 'plan'
                ? 'ذخیره موظفی'
                : editor.kind === 'review'
                  ? 'ثبت تصمیم'
                  : 'ذخیره محدوده'}
          </button>
        </fieldset>
      </form>
    </ShiftSheet>
  )
}
