import { expect, test } from '@playwright/test'
import { adminApi } from './helpers'

/**
 * A menu already open on a guest's phone follows the counter without a reload (lib/live.ts,
 * ui/LiveRefresh.tsx): an item marked sold out turns sold out on the open page, its line on the
 * tray is struck and left out of the count, and both come back when it is on again.
 */
test('an open menu and its tray follow a sold-out key at the counter, no reload', async ({ page }) => {
  test.setTimeout(90_000)
  await page.goto('/menu')
  const slug = await page.locator('article[data-slug]:not([data-soldout])').first().getAttribute('data-slug')
  expect(slug).toBeTruthy()
  await page.evaluate((s) => localStorage.setItem('abi.tray.v1', JSON.stringify([{ key: s, slug: s, title: s, price: 1, qty: 2 }])), slug!)
  await page.reload()
  // the tray's key at the foot of the menu (its count sits beside the tray drawing)
  const tray = page.locator('#abi-tray')
  await expect(tray).toContainText('۲')

  const admin = await adminApi()
  const { docs } = await (await admin.get(`/api/menu-items?where[slug][equals]=${encodeURIComponent(slug!)}&limit=1&depth=0`)).json()
  const id = docs[0].id
  const card = page.locator(`article[data-slug="${slug}"]`)
  try {
    expect((await admin.patch(`/api/menu-items/${id}`, { data: { status: 'soldOut' } })).ok()).toBe(true)
    await expect(card).toHaveAttribute('data-soldout', 'true', { timeout: 25_000 })
    await expect(page.locator('li[data-out]')).toHaveCount(1)
    await expect(tray).not.toContainText('۲') // nothing left to count, so no number at all
  } finally {
    await admin.patch(`/api/menu-items/${id}`, { data: { status: 'available' } })
  }
  await expect(card).not.toHaveAttribute('data-soldout', /.*/, { timeout: 25_000 })
  await expect(page.locator('li[data-out]')).toHaveCount(0)
  await expect(tray).toContainText('۲')
  await admin.dispose()
})
