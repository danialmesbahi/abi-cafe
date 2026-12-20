'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState, useTransition, type ReactNode } from 'react'
import { tehranDate, tehranDayLine } from '@/lib/tehran'
import { taskDeadlineCutoff, taskDeadlineLabel, taskDeadlineState } from '@/modules/team/deadline'
import type { MarkVM } from '@/modules/team/notes'
import { isUrgent, URGENT_LABEL, urgentFirst, type Priority } from '@/modules/team/priority'
import { VOLUNTEER_TASK_LABEL } from '@/modules/team/taskLabels'
import { ALL_SCHEDULED, scheduledPeople, shiftLabel, type TaskShiftRoster } from '@/modules/team/taskSchedule'
import { whenFa } from '@/modules/team/when'
import { moveDay, validDay } from '@/modules/shifts/time'
import { Icon } from '@/ui/Icon'
import { Button } from '@/ui/Button'
import { faNum } from '@/lib/persian'
import { Sheet } from '@/ui/Sheet'
import { useToast } from '@/ui/Toast'
import { Avatar } from '../../components/Rail'
import { PersonButton } from '../../people/PersonSheet'
import pp from '../../people/people.module.css'
import kit from '../rooms.module.css'
import { deleteNoteAction, setNoteActiveAction, setNotePriorityAction } from './actions'
import { Leaderboard } from './Leaderboard'
import { TaskComposer, type SavedTask } from './TaskComposer'
import { TaskDatePicker } from './TaskDatePicker'
import {
  boardStatusOf, currentJalaliMonthLabel, duplicateNameLabels, filterBoardNotes, findRaceWinner,
  noteKindLabel, noteModeOf, notePointsOf, recipientsOfNote, uniqueRoles,
  type BoardSort, type BoardStatusFilter, type BoardTypeFilter, type TaskBoardVM, type TaskNoteVM, type TaskPersonVM,
} from './taskBoardLogic'
import styles from './tasks.module.css'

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

/** A card's ••• menu opens downward, or upward when the room below it (in the window) is too short, e.g. the last card. */
function placeMenu(details: HTMLDetailsElement) {
  delete details.dataset.up
  if (!details.open) return
  const menu = details.querySelector<HTMLElement>(':scope > div')
  const summary = details.querySelector('summary')
  if (!menu || !summary) return
  const below = window.innerHeight - summary.getBoundingClientRect().bottom
  const above = summary.getBoundingClientRect().top
  if (menu.offsetHeight + 12 > below && above > below) details.dataset.up = 'true'
}

function closeMenu(button: HTMLButtonElement) {
  const details = button.closest('details')
  if (details) {
    details.open = false
    details.querySelector('summary')?.focus()
  }
}

