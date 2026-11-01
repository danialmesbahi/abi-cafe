/** «میزها و QR»: client-safe limits and words, shared by the room, the collection and the actions. */
export const TABLE_NAME_MAX = 24

export const TABLE_STATES = ['active', 'paused', 'blocked'] as const
export type TableState = (typeof TABLE_STATES)[number]

export const STATE_LABEL: Record<TableState, string> = {
  active: 'روشن',
  paused: 'موقتاً خاموش',
  blocked: 'مسدود برای همیشه',
}

/** A table's code: short (fewer modules, scans from further), random, no look-alike letters. */
export const CODE_RE = /^[a-z0-9-]{1,40}$/
