/**
 * Zod-free constants and tiny helpers. Safe to import from browser components:
 * keeping zod out of client bundles saves ~390 KB of JavaScript on every page.
 * Schemas live in ./index.ts (server + tests).
 */

export const MOODS = ['calm', 'joy', 'nostalgic', 'inspired', 'tender', 'playful'] as const
export type Mood = (typeof MOODS)[number]

/** The feelings a voice can carry: the six the surveys ask about, and six more only voices have. */
export const VOICE_MOODS = [...MOODS, 'love', 'grateful', 'hopeful', 'amazed', 'thoughtful', 'sad'] as const
export type VoiceMood = (typeof VOICE_MOODS)[number]

export const VOICE_THEMES = ['experience', 'feeling', 'memory', 'feedback', 'story', 'letter'] as const
export type VoiceTheme = (typeof VOICE_THEMES)[number]

export const VOICE_LIMITS = {
  maxBytes: 12 * 1024 * 1024,
  minDurationMs: 1_500,
  maxDurationMs: 180_000,
  peaks: 64,
} as const

/** Container formats browsers actually record/upload (Chrome/Firefox: webm/ogg, Safari: mp4). */
export const AUDIO_MIME_TYPES = [
  'audio/webm',
  'audio/ogg',
  'audio/mp4',
  'audio/mpeg',
  'audio/aac',
  'audio/x-m4a',
  'audio/wav',
  'audio/x-wav',
] as const

export const baseMime = (mime: string) => (mime.split(';')[0] ?? '').trim().toLowerCase()
export const isAllowedAudioMime = (mime: string) => (AUDIO_MIME_TYPES as readonly string[]).includes(baseMime(mime))

/** A guest may pin one photo to their voice. The browser shrinks it first (which also drops EXIF/GPS);
 *  the server re-encodes it again, so the original file is never stored. */
export const VOICE_PHOTO_LIMITS = {
  maxBytes: 6 * 1024 * 1024,
  /** Longest side the browser scales a photo down to before upload. */
  maxSide: 1600,
} as const
export const PHOTO_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const
export const isAllowedPhotoMime = (mime: string) => (PHOTO_MIME_TYPES as readonly string[]).includes(baseMime(mime))

/** The journal's guests: a note in a story's guestbook, and a story of their own (text only). */
export const JOURNAL_LIMITS = {
  noteMin: 2,
  noteMax: 600,
  /** a guest's notes and stories in a day */
  notesPerDay: 12,
  storiesPerDay: 3,
  titleMin: 4,
  titleMax: 90,
  storyMin: 300,
  storyMax: 12_000,
} as const
export const JOURNAL_MARKS = ['like', 'save'] as const
export type JournalMark = (typeof JOURNAL_MARKS)[number]

export const QUESTION_TYPES = ['single', 'multiple', 'rating', 'scale', 'text', 'mood', 'voice'] as const
export type QuestionType = (typeof QUESTION_TYPES)[number]

export type AnswerValue = string | string[] | number | null

/** Minimal shape of a question used for answer validation. */
export interface QuestionShape {
  id: string
  type: QuestionType
  required?: boolean | null
  options?: { value: string }[] | null
  min?: number | null
  max?: number | null
  maxLength?: number | null
}

export const ratingBounds = (q: Pick<QuestionShape, 'type' | 'min' | 'max'>) => ({
  min: q.min ?? (q.type === 'rating' ? 1 : 0),
  max: q.max ?? (q.type === 'rating' ? 5 : 10),
})

export const ANALYTICS_EVENTS = [
  'page_view',
  'qr_open',
  'menu_category_view',
  'menu_item_open',
  'menu_search',
  'menu_tray_add',
  'menu_flavor_map',
  'survey_start',
  'survey_complete',
  'voice_record_start',
  'voice_submit',
  'voice_play',
  // a tape a guest had in front of them on /voices (props: id), and how far one listen got (props: id, reach 0–100)
  'voice_seen',
  'voice_reach',
  'music_play',
  'article_read',
  'nav_click',
  // Core Web Vitals from guests' own phones (props: metric LCP | INP | CLS, value, rating)
  'web_vital',
  // for «موتورخانه»'s watch: a script error on a guest's page (props: msg, at), a 404 (the path),
  // and an error the server hit while answering (props: msg, digest, kind; sid 'server')
  'client_error',
  'not_found',
  'server_error',
] as const
export type AnalyticsEventName = (typeof ANALYTICS_EVENTS)[number]

export interface AnalyticsEventInput {
  name: AnalyticsEventName
  path: string
  sid: string
  ref?: string
  source?: string
  props?: Record<string, string | number | boolean>
}
