'use client'

import { useId, useRef, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import type { AttendanceResult, Entry } from '@/modules/shifts/attendance/contract'
import { MAX_APPROVED_ATTENDANCE_MS } from '@/modules/shifts/attendance/recordState'
import { toFaDigits, toLatinDigits } from '@/lib/persian'
import { onePosition, positionMessage } from './position'
import { instant, moveDay, validMinute } from '@/modules/shifts/time'
import { Icon } from '@/ui/Icon'
import { Checkbox, Input, Textarea } from '@/ui/Field'
import { reviewAttendanceAction, saveAttendanceFenceAction, saveDutyPlanAction } from './attendanceActions'
import { at, dayLabel, elapsed, local, weekdays, type Clock, type Plans } from './attendanceView'
import { dateLabel, duration } from './timelineLogic'
import counter from '../../components/counter.module.css'
import { Dropdown } from '../menu/Dropdown'
import { ShiftSheet } from './ShiftSheet'
import { ClockField } from './ClockField'
import { openDatePicker, WeekDatePicker } from './WeekDatePicker'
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

function reviewInstant(day: string, time: string, original: string | null) {
  const value = day + 'T' + time
  if (original && value === local(original)) return original
  return validMinute(value) ? new Date(instant(value)).toISOString() : null
}

function reviewTimeIssue(start: string | null, end: string | null, missingDeparture: boolean) {
  if (!start || !end) return 'روز و ساعت ورود و خروج را بررسی کن.'
  const length = Date.parse(end) - Date.parse(start)
  if (length <= 0) return missingDeparture
    ? 'خروج باید بعد از ورود باشد. اگر خروج پس از نیمه‌شب بوده، «روز بعد» را انتخاب کن.'
    : 'خروج باید بعد از ورود باشد. روز و ساعت خروج را بررسی کن.'
  if (length > MAX_APPROVED_ATTENDANCE_MS) return 'مدت نوبت حداکثر ۲۴ ساعت است. روز و ساعت خروج را بررسی کن.'
  return ''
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
  const reviewId = useId()
  const lock = useRef(false)
  const [effective, setEffective] = useState(today)
  const [decision, setDecision] = useState('approve')
  const [outdated, setOutdated] = useState(false)
  const [enabled, setEnabled] = useState(editor.kind === 'fence' && !!editor.site?.fence)
  const plans = editor.kind === 'plan' ? editor.plans : []
  const plan = plans.find((p) => p.effective <= effective)
  const row = editor.kind === 'review' ? editor.row : null
  const recordedStart = row ? local(row.start) : ''
  const recordedEnd = row?.end ? local(row.end) : ''
  const [startDay, setStartDay] = useState(() => recordedStart.slice(0, 10))
  const [recordedEndDay, setRecordedEndDay] = useState(() => recordedEnd.slice(0, 10))
  const [startTime, setStartTime] = useState(() => recordedStart.slice(11))
  const [endTime, setEndTime] = useState(() => recordedEnd.slice(11))
  const [dayChoice, setDayChoice] = useState<'same' | 'next' | null>(null)
  const [picker, setPicker] = useState<'start' | 'end' | null>(null)
  const reviewSummary = useRef<HTMLDivElement>(null)
  const missingDeparture = !!row && !row.end
  const inferredNext = missingDeparture && dayChoice === null && !!startTime && !!endTime && endTime < startTime
  const departureDay = dayChoice ?? (inferredNext ? 'next' : 'same')
  const endDay = missingDeparture ? (departureDay === 'next' ? moveDay(startDay, 1) : startDay) : recordedEndDay
  const reviewStart = row ? reviewInstant(startDay, startTime, row.start) : null
  const reviewEnd = row ? reviewInstant(endDay, endTime, row.end) : null
  const timingIssue = startTime && endTime ? reviewTimeIssue(reviewStart, reviewEnd, missingDeparture) : ''
  const reviewedDuration = reviewStart && reviewEnd && !timingIssue ? elapsed(Date.parse(reviewEnd) - Date.parse(reviewStart)) : ''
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
    if (lock.current || outdated) return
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
          if (!reviewStart || !reviewEnd || reviewTimeIssue(reviewStart, reviewEnd, missingDeparture)) {
            reviewSummary.current?.focus()
            return
          }
          reviewed = await reviewAttendanceAction({
            ...input,
            decision: 'approve',
            ...(reviewStart !== original.start ? { start: reviewStart } : {}),
            ...(reviewEnd !== original.end ? { end: reviewEnd } : {}),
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
        const stale = result.error.startsWith('وضعیت تغییر کرده است.') || result.error === 'عضو این نوبت تغییر کرده است.'
        const failedTime = editor.kind === 'review' && result.error === 'ورود و خروج معتبر و سپری‌شده را وارد کن.'
        setError(failedTime ? 'روز و ساعت خروج واقعی را وارد کن. زمان خروج باید گذشته باشد.'
          : result.error + (stale ? ' فرم را دوباره باز کن تا آخرین نسخه را ببینی.' : ''))
        if (stale) {
          setOutdated(true)
          router.refresh()
        }
        return
      }
      saved(message, receipt)
    } catch {
      setError('پاسخ ثبت نرسید. آخرین وضعیت را بررسی کن.')
      router.refresh()
    } finally {
      lock.current = false
      setBusy(false)
    }
  }
  return (
    <><ShiftSheet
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
              <Dropdown label="تصمیم" value={decision} onChange={value => {
                setDecision(value)
                if (!outdated) setError('')
              }}
                options={[{k:'approve',label:'تأیید یا اصلاح ساعت'},{k:'void',label:'ابطال نوبت'}]}/>
              {decision === 'approve' && (
                <div className={s.reviewTimes}>
                  <div className={s.reviewEndpoints}>
                    <div className={s.reviewEndpoint}>
                      <small>روز ورود</small>
                      <button type="button" className={counter.cBtn} aria-label="انتخاب روز ورود" aria-haspopup="dialog"
                        aria-describedby={reviewId + '-start'}
                        aria-expanded={picker === 'start'} data-selected-date={startDay} onClick={openDatePicker(() => setPicker('start'))}>
                        <time id={reviewId + '-start'} dateTime={startDay}>{dateLabel(startDay)}</time> <Icon name="chevronDown" size={18} stroke={2.2} />
                      </button>
                      <ClockField label="ساعت ورود" value={startTime} onChange={time => {
                        setStartTime(time)
                        if (!outdated) setError('')
                      }} />
                    </div>
                    <div className={s.reviewEndpoint}>
                      <small>روز خروج{missingDeparture && <> • <time id={reviewId + '-end'} dateTime={endDay}>{dateLabel(endDay)}</time></>}</small>
                      {missingDeparture ?
                        <div className={s.reviewDayChoice} role="group" aria-label="روز خروج" aria-describedby={reviewId + '-end'}>
                          {(['same', 'next'] as const).map(choice => <button key={choice} type="button" className={counter.cBtn}
                            aria-pressed={departureDay === choice} onClick={() => {
                              setDayChoice(choice)
                              if (!outdated) setError('')
                            }}>{choice === 'same' ? 'همان روز' : 'روز بعد'}</button>)}
                        </div> : <button type="button" className={counter.cBtn} aria-label="انتخاب روز خروج" aria-haspopup="dialog"
                        aria-describedby={reviewId + '-end'}
                        aria-expanded={picker === 'end'} data-selected-date={endDay} onClick={openDatePicker(() => setPicker('end'))}>
                        <time id={reviewId + '-end'} dateTime={endDay}>{dateLabel(endDay)}</time> <Icon name="chevronDown" size={18} stroke={2.2} />
                      </button>}
                      <ClockField label="ساعت خروج" value={endTime} onChange={time => {
                        setEndTime(time)
                        if (!outdated) setError('')
                      }} />
                    </div>
                  </div>
                  <small>ساعت‌ها به وقت تهران‌اند. مثلاً ۸ یا ۸۳۰ وارد کن.</small>
                  {inferredNext && <small role="status">با توجه به ساعت خروج، روز بعد انتخاب شد.</small>}
                  <div ref={reviewSummary} tabIndex={-1} role="status" className={s.reviewSummary}>
                    {timingIssue ? <p className={s.reviewTimeError}>{timingIssue}</p>
                      : reviewedDuration ? <p>مدت نوبت • <strong>{reviewedDuration}</strong></p>
                        : <p>برای محاسبه مدت نوبت، ساعت خروج را وارد کن.</p>}
                  </div>
                </div>
              )}
              <label>
                دلیل تصمیم
                <Textarea bare name="reason" required maxLength={500} />
              </label>
            </>
          )}
          {editor.kind === 'plan' && (
            <>
              <label>
                تاریخ اثر
                <Input bare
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
                    <Input bare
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
                    <Input bare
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
                      <Checkbox name="weekday" value={i} defaultChecked={plan?.weekdays.includes(i)} />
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
                <Checkbox checked={enabled} onChange={(e) => setEnabled(e.target.checked)} />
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
                        <Input bare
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
                    <Input bare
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
            disabled={outdated || (editor.kind === 'review' && decision === 'approve' && (!startTime || !endTime || !!timingIssue))}>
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
    {picker && row && <ShiftSheet open compact tone="night" title={picker === 'start' ? 'انتخاب روز ورود' : 'انتخاب روز خروج'}
      onClose={() => setPicker(null)}>
      <WeekDatePicker day={picker === 'start' ? startDay : endDay} today={today} todayLabel="انتخاب امروز" onPick={day => {
        if (picker === 'start') setStartDay(day)
        else setRecordedEndDay(day)
        if (!outdated) setError('')
        setPicker(null)
      }} />
    </ShiftSheet>}</>
  )
}
