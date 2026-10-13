import { expect, test } from '@playwright/test'
import { isOn } from './helpers'

// Taps must work everywhere on a phone: the hero, the header, the journal.
test('phone: every page hydrates and its main controls respond to taps', async ({ page }) => {
  const errors: string[] = []
  // A full page.goto() below cancels the link prefetches still in flight from the page before;
  // WebKit reports each cancelled ?_rsc fetch as "…due to access control checks". That is the
  // test reloading, not the site failing, so only those are left out.
  page.on('pageerror', (e) => {
    if (/_rsc=.*access control checks/.test(e.message)) return
    errors.push(e.message)
  })

  // the journal while it is open (while «موتورخانه» keeps it off, the voices)
  const journal = await isOn('/journal')
  const [sectionName, sectionPath] = journal ? ['مجله', '/journal'] : ['صداها', '/voices']
  await page.goto('/')
  const sections = page.getByRole('navigation', { name: 'بخش‌های اصلی' })
  await sections.getByRole('link', { name: sectionName }).tap()
  await expect(page).toHaveURL(new RegExp(`${sectionPath}$`))
  await expect(sections.getByRole('link', { name: sectionName })).toHaveAttribute('aria-current', 'page')
  await page.goto('/')

  await page.getByRole('link', { name: /منوی امروز/ }).first().tap()
  await expect(page).toHaveURL(/\/menu$/)
  await page.locator('article[data-slug="latte"] button[aria-haspopup="dialog"]').tap()
  await expect(page.getByRole('dialog', { name: 'لته کلاسیک' })).toBeVisible()

  if (journal) {
    await page.goto('/journal')
    await page.locator('article a').first().tap()
    await expect(page).toHaveURL(/\/journal\/[a-z-]+$/)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  }
  expect(errors).toEqual([])
})
