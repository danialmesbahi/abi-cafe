import { expect, test } from '@playwright/test'
import { settled } from './helpers'

test('desktop menu: coaster rail, two-up horizontal cards, side-panel card', async ({ page }) => {
  await page.goto('/menu')
  const rail = page.getByRole('navigation', { name: 'دسته‌های منو' })
  await expect(rail).toBeVisible()

  // two horizontal cards side by side once the list is wide, the third on the next row
  await settled(page)
  const first = await page.locator('#cat-hot-coffee article').nth(0).boundingBox()
  const second = await page.locator('#cat-hot-coffee article').nth(1).boundingBox()
  const third = await page.locator('#cat-hot-coffee article').nth(2).boundingBox()
  expect(Math.abs(first!.y - second!.y)).toBeLessThan(4)
  expect(third!.y).toBeGreaterThan(first!.y + first!.height - 4)

  await page.locator('article[data-slug="mocha"] button[aria-haspopup="dialog"]').click()
  const dlg = page.getByRole('dialog', { name: 'موکا' })
  await expect(dlg).toBeVisible()
  // a card in the middle, not the whole screen: the cup on the cloth on the start side, the paper beside it
  const d = await dlg.boundingBox()
  expect(d!.width).toBeLessThan(page.viewportSize()!.width * 0.8)
  const paper = await dlg.getByRole('article').boundingBox()
  expect(paper!.x + paper!.width / 2).toBeLessThan(d!.x + d!.width / 2)
})

test('desktop menu: the search, moods and categories are a side menu that stays while the menu scrolls', async ({ page }) => {
  await page.goto('/menu')
  const side = page.getByRole('navigation', { name: 'دسته‌های منو' })
  await page.mouse.wheel(0, 2600)
  await expect(side).toBeInViewport()
  await expect(page.getByRole('searchbox', { name: 'جستجو در منو' })).toBeInViewport()
  const bar = await side.boundingBox()
  const card = await page.locator('section[id^="cat-"] article').first().boundingBox()
  // beside the drinks (on the start side, the right in Persian), not above them
  expect(bar!.x).toBeGreaterThan(card!.x)
})

test('desktop home: full composition renders every section', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  for (const name of ['امروز این‌ها را بچش', 'یک صفحه بگذار', 'دیوار را روشن کن', 'یک نفر پشت خط است']) {
    await expect(page.getByRole('heading', { name })).toBeVisible()
  }
  // the phone card: your own voice above the tear, the shelf of the others below it
  const corner = page.locator('section[data-slot="phone"]')
  await expect(corner.getByRole('link', { name: 'حرفت را بزن' })).toHaveAttribute('href', '/voices/record')
  await expect(corner.getByRole('link', { name: /بقیه صداها را بشنو/ })).toHaveAttribute('href', '/voices')
  // one key lifts the handset and puts it back
  const answer = corner.getByRole('button', { name: 'گوشی را بردار' })
  if (await answer.count()) {
    await answer.click()
    await corner.getByRole('button', { name: 'گوشی را بگذار' }).click()
    await expect(corner.getByRole('button', { name: /دوباره بردار|گوشی را بردار/ })).toBeVisible()
  }
  // the Instagram shelf: its posts (when the server has them) and the page's card, both off to Instagram
  const insta = page.locator('section[data-slot="instagram"]')
  if (await insta.count()) {
    await expect(insta.getByRole('heading', { name: 'تازه‌های آبی' })).toBeVisible()
    await expect(insta.getByRole('link', { name: /دنبال کنید/ })).toHaveAttribute('href', /^https:\/\/www\.instagram\.com\/[A-Za-z0-9._]+\/$/)
    for (const post of await insta.locator('a[href*="instagram.com/"][aria-label]').all()) {
      await expect(post).toHaveAttribute('target', '_blank')
    }
  }
  // the journal starts off in the engine room and shows only with posts
  if (await page.locator('section[data-slot="journal"]').count()) {
    await expect(page.getByRole('heading', { name: 'تازه‌ها از آبی' })).toBeVisible()
  }
})
