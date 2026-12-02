import { validTaskPoints } from '@/modules/team/limits'
import type { ForMeItem } from '@/modules/team/notes'

export type ItemMode = 'individual' | 'race'
export type RaceState = 'open' | 'won' | 'closed'

export function itemModeOf(item: Pick<ForMeItem, 'kind' | 'mode'>): ItemMode {
  return item.kind === 'task' && item.mode === 'race' ? 'race' : 'individual'
}

/** Legacy tasks without points and all notes resolve to 0 points. */
export function itemPointsOf(item: Pick<ForMeItem, 'kind' | 'points'>): number {
  if (item.kind !== 'task') return 0
  return validTaskPoints(item.points) ? item.points : 0
}

/**
 * Determine a competitive task's state for the signed-in employee:
 * - `won`: completed by this employee in the current occurrence
 * - `closed`: won by another teammate in the current occurrence (disabled for everyone else)
 * - `open`: still unclaimed and actionable
 */
export function raceStateOf(
  item: Pick<ForMeItem, 'kind' | 'mode' | 'doneAt' | 'winnerId' | 'winnerName'>,
  meId?: number,
): RaceState {
  if (Boolean(item.doneAt)) return 'won'
  if (meId !== undefined && item.winnerId !== null && item.winnerId !== undefined && item.winnerId === meId) {
    return 'won'
  }
  if ((item.winnerId !== null && item.winnerId !== undefined) || Boolean(item.winnerName)) {
    return 'closed'
  }
  return 'open'
}

export function isActionableForMe(item: ForMeItem, meId?: number): boolean {
  if (itemModeOf(item) === 'race') {
    return raceStateOf(item, meId) === 'open'
  }
  return !item.doneAt
}

export interface PartitionedForMe {
  /** Shown directly on the board: actionable items first, then settled race tasks of today. */
  visible: ForMeItem[]
  /** Completed individual tasks and read notes that can be unfolded and undone. */
  doneIndividual: ForMeItem[]
  /** Count of items still waiting for this employee's action. */
  openCount: number
  /** Whether at least one open race task is active (drives faster live refresh). */
  hasOpenRace: boolean
}

export function partitionForMe(items: readonly ForMeItem[], meId?: number): PartitionedForMe {
  const actionable: ForMeItem[] = []
  const settledRaces: ForMeItem[] = []
  const doneIndividual: ForMeItem[] = []
  let hasOpenRace = false

  for (const item of items) {
    if (itemModeOf(item) === 'race') {
      const state = raceStateOf(item, meId)
      if (state === 'open') {
        hasOpenRace = true
        actionable.push(item)
      } else {
        settledRaces.push(item)
      }
      continue
    }

    if (!item.doneAt) {
      actionable.push(item)
    } else {
      doneIndividual.push(item)
    }
  }

  return {
    visible: [...actionable, ...settledRaces],
    doneIndividual,
    openCount: actionable.length,
    hasOpenRace,
  }
}

/** Merge fresh server items while keeping optimistic state for items currently in flight. */
export function mergeServerForMe(
  serverItems: readonly ForMeItem[],
  localItems: readonly ForMeItem[],
  busyIds: ReadonlySet<number>,
): ForMeItem[] {
  if (busyIds.size === 0) return [...serverItems]
  const localById = new Map(localItems.map((i) => [i.id, i]))
  return serverItems.map((serverItem) => {
    if (!busyIds.has(serverItem.id)) return serverItem
    return localById.get(serverItem.id) ?? serverItem
  })
}
