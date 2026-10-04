import { expect, test, type APIRequestContext } from '@playwright/test'
import { adminApi } from './helpers'

/**
 * The café's menu is there all day; a kitchen meal (breakfast here) joins it only in its hours:
 * a navy card on top and its categories first. Out of its hours it is one quiet line, and opening
 * it shows its items to look at, with no + until it is served.
 */
test.describe.configure({ mode: 'serial' })

let api: APIRequestContext
let catId: number
let itemId: number
const TITLE = 'صبحانه‌ی آزمایشی'
const ITEM = 'آیتم صبحانه‌ی آزمایشی'

test.beforeAll(async () => {
  api = await adminApi()
  const cat = await api.post('/api/menu-categories', { data: { title: TITLE, meal: 'breakfast', servedFrom: '08:00', servedTo: '12:00', order: 1, visible: true } })
  expect(cat.ok()).toBeTruthy()
  catId = (await cat.json()).doc.id
  const item = await api.post('/api/menu-items', { data: { title: ITEM, category: catId, price: 100000, status: 'available' } })
  expect(item.ok()).toBeTruthy()
  itemId = (await item.json()).doc.id
})

test.afterAll(async () => {
  if (itemId) await api.delete(`/api/menu-items/${itemId}`)
  if (catId) await api.delete(`/api/menu-categories/${catId}`)
  await api.dispose()
})

test('in its hours: the hero marks it «الان», and its categories come first', async ({ page }) => {
  await page.goto('/menu?at=09:30&hour=morning')
  const day = page.getByRole('list', { name: 'وعده‌های امروز' })
  await expect(day.getByRole('button', { name: /صبحانه/ })).toContainText('الان')
  await expect(day.getByRole('button', { name: /کافه/ })).toContainText('همه روز')
  await expect(page.getByRole('navigation', { name: 'دسته‌های منو' }).getByRole('link', { name: new RegExp(TITLE) })).toBeVisible()
  await expect(page.locator('section[data-meal="breakfast"]').getByText(ITEM)).toBeVisible()
})

test('out of its hours: pressing it on the hero shows it, with no +', async ({ page }) => {
  await page.goto('/menu?at=15:00')
  await expect(page.locator('section[data-meal="breakfast"]')).toHaveCount(0)
  await page.getByRole('list', { name: 'وعده‌های امروز' }).getByRole('button', { name: /صبحانه/ }).click()
  const peek = page.getByRole('region', { name: /صبحانه/ })
  await expect(peek.getByText(ITEM)).toBeVisible()
  await expect(peek.getByRole('button', { name: new RegExp(`افزودن ${ITEM}`) })).toHaveCount(0)
})

test('the bar stays at the top while reading', async ({ page }) => {
  await page.goto('/menu')
  await page.mouse.wheel(0, 2400)
  await expect(page.getByRole('searchbox', { name: 'جستجو در منو' })).toBeInViewport()
  await expect(page.getByRole('navigation', { name: 'دسته‌های منو' })).toBeInViewport()
})

test('moods filter the menu, never to a dead end, and the die rolls among them', async ({ page }) => {
  await page.goto('/menu')
  await page.getByRole('group', { name: 'حال‌وهوا' }).first().getByRole('button', { name: 'خنک' }).click()
  await expect(page.getByRole('status').filter({ hasText: 'مورد خنک' })).toBeVisible()
  await page.getByRole('group', { name: 'حال‌وهوا' }).first().getByRole('button', { name: 'داغ' }).click()
  await expect(page.getByText('این‌ها با هم جور نمی‌شوند')).toBeVisible()
  await page.getByRole('button', { name: /^فقط خنک/ }).click()
  await expect(page.getByRole('status').filter({ hasText: 'مورد خنک' })).toBeVisible()
  await page.getByRole('button', { name: /انتخاب با تاس از میان/ }).first().click()
  const card = page.getByRole('dialog', { name: /^تاس:/ })
  await expect(card).toBeVisible()
  await card.getByRole('button', { name: 'ببینمش' }).click()
  await expect(page).toHaveURL(/\?item=/)
})
