import { expect, request, test, type Page } from '@playwright/test'
import { adminApi, BASE } from './helpers'

/**
 * «پشت پیشخوان»: the door, the key board and the keys enforced on the server.
 * Runs as the seeded manager (SEED_ADMIN_EMAIL/PASSWORD) and creates throwaway staff.
 */
const ADMIN = { id: process.env.SEED_ADMIN_EMAIL ?? '', password: process.env.SEED_ADMIN_PASSWORD ?? '' }

async function signIn(page: Page, id: string, password: string, { expectOpen = true } = {}) {
  await page.goto('/counter/login', { waitUntil: 'networkidle' }) // dev compiles a page on first visit
  await page.getByLabel('نام کاربری').fill(id)
  await page.getByLabel('رمز', { exact: true }).fill(password)
  await page.getByRole('button', { name: 'بچرخان' }).click()
  // the door opens (light, then «امروز») or the tag shakes with a reason
  if (expectOpen) await expect(page).not.toHaveURL(/\/counter\/login$/, { timeout: 15_000 })
  else await expect(page.locator('#door-error')).toBeVisible()
}

async function signOut(page: Page) {
  // through the app's own «من» tab, as a person would (no full-page navigation racing a refresh)
  await page.getByRole('navigation', { name: 'پشت پیشخوان' }).getByRole('link', { name: 'من' }).click()
  await expect(page).toHaveURL(/\/counter\/me/)
  await page.getByRole('button', { name: 'خروج از این دستگاه' }).click()
  await expect(page).toHaveURL(/\/counter\/login$/)
}

test.describe.configure({ mode: 'serial' })

const TEST_NAME = 'سارای آزمایشی'
test.beforeAll(async () => {
  // leftovers from an interrupted run
  const admin = await adminApi()
  const old = (await (await admin.get(`/api/users?where[name][equals]=${encodeURIComponent(TEST_NAME)}&depth=0&limit=50`)).json()).docs as { id: number }[]
  for (const u of old) await admin.delete(`/api/users/${u.id}`)
})

