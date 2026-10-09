import { expect, test } from '@playwright/test'

test('desktop menu: coaster rail, four-up grid, side-panel card', async ({ page }) => {
  await page.goto('/menu')
  const rail = page.getByRole('navigation', { name: 'دسته‌های منو' })
  await expect(rail).toBeVisible()

  // four drinks per shelf on a wide screen
  const first = await page.locator('#cat-hot-coffee article').nth(0).boundingBox()
  const fourth = await page.locator('#cat-hot-coffee article').nth(3).boundingBox()
  expect(Math.abs(first!.y - fourth!.y)).toBeLessThan(4)

  await page.locator('article[data-slug="mocha"] button[aria-haspopup="dialog"]').click()
  const dlg = page.getByRole('dialog', { name: 'موکا' })
  await expect(dlg).toBeVisible()
  // a card in the middle, not the whole screen: the cup on the cloth on the start side, the paper beside it
  const d = await dlg.boundingBox()
  expect(d!.width).toBeLessThan(960)
  const paper = await dlg.getByRole('article').boundingBox()
  expect(paper!.x + paper!.width).toBeLessThan(d!.x + d!.width / 2 + 40)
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
  for (const name of ['امروز این‌ها را بچش', 'یک صفحه بگذار', 'دیوار را روشن کن', 'یک پیام برای آبی بگذار', 'تازه‌ها از آبی']) {
    await expect(page.getByRole('heading', { name })).toBeVisible()
  }
})
