'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { startTransition, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { tehranDate } from '@/lib/tehran'
import { taskDeadlineCutoff } from '@/modules/team/deadline'
import type { ForMeItem } from '@/modules/team/notes'
import { isUrgent, URGENT_LABEL } from '@/modules/team/priority'
import { VOLUNTEER_TASK_LABEL } from '@/modules/team/taskLabels'
import { whenFa } from '@/modules/team/when'
import { faNum, useToast } from '../rooms/kit'
import { markNoteAction } from '../rooms/tasks/actions'
import { TaskIcon, VolunteerTaskIcon } from '../rooms/tasks/TaskIcons'
import {
  employeeDeadline, isActionableForMe, itemKey, itemModeOf, itemOccurrence, itemPointsOf, partitionForMe,
  raceStateOf, retireConfirmedMarks, withConfirmedMarks, type ConfirmedMark, type RaceState,
} from './forYouLogic'
import { useSeenStaffNotes } from './useSeenStaffNotes'
import { PersonButton } from '../people/PersonSheet'
import pp from '../people/people.module.css'
import styles from './forYou.module.css'

const FAST_POLL_MS = 4_000
const IDLE_POLL_MS = 10_000
/** The front page stays a front page: only the most pressing few show until the person opens the rest. */
const TASK_PREVIEW = 4
const NOTE_PREVIEW = 2

