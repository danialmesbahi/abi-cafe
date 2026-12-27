import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Browser, type Page } from '@playwright/test'
import { adminApi, BASE, guestCard, isOn, KEEPER, ownVisitor, signInOnSheet } from './helpers'

/**
 * «مجله»: the gallery wall and its guestbook. Reading is open to everyone; a like, a note, a kept
 * story and a story of one's own ask for the card first. Nothing a guest writes is on the site
 * before the counter has read it.
 */
const STORY = '/journal/espresso-ratios'
test.use(ownVisitor)
test.beforeEach(async () => {
  test.skip(!(await isOn('/journal')), 'the journal is switched off in «موتورخانه»')
})
const cards = async (page: Page) => (await page.request.get('/api/public/members/me')).status() !== 404

/** The counter on a second screen of its own. */
async function deskOf(browser: Browser, path: string) {
  const page = await (await browser.newContext({ baseURL: BASE, locale: 'fa-IR', viewport: { width: 1400, height: 900 } })).newPage()
  await counter(page, path)
  return page
}
async function counter(page: Page, path: string) {
  await page.goto('/counter/login', { waitUntil: 'networkidle' })
  await page.locator('input[autocomplete="username"]').fill(KEEPER.id)
  await page.locator('input[type="password"]').fill(KEEPER.password)
  await page.locator('button[type="submit"]').click()
  await expect(page).not.toHaveURL(/\/counter\/login$/, { timeout: 20_000 })
  await page.goto(path)
}
const axe = async (page: Page) => {
  await page.waitForTimeout(500)
  const r = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  expect(r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([])
}

test('search finds a story by a word inside it, and says so when there is none', async ({ page }) => {
  await page.goto('/journal')
  await page.getByRole('searchbox', { name: 'جست‌وجو در مجله' }).fill('روبوستا')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/\/journal\/search\?q=/)
  await expect(page.getByRole('main').getByRole('link', { name: /اسپرسو/ }).first()).toBeVisible()
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  await page.goto('/journal/search?q=قققق')
  await expect(page.getByRole('main').locator('article a[href^="/journal/espresso"]')).toHaveCount(0)
})

test('the feed, the sitemap and the writer’s page lead to the stories', async ({ request }) => {
  const feed = await request.get('/journal/feed.xml')
  expect(feed.headers()['content-type']).toContain('application/rss+xml')
  expect(await feed.text()).toContain(`${STORY}</link>`)
  const map = await (await request.get('/sitemap.xml')).text()
  expect(map).toContain('/journal/write</loc>')
  expect(map).not.toContain('/journal/mine')
  expect((await request.get('/journal/author/no-such-writer')).status()).toBe(404)
  // one guest's own shelf is never kept by the CDN
  expect((await request.get('/journal/mine')).headers()['cache-control'] ?? '').not.toContain('s-maxage')
})

test('a like asks for the card, then lands by itself and stays', async ({ page }) => {
  test.skip(!(await cards(page)), 'the cards are switched off here')
  await page.goto(STORY)
  // the row of keys at the story's end (the small bar carries the same key)
  const like = page.locator('#article button', { hasText: 'به دلم نشست' })
  await like.click()
  await signInOnSheet(page, 'سارا')
  await expect(like).toHaveAttribute('aria-pressed', 'true')
  await page.reload()
  await expect(like).toHaveAttribute('aria-pressed', 'true')
  await like.click()
  await expect(like).toHaveAttribute('aria-pressed', 'false')
})

test('a note waits for the counter, goes into the book with the café’s answer, and can be taken back', async ({ page, browser }) => {
  test.skip(!(await cards(page)), 'the cards are switched off here')
  test.setTimeout(90_000)
  const words = `یادداشت آزمون ${Date.now()}`
  await guestCard({ request: page.request }, 'نگار')
  await page.goto(STORY)
  await page.getByLabel('یادداشت تو').fill(words)
  await page.waitForTimeout(1200)
  await page.getByRole('button', { name: 'بنویس در دفتر' }).click()
  const mine = page.getByRole('listitem').filter({ hasText: words })
  await expect(mine).toContainText('منتظر خواندن')
  expect(await (await page.request.get(`${BASE}${STORY}`)).text()).not.toContain(words)

  const staff = await deskOf(browser, '/counter/journal?view=book')
  const entry = staff.getByRole('listitem').filter({ hasText: words })
  await axe(staff)
  await entry.getByRole('button', { name: 'جواب بده' }).click()
  await entry.getByLabel('جواب کافه آبی').fill('ممنون که نوشتی.')
  await entry.getByRole('button', { name: 'بنویس زیرش' }).click()
  await expect(entry).toBeHidden()

  await expect(async () => {
    await page.reload()
    await expect(mine.first()).toContainText('ممنون که نوشتی.', { timeout: 2000 })
  }).toPass({ timeout: 20_000 })
  await expect(mine.first()).toContainText('نگار')
  await mine.first().getByRole('button', { name: 'پس بگیر' }).click()
  await expect(mine).toHaveCount(0)
  await staff.close()
})

