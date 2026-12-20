'use client'

import { useEffect, useMemo, useRef, useState, useTransition, type FormEvent } from 'react'
import { faNum, toFaDigits } from '@/lib/persian'
import { tehranDate, tehranDayLine } from '@/lib/tehran'
import { parseTaskDeadline, taskDeadlineCutoff, taskDeadlineLabel } from '@/modules/team/deadline'
import { NOTE_TEXT_MAX, TASK_POINTS_MAX } from '@/modules/team/limits'
import type { NoteKind } from '@/modules/team/notes'
import { VOLUNTEER_TASK_LABEL } from '@/modules/team/taskLabels'
import { ALL_SCHEDULED, parseRange, rangeKey, scheduledPeople, shiftLabel, type TaskShiftRoster } from '@/modules/team/taskSchedule'
import { Icon } from '@/ui/Icon'
import { Button } from '@/ui/Button'
import { Sheet } from '@/ui/Sheet'
import { Checkbox, Input } from '@/ui/Field'
import { Avatar } from '../../components/Rail'
import { PersonButton } from '../../people/PersonSheet'
import { parseClock } from '../shifts/clockInput'
import kit from '../rooms.module.css'
import { createNoteAction, getTaskScheduleAction, updateNoteAction } from './actions'
import { createPeerNoteAction, getPeerScheduleAction } from './peerActions'
import { moveRadio } from './radio'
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

type Sent = Pick<TaskNoteVM, 'id' | 'kind' | 'mode' | 'priority' | 'points' | 'text' | 'detail' | 'people' | 'everyone' | 'daily' | 'createdAt' | 'dueDay' | 'dueTime' | 'deadlineAt'>
export type SavedTask = Pick<TaskNoteVM, 'text' | 'detail' | 'priority' | 'mode' | 'points' | 'people' | 'everyone' | 'daily' | 'dueDay' | 'dueTime' | 'deadlineAt'>

/** How the editor opens a sent item: its deadline as the composer's fields. */
function deadlineOf(note: TaskNoteVM | null | undefined, daily: boolean) {
  if (!note || note.kind !== 'task' || note.daily !== daily) return noDeadline
  if (daily) return note.dueTime ? { enabled: true, day: '', clock: toFaDigits(note.dueTime) } : noDeadline
  return note.dueDay ? { enabled: true, day: note.dueDay, clock: note.dueTime ? toFaDigits(note.dueTime) : '' } : noDeadline
}

/**
 * One composer, three uses: a new task or note in «کارها و یادداشت‌ها» (`compose`), the full edit of a sent
 * item there (`edit`: every field but the kind, prefilled), and «یادداشت برای همکار» in its own room (`peer`:
 * a note only, for any colleague, with the same person, role and shift targeting and «فوری»).
 */
