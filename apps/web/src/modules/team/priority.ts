/**
 * How pressing a task or note is. «فوری» rises to the top of every list (the staff home, the
 * tasks room) and wears the alarm's ink; «عادی» is everything else. Client-safe.
 */
export const PRIORITIES = ['normal', 'urgent'] as const
export type Priority = (typeof PRIORITIES)[number]
export const URGENT_LABEL = 'فوری'
export const isUrgent = (item: { priority?: string | null }) => item.priority === 'urgent'
/** Urgent first; otherwise keep the order given (sort is stable). */
export const urgentFirst = <T extends { priority?: string | null }>(a: T, b: T) => Number(isUrgent(b)) - Number(isUrgent(a))