test('a guest’s story: sent, given back with a word, sent again, and hung under their name', async ({ page, browser }) => {
  test.skip(!(await cards(page)), 'the cards are switched off here')
  test.setTimeout(120_000)
  const title = `قصه آزمون ${Date.now()}`
  await guestCard({ request: page.request }, 'امیر')
  await page.goto('/journal/write')
  await page.getByLabel('عنوان', { exact: true }).fill(title)
  await page.getByLabel('متن', { exact: true }).fill(`${'پیش از آن که آفتاب بالا بیاید، لنج‌ها رسیده بودند. '.repeat(12)}\n\n## اسکله\n\nهمین.`)
  await page.getByRole('checkbox').check()
  await page.waitForTimeout(1000)
  await page.getByRole('button', { name: /بفرست/ }).click()
  await expect(page.getByRole('status').filter({ hasText: title })).toBeVisible()

  const staff = await deskOf(browser, '/counter/journal?view=guests')
  await staff.getByRole('button', { name: new RegExp(title) }).click()
  await staff.getByLabel('یادداشت برای نویسنده').fill('پایانش را کمی بلندتر کن.')
  await staff.getByRole('button', { name: 'برگردان به نویسنده' }).click()
  await expect(staff.getByRole('button', { name: new RegExp(title) })).toContainText('پیش نویسنده')

  await page.goto('/journal/mine')
  await page.getByRole('button', { name: /نوشته‌های من/ }).click()
  await expect(page.getByRole('main')).toContainText('پایانش را کمی بلندتر کن.')

  await staff.getByRole('button', { name: new RegExp(title) }).click()
  await staff.getByRole('button', { name: 'انتشار', exact: true }).click()
  await expect(staff.getByText('منتشر شد', { exact: false }).first()).toBeVisible()
  await expect(async () => {
    await page.goto('/journal')
    await expect(page.getByRole('article').filter({ hasText: title })).toContainText('امیر', { timeout: 2000 })
  }).toPass({ timeout: 20_000 })
  await page.getByRole('article').filter({ hasText: title }).getByRole('link').click()
  await expect(page.locator('#article')).toContainText('امیر')
  expect(await page.content()).not.toMatch(/phoneKey|phoneSealed/)
  await staff.close()

  const admin = await adminApi()
  const { docs } = await (await admin.get(`/api/posts?where[title][equals]=${encodeURIComponent(title)}`)).json()
  expect((await admin.delete(`/api/posts/${docs[0].id}`)).ok()).toBeTruthy()
})

test('the desk’s details and the card index are usable and clean', async ({ page }) => {
  await page.setViewportSize({ width: 1400, height: 1000 })
  await counter(page, '/counter/journal')
  await page.getByRole('button', { name: /اسپرسو را چطور بخواهیم/ }).click()
  await expect(page.getByLabel('آماده برای پیدا شدن')).toContainText('از ۱۲')
  await axe(page)
  await page.goto('/counter/journal?view=shelves')
  await axe(page)
  const name = `برچسب ${Date.now()}`
  await page.getByRole('button', { name: '+ برچسب' }).click()
  const sheet = page.getByRole('dialog', { name: 'برچسب تازه' })
  await sheet.getByLabel('اسم').fill(name)
  await sheet.getByRole('button', { name: 'نگه دار' }).click()
  await page.getByRole('button', { name: new RegExp(name) }).click()
  const open = page.getByRole('dialog', { name })
  await open.getByRole('button', { name: 'برداشتن برچسب' }).click()
  await open.getByRole('button', { name: 'بله، برش دار' }).click()
  await expect(page.getByRole('button', { name: new RegExp(name) })).toHaveCount(0)
})
