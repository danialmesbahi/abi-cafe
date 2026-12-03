'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useState, useTransition, type KeyboardEvent, type ReactNode } from 'react'
import { toFaDigits } from '@/lib/persian'
import { NOTE_DETAIL_MAX, NOTE_TEXT_MAX, TASK_POINTS_MAX, type TaskShift } from '@/modules/team/limits'
import type { MarkVM, NoteKind } from '@/modules/team/notes'
import { whenFa } from '@/modules/team/when'
import { Avatar } from '../../components/Rail'
import { faNum, Sheet, useToast } from '../kit'
import kit from '../rooms.module.css'
import { createNoteAction, setNoteActiveAction } from './actions'
import { MonthlyRanking } from './MonthlyRanking'
import {
  ALL_SHIFTS,
  boardStatusOf,
  buildMonthlyRanking,
  clampPoints,
  currentJalaliMonthLabel,
  DEFAULT_TASK_POINTS,
  filterBoardNotes,
  findRaceWinner,
  normalizeShifts,
  noteKindLabel,
  noteModeOf,
  notePointsOf,
  parsePointsInput,
  POINT_PRESETS,
  recipientsOfNote,
  resolveAudience,
  SHIFT_LABELS,
  uniqueRoles,
  type BoardStatusFilter,
  type BoardTypeFilter,
  type TaskBoardVM,
  type TaskMode,
  type TaskNoteInput,
  type TaskNoteVM,
  type TaskPersonVM,
} from './taskBoardLogic'
import styles from './tasks.module.css'

const TaskIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="4" width="16" height="16" rx="4.5" />
    <path d="m8.5 12 2.4 2.4 4.6-5" />
  </svg>
)

const RaceIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M8 21h8M12 17v4" />
    <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
    <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" />
  </svg>
)

const NoteIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 4h9l3 3v13H6z" />
    <path d="M9 10h6M9 13.5h6M9 17h3.5" />
  </svg>
)

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.6-3.6" />
  </svg>
)

const ShiftIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="8" />
    <path d="M12 8v4l2.8 1.8" />
  </svg>
)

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

/**
 * «کارها و یادداشت‌ها»: manager board for individual & race tasks (with points and monthly
 * ranking) alongside quick team notes. Supports role/shift targeting resolved to explicit IDs,
 * live recipient preview before sending, and full board filtering.
 */
