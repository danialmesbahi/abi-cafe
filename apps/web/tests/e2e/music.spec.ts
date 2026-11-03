import { expect, test } from '@playwright/test'
import { isOn } from './helpers'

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

  // the deck's next key puts the next record of the crate on
  const deck = page.getByRole('region', { name: 'روی گرامافون' })
  const second = (await crate.getByRole('button').nth(1).getAttribute('data-title')) ?? ''
  await deck.getByRole('button', { name: 'صفحه بعدی' }).click()
  await expect(page.getByRole('heading', { name: second })).toBeVisible({ timeout: 10_000 })
  await expect(crate.getByRole('button', { pressed: true })).toHaveAttribute('data-title', second, { timeout: 10_000 })

  // the whole crate opens in its own panel: the page under it does not move
  const all = page.getByRole('button', { name: 'همه', exact: true })
  if (await all.isVisible()) {
    const y = await page.evaluate(() => scrollY)
    await all.click()
    const panel = page.getByRole('dialog', { name: /همه صفحه‌ها/ })
    await expect(panel).toBeVisible()
    await expect(panel.getByRole('list', { name: 'قفسه صفحه‌ها' }).getByRole('button')).toHaveCount(await crate.getByRole('button').count())
    expect(await page.evaluate(() => scrollY)).toBe(y)
    await panel.getByRole('button', { name: 'بستن جعبه' }).click()
    await expect(panel).toBeHidden()
  }

  // navigate away: the mini player keeps the record spinning
  // client-side navigation (through the header): audio must survive it
  await page.mouse.wheel(0, -400) // the header tucks away while scrolling down; scrolling up brings it back
  // (the journal while it is open; while «موتورخانه» keeps it off, the voices)
  const away = (await isOn('/journal')) ? '/journal' : '/voices'
  await page.locator(`a[href="${away}"]:visible`).first().click()
  await expect(page).toHaveURL(new RegExp(`${away}$`))
  const mini = page.getByRole('region', { name: 'پخش‌کننده موسیقی' })
  await expect(mini).toBeVisible()
  // a little record in the corner, folded; a tap opens its card
  const puck = mini.getByRole('button', { name: new RegExp(`^«${second}»`) })
  await expect(puck).toHaveAttribute('aria-expanded', 'false')
  // (by keyboard: in dev, Next's indicator badge sits in the same corner)
  await puck.press('Enter')
  await expect(puck).toHaveAttribute('aria-expanded', 'true')
  await expect(mini).toContainText(second)
  await expect(mini.getByRole('button', { name: 'صفحه قبلی' })).toBeVisible()
  await expect(mini.getByRole('button', { name: 'صفحه بعدی' })).toBeVisible()
  await expect(mini.getByRole('link', { name: /^رفتن به گرامافون/ })).toHaveAttribute('href', '/#music')
  await mini.getByRole('button', { name: /^توقف/ }).click()
  await expect(mini.getByRole('button', { name: /^پخش/ })).toBeVisible()
  // Escape folds the card back into the record; a tap on the record opens it again
  await page.keyboard.press('Escape')
  await expect(puck).toHaveAttribute('aria-expanded', 'false')
  await puck.press('Enter')
  await expect(puck).toHaveAttribute('aria-expanded', 'true')
  // a tap on the record folds it too (no close key: it folds by itself)
  await puck.press('Enter')
  await expect(puck).toHaveAttribute('aria-expanded', 'false')
})

test('journal: index with sections and lead story; article reads cleanly', async ({ page }) => {
  test.skip(!(await isOn('/journal')), 'the journal is switched off in «موتورخانه»')
  await page.goto('/journal')
  await expect(page.getByRole('heading', { level: 1, name: 'مجله آبی' })).toBeVisible()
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
