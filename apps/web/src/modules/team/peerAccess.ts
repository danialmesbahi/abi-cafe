import { counterModeNow } from '@/modules/engine/state'

/**
 * Notes between colleagues: every active staff member may leave a note (never a task) for one person, several,
 * or a group chosen by role and shift, and may mark it «فوری». They follow the «کارها و یادداشت‌ها» switch in
 * «موتورخانه»: only while that section is fully on for the counter. Server-only (reads the engine state).
 */
export const peerNotesOpen = () => counterModeNow('tasks') === 'on'

/** A colleague without the «کارها» key sends at most this many notes per Tehran day. */
export const PEER_NOTES_PER_DAY = 30