export function TasksRoom({ board, meId, composeFromShift, composerSchedule, canDelete = false }: {
  board: TaskBoardVM; meId: number; composeFromShift?: boolean; composerSchedule?: TaskShiftRoster
  /** «حذف کامل» is a manager's call (the «کارها» key with «کارکنان»); the server checks it again */
  canDelete?: boolean
}) {
  const router = useRouter()
  const [notes, setNotes] = useState(board.notes)
  const [composeOpen, setComposeOpen] = useState(Boolean(composeFromShift))
  const [dirtyDraft, setDirtyDraft] = useState(false)
  const [template, setTemplate] = useState<TaskNoteVM | null>(null)
  const [draftVersion, setDraftVersion] = useState(0)
  const [candidate, setCandidate] = useState<TaskNoteVM | null>(null)
  const [dateOpen, setDateOpen] = useState(false)
  const [editing, setEditing] = useState<TaskNoteVM | null>(null)
  const [removing, setRemoving] = useState<TaskNoteVM | null>(null)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState<BoardTypeFilter>('all')
  const [statusFilter, setStatusFilter] = useState<BoardStatusFilter>('all')
  const [roleFilter, setRoleFilter] = useState('all')
  const [shiftKey, setShiftFilter] = useState('all')
  const [personFilter, setPersonFilter] = useState<'all' | number>('all')
  const [sort, setSort] = useState<BoardSort>('recent')
  const [layout, setLayoutState] = useState<'list' | 'columns'>('list')
  const [liveNow, setLiveNow] = useState(() => board.serverNow ?? Date.now())
  const clock = useRef<{ stamp: number | undefined; base: number; started: number } | null>(null)
  const rolloverRequested = useRef('')
  const [busy, start] = useTransition()
  const toast = useToast()
  const today = board.today ?? tehranDate()
  const day = board.day ?? today
  const isPast = day < today
  const stamp = board.serverNow ?? (isPast ? undefined : board.asOf)
  const currentTime = Math.max(stamp ?? 0, liveNow)
  const asOf = isPast ? board.asOf ?? currentTime : currentTime
  const nextDeadline = isPast ? Infinity : notes.reduce((nearest, note) =>
    note.deadlineAt != null && note.deadlineAt > currentTime ? Math.min(nearest, note.deadlineAt) : nearest, Infinity)
  const dayEnds = isPast ? null : taskDeadlineCutoff('once', { dueDay: day })

  useEffect(() => setNotes(board.notes), [board.notes])
  useEffect(() => {
    if (localStorage.getItem('abi-tasks-layout') === 'columns') setLayoutState('columns')
  }, [])
  function setLayout(next: 'list' | 'columns') {
    setLayoutState(next)
    localStorage.setItem('abi-tasks-layout', next)
  }

  useEffect(() => {
    if (!clock.current || clock.current.stamp !== stamp) {
      clock.current = { stamp, base: stamp ?? Date.now(), started: performance.now() }
    }
    const { base, started } = clock.current
    let timer: ReturnType<typeof setTimeout>
    const time = () => Math.floor(base + performance.now() - started)
    function schedule() {
      const now = time()
      const next = Math.min(nextDeadline > now ? nextDeadline : Infinity, dayEnds != null && dayEnds > now ? dayEnds : Infinity)
      timer = setTimeout(tick, Math.min(30_000, next - now + 5))
    }
    function tick() {
      const now = time()
      setLiveNow((previous) => Math.max(previous, now))
      if (dayEnds != null && now >= dayEnds && navigator.onLine && rolloverRequested.current !== day) {
        rolloverRequested.current = day
        router.refresh()
      }
      schedule()
    }
    function syncOnReturn() {
      if (document.visibilityState !== 'visible') return
      clearTimeout(timer)
      tick()
    }
    schedule()
    document.addEventListener('visibilitychange', syncOnReturn)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', syncOnReturn)
    }
  }, [stamp, nextDeadline, day, dayEnds, router])

  const boardPeople = useMemo(() => [...board.people, ...(board.formerPeople ?? [])], [board.people, board.formerPeople])
  const byId = useMemo(() => new Map<number, TaskPersonVM>(boardPeople.map((person) => [person.id, person])), [boardPeople])
  const markOf = useMemo(() => new Map<string, MarkVM>(board.marks.map((mark) => [`${mark.note}:${mark.person}`, mark])), [board.marks])
  const others = useMemo(() => board.people.filter((person) => person.id !== meId), [board.people, meId])
  const availableRoles = useMemo(() => uniqueRoles(boardPeople), [boardPeople])
  const qualifiers = useMemo(() => duplicateNameLabels(boardPeople), [boardPeople])
  // an edit addresses the item's own author's colleagues (another manager may have sent it)
  const editOthers = useMemo(() => editing ? board.people.filter((person) => person.id !== (editing.authorId ?? meId)) : others,
    [board.people, editing, meId, others])
  const shiftOptions = board.schedule?.shifts ?? []
  const shiftFilter = (shiftKey === ALL_SCHEDULED && shiftOptions.length > 0) || shiftOptions.some(({ key }) => key === shiftKey) ? shiftKey : 'all'
  const shiftPeople = useMemo(() => shiftFilter === 'all' ? undefined : scheduledPeople(board.schedule, [shiftFilter]), [board.schedule, shiftFilter])

  const typeCounts = useMemo(() => {
    const counts = { all: 0, individual: 0, race: 0, note: 0 }
    for (const note of notes) {
      if ((note.active === false) !== (statusFilter === 'archived')) continue
      counts.all += 1
      counts[note.kind === 'note' ? 'note' : noteModeOf(note)] += 1
    }
    return counts
  }, [notes, statusFilter])
  const baselineCount = typeCounts.all

  // «فوری» rises above everything; within each priority the chosen order stands.
  const shown = useMemo(() => filterBoardNotes(notes, board.people, byId, markOf, {
    search, type: typeFilter, status: statusFilter, role: roleFilter, shiftPeople, person: personFilter, sort, asOf,
  }).sort(urgentFirst), [notes, board.people, byId, markOf, search, typeFilter, statusFilter, roleFilter, shiftPeople, personFilter, sort, asOf])
  /** The day at a glance: what is open, what is late, what is done, and how much of all the work is done. */
  const summary = useMemo(() => {
    let open = 0, overdue = 0, done = 0, urgent = 0, marksDone = 0, marksAll = 0
    for (const note of notes) {
      if (note.active === false) continue
      const to = recipientsOfNote(note, board.people, byId)
      const status = boardStatusOf(note, to, markOf, byId)
      if (status === 'done') done += 1
      else {
        open += 1
        if (isUrgent(note)) urgent += 1
        if (taskDeadlineState(note.deadlineAt ?? null, asOf) === 'overdue') overdue += 1
      }
      if (note.kind !== 'task') continue
      if (noteModeOf(note) === 'race') {
        marksAll += 1
        if (status === 'done') marksDone += 1
      } else {
        marksAll += to.length
        marksDone += to.filter((p) => markOf.get(`${note.id}:${p.id}`)?.doneAt).length
      }
    }
    return { open, overdue, done, urgent, percent: marksAll ? Math.round((marksDone / marksAll) * 100) : null }
  }, [notes, board.people, byId, markOf, asOf])

  const hasExtraFilters = roleFilter !== 'all' || shiftFilter !== 'all' || personFilter !== 'all'
  const filterCount = [typeFilter, statusFilter, roleFilter, shiftFilter, personFilter].filter((filter) => filter !== 'all').length
  const hasBoardFilters = search.trim().length > 0 || filterCount > 0

  function clearBoardFilters() {
    setSearch('')
    setTypeFilter('all')
    setStatusFilter('all')
    setRoleFilter('all')
    setShiftFilter('all')
    setPersonFilter('all')
  }

  function pickDay(next: string) {
    if (!validDay(next) || next > today || next === day) return
    setShiftFilter('all')
    start(() => router.push(next === today ? '/counter/tasks' : `/counter/tasks?day=${next}`, { scroll: false }))
  }

  function openDuplicate(note: TaskNoteVM) {
    setCandidate(null)
    setTemplate(note)
    setDraftVersion((version) => version + 1)
    setComposeOpen(true)
  }

  function duplicate(note: TaskNoteVM) {
    if (dirtyDraft) setCandidate(note)
    else openDuplicate(note)
  }

  function applySaved(id: number, saved: SavedTask) {
    setNotes((current) => current.map((note) => note.id === id ? { ...note, ...saved } : note))
    setEditing(null)
    toast.say(`تغییرات «${saved.text}» ذخیره شد.`)
    router.refresh()
  }

  /** Someone completed the current round: mode and repeat stay as they are (the server checks it too). */
  const roundCompleted = (note: TaskNoteVM) => note.kind === 'task' && board.marks.some((mark) => mark.note === note.id && mark.doneAt)

  function removeForGood(note: TaskNoteVM) {
    start(async () => {
      try {
        const result = await deleteNoteAction(note.id)
        if (!result.ok) return toast.fail(result.error)
        setRemoving(null)
        setNotes((current) => current.filter((entry) => entry.id !== note.id))
        toast.say(`«${note.text}» برای همیشه حذف شد.`)
        router.refresh()
      } catch {
        toast.fail('ارتباط برقرار نشد. دوباره امتحان کن.')
      }
    })
  }

  function onCreated(note: Pick<TaskNoteVM, 'id' | 'kind' | 'mode' | 'points' | 'text' | 'detail' | 'people' | 'everyone' | 'daily' | 'createdAt' | 'dueDay' | 'dueTime' | 'deadlineAt'>) {
    const entry = { ...note, author: byId.get(meId)?.name ?? '', authorId: meId }
    setNotes((current) => [entry, ...current.filter((item) => item.id !== entry.id)])
    setComposeOpen(false)
    clearBoardFilters()
    if (isPast) router.push('/counter/tasks', { scroll: false })
    toast.say(note.kind === 'note' ? 'یادداشت روی صفحه‌شان نشست.' : 'کار روی صفحه‌شان نشست.')
    router.refresh()
  }

  function changePriority(note: TaskNoteVM, priority: Priority, announceUndo = true) {
    start(async () => {
      try {
        const result = await setNotePriorityAction(note.id, priority)
        if (!result.ok) return toast.fail(result.error)
        setNotes((current) => current.map((entry) => entry.id === note.id ? { ...entry, priority } : entry))
        toast.say(priority === 'urgent' ? `«${note.text}» فوری شد و بالای فهرست همه رفت.` : `«${note.text}» دوباره عادی شد.`,
          announceUndo ? () => changePriority(note, priority === 'urgent' ? 'normal' : 'urgent', false) : undefined)
        router.refresh()
      } catch {
        toast.fail('ارتباط برقرار نشد. دوباره امتحان کن.')
      }
    })
  }
  function changeActive(note: TaskNoteVM, active: boolean, announceUndo = true) {
    start(async () => {
      try {
        const result = await setNoteActiveAction(note.id, active)
        if (!result.ok) return toast.fail(result.error)
        setNotes((current) => current.map((entry) => entry.id === note.id ? { ...entry, active } : entry))
        toast.say(active ? `«${note.text}» بازگردانده شد.` : `«${note.text}» برداشته شد.`,
          !active && announceUndo ? () => changeActive(note, true, false) : undefined)
        router.refresh()
      } catch {
        toast.fail('ارتباط برقرار نشد. دوباره امتحان کن.')
      }
    })
  }

  const card = (n: TaskNoteVM) => {
    const to = recipientsOfNote(n, board.people, byId)
    const nMode = noteModeOf(n)
    const nPoints = notePointsOf(n)
    const isRace = nMode === 'race'
    const states = to.map((p) => ({ p, m: markOf.get(`${n.id}:${p.id}`) as MarkVM | undefined }))
    const winner = findRaceWinner(n, to, markOf, byId)
    const done = states.filter((s) => s.m?.doneAt).length
    const seen = states.filter((s) => s.m?.seenAt).length
    const archived = n.active === false
    const status = archived ? 'archived' : boardStatusOf(n, to, markOf, byId)
    const doneWord = n.kind === 'task' ? 'انجام داد' : 'خواند'
    const fillPercent = isRace ? (winner ? 100 : 0) : to.length ? (done / to.length) * 100 : 0
    const todayLabel = n.daily && !isPast ? ' امروز' : ''
    const completionLabel = todayLabel ? 'امروز انجام شد' : 'انجام شد'
    const progressLabel = isRace
      ? winner ? completionLabel : 'هنوز انجام نشده'
      : `${faNum(done)} از ${faNum(to.length)} ${doneWord}${todayLabel}`
    const cutoff = n.deadlineAt ?? null
    const deadline = n.kind === 'task' ? taskDeadlineLabel(n.daily ? 'daily' : 'once', n, cutoff) : null
    const overdue = status === 'open' && taskDeadlineState(cutoff, asOf) === 'overdue'
    const winnerLate = Boolean(winner?.doneAt && taskDeadlineState(cutoff, asOf, winner.doneAt) === 'late')

    return (
      <li key={n.id} className={styles.card} data-kind={n.kind} data-mode={nMode} data-status={status}
        data-urgent={(isUrgent(n) && status === 'open') || undefined}>
        <div className={styles.cardTop}>
          <span className={styles.cardIcon} aria-hidden="true">
            <Icon name={n.kind === 'note' ? 'note' : isRace ? 'people' : 'task'} size={20} />
          </span>
          <div className={styles.cardText}>
            <p className={styles.cardLine}>{n.text}</p>
            {n.detail && <p className={styles.cardDetail}>{n.detail}</p>}
            <p className={styles.cardMeta}>
              {isUrgent(n) && <span className={styles.urgentTag}>{URGENT_LABEL}</span>}
              <span className={styles.kindTag} data-race={isRace || undefined}>
                {noteKindLabel(n.kind, nMode)}
              </span>
              {n.kind === 'task' && (
                <span className={styles.pointsTag} data-zero={nPoints === 0 || undefined}>
                  {nPoints > 0 ? `${faNum(nPoints)} امتیاز` : 'بدون امتیاز'}
                </span>
              )}
              {n.daily && <span className={styles.daily}>هر روز</span>}
              <span>{n.everyone ? 'برای همه' : `${faNum(to.length)} گیرنده`}</span>
              <span>{whenFa(n.createdAt)}</span>
              {n.authorId !== meId && n.author && (
                <span>
                  از{' '}
                  {n.authorId ? (
                    <PersonButton person={byId.get(n.authorId) ?? { id: n.authorId, name: n.author }} className={pp.name44}>
                      {n.author}
                    </PersonButton>
                  ) : (
                    n.author
                  )}
                </span>
              )}
            </p>
            {deadline && <p className={styles.cardDeadline}>
              <span>{deadline}</span>
              {overdue && <strong>مهلت گذشته</strong>}
            </p>}
          </div>
          {!isPast && (
            <details className={styles.cardMenu} name="task-actions" onToggle={(event) => placeMenu(event.currentTarget)} onKeyDown={(event) => {
              if (event.key !== 'Escape') return
              event.stopPropagation()
              event.currentTarget.open = false
              event.currentTarget.querySelector('summary')?.focus()
            }}>
              <summary aria-label={`گزینه‌های «${n.text}»`}>•••</summary>
              <div>
                {!archived && <button type="button" onClick={(event) => { closeMenu(event.currentTarget); setEditing(n) }} aria-label={`ویرایش «${n.text}»`}>ویرایش</button>}
                {!archived && <button type="button" disabled={busy} onClick={(event) => { closeMenu(event.currentTarget); changePriority(n, isUrgent(n) ? 'normal' : 'urgent') }}>
                  {isUrgent(n) ? 'برداشتن «فوری»' : 'فوری کن'}
                </button>}
                <button type="button" onClick={(event) => { closeMenu(event.currentTarget); duplicate(n) }}>ساخت از روی این</button>
                {archived ? (
                  <button type="button" disabled={busy} onClick={(event) => { closeMenu(event.currentTarget); changeActive(n, true) }} aria-label={`بازگرداندن «${n.text}»`}>
                    بازگرداندن
                  </button>
                ) : (
                  <button type="button" disabled={busy} onClick={(event) => { closeMenu(event.currentTarget); changeActive(n, false) }} aria-label={`برداشتن «${n.text}»`}>
                    بایگانی
                  </button>
                )}
                {canDelete && (
                  <button type="button" disabled={busy} data-danger onClick={(event) => { closeMenu(event.currentTarget); setRemoving(n) }} aria-label={`حذف کامل «${n.text}»`}>
                    حذف کامل
                  </button>
                )}
              </div>
            </details>
          )}
        </div>

        {winner && (
          <div className={styles.completionBox}>
            {winner.person && (
              <PersonButton person={winner.person} className={pp.faceKey} label={`پروفایل ${winner.name}`}>
                <Avatar me={winner.person} size={28} />
              </PersonButton>
            )}
            <div className={styles.completionText}>
              <b>
                {winner.person ? <PersonButton person={winner.person} className={pp.name44}>{winner.name}</PersonButton> : winner.name} انجام داد
              </b>
              <small>
                {[
                  winner.doneAt && whenFa(winner.doneAt),
                  winnerLate && 'با تأخیر',
                  nPoints > 0 && `+${faNum(nPoints)} امتیاز`,
                ].filter(Boolean).join(' • ')}
              </small>
            </div>
          </div>
        )}

        <div
          className={styles.progress}
          role="group"
          aria-label={`${progressLabel}، ${faNum(seen)} نفر دیدند`}
        >
          <span className={styles.bar} aria-hidden="true">
            <i style={{ inlineSize: `${fillPercent}%` }} />
          </span>
          <span>{progressLabel}</span>
        </div>

        {states.length > 0 && <details className={styles.disclosure}>
          <summary>وضعیت گیرندگان <small>{faNum(seen)} نفر دیدند</small></summary>
          <ul className={styles.who}>
          {states.map(({ p, m }) => {
            const isWinnerRow = Boolean(winner && winner.id === p.id)
            const isClosedRaceRow = Boolean(isRace && winner && !isWinnerRow)
            const state = isWinnerRow ? 'winner' : isClosedRaceRow ? 'closed' : m?.doneAt ? 'done' : m?.seenAt ? 'seen' : 'new'
            const late = !isRace && Boolean(m?.doneAt && taskDeadlineState(cutoff, asOf, m.doneAt) === 'late')
            const stateLabel = isWinnerRow
              ? winner?.doneAt ? `انجام داد ${whenFa(winner.doneAt)}` : 'انجام داد'
              : isClosedRaceRow
                ? 'همکار انجام داد'
                : m?.doneAt
                  ? `${doneWord} ${whenFa(m.doneAt)}`
                  : m?.seenAt
                    ? `دید ${whenFa(m.seenAt)}`
                    : 'هنوز ندیده'
            return (
              <li key={p.id} className={styles.whoRow} data-state={state}>
                <PersonButton person={p} className={styles.whoName}>
                  <Avatar me={p} size={28} />
                  <span className={styles.personName}>{p.name}{qualifiers.has(p.id) && <small><bdi>{qualifiers.get(p.id)}</bdi></small>}</span>
                </PersonButton>
                <span className={styles.state}>{stateLabel}{late && <small className={styles.lateTag}>با تأخیر</small>}</span>
              </li>
            )
          })}
          </ul>
        </details>}
      </li>
    )
  }

  /** Which column a card stands in on the board view. */
  function columnOf(n: TaskNoteVM): 'open' | 'overdue' | 'done' {
    const to = recipientsOfNote(n, board.people, byId)
    if (boardStatusOf(n, to, markOf, byId) === 'done') return 'done'
    return n.kind === 'task' && taskDeadlineState(n.deadlineAt ?? null, asOf) === 'overdue' ? 'overdue' : 'open'
  }
  return (
    <div className={styles.wrap}>
      <div className={styles.utilityBar}>
        <Button surface="staff" variant="cream" className={styles.composeTrigger} onClick={() => setComposeOpen(true)}>
          <span aria-hidden="true">+</span> کار یا یادداشت تازه
        </Button>
        <button type="button" className={styles.shiftBtn} disabled={busy} onClick={() => start(() => router.refresh())}>تازه کردن</button>
        {board.schedule?.available && <Link className={styles.shiftBtn} href={`/counter/shifts?day=${day}`}>
          <ShiftIcon /> برنامه شیفت‌ها
        </Link>}
      </div>

      <div className={styles.dateBar}>
        <div className={styles.dayNav} role="group" aria-label="روز گزارش کارها">
          <button type="button" className={styles.dateBtn} disabled={busy} onClick={() => pickDay(moveDay(day, -1))} aria-label="روز قبل">‹</button>
          <button type="button" className={styles.shiftBtn} disabled={busy} aria-label="تاریخ گزارش کارها" onClick={() => setDateOpen(true)}>
            <span>{isPast ? tehranDayLine(new Date(day + 'T12:00Z')) : 'امروز'}</span>
            <span aria-hidden="true">⌄</span>
          </button>
          <button type="button" className={styles.dateBtn} disabled={busy || !isPast} onClick={() => pickDay(moveDay(day, 1))} aria-label="روز بعد">›</button>
        </div>
        {isPast && <button type="button" className={styles.shiftBtn} disabled={busy} onClick={() => pickDay(today)}>بازگشت به امروز</button>}
        <Leaderboard people={board.people} monthly={board.monthlyRanking} allTime={board.allTimeRanking}
          monthLabel={currentJalaliMonthLabel(new Date(today + 'T12:00Z'))}
          activePersonId={personFilter}
          onSelectPerson={(id) => {
            setPersonFilter((current) => current === id ? 'all' : id)
            // after the sheet hands focus back, move it to the filtered list
            requestAnimationFrame(() => document.getElementById('sent-title')?.focus())
          }}
        />
      </div>

      {/* the day at a glance; each number opens its own filter */}
      <div className={styles.summary} role="group" aria-label="خلاصه کارها">
        {([
          ['open', 'باز', summary.open, summary.urgent ? `${faNum(summary.urgent)} فوری` : null],
          ['overdue', 'مهلت گذشته', summary.overdue, null],
          ['done', 'انجام‌شده', summary.done, null],
        ] as const).map(([key, label, value, note]) => (
          <button key={key} type="button" className={styles.stat} data-stat={key} aria-pressed={statusFilter === key}
            onClick={() => setStatusFilter(statusFilter === key ? 'all' : key)}>
            <span>{label}</span>
            <b>{faNum(value)}</b>
            {note && <small>{note}</small>}
          </button>
        ))}
        <div className={styles.stat} data-stat="rate">
          <span>درصد انجام</span>
          <b>{summary.percent === null ? '—' : `${faNum(summary.percent)}٪`}</b>
          {summary.percent !== null && <span className={styles.rateBar} aria-hidden="true"><i style={{ inlineSize: `${summary.percent}%` }} /></span>}
        </div>
      </div>
      <section className={styles.list} aria-labelledby="sent-title">
        <div className={styles.listHead}>
          <h2 id="sent-title" tabIndex={-1} className={styles.listTitle}>
            {isPast ? 'گزارش کارهای روز' : statusFilter === 'archived' ? 'کارهای بایگانی‌شده' : 'کارهای فرستاده‌شده'}
          </h2>
          <span className={styles.count}>
            {hasBoardFilters ? `${faNum(shown.length)} از ${faNum(baselineCount)}` : faNum(baselineCount)}
          </span>
          {hasBoardFilters && <button type="button" className={styles.resetFilters} onClick={clearBoardFilters}>پاک کردن فیلترها</button>}
          <div className={styles.layoutSwitch} role="group" aria-label="نمای کارها">
            <button type="button" aria-pressed={layout === 'list'} onClick={() => setLayout('list')}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M5 6h14M5 12h14M5 18h14" /></svg>
              فهرست
            </button>
            <button type="button" aria-pressed={layout === 'columns'} onClick={() => setLayout('columns')}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h4.5v14H4zM9.75 5h4.5v9h-4.5zM15.5 5H20v11h-4.5z" /></svg>
              ستونی
            </button>
          </div>
        </div>

        {/* Search & board filters */}
        <div className={styles.filterPanel} role="region" aria-label="جستجو و فیلتر کارها">
          <div className={styles.searchRow}>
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
            <button type="button" className={`${styles.shiftBtn} ${styles.filterTrigger}`} aria-expanded={filtersOpen}
              aria-controls="task-board-filter-options" data-active={filterCount > 0 || sort !== 'recent'}
              onClick={() => setFiltersOpen(!filtersOpen)}>
              فیلترها{filterCount > 0 && ` (${faNum(filterCount)})`}
              {sort !== 'recent' && <span className="sr-only"> • مرتب‌سازی فعال</span>}
            </button>
          </div>

          <div id="task-board-filter-options" className={styles.filterOptions} data-open={filtersOpen}>
            <div className={styles.sortControl} role="radiogroup" aria-label="مرتب‌سازی">
              <span aria-hidden="true">مرتب‌سازی</span>
              <div className={styles.sortChoices}>
                {([['recent', 'تازه‌ترین'], ['deadline', 'نزدیک‌ترین مهلت']] as const).map(([value, label]) => (
                  <label key={value} className={styles.sortChoice}>
                    <input type="radio" name="task-board-sort" checked={sort === value} onChange={() => setSort(value)} />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className={styles.filterRow}>
              <span className={styles.filterTag}>نوع</span>
              <div className={kit.chips} role="group" aria-label="فیلتر نوع">
                {(
                  [
                    ['all', 'همه', typeCounts.all],
                    ['individual', 'کار فردی', typeCounts.individual],
                    ['race', VOLUNTEER_TASK_LABEL, typeCounts.race],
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
                    ['overdue', 'مهلت گذشته'],
                    ['done', 'انجام‌شده'],
                    ['archived', 'بایگانی'],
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

            <details className={styles.disclosure}>
              <summary>فیلتر بیشتر{hasExtraFilters && ' • فعال'}</summary>
              <div className={styles.advancedFields}>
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

                {shiftOptions.length > 0 && <div className={styles.filterRow}>
                  <span className={styles.filterTag}>شیفت</span>
                  <div className={kit.chips} role="group" aria-label="فیلتر شیفت">
                    <button type="button" className={kit.chip} aria-pressed={shiftFilter === 'all'} onClick={() => setShiftFilter('all')}>
                      همه
                    </button>
                    {[ALL_SCHEDULED, ...shiftOptions.map(({ key }) => key)].map((shift) => (
                      <button
                        key={shift}
                        type="button"
                        className={kit.chip}
                        aria-pressed={shiftFilter === shift}
                        onClick={() => setShiftFilter(shift)}
                      >
                        {shiftLabel(shift)}
                      </button>
                    ))}
                  </div>
                </div>}

                {boardPeople.length > 0 && (
                  <div className={styles.filterRow}>
                    <span className={styles.filterTag}>فرد</span>
                    <div className={kit.chips} role="group" aria-label="نشان دادن برای">
                      <button type="button" className={kit.chip} aria-pressed={personFilter === 'all'} onClick={() => setPersonFilter('all')}>
                        همه
                      </button>
                      {boardPeople.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          className={kit.chip}
                          aria-pressed={personFilter === p.id}
                          onClick={() => setPersonFilter(p.id)}
                        >
                          {p.name}{qualifiers.has(p.id) && <> <bdi>{qualifiers.get(p.id)}</bdi></>}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </details>
          </div>
        </div>

        {shown.length ? (
          layout === 'columns' && statusFilter !== 'archived' ? (
            <div className={styles.columns}>
              {([
                ['open', 'در جریان', shown.filter((n) => columnOf(n) === 'open')],
                ['overdue', 'مهلت گذشته', shown.filter((n) => columnOf(n) === 'overdue')],
                ['done', 'انجام‌شده', shown.filter((n) => columnOf(n) === 'done')],
              ] as const).map(([key, label, items]) => (
                <section key={key} className={styles.column} data-column={key} aria-labelledby={`task-column-${key}`}>
                  <h3 id={`task-column-${key}`} className={styles.columnHead}>
                    {label} <span className={styles.count}>{faNum(items.length)}</span>
                  </h3>
                  {items.length ? <ul className={styles.cards}>{items.map(card)}</ul>
                    : <p className={styles.columnEmpty}>{key === 'overdue' ? 'کاری از مهلتش عقب نیست.' : key === 'done' ? 'هنوز کاری کامل نشده.' : 'کار بازی نمانده.'}</p>}
                </section>
              ))}
            </div>
          ) : (
            <ul className={styles.cards}>{shown.map(card)}</ul>
          )
        ) : (
          <div className={styles.empty}>
            <p>
              {hasBoardFilters && statusFilter !== 'archived'
                ? 'با این فیلترها کاری پیدا نشد.'
                : statusFilter === 'archived' ? 'کاری در بایگانی با این انتخاب پیدا نشد.'
                  : isPast ? 'برای این روز کاری ثبت نشده است.' : 'هنوز کار یا یادداشتی نفرستاده‌ای.'}
            </p>
            {hasBoardFilters && (
              <p className={styles.quietHint}>می‌توانی فیلترها را از بالای فهرست پاک کنی.</p>
            )}
          </div>
        )}
      </section>

      <TaskComposer key={draftVersion} open={composeOpen} onClose={() => setComposeOpen(false)} onCreated={onCreated}
        onDirtyChange={setDirtyDraft} others={others} template={template} asOf={currentTime}
        schedule={composerSchedule ?? board.todaySchedule ?? { day: today, available: false, shifts: [] }}
        startWithSchedule={composeFromShift}
      />
      <Sheet open={dateOpen} onClose={() => setDateOpen(false)} title="روز گزارش کارها" className={styles.calendarSheet} tone="night" focusTitle>
        <TaskDatePicker day={day} today={today} latest={today} onPick={(next) => {
          setDateOpen(false)
          pickDay(next)
        }} />
      </Sheet>
      {editing && <TaskComposer key={`edit-${editing.id}`} variant="edit" open editing={editing} orderLocked={roundCompleted(editing)}
        onClose={() => setEditing(null)} onSaved={(saved) => applySaved(editing.id, saved)} others={editOthers} asOf={currentTime}
        schedule={board.todaySchedule ?? { day: today, available: false, shifts: [] }}
      />}
      <Sheet open={Boolean(removing)} onClose={() => { if (!busy) setRemoving(null) }} title="حذف کامل" tone="night" focusTitle>
        {removing && <div className={styles.removeBox}>
          <p className={styles.removeLine}>«{removing.text}» برای همیشه پاک شود؟</p>
          <p className={styles.quietHint}>
            از فهرست همه و از بایگانی برداشته می‌شود و برگشت ندارد. امتیازهایی که همکارها تا امروز از آن گرفته‌اند
            در جدول امتیازها و سابقه‌شان می‌ماند. اگر فقط می‌خواهی از صفحه‌ها برداشته شود، «بایگانی» را بزن.
          </p>
          <div className={styles.removeKeys}>
            <Button surface="staff" variant="cream" disabled={busy} onClick={() => setRemoving(null)}>نگه داشتن</Button>
            <Button surface="staff" variant="danger" className={styles.removeGo} disabled={busy} onClick={() => removeForGood(removing)}>
              {busy ? 'در حال حذف…' : 'حذف برای همیشه'}
            </Button>
          </div>
        </div>}
      </Sheet>
      <Sheet open={Boolean(candidate)} onClose={() => setCandidate(null)} title="جایگزین کردن پیش‌نویس" tone="night" focusTitle>
        <p className={styles.quietHint}>با ساخت از روی این کار، پیش‌نویس فعلی پاک می‌شود.</p>
        <div className={styles.utilityBar}>
          <Button surface="staff" onClick={() => setCandidate(null)}>نگه داشتن پیش‌نویس</Button>
          <Button surface="staff" variant="cream" onClick={() => { if (candidate) openDuplicate(candidate) }}>ساخت از روی این</Button>
        </div>
      </Sheet>
      {toast.view}
    </div>
  )
}
