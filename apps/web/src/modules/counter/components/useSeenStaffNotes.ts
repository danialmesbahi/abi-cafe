'use client'

import { useEffect, useRef, type RefObject } from 'react'
import { STAFF_SEEN_BATCH } from '@/modules/team/limits'
import type { ForMeItem } from '@/modules/team/notes'
import { seenNotesAction } from '../rooms/tasks/actions'
import { itemKey, itemOccurrence } from './forYouLogic'

const VIEW_DELAY_MS = 450
const RETRY_DELAY_MS = 1_500

/** Record headings that actually stayed in view. Marking done still records a view on the server. */
export function useSeenStaffNotes(
  section: RefObject<HTMLElement | null>,
  items: readonly ForMeItem[],
  activityOpen: boolean,
) {
  const seen = useRef(new Set<string>())
  const inFlight = useRef(new Set<string>())
  const attempts = useRef(new Map<string, number>())

  useEffect(() => {
    if (!section.current || typeof IntersectionObserver === 'undefined') return
    const tracked = new Map(items.map((item) => [itemKey(item), item]))
    for (const map of [seen.current, attempts.current]) {
      for (const key of map.keys()) if (!tracked.has(key)) map.delete(key)
    }
    const visible = new Map<string, number>()
    let timer: ReturnType<typeof setTimeout> | undefined
    let disposed = false

    function schedule(delay = VIEW_DELAY_MS) {
      if (disposed || timer || document.visibilityState !== 'visible') return
      timer = setTimeout(() => {
        timer = undefined
        void recordViews()
      }, delay)
    }

    async function recordViews() {
      if (disposed || document.visibilityState !== 'visible') return
      const ready: { key: string; id: number; occurrence: string }[] = []
      const now = performance.now()
      let waitForNext = false
      for (const [key, since] of visible) {
        const item = tracked.get(key)
        if (!item || item.seenAt || seen.current.has(key) || (attempts.current.get(key) ?? 0) >= 2) continue
        if (now - since < VIEW_DELAY_MS || inFlight.current.has(key) || ready.length === STAFF_SEEN_BATCH) {
          waitForNext = true
          continue
        }
        ready.push({ key, id: item.id, occurrence: itemOccurrence(item) })
        inFlight.current.add(key)
        attempts.current.set(key, (attempts.current.get(key) ?? 0) + 1)
      }
      if (!ready.length) {
        if (waitForNext) schedule()
        return
      }

      let needsRetry = false
      try {
        const result = await seenNotesAction(ready.map(({ id, occurrence }) => ({ id, occurrence })))
        if (result.ok) {
          const saved = new Set(result.seen)
          for (const { key, id } of ready) {
            if (saved.has(id)) seen.current.add(key)
            else needsRetry = true
          }
        } else {
          needsRetry = true
        }
      } catch {
        needsRetry = true
      } finally {
        for (const { key } of ready) inFlight.current.delete(key)
        if (waitForNext || needsRetry) schedule(needsRetry ? RETRY_DELAY_MS : VIEW_DELAY_MS)
      }
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const key = (entry.target as HTMLElement).dataset.taskSeen
        if (!key) continue
        if (entry.isIntersecting && entry.intersectionRatio >= 0.6) visible.set(key, performance.now())
        else visible.delete(key)
      }
      if (visible.size) schedule()
    }, { threshold: 0.6 })

    for (const title of section.current.querySelectorAll<HTMLElement>('[data-task-seen]')) {
      const key = title.dataset.taskSeen
      if (key && !tracked.get(key)?.seenAt && !seen.current.has(key)) observer.observe(title)
    }
    function onVisibility() {
      if (document.visibilityState !== 'visible') return
      for (const key of visible.keys()) visible.set(key, performance.now())
      if (visible.size) schedule()
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      disposed = true
      observer.disconnect()
      if (timer) clearTimeout(timer)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [section, items, activityOpen])
}
