import { expect, test } from '@playwright/test'

// Taps must work everywhere on a phone: the hero, the header, the journal.
test('phone: every page hydrates and its main controls respond to taps', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))

  await page.goto('/')
  const sections = page.getByRole('navigation', { name: 'بخش‌های اصلی' })
  await sections.getByRole('link', { name: 'مجله' }).tap()
  await expect(page).toHaveURL(/\/journal$/)
  await expect(sections.getByRole('link', { name: 'مجله' })).toHaveAttribute('aria-current', 'page')
  await page.goto('/')

  await page.getByRole('link', { name: /منوی امروز/ }).first().tap()
  await expect(page).toHaveURL(/\/menu$/)
  await page.locator('article[data-slug="latte"] button[aria-haspopup="dialog"]').tap()
  await expect(page.getByRole('dialog', { name: 'لته کلاسیک' })).toBeVisible()

  await page.goto('/journal')
  await page.locator('article a').first().tap()
  await expect(page).toHaveURL(/\/journal\/[a-z-]+$/)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  expect(errors).toEqual([])
})
