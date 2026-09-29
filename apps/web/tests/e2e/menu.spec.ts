import { expect, test } from '@playwright/test'

test.describe('QR → menu', () => {
  test('QR short link renders the menu immediately and cleans the URL', async ({ page }) => {
    const res = await page.goto('/m/t9')
    expect(res?.status()).toBe(200) // rendered directly: no redirect hop
    await expect(page.getByRole('heading', { level: 1, name: 'منو' })).toBeVisible()
    await expect(page).toHaveURL(/\/menu$/)
    // The very first category and its items are already in the HTML.
    await expect(page.getByRole('heading', { level: 2 }).first()).toBeVisible()
    await expect(page.getByRole('navigation', { name: 'دسته‌های منو' })).toBeVisible()
  })

  test('category rail jumps to a section and marks it current', async ({ page }) => {
    await page.goto('/menu')
    const rail = page.getByRole('navigation', { name: 'دسته‌های منو' })
    const tea = rail.getByRole('link', { name: /چای/ }).first()
    await tea.click()
    await expect(tea).toHaveAttribute('aria-current', 'true')
    await expect(page.locator('#cat-tea')).toBeInViewport({ ratio: 0.1 })
  })

  test('item card: open, deep link, back closes, focus returns', async ({ page }) => {
    await page.goto('/menu')
    const row = page.locator('button[data-slug="latte"]')
    await row.click()
    const dialog = page.getByRole('dialog', { name: 'لته کلاسیک' })
    await expect(dialog).toBeVisible()
    await expect(page).toHaveURL(/\?item=latte/)
    await page.goBack()
    await expect(dialog).toBeHidden()
    await expect(row).toBeFocused()

    await page.goto('/menu?item=karak')
    await expect(page.getByRole('dialog', { name: 'چای کرک' })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toBeHidden()
  })

  test('Persian-aware search finds items across spelling variants and handles no results', async ({ page }) => {
    await page.goto('/menu')
    await page.getByRole('button', { name: 'جستجو' }).click()
    const box = page.getByRole('searchbox', { name: 'جستجو در منو' })
    await box.fill('لته') // matches لته, آیس لته
    await expect(page.locator('#menu-search button[data-slug="latte"]')).toBeVisible()
    await expect(page.locator('#menu-search button[data-slug="iced-latte"]')).toBeVisible()
    await box.fill('چاي') // Arabic yeh must still match «چای»
    await expect(page.locator('#menu-search button[data-slug="black-tea"]')).toBeVisible()
    await box.fill('پیتزا')
    await expect(page.getByText('در منو نیست')).toBeVisible()
  })

  test('surprise me opens a real item', async ({ page }) => {
    await page.goto('/menu')
    await page.getByRole('button', { name: 'نمی‌دونم چی بخورم' }).click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await expect(page).toHaveURL(/\?item=/)
  })
})
