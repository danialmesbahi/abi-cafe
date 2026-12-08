'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { startTransition, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { ForMeItem } from '@/modules/team/notes'
import { whenFa } from '@/modules/team/when'
import { faNum, useToast } from '../rooms/kit'
import { markNoteAction } from '../rooms/tasks/actions'
import {
  isActionableForMe, itemKey, itemModeOf, itemOccurrence, itemPointsOf, partitionForMe,
  raceStateOf, retireConfirmedMarks, withConfirmedMarks, type ConfirmedMark, type RaceState,
} from './forYouLogic'
import { useSeenStaffNotes } from './useSeenStaffNotes'
import styles from './forYou.module.css'

const FAST_POLL_MS = 4_000
const IDLE_POLL_MS = 10_000

function Mark({ kind, raceState, done }: { kind: ForMeItem['kind']; raceState?: RaceState; done: boolean }) {
  if (raceState) {
    return (
      <span className={styles.raceMark} data-state={raceState} aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {raceState === 'closed' ? (
            <>
              <rect x="5" y="11" width="14" height="9" rx="2.5" />
              <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
            </>
          ) : (
            <>
              <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z" />
              <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" />
            </>
          )}
        </svg>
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
export function ForYou({ items: first, meId, meName }: {
  items: ForMeItem[]
  meId: number
  meName: string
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
  const { tasks, unread, outcomes, activity, hasOpenRace } = partitionForMe(items, meId)

  useEffect(() => {
    if (reconciled !== marks) setMarks(reconciled)
  }, [marks, reconciled])

  useSeenStaffNotes(section, items, activityOpen)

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
    if (busyRef.current.has(key) || isActionableForMe(item, meId) !== done) return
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
          toast.say(points > 0 ? `برنده شدی. ${faNum(points)} امتیاز گرفتی.` : 'رقابت به نام تو ثبت شد.')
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
      key={itemKey(item)} item={item} done={done || Boolean(item.doneAt)}
      raceState={itemModeOf(item) === 'race' ? raceStateOf(item, meId) : undefined}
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
        <TaskGroup id="for-you-open" title="کارهای باز" count={tasks.length}>
          {tasks.map((item) => row(item))}
        </TaskGroup>
      )}
      {unread.length > 0 && (
        <TaskGroup id="for-you-unread" title="یادداشت‌های تازه" count={unread.length}>
          {unread.map((item) => row(item))}
        </TaskGroup>
      )}
      {!tasks.length && !unread.length && (
        <p className={styles.empty}>فعلا کار باز یا یادداشت تازه‌ای نداری.</p>
      )}
      {outcomes.length > 0 && (
        <TaskGroup id="for-you-race-results" title="نتیجه رقابت‌ها" count={outcomes.length}>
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

function TaskGroup({ id, title, count, children }: {
  id: string
  title: string
  count: number
  children: ReactNode
}) {
  return (
    <section className={styles.group} aria-labelledby={id}>
      <h3 id={id} className={styles.groupTitle}>{title} <span className={styles.count}>{faNum(count)}</span></h3>
      <ul className={styles.list}>{children}</ul>
    </section>
  )
}

function TaskRow({ item, done, raceState, busy, onAction }: {
  item: ForMeItem
  done: boolean
  raceState?: RaceState
  busy: boolean
  onAction: () => void
}) {
  const key = itemKey(item)
  const titleId = `for-you-item-${item.id}`
  const points = itemPointsOf(item)
  const settledRace = raceState === 'won' || raceState === 'closed'
  const verb = done ? 'برگرداندن'
    : raceState ? 'ثبت انجام رقابت'
    : item.kind === 'note' ? 'خواندم' : 'ثبت انجام کار'
  const outcome = raceState === 'won' ? 'برنده شدی'
    : raceState === 'closed' ? `برنده: ${item.winnerName || 'همکار دیگر'}`
    : done ? (item.kind === 'task' ? 'انجام شد' : 'خوانده شد') : null

  return (
    <li
      className={styles.item} data-mode={raceState ? 'race' : undefined} data-race-state={raceState}
      data-done={done || undefined} data-kind={item.kind}
    >
      <article
        className={styles.row} aria-labelledby={titleId} aria-describedby={settledRace ? `${titleId}-result` : undefined}
        data-task-outcome={settledRace ? key : undefined} tabIndex={settledRace ? -1 : undefined}
      >
        <Mark kind={item.kind} raceState={raceState} done={done} />
        <div className={styles.body}>
          <h4 className={styles.text} id={titleId} data-task-seen={key}>{item.text}</h4>
          {item.detail && <p className={styles.detail}>{item.detail}</p>}
          <div className={styles.meta}>
            {outcome && <span className={styles.outcome} id={`${titleId}-result`}>{outcome}</span>}
            {raceState === 'open' && <span className={styles.raceChip}>رقابتی</span>}
            {points > 0 && raceState !== 'closed' && (
              <span className={styles.pointsChip} data-earned={done || undefined}>
                {done ? '+' : ''}{faNum(points)} امتیاز
              </span>
            )}
            {item.daily && <span>هر روز</span>}
            {item.author && <span>از {item.author}</span>}
            <span>{whenFa(item.createdAt)}</span>
          </div>
          {raceState === 'open' && <p className={styles.raceHint}>به نام اولین نفری که انجامش را ثبت کند.</p>}
        </div>
        {!settledRace && (
          <button
            type="button" className={styles.action} data-tone={done ? 'quiet' : raceState ? 'race' : undefined}
            data-task-action={done ? undefined : key} onClick={onAction}
            aria-disabled={busy || undefined} aria-busy={busy || undefined}
            aria-label={`${busy ? 'در حال ثبت…' : verb} «${item.text}»`}
          >
            {busy ? 'در حال ثبت…' : verb}
          </button>
        )}
      </article>
    </li>
  )
}
