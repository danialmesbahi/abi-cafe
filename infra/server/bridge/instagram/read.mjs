// «خواننده اینستاگرام»: reads the café's public Instagram page the way a visitor's browser sees it
// (no login, no API: Meta gives no API to Iran) and leaves the latest posts in OUT for the site.
// Runs on the Germany bridge (abi-instagram, every few hours) or once on a developer's PC:
//
//   node infra/server/bridge/instagram/read.mjs --once --out apps/web/.next/cache/instagram-source --proxy http://127.0.0.1:10808
//
// OUT gets feed.json plus one cover per post (<shortcode>.jpg) and avatar.jpg. A read that finds
// no posts (a login wall, a changed page) leaves the last good OUT as it is.
// docs/demo-server-fa.md → «اینستاگرام از راه پل».
import { mkdir, readdir, rename, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { chromium } from 'playwright'

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`)
  return i > 0 ? process.argv[i + 1] : fallback
}
const HANDLE = (arg('handle', process.env.INSTAGRAM_HANDLE) || 'abicafebar').replace(/[^A-Za-z0-9._]/g, '')
const OUT = path.resolve(arg('out', process.env.OUT || '/out'))
const PROXY = arg('proxy', process.env.PROXY || '')
const EVERY_H = Number(process.env.EVERY_HOURS || 6)
const KEEP = 8
const CRAWLER = 'Mozilla/5.0 (compatible; facebookexternalhit/1.1; +http://www.facebook.com/externalhit_uatext.php)'
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')

/** «… on October 01, 2026. May be …» → '2026-10-01' */
function dayOf(alt) {
  const m = /on (\w+) (\d{1,2}), (\d{4})/.exec(alt || '')
  const mon = m ? MONTHS.indexOf(m[1]) + 1 : 0
  return mon ? `${m[3]}-${String(mon).padStart(2, '0')}-${m[2].padStart(2, '0')}` : null
}

/** '10.2K' → 10200 */
function count(s) {
  const m = /^([\d.,]+)\s*([KMB])?$/i.exec((s || '').trim())
  if (!m) return undefined
  const n = Number(m[1].replace(/,/g, ''))
  return Math.round(n * ({ K: 1e3, M: 1e6, B: 1e9 }[(m[2] || '').toUpperCase()] || 1))
}

/** a post's caption, from the link preview Instagram gives crawlers (og:title: «Name on Instagram: "…"») */
async function captionOf(request, url) {
  try {
    const res = await request.get(url, { headers: { 'User-Agent': CRAWLER }, timeout: 15000 })
    const m = /<meta property="og:title" content="([^"]*)"/.exec(await res.text())
    const title = m ? decode(m[1]) : ''
    const i = title.indexOf(': "')
    return i < 0 ? '' : title.slice(i + 3).replace(/[⁦-⁩‎‏]/g, '').trim().replace(/"$/, '')
  } catch {
    return ''
  }
}

async function readOnce() {
  const browser = await chromium.launch({ proxy: PROXY ? { server: PROXY } : undefined })
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 2000 }, locale: 'en-US' })
    await page.goto(`https://www.instagram.com/${HANDLE}/`, { waitUntil: 'domcontentloaded', timeout: 45000 })
    await page.waitForSelector('a[href*="/p/"], a[href*="/reel/"]', { timeout: 20000 })
    await page.waitForTimeout(2000)

    const found = await page.evaluate((keep) => {
      const meta = (p) => document.querySelector(`meta[property="${p}"]`)?.getAttribute('content') || ''
      const followers = /([\d.,]+[KMB]?)\s+followers/i.exec(document.body.innerText)?.[1]
      const posts = /([\d.,]+[KMB]?)\s+posts/i.exec(meta('og:description'))?.[1]
      const tiles = [...document.querySelectorAll('a[href*="/p/"], a[href*="/reel/"]')].slice(0, keep).map((a) => {
        const img = a.querySelector('img')
        const labels = [...a.querySelectorAll('[aria-label]')].map((e) => e.getAttribute('aria-label') || '')
        return {
          href: a.getAttribute('href') || '',
          alt: img?.getAttribute('alt') || '',
          src: img?.currentSrc || img?.src || '',
          clip: labels.some((l) => /clip|reel|video/i.test(l)) || /\/reel\//.test(a.getAttribute('href') || ''),
          album: labels.some((l) => /carousel/i.test(l)),
          pinned: labels.some((l) => /pinned/i.test(l)),
        }
      })
      return { title: meta('og:title'), avatar: meta('og:image'), followers, posts, tiles }
    }, KEEP)
    if (!found.tiles.length) throw new Error('no posts on the page (a login wall?)')

    // a new read goes into OUT/.reading first; OUT itself is a mount, so it is never replaced
    const tmp = path.join(OUT, '.reading')
    await rm(tmp, { recursive: true, force: true })
    await mkdir(tmp, { recursive: true })
    const save = async (url, file) => {
      if (!url) return false
      const res = await page.request.get(url, { timeout: 20000 })
      if (!res.ok() || !(res.headers()['content-type'] || '').startsWith('image/')) return false
      await writeFile(path.join(tmp, file), await res.body())
      return true
    }

    const posts = []
    for (const t of found.tiles) {
      const code = /\/(?:p|reel)\/([A-Za-z0-9_-]+)/.exec(t.href)?.[1]
      const day = dayOf(t.alt)
      if (!code || !day || !(await save(t.src, `${code}.jpg`))) continue
      const permalink = `https://www.instagram.com/${HANDLE}/${t.clip ? 'reel' : 'p'}/${code}/`
      posts.push({
        id: code,
        permalink,
        kind: t.clip ? 'video' : t.album ? 'album' : 'image',
        caption: await captionOf(page.request, permalink),
        takenAt: `${day}T12:00:00+03:30`,
        pinned: t.pinned,
        image: `${code}.jpg`,
      })
    }
    if (!posts.length) throw new Error('no post could be saved')

    const name = decode(found.title).replace(/\s*\(@[^)]*\).*$/, '').replace(/[‎‏]/g, '').trim()
    const account = { username: HANDLE, name: name || undefined, followers: count(found.followers), posts: count(found.posts) }
    if (await save(decode(found.avatar), 'avatar.jpg').catch(() => false)) account.avatar = 'avatar.jpg'
    await writeFile(path.join(tmp, 'feed.json'), JSON.stringify({ readAt: new Date().toISOString(), account, posts }, null, 1))

    // pictures first, feed.json last (one rename), so the site never sees half a read; then the
    // pictures no post points at any more go
    const fresh = await readdir(tmp)
    for (const f of fresh) if (f !== 'feed.json') await rename(path.join(tmp, f), path.join(OUT, f))
    await rename(path.join(tmp, 'feed.json'), path.join(OUT, 'feed.json'))
    for (const f of await readdir(OUT)) if (!f.startsWith('.') && f !== 'feed.json' && !fresh.includes(f)) await rm(path.join(OUT, f), { force: true })
    await rm(tmp, { recursive: true, force: true })
    console.log(`[instagram] ${posts.length} posts of @${HANDLE} read at ${new Date().toISOString()}`)
  } finally {
    await browser.close()
  }
}

async function main() {
  await mkdir(OUT, { recursive: true })
  for (;;) {
    try {
      await readOnce()
    } catch (err) {
      console.warn(`[instagram] read failed, keeping the last one (${(await readdir(OUT)).length} files):`, err?.message || err)
    }
    if (process.argv.includes('--once')) return
    // every few hours, not on the dot, like a person checking in
    const wait = EVERY_H * 3600e3 * (0.85 + Math.random() * 0.3)
    await new Promise((r) => setTimeout(r, wait))
  }
}

main()
