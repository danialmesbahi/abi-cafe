import type { MarkName } from '../components/KeyArt'

/**
 * A colleague as the page already knows them (a face in a list, a name on a card): enough to
 * open their profile at once, while the rest of it is read.
 */
export interface PersonPeek {
  id: number
  name: string
  title?: string | null
  /** their tag's colour, behind their initial when there is no photo */
  ink?: string
  /** the small square of their photo */
  photo?: string | null
}

/** Someone's profile behind the counter: what every colleague may see, and more for the key keeper. */
export interface PersonProfile {
  id: number
  name: string
  title: string
  ink: string
  /** the small square, for the profile's own face */
  photo: string | null
  /** the whole stored square, for looking at it large */
  photoLarge: string | null
  active: boolean
  isMe: boolean
  /** their task points, for whoever sees the ranking (holders of «کارها») and for themselves */
  score: { monthPoints: number; monthCompleted: number; totalPoints: number } | null
  /** the sections they open, only for the key keeper («کارکنان») */
  rooms: { key: MarkName; title: string }[] | null
}