export function TasksRoom({
  board,
  meId,
  shiftManager,
}: {
  board: TaskBoardVM
  meId: number
  /** Optional separate shift-management panel (mounted inside a night Sheet when provided). */
  shiftManager?: ReactNode
}) {
  const router = useRouter()
  const [notes, setNotes] = useState<TaskNoteVM[]>(board.notes)
  const [marks, setMarks] = useState<MarkVM[]>(board.marks)
  const [shiftsOpen, setShiftsOpen] = useState(false)

  // Composer state
  const [kind, setKind] = useState<NoteKind>('task')
  const [mode, setMode] = useState<TaskMode>('individual')
  const [pointsRaw, setPointsRaw] = useState<string>(toFaDigits(String(DEFAULT_TASK_POINTS)))
  const [text, setText] = useState('')
  const [detail, setDetail] = useState('')
  const [moreOpen, setMoreOpen] = useState(false)
  const [daily, setDaily] = useState(false)

  // Composer audience targeting state
  const [everyone, setEveryone] = useState(false)
  const [targetRoles, setTargetRoles] = useState<string[]>([])
  const [targetShifts, setTargetShifts] = useState<TaskShift[]>([])
  const [manualIds, setManualIds] = useState<number[]>([])
  const [excludedIds, setExcludedIds] = useState<number[]>([])

  // Board filter state
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState<BoardTypeFilter>('all')
  const [statusFilter, setStatusFilter] = useState<BoardStatusFilter>('all')
  const [roleFilter, setRoleFilter] = useState<string>('all')
  const [shiftFilter, setShiftFilter] = useState<'all' | TaskShift>('all')
  const [personFilter, setPersonFilter] = useState<'all' | number>('all')

  const [busy, start] = useTransition()
  const toast = useToast()

  // Sync with fresh server data (e.g. after router.refresh or shift updates)
  useEffect(() => {
    setNotes(board.notes)
  }, [board.notes])

  useEffect(() => {
    setMarks(board.marks)
  }, [board.marks])

  const byId = useMemo(() => new Map<number, TaskPersonVM>(board.people.map((p) => [p.id, p])), [board.people])
  const markOf = useMemo(() => new Map<string, MarkVM>(marks.map((m) => [`${m.note}:${m.person}`, m])), [marks])
  const others = useMemo(() => board.people.filter((p) => p.id !== meId), [board.people, meId])
  const availableRoles = useMemo(() => uniqueRoles(others), [others])

  const roleCounts = useMemo(() => {
    const counts = new Map<string, number>()
    for (const p of others) {
      const t = p.title.trim()
      if (t) counts.set(t, (counts.get(t) ?? 0) + 1)
    }
    return counts
  }, [others])

  const shiftCounts = useMemo(() => {
    const counts: Record<TaskShift, number> = { morning: 0, evening: 0, night: 0 }
    for (const p of others) {
      for (const s of normalizeShifts(p.shifts)) counts[s] += 1
    }
    return counts
  }, [others])

  const anyShiftAssigned = shiftCounts.morning + shiftCounts.evening + shiftCounts.night > 0

  // Resolve real recipients before sending
  const audience = useMemo(
    () => resolveAudience(others, { everyone, roles: targetRoles, shifts: targetShifts, manualIds, excludedIds }),
    [others, everyone, targetRoles, targetShifts, manualIds, excludedIds],
  )
  const selectedIdSet = useMemo(() => new Set(audience.recipientIds), [audience.recipientIds])
  const matchedByFilterSet = useMemo(() => new Set(audience.matchedByFilter.map((p) => p.id)), [audience.matchedByFilter])

  const parsedPoints = kind === 'task' ? parsePointsInput(pointsRaw) : 0
  const pointsInvalid = kind === 'task' && parsedPoints === null
  const effectiveMode: TaskMode = kind === 'task' ? mode : 'individual'
  const minRecipients = effectiveMode === 'race' ? 2 : 1
  const raceTooFew = effectiveMode === 'race' && audience.recipients.length > 0 && audience.recipients.length < 2
  const filterMatchedNone = audience.hasGroupFilter && audience.recipients.length === 0
  const ready = text.trim().length > 0 && audience.recipients.length >= minRecipients && !pointsInvalid

  // Monthly ranking (highest to lowest, including zeros & tied ranks)
  const monthLabel = useMemo(() => currentJalaliMonthLabel(), [])
  const rankingRows = useMemo(() => buildMonthlyRanking(board.people, board.monthlyRanking), [board.people, board.monthlyRanking])

  // Board filtering & type counts
  const typeCounts = useMemo(() => {
    let individual = 0
    let race = 0
    let note = 0
    for (const n of notes) {
      if (n.kind === 'note') note += 1
      else if (noteModeOf(n) === 'race') race += 1
      else individual += 1
    }
    return { all: notes.length, individual, race, note }
  }, [notes])

  const shown = useMemo(
    () =>
      filterBoardNotes(notes, board.people, byId, markOf, {
        search,
        type: typeFilter,
        status: statusFilter,
        role: roleFilter,
        shift: shiftFilter,
        person: personFilter,
      }),
    [notes, board.people, byId, markOf, search, typeFilter, statusFilter, roleFilter, shiftFilter, personFilter],
  )

  const hasBoardFilters =
    search.trim().length > 0 ||
    typeFilter !== 'all' ||
    statusFilter !== 'all' ||
    roleFilter !== 'all' ||
    shiftFilter !== 'all' ||
    personFilter !== 'all'

  function clearBoardFilters() {
    setSearch('')
    setTypeFilter('all')
    setStatusFilter('all')
    setRoleFilter('all')
    setShiftFilter('all')
    setPersonFilter('all')
  }

  function clearAudience() {
    setEveryone(false)
    setTargetRoles([])
    setTargetShifts([])
    setManualIds([])
    setExcludedIds([])
  }

  function toggleEveryone() {
    if (everyone && !audience.hasGroupFilter) {
      setEveryone(false)
      return
    }
    setEveryone(true)
    setTargetRoles([])
    setTargetShifts([])
    setManualIds([])
    setExcludedIds([])
  }

  function toggleTargetRole(role: string) {
    setEveryone(false)
    setExcludedIds([])
    setTargetRoles((prev) => (prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]))
  }

  function toggleTargetShift(shift: TaskShift) {
    setEveryone(false)
    setExcludedIds([])
    setTargetShifts((prev) => (prev.includes(shift) ? prev.filter((s) => s !== shift) : [...prev, shift]))
  }

  function togglePerson(id: number) {
    if (everyone && !audience.hasGroupFilter) {
      setEveryone(false)
      setManualIds([id])
      setExcludedIds([])
      return
    }
    if (matchedByFilterSet.has(id)) {
      setExcludedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
      return
    }
    setManualIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  function stepPoints(delta: number) {
    const base = parsedPoints ?? DEFAULT_TASK_POINTS
    setPointsRaw(toFaDigits(String(clampPoints(base + delta))))
  }

  function audienceSummaryLabel(): string {
    if (everyone && !audience.hasGroupFilter) return 'کل تیم'
    const parts: string[] = []
    if (targetRoles.length) parts.push(`نقش: ${targetRoles.join('، ')}`)
    if (targetShifts.length) parts.push(`شیفت: ${targetShifts.map((s) => SHIFT_LABELS[s]).join('، ')}`)
    if (manualIds.length && parts.length) parts.push(`+${faNum(manualIds.length)} نفر دستی`)
    else if (!parts.length && audience.recipients.length) parts.push('انتخاب دستی')
    if (excludedIds.length && parts.length) parts.push(`${faNum(excludedIds.length)} نفر حذف‌شده`)
    return parts.join(' • ')
  }

  function sendButtonLabel(): string {
    if (everyone && !audience.hasGroupFilter && others.length > 0) return 'بفرست برای همه'
    if (audience.recipients.length === 1) return `بفرست برای ${audience.recipients[0]!.name}`
    if (audience.recipients.length > 1) return `بفرست برای ${faNum(audience.recipients.length)} نفر`
    return 'بفرست'
  }

  function send(e: React.FormEvent) {
    e.preventDefault()
    if (!ready || busy) return
    const explicitIds = audience.recipientIds
    const sendEveryoneFlag = everyone && !audience.hasGroupFilter && effectiveMode !== 'race'
    const pointsToSend = kind === 'task' ? (parsedPoints ?? DEFAULT_TASK_POINTS) : 0
    const input: TaskNoteInput = {
      kind,
      mode: effectiveMode,
      points: pointsToSend,
      text: text.trim(),
      detail: detail.trim(),
      everyone: sendEveryoneFlag,
      people: sendEveryoneFlag ? [] : explicitIds,
      daily: kind === 'task' && daily,
    }
    start(async () => {
      const r = await createNoteAction(input)
      if (!r.ok) return toast.fail(r.error)
      const me = byId.get(meId)
      const optimistic: TaskNoteVM = {
        id: r.id,
        kind,
        mode: effectiveMode,
        points: pointsToSend,
        text: input.text,
        detail: input.detail,
        everyone: sendEveryoneFlag,
        people: sendEveryoneFlag ? [] : explicitIds,
        daily: input.daily,
        author: me?.name ?? '',
        authorId: meId,
        createdAt: r.createdAt,
      }
      setNotes((s) => [optimistic, ...s])
      setText('')
      setDetail('')
      setMoreOpen(false)
      setDaily(false)
      setPointsRaw(toFaDigits(String(DEFAULT_TASK_POINTS)))
      toast.say(
        kind === 'note'
          ? 'یادداشت روی صفحه‌شان نشست.'
          : effectiveMode === 'race'
            ? 'کار رقابتی روی صفحه‌شان نشست.'
            : 'کار روی صفحه‌شان نشست.',
      )
      router.refresh()
    })
  }

  function remove(n: TaskNoteVM) {
    setNotes((s) => s.filter((x) => x.id !== n.id))
    start(async () => {
      const r = await setNoteActiveAction(n.id, false)
      if (!r.ok) {
        setNotes((s) => [n, ...s].sort((a, b) => b.createdAt.localeCompare(a.createdAt)))
        return toast.fail(r.error)
      }
      toast.say(`«${n.text}» برداشته شد.`, () => {
        setNotes((s) => [n, ...s].sort((a, b) => b.createdAt.localeCompare(a.createdAt)))
        start(async () => {
          await setNoteActiveAction(n.id, true)
          router.refresh()
        })
      })
      router.refresh()
    })
  }

  const canShowShifts = Boolean(shiftManager) && board.canManageShifts === true

  return (
    <div className={styles.wrap}>
      {canShowShifts && (
        <div className={styles.utilityBar}>
          <p className={styles.utilityHint}>شیفت‌های صبح، عصر و شب همکاران در انتخاب گیرندگان و فیلتر برد اعمال می‌شود.</p>
          <button type="button" className={styles.shiftBtn} onClick={() => setShiftsOpen(true)}>
            <ShiftIcon />
            <span>مدیریت شیفت‌ها</span>
          </button>
        </div>
      )}

      <div className={styles.room}>
        {/* Composer column */}
        <form className={styles.composer} onSubmit={send} aria-label="نوشتن کار یا یادداشت">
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
                    <RaceIcon />
                    <span>
                      <b>رقابتی</b>
                      <small>نفر اول برنده می‌شود</small>
                    </span>
                  </button>
                </div>
              </div>

              <div className={styles.settingBlock}>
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
              </div>
            </div>
          )}

          <label className={styles.field}>
            <span className="sr-only">{kind === 'task' ? 'کار' : 'یادداشت'}</span>
            <input
              data-task-title
              value={text}
              maxLength={NOTE_TEXT_MAX}
              onChange={(e) => setText(e.target.value)}
              placeholder={kind === 'task' ? 'مثلاً: قبل از ۸ دستگاه را روشن و کالیبره کن' : 'مثلاً: از امروز شیر بادام با ۵ هزار تومان اضافه است'}
              enterKeyHint="send"
            />
            {text.length > NOTE_TEXT_MAX - 30 && (
              <small>
                {faNum(text.length)} / {faNum(NOTE_TEXT_MAX)}
              </small>
            )}
          </label>

          {moreOpen ? (
            <label className={styles.field}>
              <span className="sr-only">توضیح</span>
              <textarea
                value={detail}
                maxLength={NOTE_DETAIL_MAX}
                rows={3}
                onChange={(e) => setDetail(e.target.value)}
                placeholder="توضیح بیشتر (اختیاری)"
                autoFocus
              />
            </label>
          ) : (
            <button type="button" className={styles.more} onClick={() => setMoreOpen(true)}>
              + توضیح بیشتر
            </button>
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
              <span className={styles.subLabel}>بر اساس شیفت</span>
              <div className={styles.targetPills} role="group" aria-label="فیلتر گیرنده بر اساس شیفت">
                {ALL_SHIFTS.map((shift) => (
                  <button
                    key={shift}
                    type="button"
                    className={styles.targetPill}
                    aria-pressed={targetShifts.includes(shift)}
                    onClick={() => toggleTargetShift(shift)}
                  >
                    <span>{SHIFT_LABELS[shift]}</span>
                    <span className={styles.pillCount}>{faNum(shiftCounts[shift])}</span>
                  </button>
                ))}
              </div>
              {!anyShiftAssigned && (
                <p className={styles.quietHint}>
                  هنوز شیفتی برای همکاران ثبت نشده است.
                  {canShowShifts && (
                    <>
                      {' '}
                      <button type="button" className={styles.inlineAction} onClick={() => setShiftsOpen(true)}>
                        تنظیم شیفت‌ها
                      </button>
                    </>
                  )}
                </p>
              )}
            </div>

            {/* Direct individual / whole-team picker */}
            <div className={styles.targetGroup}>
              <span className={styles.subLabel}>کل تیم یا انتخاب دستی</span>
              <div className={styles.people} role="group" aria-label="برای چه کسی">
                <button
                  type="button"
                  className={styles.person}
                  aria-pressed={everyone && !audience.hasGroupFilter}
                  onClick={toggleEveryone}
                  disabled={others.length === 0}
                >
                  <span className={styles.all} aria-hidden="true">
                    همه
                  </span>
                  همه
                </button>
                {others.map((p) => {
                  const pShifts = normalizeShifts(p.shifts)
                  const tooltip = [p.title.trim(), pShifts.map((s) => `شیفت ${SHIFT_LABELS[s]}`).join('، ')].filter(Boolean).join(' • ')
                  return (
                    <button
                      key={p.id}
                      type="button"
                      className={styles.person}
                      aria-pressed={selectedIdSet.has(p.id)}
                      onClick={() => togglePerson(p.id)}
                      title={tooltip || undefined}
                    >
                      <Avatar me={p} size={28} />
                      {p.name}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Real resolved recipients preview before sending */}
            <div className={styles.preview} aria-live="polite">
              <div className={styles.previewHead}>
                <span className={styles.previewTitle}>گیرندگان واقعی پیش از ارسال</span>
                <span className={styles.previewCount} data-empty={audience.recipients.length === 0 || undefined}>
                  {faNum(audience.recipients.length)} نفر
                </span>
              </div>
              {audienceSummaryLabel() && <p className={styles.previewSource}>{audienceSummaryLabel()}</p>}

              {others.length === 0 ? (
                <p className={styles.previewWarn}>همکار فعالی برای ارسال ثبت نشده است.</p>
              ) : filterMatchedNone ? (
                <p className={styles.previewWarn}>با ترکیب نقش و شیفت انتخاب‌شده، هیچ نفری پیدا نشد.</p>
              ) : audience.recipients.length === 0 ? (
                <p className={styles.previewMuted}>هنوز کسی انتخاب نشده است؛ همه تیم، نقش، شیفت یا افراد را انتخاب کن.</p>
              ) : (
                <ul className={styles.previewList} aria-label="فهرست گیرندگان واقعی">
                  {audience.recipients.map((p) => (
                    <li key={p.id} className={styles.previewChip}>
                      <Avatar me={p} size={22} />
                      <span>{p.name}</span>
                      {p.title.trim() && <small>{p.title.trim()}</small>}
                    </li>
                  ))}
                </ul>
              )}

              {raceTooFew && (
                <p className={styles.previewWarn} role="alert">
                  برای کار رقابتی دست‌کم ۲ نفر را انتخاب کن.
                </p>
              )}
            </div>
          </div>

          {kind === 'task' && (
            <div className={styles.repeat} role="radiogroup" onKeyDown={moveRadio} aria-label="تکرار">
              <button type="button" role="radio" aria-checked={!daily} tabIndex={!daily ? 0 : -1} onClick={() => setDaily(false)}>
                یک بار
              </button>
              <button type="button" role="radio" aria-checked={daily} tabIndex={daily ? 0 : -1} onClick={() => setDaily(true)}>
                هر روز
                <small>{mode === 'race' ? 'هر صبح رقابت تازه باز می‌شود' : 'هر صبح دوباره باز می‌شود'}</small>
              </button>
            </div>
          )}

          <button type="submit" className={`${kit.btnCream} ${styles.send}`} disabled={!ready || busy}>
            {sendButtonLabel()}
          </button>
        </form>

        {/* Main board column: Monthly ranking + filters + active cards */}
        <div className={styles.boardCol}>
          <MonthlyRanking
            rows={rankingRows}
            monthLabel={monthLabel}
            activePersonId={personFilter}
            onSelectPerson={(id) => setPersonFilter((curr) => (curr === id ? 'all' : id))}
          />

          <section className={styles.list} aria-labelledby="sent-title">
            <div className={styles.listHead}>
              <h2 id="sent-title" className={styles.listTitle}>
                روی صفحه افراد
              </h2>
              <span className={styles.count}>
                {hasBoardFilters ? `${faNum(shown.length)} از ${faNum(notes.length)}` : faNum(notes.length)}
              </span>
              {hasBoardFilters && (
                <button type="button" className={styles.resetFilters} onClick={clearBoardFilters}>
                  پاک کردن فیلترها
                </button>
              )}
            </div>

            {/* Search & board filters */}
            <div className={styles.filterPanel} role="region" aria-label="جستجو و فیلتر کارها">
              <div className={styles.searchWrap}>
                <span className={styles.searchIcon}>
                  <SearchIcon />
                </span>
                <label className={styles.searchField}>
                  <span className="sr-only">جستجو در کارها و یادداشت‌ها</span>
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="جستجو در متن، توضیح یا نام همکار..."
                  />
                </label>
                {search && (
                  <button type="button" className={styles.searchClear} onClick={() => setSearch('')} aria-label="پاک کردن جستجو">
                    ×
                  </button>
                )}
              </div>

              <div className={styles.filterRow}>
                <span className={styles.filterTag}>نوع</span>
                <div className={kit.chips} role="group" aria-label="فیلتر نوع">
                  {(
                    [
                      ['all', 'همه', typeCounts.all],
                      ['individual', 'کار فردی', typeCounts.individual],
                      ['race', 'کار رقابتی', typeCounts.race],
                      ['note', 'یادداشت', typeCounts.note],
                    ] as const
                  ).map(([value, label, count]) => (
                    <button
                      key={value}
                      type="button"
                      className={kit.chip}
                      aria-pressed={typeFilter === value}
                      onClick={() => setTypeFilter(value)}
                    >
                      {label} ({faNum(count)})
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.filterRow}>
                <span className={styles.filterTag}>وضعیت</span>
                <div className={kit.chips} role="group" aria-label="فیلتر وضعیت">
                  {(
                    [
                      ['all', 'همه وضعیت‌ها'],
                      ['open', 'باز'],
                      ['done', 'انجام‌شده'],
                    ] as const
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      className={kit.chip}
                      aria-pressed={statusFilter === value}
                      onClick={() => setStatusFilter(value)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {availableRoles.length > 0 && (
                <div className={styles.filterRow}>
                  <span className={styles.filterTag}>نقش</span>
                  <div className={kit.chips} role="group" aria-label="فیلتر نقش">
                    <button type="button" className={kit.chip} aria-pressed={roleFilter === 'all'} onClick={() => setRoleFilter('all')}>
                      همه نقش‌ها
                    </button>
                    {availableRoles.map((role) => (
                      <button
                        key={role}
                        type="button"
                        className={kit.chip}
                        aria-pressed={roleFilter === role}
                        onClick={() => setRoleFilter(role)}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className={styles.filterRow}>
                <span className={styles.filterTag}>شیفت</span>
                <div className={kit.chips} role="group" aria-label="فیلتر شیفت">
                  <button type="button" className={kit.chip} aria-pressed={shiftFilter === 'all'} onClick={() => setShiftFilter('all')}>
                    همه شیفت‌ها
                  </button>
                  {ALL_SHIFTS.map((shift) => (
                    <button
                      key={shift}
                      type="button"
                      className={kit.chip}
                      aria-pressed={shiftFilter === shift}
                      onClick={() => setShiftFilter(shift)}
                    >
                      {SHIFT_LABELS[shift]}
                    </button>
                  ))}
                </div>
              </div>

              {others.length > 0 && (
                <div className={styles.filterRow}>
                  <span className={styles.filterTag}>فرد</span>
                  <div className={kit.chips} role="group" aria-label="نشان دادن برای">
                    <button type="button" className={kit.chip} aria-pressed={personFilter === 'all'} onClick={() => setPersonFilter('all')}>
                      همه
                    </button>
                    {others.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        className={kit.chip}
                        aria-pressed={personFilter === p.id}
                        onClick={() => setPersonFilter(p.id)}
                      >
                        {p.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {shown.length ? (
              <ul className={styles.cards}>
                {shown.map((n) => {
                  const to = recipientsOfNote(n, board.people, byId)
                  const nMode = noteModeOf(n)
                  const nPoints = notePointsOf(n)
                  const isRace = nMode === 'race'
                  const states = to.map((p) => ({ p, m: markOf.get(`${n.id}:${p.id}`) as MarkVM | undefined }))
                  const winner = findRaceWinner(n, to, markOf, byId)
                  const done = states.filter((s) => s.m?.doneAt).length
                  const seen = states.filter((s) => s.m?.seenAt).length
                  const status = boardStatusOf(n, to, markOf, byId)
                  const doneWord = n.kind === 'task' ? 'انجام داد' : 'خواند'
                  const fillPercent = isRace ? (winner ? 100 : 0) : to.length ? (done / to.length) * 100 : 0

                  return (
                    <li key={n.id} className={styles.card} data-kind={n.kind} data-mode={nMode} data-status={status}>
                      <div className={styles.cardTop}>
                        <span className={styles.cardIcon} aria-hidden="true">
                          {n.kind === 'note' ? <NoteIcon /> : isRace ? <RaceIcon /> : <TaskIcon />}
                        </span>
                        <div className={styles.cardText}>
                          <p className={styles.cardLine}>{n.text}</p>
                          {n.detail && <p className={styles.cardDetail}>{n.detail}</p>}
                          <p className={styles.cardMeta}>
                            <span className={styles.kindTag} data-race={isRace || undefined}>
                              {noteKindLabel(n.kind, nMode)}
                            </span>
                            {n.kind === 'task' && (
                              <span className={styles.pointsTag} data-zero={nPoints === 0 || undefined}>
                                {nPoints > 0 ? `${faNum(nPoints)} امتیاز` : 'بدون امتیاز'}
                              </span>
                            )}
                            {n.daily && <span className={styles.daily}>هر روز</span>}
                            <span>{n.everyone ? 'برای همه' : `برای ${to.map((p) => p.name).join('، ')}`}</span>
                            <span>{whenFa(n.createdAt)}</span>
                            {n.authorId !== meId && n.author && <span>از {n.author}</span>}
                          </p>
                        </div>
                        <button type="button" className={styles.remove} onClick={() => remove(n)} aria-label={`برداشتن «${n.text}»`}>
                          ×
                        </button>
                      </div>

                      {isRace && (
                        <div className={styles.winnerBox} data-won={Boolean(winner) || undefined}>
                          {winner ? (
                            <>
                              {winner.person && <Avatar me={winner.person} size={28} />}
                              <div className={styles.winnerText}>
                                <b>برنده: {winner.name}</b>
                                <small>
                                  {[
                                    winner.doneAt && whenFa(winner.doneAt),
                                    nPoints > 0 && `+${faNum(nPoints)} امتیاز`,
                                    'برای بقیه بسته شد',
                                  ]
                                    .filter(Boolean)
                                    .join(' • ')}
                                </small>
                              </div>
                            </>
                          ) : (
                            <p className={styles.winnerPending}>
                              در انتظار نفر اول{nPoints > 0 ? ` • ${faNum(nPoints)} امتیاز برای برنده` : ' • بدون امتیاز'}
                            </p>
                          )}
                        </div>
                      )}

                      <div
                        className={styles.progress}
                        aria-label={
                          isRace
                            ? winner
                              ? `برنده مشخص شد: ${winner.name}`
                              : `در انتظار نفر اول از ${faNum(to.length)} نفر، ${faNum(seen)} دید`
                            : `${faNum(done)} از ${faNum(to.length)} ${doneWord}، ${faNum(seen)} دید`
                        }
                      >
                        <span className={styles.bar}>
                          <i style={{ inlineSize: `${fillPercent}%` }} />
                        </span>
                        <span>
                          {isRace
                            ? winner
                              ? `۱ برنده از ${faNum(to.length)} نفر${n.daily ? ' امروز' : ''}`
                              : `در انتظار نفر اول از ${faNum(to.length)} نفر`
                            : `${faNum(done)} از ${faNum(to.length)} ${doneWord}${n.daily ? ' امروز' : ''}`}
                        </span>
                      </div>

                      <ul className={styles.who}>
                        {states.map(({ p, m }) => {
                          const isWinnerRow = Boolean(winner && winner.id === p.id)
                          const isClosedRaceRow = Boolean(isRace && winner && !isWinnerRow)
                          const state = isWinnerRow ? 'winner' : isClosedRaceRow ? 'closed' : m?.doneAt ? 'done' : m?.seenAt ? 'seen' : 'new'
                          const stateLabel = isWinnerRow
                            ? winner?.doneAt
                              ? `برنده ${whenFa(winner.doneAt)}`
                              : 'برنده'
                            : isClosedRaceRow
                              ? 'بسته شد'
                              : m?.doneAt
                                ? `${doneWord} ${whenFa(m.doneAt)}`
                                : m?.seenAt
                                  ? `دید ${whenFa(m.seenAt)}`
                                  : 'هنوز ندیده'
                          return (
                            <li key={p.id} className={styles.whoRow} data-state={state}>
                              <Avatar me={p} size={28} />
                              <span className={styles.whoName}>{p.name}</span>
                              <span className={styles.state}>{stateLabel}</span>
                            </li>
                          )
                        })}
                      </ul>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <div className={styles.empty}>
                <p>
                  {notes.length
                    ? 'با فیلترهای انتخاب‌شده، کار یا یادداشتی پیدا نشد.'
                    : 'هنوز کار یا یادداشتی نگذاشته‌ای. بالا بنویس و بفرست؛ همان لحظه روی صفحه خانه‌شان می‌آید.'}
                </p>
                {hasBoardFilters && (
                  <button type="button" className={styles.emptyReset} onClick={clearBoardFilters}>
                    پاک کردن فیلترها
                  </button>
                )}
              </div>
            )}
          </section>
        </div>
      </div>

      {canShowShifts && (
        <Sheet open={shiftsOpen} onClose={() => setShiftsOpen(false)} title="مدیریت شیفت‌های تیم" tone="night">
          {shiftManager}
        </Sheet>
      )}
      {toast.view}
    </div>
  )
}
