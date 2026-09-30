import { expect, test } from '@playwright/test'

test('gramophone: pick a record, it plays, keeps playing across pages, pauses', async ({ page }) => {
  await page.goto('/#music')
  const crate = page.getByRole('list', { name: 'صفحه‌های موسیقی آبی' })
  await expect(crate).toBeVisible()
  const first = crate.getByRole('button').first()
  const title = (await first.getAttribute('data-title')) ?? ''
  await first.click()

  // the record lands, the arm drops, the music plays
  await expect(page.getByText('در حال پخش')).toBeVisible({ timeout: 10_000 })
  await expect(page.locator('[data-playing]').first()).toBeVisible()
  await expect(page.getByRole('heading', { name: title })).toBeVisible()
  await expect
    .poll(async () => page.evaluate(() => (document.querySelector('input[aria-label="جای پخش"]') as HTMLInputElement | null)?.value ?? '0'), { timeout: 10_000 })
    .not.toBe('0')

  // navigate away: the mini player keeps the record spinning
  // client-side navigation (through the header): audio must survive it
  await page.mouse.wheel(0, -400) // the header tucks away while scrolling down; scrolling up brings it back
  await page.locator('a[href="/journal"]:visible').first().click()
  await expect(page).toHaveURL(/\/journal$/)
  const mini = page.getByRole('region', { name: 'پخش‌کنندهٔ موسیقی' })
  await expect(mini).toBeVisible()
  await mini.getByRole('button', { name: /^توقف/ }).click()
  await expect(mini.getByRole('button', { name: /^پخش/ })).toBeVisible()
  await mini.getByRole('button', { name: 'بستن پخش‌کننده' }).click()
  await expect(mini).toBeHidden()
})

test('journal: index with sections and lead story; article reads cleanly', async ({ page }) => {
  await page.goto('/journal')
  await expect(page.getByRole('heading', { level: 1, name: 'مجلهٔ آبی' })).toBeVisible()
  const sections = page.getByRole('navigation', { name: 'بخش‌های مجله' })
  await expect(sections.getByRole('link', { name: 'همه' })).toHaveAttribute('aria-current', 'page')
  await sections.getByRole('link', { name: 'روایت' }).click()
  await expect(page).toHaveURL(/\/journal\/category\/stories/)
  await expect(page.getByRole('heading', { level: 1, name: 'روایت' })).toBeVisible()
  await page.getByRole('link', { name: /اسپرسو را چطور بخواهیم/ }).first().click()
  await expect(page.getByRole('heading', { level: 1, name: 'اسپرسو را چطور بخواهیم؟' })).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'مسیر' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'مجله' }).first()).toBeVisible() // a real way back
  await expect(page.getByRole('heading', { name: 'بعد از این بخوانید' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'این نوشته را به کسی بده' })).toBeVisible()
})
