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

test('in its hours: the meal comes first, marked «الان», its categories open under it', async ({ page }) => {
  await page.goto('/menu?at=09:30&hour=morning')
  const nav = page.getByRole('navigation', { name: 'دسته‌های منو' })
  const tab = page.getByRole('group', { name: 'وعده‌ها' }).getByRole('button', { name: /صبحانه/ })
  await expect(tab).toContainText('الان')
  await expect(tab).toHaveAttribute('aria-pressed', 'true')
  await expect(nav.getByRole('link', { name: new RegExp(TITLE) })).toBeVisible()
  await expect(page.locator('section[data-meal="breakfast"]').getByText(ITEM)).toBeVisible()
  await expect(page.locator('[id^="meal-"]').first()).toHaveAttribute('id', 'meal-breakfast')
})

test('one rail for every meal: the café’s categories run on into the meal’s', async ({ page }) => {
  await page.goto('/menu?at=15:00')
  const nav = page.getByRole('navigation', { name: 'دسته‌های منو' })
  const isPhone = (page.viewportSize()?.width ?? 1360) < 1000
  test.skip(!isPhone, 'a desktop lists only the meal in view')
  await expect(nav.getByRole('link', { name: /^چای\s/ })).toBeAttached()
  await expect(nav.getByRole('link', { name: new RegExp(TITLE) })).toBeAttached()
})

test('out of its hours: pressing the meal opens its categories and goes to it, with no +', async ({ page }) => {
  await page.goto('/menu?at=15:00')
  const nav = page.getByRole('navigation', { name: 'دسته‌های منو' })
  await page.getByRole('group', { name: 'وعده‌ها' }).getByRole('button', { name: /صبحانه/ }).click()
  await expect(nav.getByRole('link', { name: new RegExp(TITLE) })).toBeVisible()
  await expect(page.locator('#meal-breakfast')).toBeInViewport()
  const section = page.locator('section[data-meal="breakfast"]')
  await expect(section.getByText(ITEM)).toBeVisible()
  await expect(section.getByRole('button', { name: new RegExp(`افزودن ${ITEM}`) })).toHaveCount(0)
})

test('the bar stays at the top while reading, at the same height', async ({ page }) => {
  await page.goto('/menu')
  const bar = page.locator('[class*="barShell"]')
  const before = (await bar.boundingBox())!.height
  await page.mouse.wheel(0, 2400)
  await page.waitForTimeout(400)
  // nothing under it moves when it sticks: its height never changes
  expect(Math.abs((await bar.boundingBox())!.height - before)).toBeLessThan(2)
  // beside the kitchen's meals on a phone the search is a key; a press opens it
  const key = page.getByRole('button', { name: 'باز کردن جستجو' })
  await page.waitForTimeout(400)
  if (await key.isVisible()) await key.click()
  await expect(page.getByRole('searchbox', { name: 'جستجو در منو' })).toBeInViewport()
  await expect(page.getByRole('navigation', { name: 'دسته‌های منو' })).toBeInViewport()
})

test('moods filter the menu, never to a dead end, and the die rolls among them', async ({ page }) => {
  await page.goto('/menu')
  // on a phone the moods are a panel behind their key beside the meals
  const key = page.getByRole('button', { name: /^حال‌وهوا/ })
  const phone = await key.isVisible()
  if (phone) await key.click()
  const moods = page.getByRole('group', { name: 'حال‌وهوا' }).first()
  await moods.getByRole('button', { name: 'خنک' }).click()
  await expect(page.getByRole('status').filter({ hasText: 'مورد خنک' })).toBeVisible()
  if (phone) await expect(key).toContainText('۱')
  await moods.getByRole('button', { name: 'داغ' }).click()
  await expect(page.getByText('این‌ها با هم جور نمی‌شوند')).toBeVisible()
  if (phone) await page.keyboard.press('Escape')
  await page.getByRole('button', { name: /^فقط خنک/ }).click()
  await expect(page.getByRole('status').filter({ hasText: 'مورد خنک' })).toBeVisible()
  await page.getByRole('button', { name: /انتخاب با تاس از میان/ }).first().click()
  const card = page.getByRole('dialog', { name: /^تاس:/ })
  await expect(card).toBeVisible()
  await card.getByRole('button', { name: 'ببینمش' }).click()
  await expect(page).toHaveURL(/\?item=/)
})

test('the search and the moods speak for the kitchen too: «گیاهی» and «با گوشت» sort its dishes', async ({ page }) => {
  // at night no meal is served: the moods still find its dishes, each saying when it is served
  await page.goto('/menu?at=04:00')
  const nightKey = page.getByRole('button', { name: /^حال‌وهوا/ })
  if (await nightKey.isVisible()) await nightKey.click()
  await page.getByRole('group', { name: 'حال‌وهوا' }).first().getByRole('button', { name: 'گیاهی' }).click()
  await expect(page.getByRole('status').filter({ hasText: 'مورد گیاهی' })).toBeVisible()
  if (await nightKey.isVisible()) await page.keyboard.press('Escape')
  const hummus = page.locator('article[data-slug="hummus"]:visible').first()
  await expect(hummus).toBeVisible()
  await expect(hummus).toContainText(/شام .*از ساعت/)
  await page.goto('/menu?at=20:00')
  await expect(page.getByPlaceholder('دلت چی می‌خواد؟').first()).toBeAttached()
  const key = page.getByRole('button', { name: /^حال‌وهوا/ })
  const phone = await key.isVisible()
  if (phone) await key.click()
  const moods = page.getByRole('group', { name: 'حال‌وهوا' }).first()
  await moods.getByRole('button', { name: 'گیاهی' }).click()
  await expect(page.getByRole('status').filter({ hasText: 'مورد گیاهی' })).toBeVisible()
  if (phone) await page.keyboard.press('Escape')
  // a dish without meat stays, one with meat and every drink go
  await expect(page.locator('article[data-slug="hummus"]:visible').first()).toBeVisible()
  await expect(page.locator('article[data-slug="chicken-steak"]:visible')).toHaveCount(0)
  await expect(page.locator('article[data-slug="latte"]:visible')).toHaveCount(0)
  if (phone) await key.click()
  await moods.getByRole('button', { name: 'گیاهی' }).click()
  await moods.getByRole('button', { name: 'با گوشت' }).click()
  await expect(page.getByRole('status').filter({ hasText: 'مورد با گوشت' })).toBeVisible()
  if (phone) await page.keyboard.press('Escape')
  await expect(page.locator('article[data-slug="chicken-steak"]:visible').first()).toBeVisible()
  await expect(page.locator('article[data-slug="caesar-grill"]:visible').first()).toBeVisible()
})
