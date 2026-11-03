import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

// every menu item has its own page for search (/menu/<slug>); ?item= on the menu still opens the sheet
test.describe('an item page', () => {
  test('says what it is, where, and hands over to the menu', async ({ page }) => {
    const res = await page.goto('/menu/karak')
    expect(res?.status()).toBe(200)
    await expect(page).toHaveTitle(/چای کرک.*کافه آبی بوشهر/)
    await expect(page.getByRole('heading', { level: 1, name: 'چای کرک' })).toBeVisible()
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/menu\/karak$/)
    const ld = await page.locator('script[type="application/ld+json"]').allTextContents()
    expect(ld.some((t) => t.includes('"@type":"MenuItem"') && t.includes('/menu/karak'))).toBe(true)
    await expect(page.getByRole('link', { name: 'دیدن در منو و انتخاب' })).toHaveAttribute('href', '/menu?item=karak')
    // its shelf-mates link to their own pages
    await expect(page.locator('a[href^="/menu/"]').first()).toBeVisible()
    const axe = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
    expect(axe.violations.flatMap((v) => v.nodes.map((n) => `${v.id} ${n.target.join(' ')}`))).toEqual([])
  })

  test('an unknown item is a 404', async ({ page }) => {
    expect((await page.goto('/menu/no-such-item'))?.status()).toBe(404)
  })

  test('the sitemap lists the item pages', async ({ request }) => {
    expect(await (await request.get('/sitemap.xml')).text()).toContain('/menu/karak</loc>')
  })
})
