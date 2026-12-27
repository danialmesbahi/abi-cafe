import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

/** «شب»: the dark theme. Set before the first paint from the device, or from the guest's own choice («تنظیمات سایت» on «کارت من»). */
const mode = (page: Page) => page.evaluate(() => document.documentElement.dataset.mode)
const ground = (page: Page) => page.evaluate(() => getComputedStyle(document.body).backgroundColor)

test.describe('device in dark mode', () => {
  test.use({ colorScheme: 'dark' })

  test('the page is dark before any script of ours hydrates', async ({ page }) => {
    await page.route('**/_next/static/**/*.js', (r) => r.abort())
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    expect(await mode(page)).toBe('dark')
    expect(await ground(page)).toBe('rgb(5, 7, 12)')
  })

  test('the harbour keeps the hour of day, and its painted sign its own ink', async ({ page }) => {
    await page.goto('/?sky=day', { waitUntil: 'load' })
    await expect(page.locator('section[data-daypart]')).toHaveAttribute('data-daypart', 'day')
    // The shop sign in the drawing (the scene is aria-hidden). The <h1> chip also says
    // «کافه آبی، کافه هنری در بوشهر» since 579b3dc, so match the sign's exact text only.
    const sign = page.locator('section[data-daypart] [aria-hidden="true"] span').filter({ hasText: /^\s*کافه آبی\s*$/ }).last()
    expect(await sign.evaluate((el) => getComputedStyle(el).color)).toBe('rgb(43, 86, 144)')
  })

  test('a cassette is an object: its paper label keeps its navy ink at night', async ({ page }) => {
    await page.goto('/', { waitUntil: 'load' })
    const label = page.locator('[class*="__labelText"]').first()
    await label.scrollIntoViewIfNeeded()
    expect(await label.evaluate((el) => getComputedStyle(el).color)).toBe('rgb(27, 37, 99)')
  })

  test('a guest who chose light keeps light', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('abi-mode', 'light'))
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    expect(await mode(page)).toBe('light')
  })

  for (const path of ['/', '/menu', '/voices', '/voices/record', '/games', '/me', '/menu/karak', '/no-such-page']) {
    test(`no serious contrast or a11y problems on ${path}`, async ({ page }) => {
      await page.goto(path, { waitUntil: 'load' })
      await page.waitForTimeout(900)
      const results = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
      const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
      expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([])
    })
  }
})

test.describe('device in light mode', () => {
  test.use({ colorScheme: 'light' })

  test('the site is light by default', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    expect(await mode(page)).toBe('light')
    expect(await ground(page)).toBe('rgb(248, 250, 252)')
  })

  test('«تنظیمات سایت» on «کارت من», even signed out, sets the look, keeps it, and gives it back to the phone', async ({ page }) => {
    await page.goto('/me', { waitUntil: 'load' })
    const open = page.getByRole('button', { name: 'تنظیمات سایت' })
    test.skip(!(await open.count()), 'cards are off here')
    await open.click()
    const look = page.getByRole('dialog', { name: 'تنظیمات سایت' }).getByRole('group', { name: 'ظاهر سایت' })
    await look.getByRole('button', { name: 'شب' }).click()
    await expect(look.getByRole('button', { name: 'شب' })).toHaveAttribute('aria-pressed', 'true')
    expect(await mode(page)).toBe('dark')
    await page.goto('/', { waitUntil: 'load' })
    expect(await mode(page)).toBe('dark')
    await page.goto('/me', { waitUntil: 'load' })
    await open.click()
    await expect(look.getByRole('button', { name: 'شب' })).toHaveAttribute('aria-pressed', 'true')
    await look.getByRole('button', { name: 'مثل گوشی' }).click()
    expect(await mode(page)).toBe('light')
  })

  test('a guest who chose dark keeps dark, and the staff rooms never change', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('abi-mode', 'dark'))
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    expect(await mode(page)).toBe('dark')
    await page.goto('/counter/login', { waitUntil: 'domcontentloaded' })
    expect(await mode(page)).toBeUndefined()
  })
})
