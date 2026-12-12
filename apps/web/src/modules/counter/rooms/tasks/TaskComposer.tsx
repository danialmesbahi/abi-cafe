'use client'

import { useEffect, useMemo, useRef, useState, useTransition, type FormEvent, type KeyboardEvent } from 'react'
import { toFaDigits } from '@/lib/persian'
import { tehranDate, tehranDayLine } from '@/lib/tehran'
import { parseTaskDeadline, taskDeadlineCutoff, taskDeadlineLabel } from '@/modules/team/deadline'
import { NOTE_TEXT_MAX, TASK_POINTS_MAX } from '@/modules/team/limits'
import type { NoteKind } from '@/modules/team/notes'
import { VOLUNTEER_TASK_LABEL } from '@/modules/team/taskLabels'
import { ALL_SCHEDULED, parseRange, rangeKey, scheduledPeople, shiftLabel, type TaskShiftRoster } from '@/modules/team/taskSchedule'
import { Avatar } from '../../components/Rail'
import { faNum, Sheet } from '../kit'
import { parseClock } from '../shifts/clockInput'
import kit from '../rooms.module.css'
import { createNoteAction, getTaskScheduleAction } from './actions'
import { NoteIcon, TaskIcon, VolunteerTaskIcon } from './TaskIcons'
import { TaskDatePicker } from './TaskDatePicker'
import { TaskDescriptionField } from './TaskDescriptionField'
import {
  clampPoints, DEFAULT_TASK_POINTS, duplicateNameLabels, normalizeSearch, noteModeOf,
  notePointsOf, parsePointsInput, POINT_PRESETS, resolveAudience, toggleAudienceRecipient,
  uniqueRoles, type AudienceSelection, type TaskMode, type TaskNoteVM, type TaskPersonVM,
} from './taskBoardLogic'
import styles from './tasks.module.css'

const emptyAudience: AudienceSelection = { everyone: false, roles: [], shifts: [], manualIds: [], excludedIds: [] }
const noDeadline = { enabled: false, day: '', clock: '' }
const deadlineDayLabel = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { dateStyle: 'medium', timeZone: 'Asia/Tehran' })

// The composer is RTL: left and down advance in reading order, right and up go back.
function moveRadio(event: KeyboardEvent<HTMLDivElement>) {
  const step: Record<string, number> = { ArrowLeft: 1, ArrowDown: 1, ArrowRight: -1, ArrowUp: -1 }
  const direction = step[event.key]
  if (!direction) return
  const options = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]'))
  const index = options.indexOf(event.target as HTMLButtonElement)
  if (index < 0) return
  event.preventDefault()
  const next = options[(index + direction + options.length) % options.length]
  next.focus()
  next.click()
}