/** Start with the server clock for hydration and advance with elapsed browser time. */
function useDeadlineClock(serverNow: number, items: readonly ForMeItem[]) {
  const [clock, setClock] = useState(serverNow)

  useEffect(() => {
    const boundaries = items.flatMap((item) =>
      isActionableForMe(item) && item.deadlineAt != null && item.deadlineAt > serverNow ? [item.deadlineAt] : [])
    if (items.some((item) => item.daily)) {
      const midnight = taskDeadlineCutoff('once', { dueDay: tehranDate(new Date(serverNow)) })
      if (midnight !== null) boundaries.push(midnight)
    }
    if (!boundaries.length) return
    boundaries.sort((a, b) => a - b)
    const started = performance.now()
    let timer: ReturnType<typeof setTimeout> | undefined
    function tick() {
      clearTimeout(timer)
      if (document.visibilityState !== 'visible') return
      const now = serverNow + (performance.now() - started)
      setClock((previous) => Math.max(previous, now))
      const next = boundaries.find((boundary) => boundary > now)
      if (next !== undefined) timer = setTimeout(tick, Math.min(Math.ceil(next - now), 2_147_483_647))
    }
    tick()
    document.addEventListener('visibilitychange', tick)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [items, serverNow])

  return Math.max(clock, serverNow)
}

function Mark({ kind, raceState, done }: { kind: ForMeItem['kind']; raceState?: RaceState; done: boolean }) {
  if (raceState) {
    return (
      <span className={styles.raceMark} data-state={raceState} aria-hidden="true">
        {raceState === 'open' ? <VolunteerTaskIcon /> : <TaskIcon />}
      </span>
    )
  }
  if (kind === 'task') return <span className={styles.tick} data-on={done || undefined} aria-hidden="true" />
  return (
    <span className={styles.noteMark} data-on={done || undefined} aria-hidden="true">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 4h9l3 3v13H6zM10 11h5m-5 4h5" />
      </svg>
    </span>
  )
}

type FocusRequest = {
  key: string
  source: Element
  destination: 'reopened' | 'next' | 'result'
  next?: string
}

/** Staff work, notes, and today's outcomes on the staff homepage. */
export function ForYou({ items: first, meId, meName, serverNow }: {
  items: ForMeItem[]
  meId: number
  meName: string
  serverNow: number
}) {
  const router = useRouter()
  const [marks, setMarks] = useState<ReadonlyMap<string, ConfirmedMark>>(new Map())
  const [pending, setPending] = useState<ReadonlySet<string>>(new Set())
  const [activityOpen, setActivityOpen] = useState(false)
  const busyRef = useRef(new Set<string>())
  const section = useRef<HTMLElement>(null)
  const focusRequest = useRef<FocusRequest | null>(null)
  const toast = useToast()
  const reconciled = useMemo(() => retireConfirmedMarks(first, marks), [first, marks])
  const items = useMemo(() => withConfirmedMarks(first, reconciled), [first, reconciled])
  const now = useDeadlineClock(serverNow, first)
  const currentInstant = new Date(now)
  const today = tehranDate(currentInstant)
  const { tasks, unread, outcomes, activity, hasOpenRace } = partitionForMe(items, meId, today)
  const savedByKey = new Map(first.map((item) => [itemKey(item), item]))
  const deadlines = new Map(items.map((item) => {
    const key = itemKey(item)
    const saved = savedByKey.get(key)
    const settled = !isActionableForMe(item, meId)
    const savedAt = settled ? saved?.doneAt ?? saved?.winnerDoneAt ?? null : null
    return [key, employeeDeadline(item, now, today, savedAt, settled)]
  }))
  const overdueCount = tasks.filter((item) => deadlines.get(itemKey(item))?.state === 'overdue').length

  useEffect(() => {
    if (reconciled !== marks) setMarks(reconciled)
  }, [marks, reconciled])

  useSeenStaffNotes(section, items, activityOpen)

  useEffect(() => {
    if (document.visibilityState === 'visible' && !busyRef.current.size &&
      first.some((item) => item.daily && itemOccurrence(item) !== today)) {
      startTransition(() => router.refresh())
    }
  }, [router, first, today])

  useEffect(() => {
    const refresh = () => {
      if (document.visibilityState === 'visible' && !busyRef.current.size) startTransition(() => router.refresh())
    }
    const timer = setInterval(refresh, hasOpenRace ? FAST_POLL_MS : IDLE_POLL_MS)
    document.addEventListener('visibilitychange', refresh)
    window.addEventListener('focus', refresh)
    window.addEventListener('online', refresh)
    window.addEventListener('pageshow', refresh)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('focus', refresh)
      window.removeEventListener('online', refresh)
      window.removeEventListener('pageshow', refresh)
    }
  }, [router, hasOpenRace])

  useLayoutEffect(() => {
    const target = focusRequest.current
    const panel = section.current
    if (!target || !panel || pending.has(target.key)) return
    if (document.activeElement !== document.body && document.activeElement !== target.source) {
      focusRequest.current = null
      return
    }
    const query = (selector: string) => panel.querySelector<HTMLElement>(selector)
    let destination: HTMLElement | null
    if (target.destination === 'reopened') destination = query(`[data-task-action="${target.key}"]`)
    else if (target.destination === 'result') destination = query(`[data-task-outcome="${target.key}"]`)
    else {
      destination = (target.next ? query(`[data-task-action="${target.next}"]:not([aria-disabled="true"])`) : null) ??
        query('[data-task-action]:not([aria-disabled="true"])') ?? query('[data-task-activity]') ?? query('#for-you')
    }
    if (!destination) return
    destination.focus()
    focusRequest.current = null
  }, [items, pending])

  function change(item: ForMeItem, done: boolean) {
    const key = itemKey(item)
    if (busyRef.current.has(key) || isActionableForMe(item, meId) !== done ||
      (item.daily && itemOccurrence(item) !== today)) return
    const race = itemModeOf(item) === 'race'
    if (race && !done) return
    const active = document.activeElement
    const source = active && section.current?.contains(active) ? active : null
    const group = item.kind === 'note' ? unread : tasks
    const index = group.findIndex((open) => itemKey(open) === key)
    const next = group[index + 1] ?? group[index - 1]
    busyRef.current.add(key)
    setPending(new Set(busyRef.current))

    void (async () => {
      try {
        const result = await markNoteAction(item.id, done, itemOccurrence(item))
        if (!result.ok) {
          if (race && source) focusRequest.current = { key, source, destination: 'result' }
          toast.fail(result.error)
          startTransition(() => router.refresh())
          return
        }
        if (source) {
          focusRequest.current = {
            key, source, destination: race ? 'result' : done ? 'next' : 'reopened',
            next: next ? itemKey(next) : undefined,
          }
        }
        const now = new Date().toISOString()
        const confirmed = {
          seenAt: item.seenAt ?? now,
          doneAt: done ? now : null,
          winnerId: race ? meId : item.winnerId,
          winnerName: race ? meName : item.winnerName,
        }
        setMarks((current) => new Map(current).set(key, confirmed))

        if (!done) {
          toast.say(item.kind === 'note' ? 'یادداشت به فهرست خوانده‌نشده برگشت.' : 'کار به فهرست کارهای باز برگشت.')
          return
        }
        if (typeof navigator.vibrate === 'function') navigator.vibrate(12)
        const points = itemPointsOf(item)
        if (race) {
          toast.say(points > 0 ? `انجام کار ثبت شد. ${faNum(points)} امتیاز گرفتی.` : 'انجام کار ثبت شد.')
        } else {
          const message = item.kind === 'note' ? 'خوانده شد.' : points > 0 ? `انجام شد. ${faNum(points)} امتیاز گرفتی.` : 'انجام شد.'
          toast.say(message, () => change({ ...item, ...confirmed }, false))
        }
      } catch {
        toast.fail('ارتباط برقرار نشد. دوباره امتحان کن.')
        startTransition(() => router.refresh())
      } finally {
        busyRef.current.delete(key)
        setPending(new Set(busyRef.current))
      }
    })()
  }

  const row = (item: ForMeItem, done = false) => (
    <TaskRow
      key={itemKey(item)} item={item} done={done || Boolean(item.doneAt)} now={currentInstant}
      raceState={itemModeOf(item) === 'race' ? raceStateOf(item, meId) : undefined}
      deadline={deadlines.get(itemKey(item))}
      unavailable={item.daily && itemOccurrence(item) !== today}
      busy={pending.has(itemKey(item))} onAction={() => change(item, !done)}
    />
  )

  return (
    <section ref={section} className={styles.box} aria-labelledby="for-you">
      <div className={styles.head}>
        <h2 id="for-you" className={styles.title} tabIndex={-1}>برای تو</h2>
        <Link href="/counter/me#me-score" className={styles.scoreLink}>امتیازها و سابقه</Link>
      </div>
      {tasks.length > 0 && (
        <TaskGroup
          id="for-you-open" title="کارهای باز" count={tasks.length} limit={TASK_PREVIEW} noun="کار"
          indicator={overdueCount > 0 ? `${faNum(overdueCount)} کار عقب‌افتاده` : undefined}
        >
          {tasks.map((item) => row(item))}
        </TaskGroup>
      )}
      {unread.length > 0 && (
        <TaskGroup id="for-you-unread" title="یادداشت‌های تازه" count={unread.length} limit={NOTE_PREVIEW} noun="یادداشت">
          {unread.map((item) => row(item))}
        </TaskGroup>
      )}
      {!tasks.length && !unread.length && (
        <p className={styles.empty}>فعلا کار باز یا یادداشت تازه‌ای نداری.</p>
      )}
      {outcomes.length > 0 && (
        <TaskGroup id="for-you-race-results" title="کارهای داوطلبانه انجام‌شده" count={outcomes.length} limit={2} noun="کار">
          {outcomes.map((item) => row(item))}
        </TaskGroup>
      )}
      {activity.length > 0 && (
        <div className={styles.activity}>
          <button
            type="button" className={styles.doneToggle} data-task-activity
            aria-expanded={activityOpen} aria-controls={activityOpen ? 'for-you-activity' : undefined}
            onClick={() => setActivityOpen(!activityOpen)}
          >
            فعالیت امروز <span className={styles.count}>{faNum(activity.length)}</span>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          {activityOpen && <ul id="for-you-activity" className={styles.list}>{activity.map((item) => row(item, true))}</ul>}
        </div>
      )}
      {toast.view ?? <div className="sr-only" role="status" />}
    </section>
  )
}

