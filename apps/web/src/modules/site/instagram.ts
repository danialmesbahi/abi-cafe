import 'server-only'
import { outboundFetch } from '@/lib/outbound'

/**
 * The café's real Instagram profile (its picture and display name), read from the public profile
 * page the way link previews read it (its og: tags), so the home page shows the account itself.
 * Kept for 12 hours in Next's data cache; any failure (Instagram unreachable, a changed page,
 * a slow answer) returns null and the caller falls back to the café's own mark. No token, no login.
 * The picture is served from our own origin (`/api/public/instagram/avatar`), because Instagram's
 * image links are signed and expire.
 */

export interface InstagramProfile {
  handle: string
  name?: string
  avatar?: string
  /** as Instagram counts them on the profile, e.g. '134' or '1.2 هزار' */
  posts?: string
  followers?: string
  following?: string
}

/** '134' stays, '1.2K' becomes '1.2 هزار', '3M' becomes '3 میلیون' */
const count = (raw?: string) => {
  if (!raw) return undefined
  const m = raw.replace(/,/g, '').match(/^([0-9.]+)\s*([KkMm])?$/)
  if (!m) return undefined
  return m[2] ? `${m[1]} ${/k/i.test(m[2]) ? 'هزار' : 'میلیون'}` : m[1]
}

/** the three counts in og:description, in English or Persian («134 دنبال‌کننده، 7 دنبال کردن، 12 پست») */
const counts = (desc?: string): Pick<InstagramProfile, 'posts' | 'followers' | 'following'> => {
  if (!desc) return {}
  const d = desc.replace(/[‎‏‪-‮]/g, '')
  const pick = (label: string) => count(d.match(new RegExp(`([0-9][0-9.,]*\\s*[KkMm]?)\\s*(?:${label})`))?.[1]?.trim())
  return { followers: pick('Followers|دنبال‌کننده'), following: pick('Following|دنبال کردن'), posts: pick('Posts|پست') }
}

const KEEP = 60 * 60 * 12
const UA = 'Mozilla/5.0 (compatible; facebookexternalhit/1.1; +http://www.facebook.com/externalhit_uatext.php)'
export const cleanHandle = (h: string) => h.trim().replace(/^@/, '').replace(/[^A-Za-z0-9._]/g, '').replace(/\.{2,}/g, '.').slice(0, 30)

const decode = (s: string) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h: string) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d: string) => String.fromCodePoint(Number(d)))
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')

const meta = (html: string, prop: string) => {
  const m = html.match(new RegExp(`<meta[^>]+property="${prop}"[^>]+content="([^"]*)"`, 'i'))
  return m ? decode(m[1]) : undefined
}

/** Parses the profile page; exported for tests. */
export function parseProfile(handle: string, html: string): InstagramProfile | null {
  const image = meta(html, 'og:image')
  const title = meta(html, 'og:title')
  const avatar = image && /^https:\/\/[a-z0-9.-]+\.(cdninstagram\.com|fbcdn\.net)\//i.test(image) ? image : undefined
  // «گالریِ کافه آبی (@abicafeart) • Instagram photos and videos» → «گالری کافه آبی»
  const name = title
    ?.replace(/\s*\(@[^)]*\).*$/, '')
    .replace(/[\u200e\u200f\u202a-\u202e]/g, '')
    // short vowels (as in «گالریِ») break the joins in our UI face, and the site writes without them
    .replace(/[\u064b-\u065f\u0670]/g, '')
    .trim()
  if (!avatar && !name) return null
  return { handle, name: name || undefined, avatar, ...counts(meta(html, 'og:description')) }
}

export async function getInstagramProfile(rawHandle: string | null | undefined): Promise<InstagramProfile | null> {
  const handle = rawHandle ? cleanHandle(rawHandle) : ''
  if (!handle) return null
  try {
    const res = await outboundFetch(`https://www.instagram.com/${handle}/`, {
      headers: { 'User-Agent': UA, 'Accept-Language': 'fa,en;q=0.8' },
      signal: AbortSignal.timeout(4000),
      next: { revalidate: KEEP, tags: ['instagram'] },
    })
    if (!res.ok) return null
    return parseProfile(handle, await res.text())
  } catch {
    return null
  }
}

/** The profile picture's bytes, for our own origin to serve. */
export async function getInstagramAvatar(rawHandle: string | null | undefined): Promise<{ body: ArrayBuffer; type: string } | null> {
  const profile = await getInstagramProfile(rawHandle)
  if (!profile?.avatar) return null
  try {
    const res = await outboundFetch(profile.avatar, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(4000), next: { revalidate: KEEP, tags: ['instagram'] } })
    const type = res.headers.get('content-type') ?? ''
    if (!res.ok || !type.startsWith('image/')) return null
    const body = await res.arrayBuffer()
    // a profile picture is a few kilobytes; anything large is not one
    if (body.byteLength > 512 * 1024) return null
    return { body, type }
  } catch {
    return null
  }
}
