import { absolute, SITE_URL } from './site'

/**
 * IndexNow tells Bing (and through it ChatGPT search and Copilot), Yandex, Naver and Seznam which
 * pages just changed, so a new price or dish is read again within minutes instead of weeks.
 * The key is public by design: the file /<key>.txt (public/) proves the ping came from this site.
 */
export const INDEXNOW_KEY = '0636ac45bca0c0f3e792968761247514'

// only the real site: never a local run, a phone preview on http, or a noindex demo link
const LIVE = process.env.NODE_ENV === 'production' && SITE_URL.startsWith('https://') && process.env.PUBLIC_DEMO !== 'true'
/** A manager saving item after item sends one ping, a few minutes after the last save. */
const QUIET_MS = 3 * 60_000

const pending = new Set<string>()
let timer: ReturnType<typeof setTimeout> | undefined

/** Site paths without the locale prefix ('/menu', '/journal/x'), as revalidateSite gets them. */
export function pingIndexNow(paths: string[]) {
  if (!LIVE || !paths.length) return
  for (const p of paths) pending.add(absolute(p))
  clearTimeout(timer)
  timer = setTimeout(send, QUIET_MS)
  timer.unref?.() // a seed script may still exit
}

async function send() {
  const urlList = [...pending]
  pending.clear()
  await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(SITE_URL).host, key: INDEXNOW_KEY, keyLocation: absolute(`/${INDEXNOW_KEY}.txt`), urlList }),
    signal: AbortSignal.timeout(10_000),
  }).catch(() => undefined) // a missed ping only means the page is read on the next crawl
}