function TaskGroup({ id, title, count, indicator, limit, noun, children }: {
  id: string
  title: string
  count: number
  indicator?: string
  /** rows shown before «دیدن بقیه»; the most pressing come first */
  limit: number
  noun: string
  children: ReactNode[]
}) {
  const [all, setAll] = useState(false)
  // One or two more than the preview are cheaper to show than a key that hides them.
  const folds = children.length > limit + 1
  const shown = folds && !all ? children.slice(0, limit) : children
  const hidden = children.length - limit
  return (
    <section className={styles.group} aria-labelledby={id}>
      <h3 id={id} className={styles.groupTitle}>
        {title} <span className={styles.count}>{faNum(count)}</span>
        {indicator && <span className={styles.lateCount}>{indicator}</span>}
      </h3>
      <ul className={styles.list} id={id + '-list'}>{shown}</ul>
      {folds && (
        <button
          type="button" className={styles.moreToggle} aria-expanded={all} aria-controls={id + '-list'}
          onClick={() => setAll(!all)}
        >
          {all ? 'جمع کردن فهرست' : `دیدن ${faNum(hidden)} ${noun} دیگر`}
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      )}
    </section>
  )
}

function TaskRow({ item, done, now, raceState, deadline, unavailable, busy, onAction }: {
  item: ForMeItem
  done: boolean
  now: Date
  raceState?: RaceState
  deadline?: ReturnType<typeof employeeDeadline>
  unavailable: boolean
  busy: boolean
  onAction: () => void
}) {
  const key = itemKey(item)
  const [open, setOpen] = useState(false)
  const titleId = `for-you-item-${item.id}`
  const points = itemPointsOf(item)
  const settledRace = raceState === 'won' || raceState === 'closed'
  const verb = done ? 'برگرداندن'
    : item.kind === 'note' ? 'خواندم' : 'ثبت انجام کار'
  const outcome = raceState === 'won' ? 'انجام کار را ثبت کردی'
    : raceState === 'closed' ? `${item.winnerName || 'یکی از همکارها'} انجام داد`
    : done ? (item.kind === 'task' ? 'انجام شد' : 'خوانده شد') : null
  const deadlineState = deadline?.state
  const timing = deadlineState === 'overdue' ? 'مهلت گذشته'
    : deadlineState === 'late' ? 'با تأخیر'
    : deadlineState === 'on-time' ? 'به‌موقع' : null
  const action = unavailable ? 'دریافت نوبت تازه…' : busy ? 'در حال ثبت…' : verb
  const short = unavailable || busy ? '…' : done ? 'برگرداندن' : item.kind === 'note' ? 'خواندم' : 'انجام شد'

  return (
    <li
      className={styles.item} data-mode={raceState ? 'race' : undefined} data-race-state={raceState}
      data-done={done || undefined} data-kind={item.kind} data-deadline={deadlineState}
      data-urgent={(isUrgent(item) && !done) || undefined}
    >
      <article
        className={styles.row} aria-labelledby={titleId} aria-describedby={settledRace ? `${titleId}-result` : undefined}
        data-task-outcome={settledRace ? key : undefined} tabIndex={settledRace ? -1 : undefined}
      >
        <Mark kind={item.kind} raceState={raceState} done={done} />
        <div className={styles.body}>
          <h4 className={styles.text} id={titleId} data-task-seen={key}>
            {isUrgent(item) && !done && <span className={styles.urgentChip}>{URGENT_LABEL}</span>}
            {item.text}
          </h4>
          {deadline && (
            <p className={styles.deadline} data-state={deadlineState}>
              {timing && <strong>{timing}</strong>}
              <span>{deadline.label}</span>
            </p>
          )}
          {item.detail && (open || item.kind === 'note') && <p className={styles.detail} id={`${titleId}-detail`}>{item.detail}</p>}
          <div className={styles.meta}>
            {outcome && <span className={styles.outcome} id={`${titleId}-result`}>{outcome}</span>}
            {raceState === 'open' && <span className={styles.raceChip}>{VOLUNTEER_TASK_LABEL}</span>}
            {points > 0 && raceState !== 'closed' && (
              <span className={styles.pointsChip} data-earned={done || undefined}>
                {done ? '+' : ''}{faNum(points)} امتیاز
              </span>
            )}
            {item.daily && <span>هر روز</span>}
            {item.author && (
              <span>
                از{' '}
                {item.authorId ? (
                  <PersonButton person={{ id: item.authorId, name: item.author }} className={pp.name44}>
                    {item.author}
                  </PersonButton>
                ) : (
                  item.author
                )}
              </span>
            )}
            <span>{whenFa(item.createdAt, now)}</span>
            {item.detail && item.kind !== 'note' && (
              <button type="button" className={styles.more} aria-expanded={open} aria-controls={open ? `${titleId}-detail` : undefined}
                onClick={() => setOpen(!open)}>
                {open ? 'بستن توضیح' : 'توضیح'}
              </button>
            )}
          </div>
          {raceState === 'open' && open && <p className={styles.raceHint}>اگر انجامش دادی، ثبت کن تا همکارها باخبر شوند.</p>}
        </div>
        {!settledRace && (
          <button
            type="button" className={styles.action} data-tone={done ? 'quiet' : undefined}
            data-task-action={done ? undefined : key} onClick={onAction}
            aria-disabled={busy || unavailable || undefined} aria-busy={busy || unavailable || undefined}
            aria-label={`${action} «${item.text}»`} data-short={short}
          >
            <span className={styles.long}>{action}</span>
          </button>
        )}
      </article>
    </li>
  )
}
