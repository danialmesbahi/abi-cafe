import { haystack, matchScore, type Haystack } from '@/lib/soundsLike'
import { MOOD_LABELS, THEME_LABELS } from '@/modules/voices/constants'
import type { BoothVoice, VoiceStatus } from './data'

/**
 * Finding a voice in the booth (client-safe, no server imports): the shelves a voice sits on,
 * and one field that reads Persian, English or Finglish across everything staff remember a voice
 * by (its title, the sender's name, the caption, the private note, its feeling and its subject).
 */

export type Shelf = 'waiting' | 'wall' | 'featured' | 'private' | 'rejected'
export const SHELVES: { id: Shelf; label: string }[] = [
  { id: 'waiting', label: 'منتظر' },
  { id: 'wall', label: 'روی دیوار' },
  { id: 'featured', label: 'برگزیده' },
  { id: 'private', label: 'فقط ما' },
  { id: 'rejected', label: 'رد شده' },
]

/** «روی دیوار» is everything guests hear (the chosen ones too); «برگزیده» is the chosen ones alone. */
export function onShelf(status: VoiceStatus, shelf: Shelf): boolean {
  switch (shelf) {
    case 'waiting':
      return status === 'pending'
    case 'wall':
      return status === 'approved' || status === 'featured'
    case 'featured':
      return status === 'featured'
    case 'private':
      return status === 'hidden'
    case 'rejected':
      return status === 'rejected'
  }
}

type Findable = Pick<BoothVoice, 'id' | 'title' | 'name' | 'caption' | 'notes' | 'mood' | 'theme' | 'status' | 'at'>

const hays = new WeakMap<object, Haystack>()
function hayOf(v: Findable): Haystack {
  let h = hays.get(v)
  if (!h) {
    h = haystack(v.title, v.name, v.caption, v.notes, MOOD_LABELS[v.mood as keyof typeof MOOD_LABELS], THEME_LABELS[v.theme as keyof typeof THEME_LABELS], v.mood, v.theme)
    hays.set(v, h)
  }
  return h
}

/** The voices on a shelf that answer the query: exact words first, then the ones that sound alike; newest first within each. */
export function findVoices<V extends Findable>(voices: V[], shelf: Shelf, query: string): V[] {
  const here = voices.filter((v) => onShelf(v.status, shelf))
  if (!query.trim()) return here
  return here
    .map((v) => ({ v, score: matchScore(hayOf(v), query) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.v.at.localeCompare(a.v.at))
    .map((x) => x.v)
}

/** How many voices each shelf holds for the query (the counts on the shelf keys). */
export function shelfCounts(voices: Findable[], query: string): Record<Shelf, number> {
  const counts = { waiting: 0, wall: 0, featured: 0, private: 0, rejected: 0 } as Record<Shelf, number>
  const hit = query.trim() ? voices.filter((v) => matchScore(hayOf(v), query) > 0) : voices
  for (const v of hit) for (const s of SHELVES) if (onShelf(v.status, s.id)) counts[s.id]++
  return counts
}