export function TaskComposer({ open, onClose, onCreated, onSaved, onDirtyChange, schedule, startWithSchedule, others, template, editing, orderLocked, asOf, variant = 'compose' }: {
  open: boolean
  onClose: () => void
  onCreated?: (note: Sent) => void
  onSaved?: (note: SavedTask) => void
  onDirtyChange?: (dirty: boolean) => void
  schedule: TaskShiftRoster
  startWithSchedule?: boolean
  others: TaskPersonVM[]
  template?: TaskNoteVM | null
  /** the sent item being edited (variant `edit`) */
  editing?: TaskNoteVM
  /** someone has completed the current round: completion mode and repeat stay as they are */
  orderLocked?: boolean
  asOf: number
  variant?: 'compose' | 'edit' | 'peer'
}) {
  const isEdit = variant === 'edit' && Boolean(editing)
  const isPeer = variant === 'peer'
  const formId = isEdit ? 'task-editor' : isPeer ? 'peer-note-composer' : 'task-composer'
  const start_ = isEdit ? editing! : template
  const [kind, setKind] = useState<NoteKind>(isPeer ? 'note' : start_?.kind ?? 'task')
  const [mode, setMode] = useState<TaskMode>(start_ ? noteModeOf(start_) : 'individual')
  const [urgent, setUrgent] = useState(start_?.priority === 'urgent')
  const [pointsRaw, setPointsRaw] = useState(toFaDigits(String(start_ ? notePointsOf(start_) : DEFAULT_TASK_POINTS)))
  const [text, setText] = useState(start_?.text ?? '')
  const [detail, setDetail] = useState(start_?.detail ?? '')
  const [moreOpen, setMoreOpen] = useState(Boolean(start_?.detail))
  const [settingsOpen, setSettingsOpen] = useState(isEdit)
  const [daily, setDaily] = useState(isEdit ? editing!.daily : false)
  const [onceDeadline, setOnceDeadline] = useState(() => deadlineOf(isEdit ? editing : null, false))
  const [dailyDeadline, setDailyDeadline] = useState(() => deadlineOf(isEdit ? editing : null, true))
  const [dateOpen, setDateOpen] = useState(false)
  const [selection, setSelection] = useState<AudienceSelection>(() => {
    if (!isEdit) return emptyAudience
    if (editing!.everyone) return { ...emptyAudience, everyone: true }
    const ids = new Set(others.map(({ id }) => id))
    return { ...emptyAudience, manualIds: editing!.people.filter((id) => ids.has(id)) }
  })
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
    || kind !== (isPeer ? 'note' : 'task') || mode !== 'individual' || urgent || daily || pointsRaw !== toFaDigits(String(DEFAULT_TASK_POINTS))
    || onceDeadline.enabled || dailyDeadline.enabled
  useEffect(() => onDirtyChange?.(dirty), [dirty, onDirtyChange])

  const availableRoles = useMemo(() => uniqueRoles(others), [others])
  const formerCount = isEdit && !editing!.everyone ? editing!.people.filter((id) => !otherIds.has(id)).length : 0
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
  // an edit that keeps the saved deadline keeps it even once it has passed
  const keepsDeadline = isEdit && editing!.daily === daily &&
    (deadlineFields?.dueDay ?? null) === (editing!.dueDay ?? null) && (deadlineFields?.dueTime ?? null) === (editing!.dueTime ?? null)
  const deadlineError = !usesDeadline ? null :
    invalidClock ? 'ساعتی بین ۰۰:۰۰ و ۲۳:۵۹ وارد کن.' :
      daily && !dueClock ? 'ساعت مهلت روزانه را بنویس.' :
        !deadlineFields ? 'روز و ساعت مهلت را بررسی کن.' :
          !daily && !keepsDeadline && previewCutoff !== null && previewCutoff <= asOf ? 'مهلت باید پس از زمان کنونی باشد.' : null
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
        const result = await (isPeer ? getPeerScheduleAction : getTaskScheduleAction)(day)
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
    if (isEdit) return busy ? 'در حال ذخیره…' : 'ذخیره تغییرات'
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
    setKind(isPeer ? 'note' : 'task')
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
        if (isEdit) {
          const result = await updateNoteAction(editing!.id, input)
          if (!result.ok) {
            if ('schedule' in result && result.schedule) setChosenSchedule(result.schedule)
            return setError(result.error)
          }
          return onSaved?.(result.note)
        }
        if (isPeer) {
          const { text, detail, priority, people, everyone, schedule } = input
          const result = await createPeerNoteAction({ text, detail, priority, people, everyone, schedule })
          if (!result.ok) {
            if ('schedule' in result && result.schedule) setChosenSchedule(result.schedule)
            return setError(result.error)
          }
          reset()
          return onCreated?.({ ...input, id: result.id, createdAt: result.createdAt, deadlineAt: null })
        }
        const result = await createNoteAction(input)
        if (!result.ok) {
          if ('schedule' in result) setChosenSchedule(result.schedule)
          return setError(result.error)
        }
        reset()
        onCreated?.({ ...input, id: result.id, createdAt: result.createdAt, deadlineAt: result.deadlineAt })
      } catch {
        setError(isEdit ? 'ارتباط برقرار نشد. تغییرات هنوز ذخیره نشده است.' : 'ارتباط برقرار نشد. پیش‌نویس را نگه داشتیم.')
      } finally {
        inFlight.current = false
      }
    })
  }

  const validation = !text.trim() ? 'اول عنوان را بنویس.' : deadlineError ?? (pointsInvalid ? 'امتیاز را بررسی کن.' :
    audience.recipients.length < minRecipients ? (raceTooFew ? 'دست‌کم دو گیرنده انتخاب کن.' : 'گیرنده را انتخاب کن.') : null)

  return (
    <Sheet open={open} onClose={() => { if (!busy) onClose() }} tone="night" wide focusTitle
      title={isEdit ? (kind === 'note' ? 'ویرایش یادداشت' : 'ویرایش کار') : isPeer ? 'یادداشت برای همکار' : 'کار یا یادداشت تازه'}
      footer={
        <div className={styles.composeFooter}>
          {error ? <p className={styles.fieldError} role="alert">{error}</p> : validation && <p className={styles.quietHint}>{validation}</p>}
          {deadlineLabel && <p className={styles.deadlinePreview}>{deadlineLabel}</p>}
          <Button type="submit" form={formId} surface="staff" variant="cream" className={styles.send} disabled={!ready || busy}>{sendButtonLabel()}</Button>
          {dirty && !isEdit && <button type="button" className={styles.clearLink} onClick={reset} disabled={busy}>پاک کردن پیش‌نویس</button>}
        </div>
      }
    >
      <form id={formId} className={styles.composer} onSubmit={send}
        aria-label={isEdit ? 'ویرایش کار یا یادداشت' : isPeer ? 'نوشتن یادداشت برای همکار' : 'نوشتن کار یا یادداشت'}>
        {isPeer && <p className={styles.quietHint}>یادداشت در بخش «برای تو» در صفحه همکارها می‌نشیند تا بخوانند. کار و امتیاز را مدیر می‌گذارد.</p>}
        {!isEdit && !isPeer && <div className={styles.kinds} role="radiogroup" onKeyDown={moveRadio} aria-label="نوع">
          {(['task', 'note'] as const).map((k) => (
            <button key={k} type="button" role="radio" aria-checked={kind === k} tabIndex={kind === k ? 0 : -1} className={styles.kind} data-kind={k} onClick={() => setKind(k)}>
              <Icon name={k === 'task' ? 'task' : 'note'} size={20} />
              <span>
                <b>{k === 'task' ? 'کار' : 'یادداشت'}</b>
                <small>{k === 'task' ? 'تیک می‌خورد و امتیاز دارد' : 'خوانده می‌شود، بدون امتیاز'}</small>
              </span>
            </button>
          ))}
        </div>}

        <label className={styles.field}>
          <span className={styles.label}>{kind === 'task' ? 'کار' : 'یادداشت'}</span>
          <Input bare
            data-task-title
            value={text}
            maxLength={NOTE_TEXT_MAX}
            onChange={(e) => setText(e.target.value)}
            placeholder={kind === 'task' ? 'مثلاً پیش از باز کردن، آسیاب را تنظیم کن' : isPeer ? 'مثلاً شیر سویا رو به انتهای یخچال گذاشتم' : 'مثلاً از امروز فرم تحویل شیفت کنار صندوق است'}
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
          <Checkbox role="switch" checked={urgent} onChange={(e) => setUrgent(e.target.checked)} />
          <span className={styles.urgentTrack} aria-hidden="true"><i /></span>
          <span>
            <b>فوری</b>
            <small>بالای فهرست همه می‌نشیند و با رنگ هشدار دیده می‌شود.</small>
          </span>
        </label>

        {moreOpen ? (
          <TaskDescriptionField value={detail} onChange={setDetail} autoFocus={!isEdit} />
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
                    <Input bare type="text" dir="ltr" inputMode="numeric" autoComplete="off" maxLength={12}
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
              <div className={styles.modes} role="radiogroup" onKeyDown={moveRadio} aria-label="شیوه انجام" aria-describedby={orderLocked ? 'task-order-locked' : undefined}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={mode === 'individual'} tabIndex={mode === 'individual' ? 0 : -1}
                  disabled={orderLocked && mode !== 'individual'}
                  className={styles.modeBtn}
                  data-mode="individual"
                  onClick={() => setMode('individual')}
                >
                  <Icon name="task" size={20} />
                  <span>
                    <b>فردی</b>
                    <small>هر نفر جداگانه انجام می‌دهد</small>
                  </span>
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={mode === 'race'} tabIndex={mode === 'race' ? 0 : -1}
                  disabled={orderLocked && mode !== 'race'}
                  className={styles.modeBtn}
                  data-mode="race"
                  onClick={() => setMode('race')}
                >
                  <Icon name="people" size={20} />
                  <span>
                    <b>{VOLUNTEER_TASK_LABEL}</b>
                    <small>یک نفر از گروه انجام می‌دهد</small>
                  </span>
                </button>
              </div>
              {mode === 'race' && <p className={styles.quietHint}>با اولین ثبت تاییدشده، کار برای گروه بسته می‌شود.</p>}
              {orderLocked && <p id="task-order-locked" className={styles.quietHint}>
                {editing?.daily
                  ? 'امروز انجامش ثبت شده؛ شیوه انجام و تکرار از فردا عوض می‌شود.'
                  : 'انجامش ثبت شده؛ شیوه انجام و تکرار دیگر عوض نمی‌شود. برای شیوه تازه، «ساخت از روی این» را بزن.'}
              </p>}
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
                    <Input bare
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
                {isEdit && <p className={styles.quietHint}>امتیاز تازه برای انجام‌های بعدی حساب می‌شود؛ امتیازهای ثبت‌شده همان می‌ماند.</p>}
                {pointsInvalid && (
                  <p id="points-error" className={styles.fieldError} role="alert">
                    امتیاز باید عدد صحیح بین ۰ تا {faNum(TASK_POINTS_MAX)} باشد.
                  </p>
                )}
                <div className={styles.repeat} role="radiogroup" onKeyDown={moveRadio} aria-label="تکرار">
                  <button type="button" role="radio" aria-checked={!daily} tabIndex={!daily ? 0 : -1} disabled={orderLocked && daily} onClick={() => setDaily(false)}>
                    یک بار
                  </button>
                  <button type="button" role="radio" aria-checked={daily} tabIndex={daily ? 0 : -1} disabled={orderLocked && !daily} onClick={() => setDaily(true)}>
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
                <Input bare type="search" placeholder="نام یا نقش همکار" value={personSearch} onChange={(event) => setPersonSearch(event.target.value)} />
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
                      <Input bare type="text" dir="ltr" inputMode="numeric" autoComplete="off" maxLength={12} placeholder="۰۷:۰۰"
                        aria-invalid={Boolean(rangeFrom.trim() && !fromClock) || undefined}
                        value={rangeFrom} onChange={(event) => setRangeFrom(toFaDigits(event.target.value))}
                        onBlur={() => { if (fromClock) setRangeFrom(toFaDigits(fromClock)) }}
                        onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); addRange() } }} />
                    </label>
                    <label className={styles.field}>
                      <span className={styles.label}>تا ساعت</span>
                      <Input bare type="text" dir="ltr" inputMode="numeric" autoComplete="off" maxLength={12} placeholder="۱۴:۰۰"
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
              <span className={styles.previewTitle}>{isEdit ? 'گیرندگان پس از ذخیره' : 'گیرندگان واقعی پیش از ارسال'}</span>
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
                    <PersonButton person={p} className={styles.previewWho}>
                      <Avatar me={p} size={22} />
                      <span>{p.name}</span>
                    </PersonButton>
                    {qualifiers.has(p.id) ? <small><bdi>{qualifiers.get(p.id)}</bdi></small> : p.title.trim() && <small>{p.title.trim()}</small>}
                  </li>
                ))}
              </ul>
            )}

            {isEdit && formerCount > 0 && (
              <p className={styles.previewMuted}>
                {faNum(formerCount)} نفر از گیرنده‌های قبلی دیگر فعال نیستند و با ذخیره از فهرست کنار می‌روند.
              </p>
            )}
            {isEdit && <p className={styles.previewMuted}>کسی که از فهرست کنار برود، دیگر آن را نمی‌بیند؛ امتیازی که گرفته می‌ماند.</p>}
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
