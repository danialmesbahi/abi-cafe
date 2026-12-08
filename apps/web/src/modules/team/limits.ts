/** «کارها و یادداشت‌ها»: one short line, and an optional few more. Shared by the schema, the actions and the room. */
export const NOTE_TEXT_MAX = 120
export const NOTE_DETAIL_MAX = 300
export const STAFF_SEEN_BATCH = 50

export const TASK_POINTS_MAX = 1000
export const TASK_SHIFTS = ['morning', 'evening', 'night'] as const
export type TaskShift = (typeof TASK_SHIFTS)[number]
export const isTaskShift = (value: unknown): value is TaskShift => TASK_SHIFTS.some((shift) => shift === value)
export const validTaskPoints = (value: unknown): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= TASK_POINTS_MAX
