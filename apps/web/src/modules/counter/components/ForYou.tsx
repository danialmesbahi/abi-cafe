'use client'

import { useRouter } from 'next/navigation'
import { startTransition, useEffect, useRef, useState } from 'react'
import type { ForMeItem } from '@/modules/team/notes'
import { whenFa } from '@/modules/team/when'
import { faNum, useToast } from '../rooms/kit'
import { markNoteAction, seenNotesAction } from '../rooms/tasks/actions'
import {
  itemModeOf,
  itemPointsOf,
  mergeServerForMe,
  partitionForMe,
  raceStateOf,
  type RaceState,
} from './forYouLogic'
import styles from './forYou.module.css'

const FAST_POLL_MS = 4_000
const IDLE_POLL_MS = 10_000

const TrophyMark = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M8 21h8M12 17v4" />
    <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
    <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" />
  </svg>
)

const LockMark = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="5" y="11" width="14" height="9" rx="2.5" />
    <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
  </svg>
)

/**
 * «برای تو»: on the home page, what the manager left for this person.
 * Individual tasks are ticked (with undo), competitive («رقابتی») tasks go to the first teammate
 * who completes them and close for everyone else, and notes are answered with «خواندم».
 */
export function ForYou({
  items: first,
  meId,
  meName,
}: {
  items: ForMeItem[]
  meId?: number
  meName?: string
}) {
  const router = useRouter()
  const [items, setItems] = useState(first)
  const [showDone, setShowDone] = useState(false)
  const [pendingIds, setPendingIds] = useState<number[]>([])
  const busyRef = useRef<Set<number>>(new Set())
  const seenSentRef = useRef<Set<string>>(new Set())
  const sectionRef = useRef<HTMLElement>(null)
  const undoFocus = useRef<{ id: number; source: Element | null } | null>(null)
  const toast = useToast()

  // Undo moves the row to another list. Focus its action once the server unlocks it,
  // unless the employee has already moved to another control while waiting.
  useEffect(() => {
    const target = undoFocus.current
    if (!target || pendingIds.includes(target.id)) return
    undoFocus.current = null
    if (document.activeElement === document.body || document.activeElement === target.source) {
      sectionRef.current?.querySelector<HTMLButtonElement>(`[data-note-action="${target.id}"]`)?.focus()
    }
  }, [pendingIds])

  // Sync with fresh server props on refresh without clobbering an in-flight tap
  useEffect(() => {
    setItems((current) => mergeServerForMe(first, current, busyRef.current))
  }, [first])

  // Tell the manager «دید» once per occurrence
  useEffect(() => {
    const unseenIds: number[] = []
    for (const item of first) {
      if (item.seenAt) continue
      const key = `${item.id}:${item.occurrence ?? 'once'}`
      if (seenSentRef.current.has(key)) continue
      seenSentRef.current.add(key)
      unseenIds.push(item.id)
    }
    if (unseenIds.length) void seenNotesAction(unseenIds)
  }, [first])

  const { visible, doneIndividual, openCount, hasOpenRace } = partitionForMe(items, meId)

  // Keep race winners and new tasks fresh across devices and when returning to the app
  useEffect(() => {
    const refreshNow = () => {
      if (document.visibilityState !== 'visible' || busyRef.current.size > 0) return
      startTransition(() => router.refresh())
    }
    const timer = setInterval(refreshNow, hasOpenRace ? FAST_POLL_MS : IDLE_POLL_MS)
    const onWake = () => refreshNow()
    document.addEventListener('visibilitychange', onWake)
    window.addEventListener('focus', onWake)
    window.addEventListener('online', onWake)
    window.addEventListener('pageshow', onWake)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', onWake)
      window.removeEventListener('focus', onWake)
      window.removeEventListener('online', onWake)
      window.removeEventListener('pageshow', onWake)
    }
  }, [router, hasOpenRace])

  if (!items.length) return null

  const isBusy = (id: number) => pendingIds.includes(id)

  function lockItem(id: number) {
    busyRef.current.add(id)
    setPendingIds((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }

  function unlockItem(id: number) {
    busyRef.current.delete(id)
    setPendingIds((prev) => prev.filter((x) => x !== id))
  }

  function mark(item: ForMeItem, isDone: boolean) {
    if (busyRef.current.has(item.id)) return
    const isRace = itemModeOf(item) === 'race'
    if (isRace && (!isDone || raceStateOf(item, meId) !== 'open')) return

    if (!isDone) undoFocus.current = { id: item.id, source: document.activeElement }
    lockItem(item.id)
    const previous = item
    const nowIso = new Date().toISOString()
    const points = itemPointsOf(item)

    setItems((list) =>
      list.map((entry) => {
        if (entry.id !== item.id) return entry
        if (isRace) {
          return {
            ...entry,
            doneAt: nowIso,
            winnerId: meId ?? entry.winnerId ?? -1,
            winnerName: meName ?? entry.winnerName ?? 'تو',
          }
        }
        return { ...entry, doneAt: isDone ? nowIso : null }
      }),
    )

    if (isDone && typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(12)

    void (async () => {
      try {
        const r = await markNoteAction(item.id, isDone, item.occurrence)
        if (!r.ok) {
          setItems((list) => list.map((entry) => (entry.id === item.id ? previous : entry)))
          toast.fail(r.error)
          startTransition(() => router.refresh())
          return
        }

        if (isRace) {
          toast.say(
            points > 0
              ? `ثبت شد؛ ${faNum(points)} امتیاز به حسابت اضافه شد.`
              : 'به نام تو ثبت شد؛ مدیر هم می‌بیند.',
          )
          startTransition(() => router.refresh())
          return
        }

        if (isDone) {
          const message =
            item.kind === 'note'
              ? 'خوانده شد.'
              : points > 0
                ? `انجام شد؛ ${faNum(points)} امتیاز گرفتی.`
                : 'انجام شد؛ مدیر هم می‌بیند.'
          toast.say(message, () => {
            mark({ ...previous, doneAt: nowIso }, false)
          })
        } else {
          toast.say(item.kind === 'note' ? 'یادداشت به فهرست خوانده‌نشده برگشت.' : 'کار به فهرست کارهای باز برگشت.')
        }
        startTransition(() => router.refresh())
      } catch {
        setItems((list) => list.map((entry) => (entry.id === item.id ? previous : entry)))
        toast.fail('ارتباط برقرار نشد. دوباره امتحان کن.')
        startTransition(() => router.refresh())
      } finally {
        unlockItem(item.id)
      }
    })()
  }

  return (
    <section ref={sectionRef} className={styles.box} aria-labelledby="for-you">
      <div className={styles.head}>
        <h2 id="for-you" className={styles.title}>
          برای تو
        </h2>
        {openCount > 0 ? <span className={styles.count}>{faNum(openCount)}</span> : <span className={styles.clear}>همه انجام شد</span>}
      </div>

      {visible.length > 0 && (
        <ul className={styles.list}>
          {visible.map((i) => {
            const busy = isBusy(i.id)
            const isRace = itemModeOf(i) === 'race'

            if (isRace) {
              const rState = raceStateOf(i, meId)
              const winnerLabel = i.winnerName || 'همکار دیگر'
              const disabled = busy || rState !== 'open'
              const ariaLabel =
                rState === 'open'
                  ? `انجام رقابتی: ${i.text}`
                  : rState === 'won'
                    ? `برنده شدی: ${i.text}`
                    : `بسته شد، برنده ${winnerLabel}: ${i.text}`

              return (
                <li
                  key={i.id}
                  className={styles.item}
                  data-kind="task"
                  data-mode="race"
                  data-race-state={rState}
                  data-done={rState === 'won' || undefined}
                >
                  <button
                    type="button"
                    className={`${styles.task} ${styles.raceTask}`}
                    disabled={disabled}
                    aria-busy={busy || undefined}
                    onClick={() => mark(i, true)}
                    aria-label={ariaLabel}
                  >
                    <span className={styles.raceMark} data-state={rState} aria-hidden="true">
                      {rState === 'closed' ? <LockMark /> : <TrophyMark />}
                    </span>
                    <Body item={i} raceState={rState} />
                  </button>
                </li>
              )
            }

            return (
              <li key={i.id} className={styles.item} data-kind={i.kind}>
                {i.kind === 'task' ? (
                  <button
                    type="button"
                    className={styles.task}
                    disabled={busy}
                    aria-busy={busy || undefined}
                    onClick={() => mark(i, true)}
                    data-note-action={i.id}
                    aria-label={`ثبت انجام کار «${i.text}»`}
                  >
                    <span className={styles.tick} aria-hidden="true" />
                    <Body item={i} />
                  </button>
                ) : (
                  <div className={styles.note}>
                    <span className={styles.noteMark} aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 4h9l3 3v13H6z" />
                        <path d="M9 10h6M9 13.5h6M9 17h3.5" />
                      </svg>
                    </span>
                    <Body item={i} />
                    <button
                      type="button"
                      className={styles.read}
                      data-note-action={i.id}
                      disabled={busy}
                      aria-busy={busy || undefined}
                      onClick={() => mark(i, true)}
                    >
                      خواندم
                    </button>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      )}

      {doneIndividual.length > 0 && (
        <>
          <button type="button" className={styles.doneToggle} aria-expanded={showDone} onClick={() => setShowDone(!showDone)}>
            {faNum(doneIndividual.length)} انجام‌شده امروز
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          {showDone && (
            <ul className={styles.list}>
              {doneIndividual.map((i) => {
                const busy = isBusy(i.id)
                return (
                  <li key={i.id} className={styles.item} data-done>
                    <button
                      type="button"
                      className={styles.task}
                      disabled={busy}
                      aria-busy={busy || undefined}
                      onClick={() => mark(i, false)}
                      data-note-action={i.id}
                      aria-label={`${i.kind === 'task' ? 'انجام شد' : 'خوانده شد'}، برگرداندن «${i.text}»`}
                    >
                      <span className={styles.tick} data-on aria-hidden="true" />
                      <Body item={i} done />
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </>
      )}
      {toast.view ?? <div className="sr-only" role="status" />}
    </section>
  )
}

function Body({
  item,
  raceState,
  done,
}: {
  item: ForMeItem
  raceState?: RaceState
  done?: boolean
}) {
  const isRace = itemModeOf(item) === 'race'
  const points = itemPointsOf(item)
  const winnerLabel = item.winnerName || 'همکار دیگر'

  return (
    <span className={styles.body}>
      {(isRace || points > 0) && (
        <span className={styles.badges}>
          {isRace && (
            <span className={styles.raceChip} data-state={raceState ?? 'open'}>
              {raceState === 'won' ? 'برنده شدی' : raceState === 'closed' ? 'بسته شد' : 'رقابتی'}
            </span>
          )}
          {points > 0 ? (
            <span className={styles.pointsChip} data-earned={(done || raceState === 'won') || undefined}>
              {done || raceState === 'won' ? `+${faNum(points)}` : faNum(points)} امتیاز
            </span>
          ) : (
            isRace && <span className={styles.pointsMuted}>بدون امتیاز</span>
          )}
          {isRace && raceState === 'open' && <span className={styles.raceHint}>باز • نفر اول امتیاز را می‌گیرد</span>}
        </span>
      )}

      <span className={styles.text}>{item.text}</span>
      {item.detail && <span className={styles.detail}>{item.detail}</span>}

      {isRace && raceState === 'won' && (
        <span className={styles.raceOutcome} data-state="won">
          ثبت به نام تو{points > 0 ? ` • ${faNum(points)} امتیاز گرفتی` : ''}
        </span>
      )}
      {isRace && raceState === 'closed' && (
        <span className={styles.raceOutcome} data-state="closed">
          برنده: {winnerLabel} • برای بقیه بسته شد
        </span>
      )}

      {done && <small className={styles.undoHint}>{item.kind === 'task' ? 'انجام شد' : 'خوانده شد'} • برگرداندن</small>}
      <small className={styles.meta}>
        {[item.author && `از ${item.author}`, item.daily && 'هر روز', whenFa(item.createdAt)].filter(Boolean).join(' • ')}
      </small>
    </span>
  )
}
