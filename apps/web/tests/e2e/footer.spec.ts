import { expect, test } from '@playwright/test'
import { isOn } from './helpers'

// «زیر نهنگ»: the footer under the café's ceiling (modules/site/components/SiteFooter.tsx).
test('footer: hours, place and links in the light frame; the necklace goes back up', async ({ page }) => {
  // the whale and the necklace sway; still them so the tap lands like a person's
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/about')
  const footer = page.locator('footer')
  await footer.scrollIntoViewIfNeeded()

  await expect(footer.getByRole('heading', { name: 'آبی منتظرته' })).toBeVisible()
  await expect(footer.getByText('ساعت‌ها')).toBeVisible()
  // the live line comes from the hours the manager entered, in Bushehr's time
  await expect(footer.getByText(/الان (باز|بسته) است|دقیقه تا بستن/)).toBeVisible()
  // a section switched off in «موتورخانه» (the journal, at first) leaves the footer
  const journal = await isOn('/journal')
  for (const href of ['/menu', ...(journal ? ['/journal'] : []), '/voices', '/surveys', '/about', '/privacy']) {
    await expect(footer.locator(`a[href="${href}"]`)).toBeVisible()
  }
  if (!journal) await expect(footer.locator('a[href="/journal"]')).toHaveCount(0)

  // no sideways scroll at any width the footer is drawn for
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(overflow).toBeLessThanOrEqual(0)

  await page.getByRole('button', { name: 'برگرد به بالای صفحه' }).click()
  await expect.poll(() => page.evaluate(() => scrollY), { timeout: 5000 }).toBeLessThan(10)
})

test('footer: after sunset the frame lights up, the page stays on its paper', async ({ page }) => {
  await page.goto('/about?sky=night')
  const footer = page.locator('footer')
  await expect(footer).toHaveAttribute('data-sky', 'night')
  const bg = await footer.evaluate((el) => getComputedStyle(el).backgroundColor)
  const body = await page.evaluate(() => getComputedStyle(document.body).backgroundColor)
  expect(bg).toBe(body)
})

// only the home page and the pages a guest reads end under the footer (footerPages.ts)
test('footer: on the home page, not on the task pages', async ({ page }) => {
  // the site's footer, not a page's own <footer> (the menu's)
  await page.goto('/')
  await expect(page.locator('footer[data-sky]')).toHaveCount(1)
  for (const path of ['/menu', '/voices', '/surveys']) {
    await page.goto(path)
    await expect(page.locator('main')).toBeVisible()
    await expect(page.locator('footer[data-sky]')).toHaveCount(0)
  }
})
