import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { isOn } from './helpers'

const pages = ['/', '/menu', '/journal', '/journal/espresso-ratios', '/journal/write', '/journal/mine', '/journal/search?q=قهوه', '/journal/author/abi-team', '/voices', '/voices/record', '/surveys', '/privacy', '/about', '/counter/login']

for (const path of pages) {
  test(`a11y: ${path} has no serious or critical axe violations`, async ({ page }) => {
    if (path.startsWith('/journal')) test.skip(!(await isOn('/journal')), 'the journal is switched off in «موتورخانه»')
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(path)
    await page.waitForLoadState('networkidle')
    const results = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
    const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
    expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([])
  })
}

test('RTL + Persian are declared correctly and the skip link works', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
  await expect(page.locator('html')).toHaveAttribute('lang', 'fa-IR')
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: 'پرش به محتوای اصلی' })
  await expect(skip).toBeFocused()
  await skip.press('Enter')
  await expect(page.locator('#main')).toBeFocused()
})

test('a11y: menu flavour map and an open item card have no serious or critical axe violations', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const check = async () => {
    const results = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
    const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
    expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([])
  }
  await page.goto('/menu?item=latte')
  await page.getByRole('dialog', { name: 'لته کلاسیک' }).waitFor()
  await check()
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: /چی سفارش بدم|چی بنوشم/ }).filter({ visible: true }).first().click()
  const map = page.getByRole('dialog', { name: 'از نهنگ آبی بپرس' })
  await map.getByRole('button', { name: /^نوشیدنی/ }).waitFor()
  await check()
  // and with his drinks
  await map.getByRole('button', { name: /^نوشیدنی/ }).click()
  await map.getByRole('button', { name: /^خنک/ }).click()
  await map.getByRole('button', { name: /بیدارم کن/ }).click()
  await map.getByRole('button', { name: /^تلخ/ }).click()
  await page.getByRole('list', { name: 'پیشنهادهای نهنگ آبی' }).waitFor()
  await check()
})
