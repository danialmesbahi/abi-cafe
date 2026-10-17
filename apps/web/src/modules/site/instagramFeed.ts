import 'server-only'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'
import { cleanFa } from '@/lib/persian'
import { outboundFetch } from '@/lib/outbound'

/**
 * The café's latest Instagram posts for the homepage, from the official Instagram API
 * (`INSTAGRAM_TOKEN`: a long-lived token of the professional account; docs/demo-server-fa.md →
 * «اینستاگرام از راه پل»). Guests never load anything from Instagram (filtered in Iran): the server
 * keeps a shelf on its own disk (`.next/cache/instagram`, a volume that survives deploys) with the
 * last good list and a small WebP of each post, served from `/api/public/instagram/post/<id>`.
 *
 * - A fresh shelf is served as is; an old one is served while a refresh runs in the background.
 * - Any failure (no token, Instagram or the bridge unreachable, a changed answer) keeps the last
 *   good shelf; with none, `null`, and the section shows only the profile and the invitation.
 * - The token is renewed by the API itself once a week and kept on the shelf, so the one in
 *   `.env` only has to be set once (a long-lived token lasts 60 days from its last renewal).
 */

export type InstagramPostKind = 'image' | 'video' | 'album'

export interface InstagramPost {
  id: string
  permalink: string
  kind: InstagramPostKind
  /** the first line of the caption, shortened; '' when there is none */
  caption: string
  /** ISO time the post went up */
  takenAt: string
  /** the stored picture's size (for width/height, so nothing jumps) */
  width: number
  height: number
  /** a picture kept in the repo (the samples); otherwise it is served from the shelf by id */
  src?: string
}

/** The account as the API reports it (all optional: older shelves and failed reads lack them). */
export interface InstagramAccount {
  username?: string
  followers?: number
  posts?: number
  /** the profile's bio, first line, cleaned */
  bio?: string
  /** the samples only: the page's display name and a picture kept in the repo */
  name?: string
  avatar?: string
}

export interface InstagramFeed {
  fetchedAt: string
  posts: InstagramPost[]
  account?: InstagramAccount
}

const SHOW = 4
const FRESH = 3 * 60 * 60 * 1000
const RETRY = 10 * 60 * 1000
const RENEW = 7 * 24 * 60 * 60 * 1000
const THUMB_W = 640
const API = 'https://graph.instagram.com'

export const shelfDir = () => process.env.INSTAGRAM_SHELF_DIR || path.join(process.cwd(), '.next', 'cache', 'instagram')
const feedFile = () => path.join(shelfDir(), 'feed.json')
const tokenFile = () => path.join(shelfDir(), 'token.json')
export const thumbFile = (id: string) => path.join(shelfDir(), 'posts', `${id}.webp`)
export const isPostId = (id: string) => /^[0-9]{1,30}$/.test(id)

async function writeAtomic(file: string, data: string | Buffer) {
  await mkdir(path.dirname(file), { recursive: true })
  const tmp = `${file}.${process.pid}.tmp`
  await writeFile(tmp, data)
  await rename(tmp, file)
}

async function readJson<T>(file: string): Promise<T | null> {
  try {
    return JSON.parse(await readFile(file, 'utf8')) as T
  } catch {
    return null
  }
}

const EMOJI = /[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{1F3FB}-\u{1F3FF}]/gu

