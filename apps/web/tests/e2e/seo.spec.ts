import { expect, test } from '@playwright/test'
import { isOn } from './helpers'

const ld = async (page: import('@playwright/test').Page) =>
  (await page.locator('script[type="application/ld+json"]').allTextContents()).flatMap((t) => {
    const v = JSON.parse(t)
    // one document per script; several entities share one @graph
    return v['@graph'] ?? (Array.isArray(v) ? v : [v])
  })

test('home: café entity, canonical, social preview, security headers', async ({ page }) => {
  const res = await page.goto('/')
  const h = res!.headers()
  expect(h['content-security-policy']).toContain("frame-ancestors 'self'")
  expect(h['x-content-type-options']).toBe('nosniff')
  expect(h['permissions-policy']).toContain('microphone=(self)')
  expect(h['x-powered-by']).toBeUndefined()

  const data = await ld(page)
  const cafe = data.find((d) => d['@type'] === 'CafeOrCoffeeShop')
  expect(cafe.name).toBe('کافه آبی')
  expect(cafe.address.addressLocality).toBe('بوشهر')
  expect(cafe.hasMenu).toMatch(/\/menu$/)
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /^https?:\/\/[^/]+\/?$/)
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og\.jpg/)
  await expect(page.locator('h1')).toHaveCount(1)
})

test('menu: Menu schema with sections and items, canonical /menu even from QR alias', async ({ page }) => {
  await page.goto('/m/poster')
  const menu = (await ld(page)).find((d) => d['@type'] === 'Menu')
  expect(menu.hasMenuSection.length).toBeGreaterThan(3)
  expect(menu.hasMenuSection[0].hasMenuItem[0].name).toBeTruthy()
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/menu$/)
})

test('every page keeps the share card: picture, name and its own address', async ({ page }) => {
  const journal = await isOn('/journal')
  for (const path of ['/menu', '/voices', ...(journal ? ['/journal', '/journal/espresso-ratios'] : [])]) {
    await page.goto(path)
    await expect(page.locator('meta[property="og:image"]').first(), path).toHaveAttribute('content', /^https?:\/\//)
    await expect(page.locator('meta[property="og:site_name"]'), path).toHaveAttribute('content', 'کافه آبی')
    await expect(page.locator('meta[property="og:url"]'), path).toHaveAttribute('content', new RegExp(`${path}$`))
  }
})

test('journal: story titles sit right under the page title (h1 → h2)', async ({ page }) => {
  test.skip(!(await isOn('/journal')), 'the journal is switched off in «موتورخانه»')
  await page.goto('/journal')
  await expect(page.locator('main h3')).toHaveCount(0)
  expect(await page.locator('main article h2').count()).toBeGreaterThan(0)
})

test('about: the café in its own words, linked from the footer', async ({ page }) => {
  await page.goto('/about')
  await expect(page.locator('h1')).toHaveText('درباره آبی')
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/about$/)
  const data = await ld(page)
  expect(data.find((d) => d['@type'] === 'AboutPage')?.about['@id']).toMatch(/#cafe$/)
  // a FAQ is only claimed when the café has written one
  const faq = data.find((d) => d['@type'] === 'FAQPage')
  expect(Boolean(faq)).toBe((await page.locator('#faq details').count()) > 0)
  await expect(page.locator('footer a[href="/about"]')).toBeVisible()
})

test('article: BlogPosting + breadcrumbs', async ({ page }) => {
  test.skip(!(await isOn('/journal')), 'the journal is switched off in «موتورخانه»')
  await page.goto('/journal/espresso-ratios')
  const data = await ld(page)
  expect(data.find((d) => d['@type'] === 'BlogPosting')?.headline).toBe('اسپرسو را چطور بخواهیم؟')
  expect(data.find((d) => d['@type'] === 'BreadcrumbList')?.itemListElement.length).toBeGreaterThanOrEqual(3)
})

test('robots, sitemap, llms.txt, manifest', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text()
  expect(robots).toContain('Disallow: /admin')
  // uploaded pictures (menu drawings, covers) stay crawlable while the rest of /api is closed
  expect(robots).toContain('Allow: /api/media/file/')
  expect(robots).not.toContain('Disallow: /voices/record')
  expect(robots).toContain('Sitemap:')
  expect(robots).not.toMatch(/Disallow: \/m\n/) // must not block /menu by prefix
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('/menu</loc>')
  expect(sitemap).toMatch(/\/menu\/[a-z0-9-]+<\/loc>/)
  // the journal is listed only while «موتورخانه» has it on
  if (await isOn('/journal')) expect(sitemap).toContain('/journal/espresso-ratios</loc>')
  else expect(sitemap).not.toContain('/journal')
  const llms = await request.get('/llms.txt')
  expect(llms.headers()['content-type']).toContain('text/plain')
  const text = await llms.text()
  expect(text).toContain('## Menu')
  expect(text).toContain('اسپرسو')
  expect(text).toContain('/llms-full.txt')
  const full = await (await request.get('/llms-full.txt')).text()
  expect(full).toMatch(/\/menu\/[a-z0-9-]+\)/) // each item's own page
  if (await isOn('/journal')) expect(full).toContain('## Journal')
  else expect(full).not.toContain('/journal')
  const manifest = await (await request.get('/manifest.webmanifest')).json()
  expect(manifest.dir).toBe('rtl')
  expect(manifest.start_url).toBe('/')
})

test('explicit default-locale prefix redirects to the clean URL', async ({ request }) => {
  const res = await request.get('/fa/menu', { maxRedirects: 0 })
  expect(res.status()).toBe(308)
  expect(res.headers()['location']).toMatch(/\/menu$/)
})

test('unknown page: on-brand 404', async ({ page }) => {
  const res = await page.goto('/this-does-not-exist')
  expect(res?.status()).toBe(404)
  await expect(page.getByText('این صفحه روی دیوار نیست')).toBeVisible()
  // what crawlers read: its own title, not the homepage's
  expect(await res!.text()).toMatch(/<title>[^<]*پیدا نشد/)
})

test('menu: searchable title, item links and the café price range', async ({ page }) => {
  await page.goto('/menu')
  await expect(page).toHaveTitle(/منوی کافه آبی بوشهر/)
  const data = await ld(page)
  const item = data.find((d) => d['@type'] === 'Menu').hasMenuSection[0].hasMenuItem[0]
  expect(item.url).toMatch(/\/menu\/[a-z0-9-]+$/) // the item's own page (menu/[slug])
  const cafe = data.find((d) => d['@type'] === 'CafeOrCoffeeShop')
  expect(cafe.logo.url).toMatch(/\.png$/)
  if (cafe.priceRange) expect(cafe.priceRange).toMatch(/تومان$/)
  await expect(page.locator('meta[property="og:image"]').first()).toHaveAttribute('content', /\/card\/menu\.png$/)
})

test('share cards are drawn for known pages only', async ({ request }) => {
  for (const path of ['/card/menu.png', '/card/about.png', ...((await isOn('/journal')) ? ['/card/journal/espresso-ratios.png'] : [])]) {
    const res = await request.get(path)
    expect(res.status(), path).toBe(200)
    expect(res.headers()['content-type'], path).toBe('image/png')
  }
  expect((await request.get('/card/anything-you-like.png')).status()).toBe(404)
})

test('recorder: shareable but kept out of search results', async ({ page }) => {
  await page.goto('/voices/record')
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
})

test('home: the title says who and where', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toContainText('بوشهر')
})
