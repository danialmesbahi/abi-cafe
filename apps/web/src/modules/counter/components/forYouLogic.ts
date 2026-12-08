import { validTaskPoints } from '@/modules/team/limits'
import type { ForMeItem } from '@/modules/team/notes'

export type ItemMode = 'individual' | 'race'
export type RaceState = 'open' | 'won' | 'closed'
type Occurrence = Pick<ForMeItem, 'id' | 'occurrence'>

export function itemOccurrence(item: Occurrence) {
  return item.occurrence ?? 'once'
}

export function itemKey(item: Occurrence) {
  return `${item.id}:${itemOccurrence(item)}`
}

export function itemModeOf(item: Pick<ForMeItem, 'kind' | 'mode'>): ItemMode {
  return item.kind === 'task' && item.mode === 'race' ? 'race' : 'individual'
}

export function itemPointsOf(item: Pick<ForMeItem, 'kind' | 'points'>): number {
  return item.kind === 'task' && validTaskPoints(item.points) ? item.points : 0
}

export function raceStateOf(
  item: Pick<ForMeItem, 'doneAt' | 'winnerId' | 'winnerName'>,
  meId?: number,
): RaceState {
  if (item.doneAt || (meId !== undefined && item.winnerId === meId)) return 'won'
  if (item.winnerId != null || item.winnerName) return 'closed'
  return 'open'
}

export function isActionableForMe(item: ForMeItem, meId?: number): boolean {
  return itemModeOf(item) === 'race' ? raceStateOf(item, meId) === 'open' : !item.doneAt
}

export function partitionForMe(items: readonly ForMeItem[], meId?: number) {
  const tasks: ForMeItem[] = []
  const unread: ForMeItem[] = []
  const outcomes: ForMeItem[] = []
  const activity: ForMeItem[] = []
  let hasOpenRace = false

  for (const item of items) {
    if (!isActionableForMe(item, meId)) {
      if (itemModeOf(item) === 'race') outcomes.push(item)
      else activity.push(item)
    } else if (item.kind === 'note') {
      unread.push(item)
    } else {
      tasks.push(item)
      if (itemModeOf(item) === 'race') hasOpenRace = true
    }
  }
  activity.sort((a, b) => b.doneAt!.localeCompare(a.doneAt!))
  return { tasks, unread, outcomes, activity, hasOpenRace }
}

export type ConfirmedMark = Pick<ForMeItem, 'seenAt' | 'doneAt' | 'winnerId' | 'winnerName'>

/** Keep confirmed changes visible until refresh supplies the same state for that occurrence. */
export function withConfirmedMarks(
  items: readonly ForMeItem[],
  marks: ReadonlyMap<string, ConfirmedMark>,
) {
  return items.map((item) => {
    const mark = marks.get(itemKey(item))
    return mark ? { ...item, ...mark } : item
  })
}

export function retireConfirmedMarks(
  items: readonly ForMeItem[],
  marks: ReadonlyMap<string, ConfirmedMark>,
): ReadonlyMap<string, ConfirmedMark> {
  if (!marks.size) return marks
  const remaining = new Map<string, ConfirmedMark>()
  for (const item of items) {
    const key = itemKey(item)
    const mark = marks.get(key)
    if (!mark) continue
    const waiting = Boolean(item.doneAt) !== Boolean(mark.doneAt) ||
      (mark.winnerId != null && item.winnerId !== mark.winnerId)
    if (waiting) remaining.set(key, mark)
  }
  return remaining.size === marks.size ? marks : remaining
}
