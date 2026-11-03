import 'server-only'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'
import { cleanFa } from '@/lib/persian'
import { outboundFetch } from '@/lib/outbound'

/**
 * The café's latest Instagram posts for the homepage. Meta gives no API to Iran, so a reader on
 * the Germany bridge (`infra/server/bridge/instagram/read.mjs`) opens the public page like a
 * visitor every few hours and leaves what it saw (feed.json and the covers) at `INSTAGRAM_READER`:
 * on the server `http://127.0.0.1:18082`, reached through the bridge (`INSTAGRAM_PROXY`); on a
 * developer's PC a folder the reader wrote. docs/demo-server-fa.md → «اینستاگرام از راه پل».
 *
 * Guests never load anything from Instagram (filtered in Iran): the server keeps a shelf on its
 * own disk (`.next/cache/instagram`, a volume that survives deploys) with the last good list and a
 * small WebP of each post, served from `/api/public/instagram/post/<id>`.
 * - A fresh shelf is served as is; an old one is served while a refresh runs in the background.
 * - Any failure (no reader, the bridge or the reader down, a changed answer) keeps the last good
 *   shelf; with none, `null`, and the page shows its samples (`instagramSample.ts`).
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
  /** pinned on the page, so it leads */
  pinned?: boolean
  /** a picture kept in the repo (the samples); otherwise it is served from the shelf by id */
  src?: string
}

/** The page itself, as the reader saw it (all optional: a read may miss any of it). */
export interface InstagramAccount {
  username?: string
  /** the page's display name */
  name?: string
  followers?: number
  posts?: number
  /** the profile's bio, first line, cleaned */
  bio?: string
  /** the profile picture, from our own origin */
  avatar?: string
}

export interface InstagramFeed {
  fetchedAt: string
  posts: InstagramPost[]
  account?: InstagramAccount
}

const SHOW = 4
const FRESH = 60 * 60 * 1000
const RETRY = 10 * 60 * 1000
const THUMB_W = 640

