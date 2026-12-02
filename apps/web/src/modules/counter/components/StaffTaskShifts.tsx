'use client'

/* eslint-disable @next/next/no-img-element */
import { useRouter } from 'next/navigation'
import { startTransition, useEffect, useId, useRef, useState } from 'react'
import { isTaskShift, TASK_SHIFTS, type TaskShift } from '@/modules/team/limits'
import counterStyles from './counter.module.css'
import { TAG_FACE } from './KeyArt'
import { faNum, Sheet, useToast } from '../rooms/kit'
import { setStaffTaskShiftsAction } from '../rooms/tasks/actions'
import styles from './staffTaskShifts.module.css'

export const STAFF_SHIFT_LABELS: Record<TaskShift, string> = {
  morning: 'صبح',
  evening: 'عصر',
  night: 'شب',
}

export interface StaffShiftPerson {
  id: number
  name: string
  title?: string | null
  shifts?: readonly string[] | null
  photo?: string | null
  ink?: string
  tagInk?: string
}

/** Normalize explicit shift IDs in canonical morning → evening → night order; never infer from title. */
export function normalizeStaffShifts(shifts?: readonly string[] | null): TaskShift[] {
  if (!Array.isArray(shifts)) return []
  const set = new Set<TaskShift>()
  for (const s of shifts) {
    if (isTaskShift(s)) set.add(s)
  }
  return TASK_SHIFTS.filter((s) => set.has(s))
}

export function toggleStaffShift(current: readonly string[] | null | undefined, shift: TaskShift): TaskShift[] {
  const norm = normalizeStaffShifts(current)
  const next = norm.includes(shift) ? norm.filter((s) => s !== shift) : [...norm, shift]
  return normalizeStaffShifts(next)
}

export function formatStaffShiftsSummary(shifts?: readonly string[] | null): string {
  const norm = normalizeStaffShifts(shifts)
  if (!norm.length) return ''
  return `شیفت ${norm.map((s) => STAFF_SHIFT_LABELS[s]).join('، ')}`
}

