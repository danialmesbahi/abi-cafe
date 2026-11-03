import { VOICE_THEMES, type VoiceMood, type VoiceTheme } from '@abi/contracts/constants'

/** What the line-up needs to know about a voice (a PublicVoice fits). */
export interface TapeLike {
  id: string
  displayName: string
  theme: VoiceTheme
  mood: VoiceMood
  featured: boolean
  createdAt: string
  plays?: number
}

/**
 * What the tapes are browsed by: all of them, the café's choices, or one theme. There are no
 * accounts, so nothing here pretends to know a guest's taste.
 */
export type Section = 'all' | 'chosen' | VoiceTheme

export const SECTION_NAMES: Record<Section, string> = {
  all: 'همه',
  chosen: 'برگزیده‌های آبی',
  memory: 'خاطره‌ها',
  letter: 'نامه‌ها به آبی',
  story: 'قصه‌ها',
  feeling: 'حس‌ها',
  experience: 'تجربه‌ها در آبی',
  feedback: 'پیشنهادها و نقدها',
}

/** How a list is ordered: the newest first, or the most heard. */
export type Sort = 'new' | 'loved'
export const SORT_NAMES: Record<Sort, string> = { new: 'تازه‌ترین‌ها', loved: 'پرشنیده‌ترین‌ها' }

const CALM: VoiceMood[] = ['calm', 'tender', 'nostalgic', 'thoughtful', 'sad']
const DAY = 864e5

/**
 * The order the recorder plays tapes in when a guest just arrives, with no accounts. Tapes this device has
 * not heard come first, then the café's choices and the new ones; at night the calmer moods
 * lead; a little chance keeps it alive. Then two tapes in a row never share a name, and a
 * theme never runs three times in a row.
 */
export function lineUp<T extends TapeLike>(tapes: T[], heard: ReadonlySet<string>, now = Date.now(), seed = Math.random): T[] {
  const hour = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Asia/Tehran' }).format(new Date(now)))
  const night = hour >= 20 || hour < 6
  const scored = tapes
    .map((t) => {
      const age = (now - new Date(t.createdAt).getTime()) / DAY
      let s = seed() * 1.5
      if (!heard.has(t.id)) s += 3
      if (t.featured) s += 2
      if (age < 14) s += 1.5 * (1 - age / 14)
      if (night && CALM.includes(t.mood)) s += 1
      return { t, s }
    })
    .sort((a, b) => b.s - a.s)
    .map((x) => x.t)

  const out: T[] = []
  const rest = [...scored]
  while (rest.length) {
    const last = out[out.length - 1]
    const before = out[out.length - 2]
    const i = rest.findIndex((t) => !(last && t.displayName && t.displayName === last.displayName) && !(last && before && t.theme === last.theme && t.theme === before.theme))
    out.push(rest.splice(i < 0 ? 0 : i, 1)[0]!)
  }
  return out
}

// the themes in the order a guest meets them: the warm ones first, the café's critiques last
const THEME_ORDER: VoiceTheme[] = ['memory', 'letter', 'story', 'feeling', 'experience', 'feedback']
const THEMES = [...VOICE_THEMES].sort((a, b) => (THEME_ORDER.indexOf(a) + 1 || 99) - (THEME_ORDER.indexOf(b) + 1 || 99))

/** The parts that have something in them, in the order they are offered. */
export function sectionsOf<T extends TapeLike>(tapes: T[]): Section[] {
  const out: Section[] = ['all']
  if (tapes.some((t) => t.featured)) out.push('chosen')
  for (const theme of THEMES) if (tapes.some((t) => t.theme === theme)) out.push(theme)
  return out
}

/** Whether ordering by plays means anything yet. */
export const anyHeard = (tapes: TapeLike[]) => tapes.some((t) => (t.plays ?? 0) > 0)

/** The tapes of one part, in the order asked for. */
export function inSection<T extends TapeLike>(tapes: T[], section: Section, sort: Sort): T[] {
  const list = tapes.filter((t) => section === 'all' || (section === 'chosen' ? t.featured : t.theme === section))
  const byDate = (a: T, b: T) => b.createdAt.localeCompare(a.createdAt)
  return list.sort(sort === 'loved' ? (a, b) => (b.plays ?? 0) - (a.plays ?? 0) || byDate(a, b) : byDate)
}

/** Persian-aware search over what a guest wrote and what the café noted. */
export function matches(t: { displayName: string; title: string; caption?: string }, q: string): boolean {
  const norm = (s: string) =>
    s
      .replace(/[يى]/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/[ً-ْ‌]/g, '')
      .toLowerCase()
  const n = norm(q.trim())
  if (!n) return true
  return [t.displayName, t.title, t.caption ?? ''].some((f) => norm(f).includes(n))
}

/** The tapes this device has heard (kept on the device; there are no accounts). Browser only. */
const HEARD = 'abi.voices.heard'
export function readHeard(): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem(HEARD) ?? '[]') as string[])
  } catch {
    return new Set()
  }
}
export function markHeard(id: string): Set<string> {
  const h = readHeard()
  h.add(id)
  try {
    localStorage.setItem(HEARD, JSON.stringify([...h].slice(-500)))
  } catch {
    // a private window: nothing is remembered, nothing breaks
  }
  return h
}