export const shelfDir = () => process.env.INSTAGRAM_SHELF_DIR || path.join(process.cwd(), '.next', 'cache', 'instagram')
const feedFile = () => path.join(shelfDir(), 'feed.json')
export const thumbFile = (id: string) => path.join(shelfDir(), 'posts', `${id}.webp`)
/** a post's shortcode, or «avatar» */
export const isPostId = (id: string) => /^[A-Za-z0-9_-]{5,40}$/.test(id)
const reader = () => process.env.INSTAGRAM_READER?.trim().replace(/\/$/, '') || ''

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
      .map((l) => l.trim().replace(/"$/, ''))
      .find((l) => l && !/^[#.]/.test(l)) ?? ''
  const line = cleanFa(first.replace(/\s+/g, ' '))
  if (line.length <= max) return line
  const cut = line.slice(0, max)
  return `${cut.slice(0, cut.lastIndexOf(' ') > max * 0.6 ? cut.lastIndexOf(' ') : max).trim()}…`
}

export interface ReaderPost extends Omit<InstagramPost, 'width' | 'height' | 'src'> {
  /** the cover's file name beside feed.json */
  image: string
}

const FILE = /^[A-Za-z0-9_-]{1,40}\.(jpe?g|webp|png)$/
const KINDS: InstagramPostKind[] = ['image', 'video', 'album']
const count = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.floor(v) : undefined)

/** The reader's feed.json made safe: only posts with a shortcode, an instagram.com link, a date and a cover; pinned first; exported for tests. */
export function parseReader(body: unknown): { posts: ReaderPost[]; account: InstagramAccount & { avatarFile?: string } } {
  const b = (body ?? {}) as { posts?: unknown; account?: Record<string, unknown> }
  const posts: ReaderPost[] = []
  for (const p of Array.isArray(b.posts) ? (b.posts as Record<string, unknown>[]) : []) {
    const id = typeof p.id === 'string' ? p.id : ''
    const permalink = typeof p.permalink === 'string' ? p.permalink : ''
    const takenAt = typeof p.takenAt === 'string' && !Number.isNaN(Date.parse(p.takenAt)) ? new Date(p.takenAt).toISOString() : ''
    const image = typeof p.image === 'string' && FILE.test(p.image) ? p.image : ''
    if (!isPostId(id) || id === 'avatar' || !/^https:\/\/www\.instagram\.com\/[A-Za-z0-9._]+\/(p|reel)\/[A-Za-z0-9_-]+\/$/.test(permalink) || !takenAt || !image) continue
    posts.push({
      id,
      permalink,
      kind: KINDS.includes(p.kind as InstagramPostKind) ? (p.kind as InstagramPostKind) : 'image',
      caption: shortCaption(typeof p.caption === 'string' ? p.caption : ''),
      takenAt,
      pinned: p.pinned === true,
      image,
    })
  }
  posts.sort((x, y) => Number(Boolean(y.pinned)) - Number(Boolean(x.pinned)))
  const a = b.account ?? {}
  const name = typeof a.name === 'string' ? cleanFa(a.name.replace(EMOJI, '').trim()).slice(0, 60) : ''
  return {
    posts,
    account: {
      username: typeof a.username === 'string' && /^[A-Za-z0-9._]{1,30}$/.test(a.username) ? a.username : undefined,
      name: name || undefined,
      followers: count(a.followers),
      posts: count(a.posts),
      avatarFile: typeof a.avatar === 'string' && FILE.test(a.avatar) ? a.avatar : undefined,
    },
  }
}

/** a file the reader left: over HTTP (the bridge) or from a folder (a developer's PC) */
async function fromReader(file: string): Promise<Buffer | null> {
  const base = reader()
  try {
    if (!/^https?:\/\//.test(base)) return await readFile(path.join(base, file))
    const res = await outboundFetch(`${base}/${file}`, { signal: AbortSignal.timeout(10000) })
    return res.ok ? Buffer.from(await res.arrayBuffer()) : null
  } catch {
    return null
  }
}

async function storeThumb(id: string, file: string, width = THUMB_W): Promise<{ width: number; height: number } | null> {
  const raw = await fromReader(file)
  if (!raw || raw.byteLength > 15 * 1024 * 1024) return null
  const { data, info } = await sharp(raw).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 74 }).toBuffer({ resolveWithObject: true })
  await writeAtomic(thumbFile(id), data)
  return { width: info.width, height: info.height }
}

let running: Promise<InstagramFeed | null> | null = null
let lastFailure = 0

async function refresh(previous: InstagramFeed | null): Promise<InstagramFeed | null> {
  const raw = await fromReader('feed.json')
  if (!raw) throw new Error('the reader has nothing to give')
  const { posts: read, account } = parseReader(JSON.parse(raw.toString('utf8')))
  const known = new Map(previous?.posts.map((p) => [p.id, p]))
  const posts: InstagramPost[] = []
  for (const { image, ...post } of read) {
    if (posts.length === SHOW) break
    const had = known.get(post.id)
    const size = had ? { width: had.width, height: had.height } : await storeThumb(post.id, image).catch(() => null)
    if (size) posts.push({ ...post, ...size })
  }
  if (!posts.length) throw new Error('the reader gave no usable posts')
  const { avatarFile, ...page } = account
  const avatar = avatarFile && (await storeThumb('avatar', avatarFile, 160).catch(() => null)) ? `/api/public/instagram/post/avatar?v=${Date.now().toString(36)}` : previous?.account?.avatar
  const feed: InstagramFeed = { fetchedAt: new Date().toISOString(), posts, account: { ...page, avatar } }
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

/** The shelf for the homepage. Waits for the reader only when there is no shelf at all, and then briefly. */
export async function getInstagramFeed(): Promise<InstagramFeed | null> {
  const shelf = await readJson<InstagramFeed>(feedFile())
  const stale = !shelf || Date.now() - Date.parse(shelf.fetchedAt) > FRESH
  const canTry = Date.now() - lastFailure > RETRY && Boolean(reader())
  if (stale && canTry) {
    const pending = startRefresh(shelf)
    if (!shelf) return Promise.race([pending, new Promise<null>((r) => setTimeout(() => r(null), 3000))])
  }
  return shelf?.posts.length ? shelf : null
}
