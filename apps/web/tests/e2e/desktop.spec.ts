import { expect, test } from '@playwright/test'

test('desktop menu: side rail, side-panel card, hover preview', async ({ page }) => {
  await page.goto('/menu')
  const rail = page.getByRole('navigation', { name: 'دسته‌های منو' })
  await expect(rail).toBeVisible()
  const box = await rail.boundingBox()
  expect(box!.height).toBeGreaterThan(200) // vertical on desktop, not the phone's bottom strip

  await page.locator('button[data-slug="mocha"]').hover()
  await expect(page.locator('[data-visible]')).toBeVisible()

  await page.locator('button[data-slug="mocha"]').click()
  const dlg = page.getByRole('dialog', { name: 'موکا' })
  await expect(dlg).toBeVisible()
  const d = await dlg.boundingBox()
  expect(d!.width).toBeLessThan(700)
})

test('desktop home: full composition renders every section', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  for (const name of ['امروز پشت پیشخوان', 'یک صفحه بگذار', 'دیوار را روشن کن', 'یک پیام برای آبی بگذار', 'تازه‌ها از آبی']) {
    await expect(page.getByRole('heading', { name })).toBeVisible()
  }
  await expect(page.getByRole('navigation', { name: 'دسترسی سریع' })).toBeHidden() // mobile dock hidden
})