function ShiftGlyph({ shift }: { shift: TaskShift }) {
  if (shift === 'morning') {
    return (
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    )
  }
  if (shift === 'evening') {
    return (
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 18a5 5 0 0 0-10 0" />
        <path d="M12 9V4M4.2 11.2l1.4 1.4M19.8 11.2l-1.4 1.4M3 18h18" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 14.5A7.5 7.5 0 1 1 9.5 4a6 6 0 0 0 10.5 10.5Z" />
    </svg>
  )
}

function PersonFace({ person }: { person: StaffShiftPerson }) {
  const bg = person.ink ?? TAG_FACE[person.tagInk ?? 'sky'] ?? TAG_FACE.sky
  if (person.photo) {
    return <img className={styles.face} src={person.photo} alt="" width={38} height={38} />
  }
  return (
    <span className={styles.face} style={{ background: bg }} aria-hidden="true">
      {person.name.trim().charAt(0)}
    </span>
  )
}

/**
 * Multi-person shift assignment board for managers (`staff` key).
 * Can be mounted directly inside `TasksRoom`'s `shiftManager` slot or inside `StaffTaskShiftsTrigger` on `/counter/keys`.
 */
export function StaffTaskShifts({
  people: initial,
  onPersonShiftsChange,
}: {
  people: readonly StaffShiftPerson[]
  onPersonShiftsChange?: (personId: number, shifts: TaskShift[]) => void
}) {
  const router = useRouter()
  const [people, setPeople] = useState<StaffShiftPerson[]>(() => [...initial])
  const [pendingIds, setPendingIds] = useState<number[]>([])
  const busyRef = useRef<Set<number>>(new Set())
  const toast = useToast()

  useEffect(() => {
    setPeople([...initial])
  }, [initial])

  const applyShifts = (person: StaffShiftPerson, next: TaskShift[], withUndo = true) => {
    if (busyRef.current.has(person.id)) return
    const before = normalizeStaffShifts(person.shifts)
    busyRef.current.add(person.id)
    setPendingIds((s) => (s.includes(person.id) ? s : [...s, person.id]))
    setPeople((list) => list.map((p) => (p.id === person.id ? { ...p, shifts: next } : p)))

    void (async () => {
      try {
        const r = await setStaffTaskShiftsAction(person.id, next)
        if (!r.ok) {
          setPeople((list) => list.map((p) => (p.id === person.id ? { ...p, shifts: before } : p)))
          toast.fail(r.error)
          return
        }
        onPersonShiftsChange?.(person.id, next)
        const summary = formatStaffShiftsSummary(next)
        toast.say(
          summary ? `${person.name}: ${summary} ثبت شد.` : `شیفت‌های ${person.name} برداشته شد.`,
          withUndo
            ? () => {
                applyShifts({ ...person, shifts: next }, before, false)
              }
            : undefined,
        )
        startTransition(() => router.refresh())
      } catch {
        setPeople((list) => list.map((p) => (p.id === person.id ? { ...p, shifts: before } : p)))
        toast.fail('ارتباط برقرار نشد. دوباره امتحان کن.')
      } finally {
        busyRef.current.delete(person.id)
        setPendingIds((s) => s.filter((x) => x !== person.id))
      }
    })()
  }

  return (
    <div className={styles.board}>
      <p className={styles.lead}>
        شیفت‌های کاری هر همکار مستقل از عنوان شغلی ذخیره می‌شود و در انتخاب گیرندگان و فیلتر اتاق کارها به کار می‌رود.
      </p>

      {people.length > 0 ? (
        <ul className={styles.list}>
          {people.map((p) => {
            const activeShifts = normalizeStaffShifts(p.shifts)
            const busy = pendingIds.includes(p.id)
            return (
              <li key={p.id} className={styles.row} data-busy={busy || undefined}>
                <div className={styles.who}>
                  <PersonFace person={p} />
                  <div className={styles.whoText}>
                    <strong className={styles.name}>{p.name}</strong>
                    <small className={styles.role}>{p.title?.trim() || 'بدون عنوان'}</small>
                  </div>
                </div>

                <div className={styles.pills} role="group" aria-label={`شیفت‌های ${p.name}`}>
                  {TASK_SHIFTS.map((shift) => {
                    const on = activeShifts.includes(shift)
                    return (
                      <button
                        key={shift}
                        type="button"
                        className={styles.pill}
                        aria-pressed={on}
                        disabled={busy}
                        onClick={() => applyShifts(p, toggleStaffShift(activeShifts, shift))}
                      >
                        <ShiftGlyph shift={shift} />
                        <span>{STAFF_SHIFT_LABELS[shift]}</span>
                      </button>
                    )
                  })}
                </div>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className={styles.empty}>همکار فعالی در فهرست نیست.</p>
      )}
      {toast.view}
    </div>
  )
}

/**
 * Header trigger + night sheet for `/counter/keys` so the manager can review and edit all active
 * staff shifts in one place without leaving «کارکنان و دسترسی‌ها».
 */
export function StaffTaskShiftsTrigger({
  people,
}: {
  people: readonly StaffShiftPerson[]
}) {
  const [open, setOpen] = useState(false)
  const assignedCount = people.filter((p) => normalizeStaffShifts(p.shifts).length > 0).length

  return (
    <>
      <button type="button" className={counterStyles.cBtn} onClick={() => setOpen(true)}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
          <path d="M12 8v4l2.8 1.8" />
        </svg>
        <span>شیفت‌های کاری</span>
        {assignedCount > 0 && <span className={styles.triggerCount}>{faNum(assignedCount)}</span>}
      </button>

      <Sheet open={open} onClose={() => setOpen(false)} title="شیفت‌های کاری تیم" tone="night" wide>
        <StaffTaskShifts people={people} />
      </Sheet>
    </>
  )
}

/**
 * Single-person shift selector used inside `KeyBoard` (`PersonSheet` and `NewPersonSheet`).
 * When `onToggle` is given without `personId`, acts as a controlled field; when `personId` is
 * given, writes immediately via `setStaffTaskShiftsAction`.
 */
export function StaffPersonShiftsField({
  personId,
  personName,
  shifts,
  disabled,
  onChange,
  onError,
  onSavedToast,
}: {
  personId?: number
  personName?: string
  shifts?: readonly string[] | null
  disabled?: boolean
  onChange: (next: TaskShift[]) => void
  onError?: (error: string) => void
  onSavedToast?: (text: string, undo?: () => void) => void
}) {
  const router = useRouter()
  const labelId = useId()
  const busyRef = useRef(false)
  const [busy, setBusy] = useState(false)
  const current = normalizeStaffShifts(shifts)

  const handleToggle = (shift: TaskShift) => {
    if (disabled || busyRef.current) return
    const before = current
    const next = toggleStaffShift(before, shift)

    if (personId === undefined) {
      onChange(next)
      return
    }

    const persist = (target: TaskShift[], prev: TaskShift[], allowUndo: boolean) => {
      if (busyRef.current) return
      busyRef.current = true
      setBusy(true)
      onChange(target)

      void (async () => {
        try {
          const r = await setStaffTaskShiftsAction(personId, target)
          if (!r.ok) {
            onChange(prev)
            onError?.(r.error)
            return
          }
          const summary = formatStaffShiftsSummary(target)
          const who = personName ?? 'همکار'
          onSavedToast?.(
            summary ? `${who}: ${summary} ثبت شد.` : `شیفت‌های ${who} برداشته شد.`,
            allowUndo ? () => persist(prev, target, false) : undefined,
          )
          startTransition(() => router.refresh())
        } catch {
          onChange(prev)
          onError?.('ارتباط برقرار نشد. دوباره امتحان کن.')
        } finally {
          busyRef.current = false
          setBusy(false)
        }
      })()
    }

    persist(next, before, true)
  }

  return (
    <div className={styles.fieldBlock}>
      <span className="label" id={labelId}>
        شیفت‌های کاری (برای تفکیک کارها)
      </span>
      <div className={styles.pills} role="group" aria-labelledby={labelId}>
        {TASK_SHIFTS.map((shift) => {
          const on = current.includes(shift)
          return (
            <button
              key={shift}
              type="button"
              className={styles.pill}
              aria-pressed={on}
              disabled={disabled || busy}
              onClick={() => handleToggle(shift)}
            >
              <ShiftGlyph shift={shift} />
              <span>{STAFF_SHIFT_LABELS[shift]}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