test('the door: a wrong key shakes, the right key opens «امروز»', async ({ page }) => {
  await page.goto('/counter')
  await expect(page).toHaveURL(/\/counter\/login$/) // not signed in → the door

  await signIn(page, ADMIN.id, 'not-the-password', { expectOpen: false })
  await expect(page.locator('#door-error')).toContainText('این کلید در را باز نکرد')

  await signIn(page, ADMIN.id, ADMIN.password)
  await expect(page).toHaveURL(/\/counter$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('بخیر')
  await expect(page.getByRole('link', { name: /تابلوی کلیدها/ })).toBeVisible()
})

test('a new barista: one-time key, own password, only their own doors, server-enforced keys', async ({ page }) => {
  const username = `t${Date.now().toString(36)}`

  // the manager makes a key
  await signIn(page, ADMIN.id, ADMIN.password)
  await page.goto('/counter/keys')
  await page.getByRole('button', { name: 'کلید تازه برای یک نفر جدید' }).click()
  const sheet = page.getByRole('dialog', { name: 'کلید تازه' })
  await sheet.getByLabel('نام', { exact: true }).fill(TEST_NAME)
  await sheet.getByLabel('نام کاربری (انگلیسی)').fill(username)
  await sheet.getByRole('button', { name: 'باریستا' }).click()
  await sheet.getByRole('button', { name: 'کلید را بساز' }).click()
  const ticket = page.getByRole('dialog', { name: 'کلید آماده است' })
  const temp = (await ticket.locator('span[dir="ltr"] + span').innerText()).trim()
  expect(temp).toMatch(/^[a-z2-9]{4}-[a-z2-9]{4}-[a-z2-9]{4}$/)
  await ticket.getByRole('button', { name: 'روی تابلو آویزانش کن' }).click()
  await expect(page.getByRole('button', { name: /سارای آزمایشی/ })).toBeVisible()
  await signOut(page)

  // the barista's first visit: forced to make their own password
  await signIn(page, username, temp)
  await expect(page).toHaveURL(/\/counter\/me\?first=1$/)
  await page.goto('/counter') // cannot skip it
  await expect(page).toHaveURL(/\/counter\/me\?first=1$/)
  await page.getByLabel('رمز تازه').fill('a-new-secret-1')
  await page.getByLabel('دوباره').fill('a-new-secret-1')
  await page.getByRole('button', { name: 'بساز و برو تو' }).click()
  await expect(page).toHaveURL(/\/counter$/)

  // only the doors their keys open
  await expect(page.getByText('امروز پشت پیشخوان')).toBeVisible()
  await expect(page.getByRole('link', { name: /تابلوی کلیدها/ })).toHaveCount(0)
  await expect(page.getByRole('navigation', { name: 'پشت پیشخوان' }).getByRole('link', { name: 'کلیدها' })).toHaveCount(0)
  await page.goto('/counter/keys')
  await expect(page).toHaveURL(/\/counter$/)

  // the server enforces keys, whatever the UI shows: a barista cannot rename an item or change a price
  const staff = await request.newContext({ baseURL: BASE, extraHTTPHeaders: { Origin: BASE } })
  const login = await staff.post('/api/users/login', { data: { username, password: 'a-new-secret-1' } })
  expect(login.ok()).toBeTruthy()
  const { token } = await login.json()
  const asBarista = await request.newContext({ baseURL: BASE, extraHTTPHeaders: { Origin: BASE, Authorization: `JWT ${token}` } })
  const admin = await adminApi()
  const item = (await (await admin.get('/api/menu-items?where[slug][equals]=latte&depth=0')).json()).docs[0]
  await asBarista.patch(`/api/menu-items/${item.id}`, { data: { title: 'نام دستکاری‌شده', price: 1 } })
  const after = (await (await admin.get(`/api/menu-items/${item.id}?depth=0`)).json()) as { title: string; price: number }
  expect(after.title).toBe(item.title)
  expect(after.price).toBe(item.price)
  // … but «امروز» lets them mark it sold out (and back)
  expect((await asBarista.patch(`/api/menu-items/${item.id}`, { data: { status: 'soldOut' } })).ok()).toBeTruthy()
  expect((await asBarista.patch(`/api/menu-items/${item.id}`, { data: { status: item.status } })).ok()).toBeTruthy()
  // … and cannot read the people on the board's keys to give themselves more
  const me = (await (await asBarista.get('/api/users/me')).json()).user
  await asBarista.patch(`/api/users/${me.id}`, { data: { keys: ['staff', 'prices'] } })
  const still = (await (await admin.get(`/api/users/${me.id}?depth=0`)).json()) as { keys: string[] }
  expect(still.keys).toEqual(['today'])
  await signOut(page)

  // the manager takes the tag off the board: that key no longer opens the door
  await signIn(page, ADMIN.id, ADMIN.password)
  await page.goto('/counter/keys')
  await page.getByRole('button', { name: /سارای آزمایشی/ }).click()
  const ring = page.getByRole('dialog', { name: /دسته‌کلید سارای آزمایشی/ })
  await ring.getByRole('switch', { name: /قیمت‌ها/ }).click()
  await expect(page.getByRole('status')).toContainText('آویزان شد')
  await expect(ring.getByRole('switch', { name: /قیمت‌ها/ })).toHaveAttribute('aria-checked', 'true')
  await ring.getByRole('button', { name: 'برداشتن از تابلو' }).click()
  await ring.getByRole('button', { name: 'مطمئنم، برچسب را بردار' }).click()
  await expect(page.getByText(/از تابلو برداشته شد/)).toBeVisible()
  await signOut(page)

  await signIn(page, username, 'a-new-secret-1', { expectOpen: false })
  await expect(page.locator('#door-error')).toContainText('این کلید دیگر باز نمی‌کند')

  // tidy up
  await admin.delete(`/api/users/${me.id}`)
})

test('the keeper cannot lock themselves out', async ({ page }) => {
  await signIn(page, ADMIN.id, ADMIN.password)
  await page.goto('/counter/keys')
  await page.getByRole('button', { name: /خودت/ }).click()
  const ring = page.getByRole('dialog', { name: /دسته‌کلید/ })
  await expect(ring.getByRole('switch', { name: /کارکنان/ })).toBeDisabled()
  await expect(ring.getByRole('button', { name: 'برداشتن از تابلو' })).toHaveCount(0)

  const admin = await adminApi()
  const me = (await (await admin.get('/api/users/me')).json()).user
  const res = await admin.patch(`/api/users/${me.id}`, { data: { keys: ['today'] } })
  expect(res.status()).toBe(400)
})

test('a11y: «امروز», the key board with an open ring, and «من» have no serious or critical axe violations', async ({ page }) => {
  const { default: AxeBuilder } = await import('@axe-core/playwright')
  const check = async () => {
    const r = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
    const bad = r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
    expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([])
  }
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await signIn(page, ADMIN.id, ADMIN.password)
  await check()
  await page.goto('/counter/keys')
  await page.getByRole('button', { name: /خودت/ }).click()
  await page.getByRole('dialog', { name: /دسته‌کلید/ }).waitFor()
  await check()
  await page.keyboard.press('Escape')
  await page.goto('/counter/me')
  await check()
})