export function TaskComposer({ open, onClose, onCreated, onDirtyChange, schedule, startWithSchedule, others, template, asOf }: {
  open: boolean
  onClose: () => void
  onCreated: (note: Pick<TaskNoteVM, 'id' | 'kind' | 'mode' | 'priority' | 'points' | 'text' | 'detail' | 'people' | 'everyone' | 'daily' | 'createdAt' | 'dueDay' | 'dueTime' | 'deadlineAt'>) => void
  onDirtyChange: (dirty: boolean) => void
  schedule: TaskShiftRoster
  startWithSchedule?: boolean
  others: TaskPersonVM[]
  template: TaskNoteVM | null
  asOf: number
}) {
  const [kind, setKind] = useState<NoteKind>(template?.kind ?? 'task')
  const [mode, setMode] = useState<TaskMode>(template ? noteModeOf(template) : 'individual')
  const [urgent, setUrgent] = useState(template?.priority === 'urgent')
  const [pointsRaw, setPointsRaw] = useState(toFaDigits(String(template ? notePointsOf(template) : DEFAULT_TASK_POINTS)))
  const [text, setText] = useState(template?.text ?? '')
  const [detail, setDetail] = useState(template?.detail ?? '')
  const [moreOpen, setMoreOpen] = useState(Boolean(template?.detail))
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [daily, setDaily] = useState(false)
  const [onceDeadline, setOnceDeadline] = useState(noDeadline)
  const [dailyDeadline, setDailyDeadline] = useState(noDeadline)
  const [dateOpen, setDateOpen] = useState(false)
  const [selection, setSelection] = useState<AudienceSelection>(emptyAudience)
  const [personSearch, setPersonSearch] = useState('')
  const [error, setError] = useState('')
  const [chosenSchedule, setChosenSchedule] = useState<TaskShiftRoster>()
  const [groupOpen, setGroupOpen] = useState(Boolean(startWithSchedule))
  const [scheduleDateOpen, setScheduleDateOpen] = useState(false)
  const [schedulePending, reloadSchedule] = useTransition()
  const roster = chosenSchedule ?? schedule
  const [busy, start] = useTransition()
  const inFlight = useRef(false)
  const deadlineDayButton = useRef<HTMLButtonElement>(null)
  const { everyone, roles: targetRoles, shifts: targetShifts, manualIds } = selection
  const otherIds = useMemo(() => new Set(others.map(({ id }) => id)), [others])
  const options = useMemo(() => roster.shifts.filter(({ people }) => people.some((id) => otherIds.has(id))), [otherIds, roster])
  const shiftKeys = options.length ? [ALL_SCHEDULED, ...options.map(({ key }) => key)] : []
  const rangeKeys = targetShifts.filter((key) => parseRange(key))
  const missingShifts = targetShifts.filter((key) => !shiftKeys.includes(key) && !parseRange(key))
  // a window the manager types: everyone on shift at any time in it («باریستاها، ۷ تا ۱۴»)
  const [rangeFrom, setRangeFrom] = useState('')
  const [rangeTo, setRangeTo] = useState('')
  const fromClock = parseClock(rangeFrom), toClock = parseClock(rangeTo)
  const rangeError = (rangeFrom.trim() && !fromClock) || (rangeTo.trim() && !toClock) ? 'ساعتی بین ۰۰:۰۰ و ۲۳:۵۹ وارد کن.'
    : fromClock && toClock && toClock <= fromClock ? 'ساعت پایان باید بعد از ساعت آغاز باشد؛ برای شب، دو بازه بساز.' : ''

  const dirty = Boolean(text.trim() || detail.trim() || everyone || targetRoles.length || targetShifts.length || manualIds.length)
    || kind !== 'task' || mode !== 'individual' || urgent || daily || pointsRaw !== toFaDigits(String(DEFAULT_TASK_POINTS))
    || onceDeadline.enabled || dailyDeadline.enabled
  useEffect(() => onDirtyChange(dirty), [dirty, onDirtyChange])

  const availableRoles = useMemo(() => uniqueRoles(others), [others])
  const qualifiers = useMemo(() => duplicateNameLabels(others), [others])
  const roleCounts = useMemo(() => {
    const counts = new Map<string, number>()
    const scheduled = scheduledPeople(roster, targetShifts)
    for (const person of others) {
      const title = person.title.trim()
      if (title && (!targetShifts.length || scheduled.has(person.id))) {
        counts.set(title, (counts.get(title) ?? 0) + 1)
      }
    }
    return counts
  }, [others, roster, targetShifts])
  const shiftEligible = others.filter((person) => !targetRoles.length || targetRoles.includes(person.title.trim()))
  const query = normalizeSearch(personSearch)
  const visiblePeople = query ? others.filter((person) => normalizeSearch(`${person.name} ${person.title} ${person.username ?? ''}`).includes(query)) : others

  const audience = useMemo(() => resolveAudience(others, selection, roster), [others, selection, roster])
  const allSelected = everyone && !audience.hasGroupFilter && audience.recipients.length === others.length
  const selectedIdSet = useMemo(() => new Set(audience.recipientIds), [audience.recipientIds])
  const matchedByFilterSet = useMemo(() => new Set(audience.matchedByFilter.map((person) => person.id)), [audience.matchedByFilter])
  const parsedPoints = kind === 'task' ? parsePointsInput(pointsRaw) : 0
  const pointsInvalid = kind === 'task' && parsedPoints === null
  const effectiveMode: TaskMode = kind === 'task' ? mode : 'individual'
  const minRecipients = effectiveMode === 'race' ? 2 : 1
  const raceTooFew = effectiveMode === 'race' && audience.recipients.length < 2
  const filterMatchedNone = audience.hasGroupFilter && audience.matchedByFilter.length === 0 && audience.recipients.length === 0
  const today = tehranDate(new Date(asOf))
  const deadline = daily ? dailyDeadline : onceDeadline
  const setDeadline = daily ? setDailyDeadline : setOnceDeadline
  const usesDeadline = kind === 'task' && deadline.enabled
  const repeat = daily ? 'daily' : 'once'
  const dueClock = parseClock(deadline.clock)
  const deadlineFields = parseTaskDeadline(repeat, usesDeadline ? { dueDay: daily ? null : deadline.day, dueTime: dueClock } : null)
  const previewCutoff = taskDeadlineCutoff(repeat, deadlineFields, { day: today, createdAt: new Date(asOf).toISOString() })
  const invalidClock = Boolean(deadline.clock.trim() && !dueClock)
  const deadlineError = !usesDeadline ? null :
    invalidClock ? 'ساعتی بین ۰۰:۰۰ و ۲۳:۵۹ وارد کن.' :
      daily && !dueClock ? 'ساعت مهلت روزانه را بنویس.' :
        !deadlineFields ? 'روز و ساعت مهلت را بررسی کن.' :
          !daily && previewCutoff !== null && previewCutoff <= asOf ? 'مهلت باید پس از زمان کنونی باشد.' : null
  const deadlineLabel = usesDeadline && !deadlineError && deadlineFields ? taskDeadlineLabel(repeat, deadlineFields, previewCutoff) : null
  const ready = Boolean(text.trim()) && audience.recipients.length >= minRecipients && !pointsInvalid && !deadlineError &&
    !schedulePending && !missingShifts.length && (!targetShifts.length || roster.day >= today)

  function clearAudience() {
    setSelection(emptyAudience)
    setPersonSearch('')
  }

  function toggleEveryone() {
    setSelection(allSelected ? emptyAudience : { ...emptyAudience, everyone: true })
  }

  function toggleTargetRole(role: string) {
    setSelection((prev) => ({ ...prev, everyone: false, roles: prev.roles.includes(role) ? prev.roles.filter((item) => item !== role) : [...prev.roles, role] }))
  }

  function toggleTargetShift(shift: string) {
    setSelection((prev) => ({ ...prev, everyone: false, shifts: prev.shifts.includes(shift)
      ? prev.shifts.filter((key) => key !== shift)
      : shift === ALL_SCHEDULED ? [shift] : [...prev.shifts.filter((key) => key !== ALL_SCHEDULED), shift] }))
  }

  function addRange() {
    if (!fromClock || !toClock || rangeError) return
    const key = rangeKey(fromClock, toClock)
    setSelection((prev) => ({ ...prev, everyone: false,
      shifts: prev.shifts.includes(key) ? prev.shifts : [...prev.shifts.filter((k) => k !== ALL_SCHEDULED), key] }))
    setRangeFrom('')
    setRangeTo('')
  }

  function pickScheduleDay(day: string) {
    setScheduleDateOpen(false)
    setError('')
    reloadSchedule(async () => {
      try {
        const result = await getTaskScheduleAction(day)
        if (!result.ok) return setError(result.error)
        setChosenSchedule(result.schedule)
      } catch {
        setError('برنامه شیفت‌ها خوانده نشد. دوباره امتحان کن.')
      }
    })
  }

  function togglePerson(id: number) {
    setSelection((prev) => toggleAudienceRecipient(prev, id, selectedIdSet.has(id), matchedByFilterSet.has(id)))
  }

  function stepPoints(delta: number) {
    setPointsRaw(toFaDigits(String(clampPoints((parsedPoints ?? DEFAULT_TASK_POINTS) + delta))))
  }

  function audienceSummaryLabel(): string {
    if (allSelected) return 'همه همکاران فعال'
    const names = [...targetRoles, ...targetShifts.map(shiftLabel)]
    return names.join('، ')
  }

  function sendButtonLabel() {
    if (busy) return 'در حال فرستادن…'
    if (allSelected && others.length > 0) return 'بفرست برای همه'
    if (audience.recipients.length === 1) {
      const person = audience.recipients[0]!
      const qualifier = qualifiers.get(person.id)
      return `بفرست برای ${person.name}${qualifier ? ` (${qualifier})` : ''}`
    }
    if (audience.recipients.length > 1) return `بفرست برای ${faNum(audience.recipients.length)} نفر`
    return 'بفرست'
  }

  function reset() {
    setKind('task')
    setMode('individual')
    setText('')
    setDetail('')
    setMoreOpen(false)
    setUrgent(false)
    setDaily(false)
    setOnceDeadline(noDeadline)
    setDailyDeadline(noDeadline)
    setDateOpen(false)
    setSettingsOpen(false)
    setChosenSchedule(undefined)
    setScheduleDateOpen(false)
    setPointsRaw(toFaDigits(String(DEFAULT_TASK_POINTS)))
    setError('')
    clearAudience()
  }

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!ready || inFlight.current) return
    inFlight.current = true
    setError('')
    const input = {
      kind, mode: effectiveMode, priority: urgent ? 'urgent' as const : 'normal' as const, points: parsedPoints ?? 0,
      text: text.trim().replace(/\s+/g, ' '), detail: detail.trim(),
      people: audience.recipientIds, everyone: false, daily: kind === 'task' && daily,
      dueDay: deadlineFields?.dueDay ?? null, dueTime: deadlineFields?.dueTime ?? null,
      schedule: targetShifts.length ? { ...selection, day: roster.day } : undefined,
    }
    start(async () => {
      try {
        const result = await createNoteAction(input)
        if (!result.ok) {
          if ('schedule' in result) setChosenSchedule(result.schedule)
          return setError(result.error)
        }
        reset()
        onCreated({ ...input, id: result.id, createdAt: result.createdAt, deadlineAt: result.deadlineAt })
      } catch {
        setError('ارتباط برقرار نشد. پیش‌نویس را نگه داشتیم.')
      } finally {
        inFlight.current = false
      }
    })
  }

  const validation = !text.trim() ? 'اول عنوان را بنویس.' : deadlineError ?? (pointsInvalid ? 'امتیاز را بررسی کن.' :
    audience.recipients.length < minRecipients ? (raceTooFew ? 'دست‌کم دو گیرنده انتخاب کن.' : 'گیرنده را انتخاب کن.') : null)

  return (
    <Sheet open={open} onClose={() => { if (!busy) onClose() }} title="کار یا یادداشت تازه" tone="night" wide focusTitle
      footer={
        <div className={styles.composeFooter}>
          {error ? <p className={styles.fieldError} role="alert">{error}</p> : validation && <p className={styles.quietHint}>{validation}</p>}
          {deadlineLabel && <p className={styles.deadlinePreview}>{deadlineLabel}</p>}
          <button type="submit" form="task-composer" className={`${kit.btnCream} ${styles.send}`} disabled={!ready || busy}>{sendButtonLabel()}</button>
          {dirty && <button type="button" className={styles.clearLink} onClick={reset} disabled={busy}>پاک کردن پیش‌نویس</button>}
        </div>
      }
    >
      <form id="task-composer" className={styles.composer} onSubmit={send} aria-label="نوشتن کار یا یادداشت">
        <div className={styles.kinds} role="radiogroup" onKeyDown={moveRadio} aria-label="نوع">
          {(['task', 'note'] as const).map((k) => (
            <button key={k} type="button" role="radio" aria-checked={kind === k} tabIndex={kind === k ? 0 : -1} className={styles.kind} data-kind={k} onClick={() => setKind(k)}>
              {k === 'task' ? <TaskIcon /> : <NoteIcon />}
              <span>
                <b>{k === 'task' ? 'کار' : 'یادداشت'}</b>
                <small>{k === 'task' ? 'تیک می‌خورد و امتیاز دارد' : 'خوانده می‌شود، بدون امتیاز'}</small>
              </span>
            </button>
          ))}
        </div>

        <label className={styles.field}>
          <span className={styles.label}>{kind === 'task' ? 'کار' : 'یادداشت'}</span>
          <input
            data-task-title
            value={text}
            maxLength={NOTE_TEXT_MAX}
            onChange={(e) => setText(e.target.value)}
            placeholder={kind === 'task' ? 'مثلاً پیش از باز کردن، آسیاب را تنظیم کن' : 'مثلاً از امروز فرم تحویل شیفت کنار صندوق است'}
            enterKeyHint="done"
          />
          {text.length > NOTE_TEXT_MAX - 30 && (
            <small>
              {faNum(text.length)} / {faNum(NOTE_TEXT_MAX)}
            </small>
          )}
        </label>

        {/* «فوری»: the one switch that lifts it above everything on their page */}
        <label className={styles.urgentSwitch} data-on={urgent || undefined}>
          <input type="checkbox" role="switch" checked={urgent} onChange={(e) => setUrgent(e.target.checked)} />
          <span className={styles.urgentTrack} aria-hidden="true"><i /></span>
          <span>
            <b>فوری</b>
            <small>بالای فهرست همه می‌نشیند و با رنگ هشدار دیده می‌شود.</small>
          </span>
        </label>

        {moreOpen ? (
          <TaskDescriptionField value={detail} onChange={setDetail} autoFocus />
        ) : (
          <button type="button" className={styles.more} onClick={() => setMoreOpen(true)}>
            + توضیح بیشتر
          </button>
        )}

        {kind === 'task' && (
          <div className={styles.deadlineField}>
            {!usesDeadline ? (
              <button type="button" className={styles.shiftBtn} onClick={() => setDeadline({ enabled: true, day: daily ? '' : today, clock: '' })}>
                افزودن مهلت
              </button>
            ) : (
              <>
                <div className={styles.deadlineHead}>
                  <span className={styles.label}>مهلت انجام</span>
                  <button type="button" className={styles.clearLink} onClick={() => { setDeadline(noDeadline); setDateOpen(false) }}>برداشتن مهلت</button>
                </div>
                <div className={styles.deadlineInputs}>
                  {!daily && (
                    <div className={styles.field}>
                      <span className={styles.label}>روز مهلت</span>
                      <button ref={deadlineDayButton} type="button" aria-label="روز مهلت" aria-describedby="task-deadline-day" aria-expanded={dateOpen}
                        className={styles.shiftBtn} onClick={() => setDateOpen(!dateOpen)}>
                        <span id="task-deadline-day">{deadline.day === today ? 'امروز' : deadlineDayLabel.format(new Date(deadline.day + 'T12:00Z'))}</span>
                        <span aria-hidden="true">⌄</span>
                      </button>
                    </div>
                  )}
                  <label className={styles.field}>
                    <span className={styles.label}>{daily ? 'هر روز تا ساعت' : 'ساعت مهلت'}</span>
                    <input type="text" dir="ltr" inputMode="numeric" autoComplete="off" maxLength={12}
                      placeholder={daily ? '۱۵:۳۰' : 'پایان روز'}
                      aria-invalid={invalidClock || undefined} aria-describedby={deadlineError ? 'task-deadline-error' : 'task-deadline-hint'}
                      value={deadline.clock} onChange={(event) => setDeadline({ ...deadline, clock: toFaDigits(event.target.value) })}
                      onBlur={() => { if (dueClock) setDeadline({ ...deadline, clock: toFaDigits(dueClock) }) }} />
                  </label>
                </div>
                {!daily && dateOpen && (
                  <TaskDatePicker day={deadline.day} today={today} earliest={today} onPick={(next) => {
                    setDeadline({ ...deadline, day: next })
                    setDateOpen(false)
                    deadlineDayButton.current?.focus()
                  }} />
                )}
                {deadlineError ? <p id="task-deadline-error" className={styles.fieldError}>{deadlineError}</p> :
                  <p id="task-deadline-hint" className={styles.quietHint}>
                    {daily ? 'کار از لحظه ارسال در صفحه همکارها دیده می‌شود.' : 'فرستادن فوری است. اگر ساعت را خالی بگذاری، مهلت تا پایان روز است.'}
                  </p>}
              </>
            )}
          </div>
        )}

        {kind === 'task' && (
          <div className={styles.taskSettings}>
            <div className={styles.settingBlock}>
              <p className={styles.label}>شیوه انجام</p>
              <div className={styles.modes} role="radiogroup" onKeyDown={moveRadio} aria-label="شیوه انجام">
                <button
                  type="button"
                  role="radio"
                  aria-checked={mode === 'individual'} tabIndex={mode === 'individual' ? 0 : -1}
                  className={styles.modeBtn}
                  data-mode="individual"
                  onClick={() => setMode('individual')}
                >
                  <TaskIcon />
                  <span>
                    <b>فردی</b>
                    <small>هر نفر جداگانه انجام می‌دهد</small>
                  </span>
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={mode === 'race'} tabIndex={mode === 'race' ? 0 : -1}
                  className={styles.modeBtn}
                  data-mode="race"
                  onClick={() => setMode('race')}
                >
                  <VolunteerTaskIcon />
                  <span>
                    <b>{VOLUNTEER_TASK_LABEL}</b>
                    <small>یک نفر از گروه انجام می‌دهد</small>
                  </span>
                </button>
              </div>
              {mode === 'race' && <p className={styles.quietHint}>با اولین ثبت تاییدشده، کار برای گروه بسته می‌شود.</p>}
            </div>

            <details className={styles.disclosure} open={settingsOpen} onToggle={(event) => setSettingsOpen(event.currentTarget.open)}>
              <summary>تنظیم امتیاز و تکرار</summary>
              <div className={styles.advancedFields}>
                <div className={styles.pointsHead}>
                  <label htmlFor="task-points-input" className={styles.label}>
                    امتیاز کار
                  </label>
                  <span className={styles.pointsBadge} data-zero={parsedPoints === 0 || undefined}>
                    {parsedPoints === null ? 'نامعتبر' : parsedPoints === 0 ? 'بدون امتیاز' : `${faNum(parsedPoints)} امتیاز`}
                  </span>
                </div>

                <div className={styles.pointsRow}>
                  <div className={styles.presets} role="group" aria-label="امتیازهای آماده">
                    {POINT_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        className={styles.presetBtn}
                        aria-pressed={parsedPoints === preset}
                        onClick={() => setPointsRaw(toFaDigits(String(preset)))}
                      >
                        {faNum(preset)}
                      </button>
                    ))}
                  </div>
                  <div className={styles.stepper} data-invalid={pointsInvalid || undefined}>
                    <button
                      type="button"
                      className={styles.stepBtn}
                      aria-label="کاهش امتیاز"
                      disabled={(parsedPoints ?? 0) <= 0}
                      onClick={() => stepPoints(-1)}
                    >
                      −
                    </button>
                    <input
                      id="task-points-input"
                      type="text"
                      inputMode="numeric"
                      dir="ltr"
                      className={styles.pointsInput}
                      value={pointsRaw}
                      onChange={(e) => setPointsRaw(e.target.value)}
                      onBlur={() => {
                        if (parsedPoints !== null) setPointsRaw(toFaDigits(String(parsedPoints)))
                      }}
                      aria-invalid={pointsInvalid || undefined}
                      aria-describedby={pointsInvalid ? 'points-error' : undefined}
                    />
                    <button
                      type="button"
                      className={styles.stepBtn}
                      aria-label="افزایش امتیاز"
                      disabled={(parsedPoints ?? TASK_POINTS_MAX) >= TASK_POINTS_MAX}
                      onClick={() => stepPoints(1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                {pointsInvalid && (
                  <p id="points-error" className={styles.fieldError} role="alert">
                    امتیاز باید عدد صحیح بین ۰ تا {faNum(TASK_POINTS_MAX)} باشد.
                  </p>
                )}
                <div className={styles.repeat} role="radiogroup" onKeyDown={moveRadio} aria-label="تکرار">
                  <button type="button" role="radio" aria-checked={!daily} tabIndex={!daily ? 0 : -1} onClick={() => setDaily(false)}>
                    یک بار
                  </button>
                  <button type="button" role="radio" aria-checked={daily} tabIndex={daily ? 0 : -1} onClick={() => setDaily(true)}>
                    هر روز
                    <small>نوبت تازه در نیمه‌شب تهران</small>
                  </button>
                </div>
              </div>
            </details>
          </div>
        )}

        {/* Recipients targeting */}
        <div className={styles.forWho}>
          <div className={styles.forWhoHead}>
            <p className={styles.label}>برای چه کسانی</p>
            {(everyone || audience.hasGroupFilter || manualIds.length > 0) && (
              <button type="button" className={styles.clearLink} onClick={clearAudience}>
                پاک کردن انتخاب
              </button>
            )}
          </div>

          {/* Direct individual / whole-team picker */}
          <div className={styles.targetGroup}>
            {others.length > 8 && (
              <label className={styles.field}>
                <span className="sr-only">جستجوی گیرنده</span>
                <input type="search" placeholder="نام یا نقش همکار" value={personSearch} onChange={(event) => setPersonSearch(event.target.value)} />
              </label>
            )}
            <div className={styles.people} role="group" aria-label="برای چه کسی">
              <button
                type="button"
                className={styles.person}
                aria-pressed={allSelected}
                onClick={toggleEveryone}
                disabled={others.length === 0}
              >
                <span className={styles.all} aria-hidden="true">
                  همه
                </span>
                همه
              </button>
              {visiblePeople.map((p) => {
                return (
                  <button
                    key={p.id}
                    type="button"
                    className={styles.person}
                    aria-pressed={selectedIdSet.has(p.id)}
                    onClick={() => togglePerson(p.id)}
                    title={p.title.trim() || undefined}
                  >
                    <Avatar me={p} size={28} />
                    <span className={styles.personName}>{p.name}{qualifiers.has(p.id) && <small><bdi>{qualifiers.get(p.id)}</bdi></small>}</span>
                  </button>
                )
              })}
            </div>
            {personSearch && !visiblePeople.length && <p className={styles.quietHint}>همکاری با این نام یا نقش پیدا نشد.</p>}
          </div>

          <details className={styles.disclosure} open={groupOpen} onToggle={(event) => setGroupOpen(event.currentTarget.open)}>
            <summary>انتخاب گروهی بر اساس نقش و ساعت شیفت</summary>
            <div className={styles.advancedFields}>
              {/* Smart group targeting by real role and shift */}
              {availableRoles.length > 0 && (
                <div className={styles.targetGroup}>
                  <span className={styles.subLabel}>بر اساس نقش</span>
                  <div className={styles.targetPills} role="group" aria-label="فیلتر گیرنده بر اساس نقش">
                    {availableRoles.map((role) => (
                      <button
                        key={role}
                        type="button"
                        className={styles.targetPill}
                        aria-pressed={targetRoles.includes(role)}
                        onClick={() => toggleTargetRole(role)}
                      >
                        <span>{role}</span>
                        <span className={styles.pillCount}>{faNum(roleCounts.get(role) ?? 0)}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className={styles.targetGroup}>
                <div className={styles.forWhoHead}>
                  <span className={styles.subLabel}>از برنامه شیفت‌ها</span>
                  <button type="button" className={styles.shiftBtn} onClick={() => setScheduleDateOpen(!scheduleDateOpen)}
                    aria-label="روز برنامه شیفت‌ها" aria-expanded={scheduleDateOpen} aria-controls="task-shift-date" disabled={schedulePending || busy}>
                    {roster.day === today ? 'امروز' : tehranDayLine(new Date(roster.day + 'T12:00Z'))} <span aria-hidden="true">⌄</span>
                  </button>
                </div>
                <div id="task-shift-date" hidden={!scheduleDateOpen}>
                  {scheduleDateOpen && <TaskDatePicker day={roster.day} today={today} earliest={today} onPick={pickScheduleDay} />}
                </div>
                {schedulePending && <p className={styles.quietHint} role="status">در حال خواندن برنامه…</p>}
                <div className={styles.targetPills} role="group" aria-label="فیلتر گیرنده بر اساس شیفت">
                  {[...shiftKeys, ...missingShifts, ...rangeKeys].map((shift) => {
                    const scheduled = scheduledPeople(roster, [shift])
                    const count = shiftEligible.filter(({ id }) => scheduled.has(id)).length
                    return (
                      <button
                        key={shift}
                        type="button"
                        className={styles.targetPill}
                        aria-pressed={targetShifts.includes(shift)}
                        disabled={schedulePending || busy}
                        onClick={() => toggleTargetShift(shift)}
                      >
                        <span>{shiftLabel(shift)}</span>
                        <span className={styles.pillCount}>{faNum(count)}</span>
                      </button>
                    )
                  })}
                </div>
                {shiftKeys.length > 0 && <>
                  <div className={styles.rangeRow} role="group" aria-label="بازه ساعت دلخواه">
                    <label className={styles.field}>
                      <span className={styles.label}>سر کار از ساعت</span>
                      <input type="text" dir="ltr" inputMode="numeric" autoComplete="off" maxLength={12} placeholder="۰۷:۰۰"
                        aria-invalid={Boolean(rangeFrom.trim() && !fromClock) || undefined}
                        value={rangeFrom} onChange={(event) => setRangeFrom(toFaDigits(event.target.value))}
                        onBlur={() => { if (fromClock) setRangeFrom(toFaDigits(fromClock)) }}
                        onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); addRange() } }} />
                    </label>
                    <label className={styles.field}>
                      <span className={styles.label}>تا ساعت</span>
                      <input type="text" dir="ltr" inputMode="numeric" autoComplete="off" maxLength={12} placeholder="۱۴:۰۰"
                        aria-invalid={Boolean(rangeTo.trim() && !toClock) || undefined}
                        value={rangeTo} onChange={(event) => setRangeTo(toFaDigits(event.target.value))}
                        onBlur={() => { if (toClock) setRangeTo(toFaDigits(toClock)) }}
                        onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); addRange() } }} />
                    </label>
                    <button type="button" className={styles.shiftBtn} onClick={addRange}
                      disabled={!fromClock || !toClock || Boolean(rangeError) || schedulePending || busy}>افزودن بازه</button>
                  </div>
                  {rangeError
                    ? <p className={styles.fieldError} role="alert">{rangeError}</p>
                    : <p className={styles.quietHint}>هر کس که شیفتش در این روز با این بازه هم‌پوشانی دارد. با نقش ترکیب می‌شود: مثلا «باریستا» و ۰۷:۰۰ تا ۱۴:۰۰.</p>}
                </>}
                {!schedulePending && !shiftKeys.length && <p className={styles.quietHint}>
                  {roster.available ? 'برای همکارها در این روز شیفتی در برنامه نیست.' : 'برنامه شیفت‌ها فعلا در دسترس نیست.'}
                </p>}
                {roster.day > today && targetShifts.length > 0 && <p className={styles.quietHint}>کار همین حالا به گیرندگان انتخاب‌شده می‌رسد.</p>}
                {missingShifts.length > 0 && <p className={styles.fieldError}>بازه‌ای که در برنامه این روز نیست را از انتخاب خارج کن.</p>}
              </div>

            </div>
          </details>

          {/* Real resolved recipients preview before sending */}
          <div className={styles.preview}>
            <div className={styles.previewHead}>
              <span className={styles.previewTitle}>گیرندگان واقعی پیش از ارسال</span>
              <span className={styles.previewCount} data-empty={audience.recipients.length === 0 || undefined} aria-live="polite">
                {faNum(audience.recipients.length)} نفر
              </span>
            </div>
            {audienceSummaryLabel() && <p className={styles.previewSource}>{audienceSummaryLabel()}</p>}

            {others.length === 0 ? (
              <p className={styles.previewWarn}>همکار فعالی برای ارسال ثبت نشده است.</p>
            ) : filterMatchedNone ? (
              <p className={styles.previewWarn}>با ترکیب نقش و شیفت انتخاب‌شده، هیچ نفری پیدا نشد.</p>
            ) : audience.recipients.length === 0 ? (
              <p className={styles.previewMuted}>یک همکار، همه تیم یا یک گروه را انتخاب کن.</p>
            ) : (
              <ul className={styles.previewList} aria-label="فهرست گیرندگان واقعی">
                {audience.recipients.map((p) => (
                  <li key={p.id} className={styles.previewChip}>
                    <Avatar me={p} size={22} />
                    <span>{p.name}</span>
                    {qualifiers.has(p.id) ? <small><bdi>{qualifiers.get(p.id)}</bdi></small> : p.title.trim() && <small>{p.title.trim()}</small>}
                  </li>
                ))}
              </ul>
            )}

            {raceTooFew && (
              <p className={styles.previewWarn} role="alert">
                برای {VOLUNTEER_TASK_LABEL} دست‌کم ۲ نفر را انتخاب کن.
              </p>
            )}
          </div>
        </div>
      </form>
    </Sheet>
  )
}