/** The caption's first line, without emoji, cleaned and cut at a word near 90 characters; exported for tests. */
export function shortCaption(raw: string | null | undefined, max = 90): string {
  const first =
    (raw ?? '')
      .replace(EMOJI, '')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .find((l) => l && !/^[#.]/.test(l)) ?? ''
  const line = cleanFa(first.replace(/\s+/g, ' '))
  if (line.length <= max) return line
  const cut = line.slice(0, max)
  return `${cut.slice(0, cut.lastIndexOf(' ') > max * 0.6 ? cut.lastIndexOf(' ') : max).trim()}…`
}

interface ApiMedia {
  id?: unknown
  caption?: unknown
  media_type?: unknown
  media_url?: unknown
  thumbnail_url?: unknown
  permalink?: unknown
  timestamp?: unknown
}

const KIND: Record<string, InstagramPostKind> = { IMAGE: 'image', VIDEO: 'video', CAROUSEL_ALBUM: 'album' }
const httpsUrl = (u: unknown): string | null => (typeof u === 'string' && /^https:\/\//.test(u) ? u : null)

/** The API's `/me` answer made safe; exported for tests. */
export function parseAccount(body: unknown): InstagramAccount {
  const b = (body ?? {}) as Record<string, unknown>
  const count = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.floor(v) : undefined)
  const username = typeof b.username === 'string' && /^[A-Za-z0-9._]{1,30}$/.test(b.username) ? b.username : undefined
  const bio = typeof b.biography === 'string' ? shortCaption(b.biography, 120) : ''
  return { username, followers: count(b.followers_count), posts: count(b.media_count), bio: bio || undefined }
}

/** The API's media list made safe: only posts with an id, an instagram.com link and a picture; exported for tests. */
export function parseMedia(body: unknown): Array<Omit<InstagramPost, 'width' | 'height'> & { picture: string }> {
  const data = (body as { data?: unknown })?.data
  if (!Array.isArray(data)) return []
  const out: Array<Omit<InstagramPost, 'width' | 'height'> & { picture: string }> = []
  for (const m of data as ApiMedia[]) {
    const id = typeof m.id === 'string' ? m.id : ''
    const kind = KIND[String(m.media_type)]
    const permalink = httpsUrl(m.permalink)
    const picture = httpsUrl(kind === 'video' ? m.thumbnail_url : m.media_url)
    if (!isPostId(id) || !kind || !picture || !permalink?.startsWith('https://www.instagram.com/')) continue
    out.push({
      id,
      kind,
      permalink,
      picture,
      caption: shortCaption(typeof m.caption === 'string' ? m.caption : ''),
      takenAt: typeof m.timestamp === 'string' ? new Date(m.timestamp).toISOString() : new Date(0).toISOString(),
    })
  }
  return out
}

interface TokenRecord {
  token: string
  renewedAt: string
}

async function currentToken(): Promise<string | null> {
  const envToken = process.env.INSTAGRAM_TOKEN?.trim()
  const saved = await readJson<TokenRecord & { from?: string }>(tokenFile())
  // a token renewed on the shelf wins, unless .env got a new one since (`from` remembers which)
  const token = saved?.token && saved.from === envToken?.slice(-12) ? saved.token : envToken
  if (!token) return null
  const age = saved?.renewedAt ? Date.now() - Date.parse(saved.renewedAt) : Infinity
  if (age < RENEW) return token
  try {
    const res = await outboundFetch(`${API}/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(token)}`, {
      signal: AbortSignal.timeout(8000),
    })
    const body = (await res.json()) as { access_token?: unknown }
    if (res.ok && typeof body.access_token === 'string') {
      await writeAtomic(tokenFile(), JSON.stringify({ token: body.access_token, renewedAt: new Date().toISOString(), from: envToken?.slice(-12) }))
      return body.access_token
    }
  } catch {
    // keep using the one we have; it lasts weeks
  }
  return token
}

async function storeThumb(id: string, picture: string): Promise<{ width: number; height: number } | null> {
  const res = await outboundFetch(picture, { signal: AbortSignal.timeout(10000) })
  const type = res.headers.get('content-type') ?? ''
  if (!res.ok || !type.startsWith('image/')) return null
  const raw = Buffer.from(await res.arrayBuffer())
  if (raw.byteLength > 15 * 1024 * 1024) return null
  const { data, info } = await sharp(raw).rotate().resize({ width: THUMB_W, withoutEnlargement: true }).webp({ quality: 74 }).toBuffer({ resolveWithObject: true })
  await writeAtomic(thumbFile(id), data)
  return { width: info.width, height: info.height }
}

let running: Promise<InstagramFeed | null> | null = null
let lastFailure = 0

async function refresh(previous: InstagramFeed | null): Promise<InstagramFeed | null> {
  const token = await currentToken()
  if (!token) return previous
  const fields = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp'
  const res = await outboundFetch(`${API}/me/media?fields=${fields}&limit=${SHOW + 4}&access_token=${encodeURIComponent(token)}`, {
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) throw new Error(`instagram media ${res.status}`)
  const media = parseMedia(await res.json()).slice(0, SHOW)
  const known = new Map(previous?.posts.map((p) => [p.id, p]))
  const posts: InstagramPost[] = []
  for (const { picture, ...post } of media) {
    const had = known.get(post.id)
    const size = had ? { width: had.width, height: had.height } : await storeThumb(post.id, picture).catch(() => null)
    if (size) posts.push({ ...post, ...size })
  }
  if (!posts.length) throw new Error('instagram returned no usable posts')
  const me = await outboundFetch(`${API}/me?fields=username,followers_count,media_count,biography&access_token=${encodeURIComponent(token)}`, {
    signal: AbortSignal.timeout(8000),
  }).catch(() => null)
  const account = me?.ok ? parseAccount(await me.json().catch(() => null)) : previous?.account
  const feed: InstagramFeed = { fetchedAt: new Date().toISOString(), posts, account }
  await writeAtomic(feedFile(), JSON.stringify(feed))
  return feed
}

function startRefresh(previous: InstagramFeed | null) {
  running ??= refresh(previous)
    .catch((err: unknown) => {
      lastFailure = Date.now()
      console.warn('[instagram] refresh failed; keeping the last good shelf:', err instanceof Error ? err.message : err)
      return previous
    })
    .finally(() => {
      running = null
    })
  return running
}

/** The shelf for the homepage. Waits for Instagram only when there is no shelf at all, and then briefly. */
export async function getInstagramFeed(): Promise<InstagramFeed | null> {
  const shelf = await readJson<InstagramFeed>(feedFile())
  const stale = !shelf || Date.now() - Date.parse(shelf.fetchedAt) > FRESH
  const canTry = Date.now() - lastFailure > RETRY && Boolean(process.env.INSTAGRAM_TOKEN?.trim())
  if (stale && canTry) {
    const pending = startRefresh(shelf)
    if (!shelf) return Promise.race([pending, new Promise<null>((r) => setTimeout(() => r(null), 3000))])
  }
  return shelf?.posts.length ? shelf : null
}
