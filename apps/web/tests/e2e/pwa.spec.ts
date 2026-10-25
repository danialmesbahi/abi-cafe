import { expect, test } from '@playwright/test'

/**
 * Two installable apps: the site («کافه آبی», scope /) and the staff space («پیشخوان», scope
 * /counter/), each with its own manifest, icons and service worker, and each page links its own.
 */
test('the site and the staff space are two apps, each with its own manifest and worker', async ({ page, request }) => {
  const site = await (await request.get('/manifest.webmanifest')).json()
  expect(site).toMatchObject({ id: '/', scope: '/', name: 'کافه آبی', short_name: 'آبی اسپیس کافه', display: 'standalone' })
  expect(site.icons.some((i: { purpose?: string }) => i.purpose === 'maskable')).toBe(true)

  const counter = await (await request.get('/counter/manifest.webmanifest')).json()
  expect(counter).toMatchObject({ id: '/counter', scope: '/counter/', start_url: '/counter', short_name: 'پیشخوان', display: 'standalone' })

  for (const [url, words] of [
    ['/sw.js', "the site's service worker"],
    ['/counter/sw.js', "the staff space's service worker"],
  ] as const) {
    const res = await request.get(url)
    expect(res.ok()).toBeTruthy()
    expect(res.headers()['content-type']).toContain('javascript')
    expect(res.headers()['cache-control']).toContain('no-cache')
    expect(await res.text()).toContain(words)
    // a new release is a new worker
    expect(await res.text()).toMatch(/const BUILD = "/)
  }

  await page.goto('/')
  await expect(page.locator('link[rel="manifest"]')).toHaveAttribute('href', '/manifest.webmanifest')
  await page.goto('/counter/login')
  await expect(page.locator('link[rel="manifest"]')).toHaveAttribute('href', '/counter/manifest.webmanifest')
})

test('the homepage ends with «آبی روی گوشی», just above the footer, and its footer key steps aside', async ({ page }) => {
  await page.goto('/')
  const section = page.locator('[data-home-install]')
  await expect(section.getByRole('heading', { name: 'آبی را روی صفحه گوشی‌ات بگذار' })).toBeVisible()
  // the last section of the page's main content
  expect(await section.evaluate((el) => el.nextElementSibling === null)).toBe(true)
  await expect(page.locator('footer [data-install-key="site"]')).toBeHidden()
})
