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
  const d = await dlg.boundingBox()
  expect(d!.width).toBeLessThan(700)
})

test('desktop home: full composition renders every section', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  for (const name of ['امروز این‌ها را بچش', 'یک صفحه بگذار', 'دیوار را روشن کن', 'یک پیام برای آبی بگذار', 'تازه‌ها از آبی']) {
    await expect(page.getByRole('heading', { name })).toBeVisible()
  }
})
