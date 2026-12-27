import { expect, test, type Locator, type Page } from '@playwright/test'
import { adminApi, BASE, KEEPER, ownVisitor, signInOnSheet } from './helpers'

/** «صدا زدن»: a guest calls from a table's QR, the counter hears it and answers. */

async function signIn(page: Page) {
  await page.goto('/counter/login', { waitUntil: 'networkidle' })
  await page.getByLabel('نام کاربری').fill(KEEPER.id)
  await page.getByLabel('رمز', { exact: true }).fill(KEEPER.password)
  await page.getByRole('button', { name: 'ورود' }).click()
  await expect(page).not.toHaveURL(/\/counter\/login$/, { timeout: 15_000 })
}

/** The room's key, pressed until the page has come alive under the finger. */
async function openDuties(page: Page, sheet: Locator) {
  await expect(async () => {
    await page.getByRole('button', { name: 'زنگ میزها: کی جواب می‌دهد؟' }).click({ timeout: 3000 })
    await expect(sheet).toBeVisible({ timeout: 1500 })
  }).toPass({ timeout: 30_000 })
}

test.describe.configure({ mode: 'serial' })
test.use(ownVisitor)
test.skip(({ browserName }) => browserName !== 'chromium', 'one browser is enough')

/** What the test puts the keeper on duty for. */
const DUTIES = ['حساب می‌خوام', 'کار خیلی فوری']

// leave the keeper off duty, also after a failure: a counter page on duty holds a request open,
// and the other counter tests wait for a quiet network
test.afterAll(async ({ browser }) => {
  const ctx = await browser.newContext({ baseURL: BASE })
  const staff = await ctx.newPage()
  await signIn(staff)
  await staff.goto('/counter/tables', { waitUntil: 'domcontentloaded' })
  await openDuties(staff, staff.getByRole('group', { name: DUTIES[0] }))
  const api = await adminApi()
  const myName = (await (await api.get('/api/users/me')).json()).user.name as string
  await api.dispose()
  for (const name of DUTIES) {
    const mine = staff.getByRole('group', { name }).getByRole('button', { name: myName, exact: true })
    if ((await mine.getAttribute('aria-pressed')) === 'true') await mine.click()
    await expect(mine).toHaveAttribute('aria-pressed', 'false')
  }
  await staff.waitForTimeout(1500) // the keys answer at once; let the server catch up before the page closes
  await ctx.close()
})

test('a call rings at the counter, and «دارم میام» reaches the guest', async ({ browser }) => {
  test.setTimeout(150_000)
  const api = await adminApi()
  const code = `calltest${Date.now().toString(36)}`
  const made = await api.post('/api/cafe-tables', { data: { name: `میز تست ${code.slice(-4)}`, code, status: 'active' } })
  expect(made.ok()).toBeTruthy()
  const tableId = (await made.json()).doc.id as number

  const staffCtx = await browser.newContext({ baseURL: BASE })
  const staff = await staffCtx.newPage()
  await signIn(staff)
  await staff.goto('/counter/tables', { waitUntil: 'domcontentloaded' })
  await expect(staff.getByRole('button', { name: 'زنگ میزها: کی جواب می‌دهد؟' })).toBeVisible({ timeout: 30_000 })

  // the keeper answers «حساب»
  const bill = staff.getByRole('group', { name: 'حساب می‌خوام' })
  await openDuties(staff, bill)
  const myName = (await (await api.get('/api/users/me')).json()).user.name as string
  const me = bill.getByRole('button', { name: myName, exact: true })
  await me.scrollIntoViewIfNeeded()
  if ((await me.getAttribute('aria-pressed')) !== 'true') await me.click()
  await expect(me).toHaveAttribute('aria-pressed', 'true')
  const chosen = await me.innerText()
  const urgentDuty = staff.getByRole('group', { name: 'کار خیلی فوری' }).getByRole('button', { name: myName, exact: true })
  if ((await urgentDuty.getAttribute('aria-pressed')) !== 'true') await urgentDuty.click()
  await expect(urgentDuty).toHaveAttribute('aria-pressed', 'true')
  await staff.waitForTimeout(1500) // the keys answer at once; let the server keep them before the page moves on
  // a device learns it is on duty on its next look; loading the page again is that look
  await staff.goto('/counter/today', { waitUntil: 'domcontentloaded' })
  await staff.waitForResponse((r) => r.url().includes('/api/counter/calls'), { timeout: 30_000 })

  const guestCtx = await browser.newContext({ baseURL: BASE, viewport: { width: 390, height: 780 }, hasTouch: true })
  const guest = await guestCtx.newPage()
  await guest.goto(`/m/${code}`, { waitUntil: 'domcontentloaded' })
  const bell = guest.getByRole('button', { name: /صدا زدن گارسون/ })
  const sheet = guest.locator('dialog[open]')
  await expect(bell).toBeVisible({ timeout: 30_000 })
  await bell.click()
  // an urgent call rings for anyone at the table; every other reason asks who is calling, then rings by itself
  await guest.getByRole('button', { name: 'کار خیلی فوری' }).click()
  const stranger = staff.locator('[data-urgent]')
  await expect(stranger).toContainText('کار خیلی فوری داره', { timeout: 25_000 })
  await stranger.getByRole('button', { name: 'دارم میام' }).click()
  await guest.getByRole('button', { name: 'اومد', exact: true }).click({ timeout: 25_000 })
  await expect(guest.getByRole('button', { name: 'کار خیلی فوری' })).toBeEnabled({ timeout: 25_000 })
  await guest.getByRole('button', { name: 'حساب می‌خوام' }).click()
  await signInOnSheet(guest, 'سارا')
  await expect(sheet.getByText('داره زنگ می‌خوره')).toBeVisible()

  // the counter, on any page
  const alert = staff.locator('[data-call]').filter({ hasText: code.slice(-4) })
  await expect(alert).toBeVisible({ timeout: 25_000 })
  await expect(alert).toContainText('حساب می‌خواد')
  await expect(alert).toContainText('سارا')
  await alert.getByRole('button', { name: 'دارم میام' }).click()
  await expect(alert).toBeHidden({ timeout: 10_000 })

  await expect(sheet.getByText(`${chosen.trim().split(/\s+/)[0]} داره میاد`)).toBeVisible({ timeout: 25_000 })

  // while someone is on the way the reason rests; «اومد» ends it and frees the key at once
  await expect(guest.getByRole('button', { name: 'حساب می‌خوام' })).toBeHidden()
  await guest.getByRole('button', { name: 'اومد', exact: true }).click()
  const billKey = guest.getByRole('button', { name: 'حساب می‌خوام' })
  await expect(billKey).toBeEnabled({ timeout: 10_000 })
  await billKey.click()
  await expect(sheet.getByText('داره زنگ می‌خوره')).toBeVisible()
  await expect(alert).toBeVisible({ timeout: 25_000 })

  // still ringing and nobody took it: after 20 seconds the guest can ring again
  const again = guest.getByRole('button', { name: /دوباره زنگ بزن/ })
  await expect(again).toBeDisabled()
  await expect(again).toBeEnabled({ timeout: 25_000 })
  await again.click()
  await expect(again).toBeDisabled()
  await expect(sheet.getByText('داره زنگ می‌خوره')).toBeVisible()
  await expect(alert).toBeVisible({ timeout: 25_000 })

  // very urgent: the alert stands apart until someone takes it
  await guest.getByRole('button', { name: 'کار خیلی فوری' }).click()
  const urgent = staff.locator('[data-urgent]')
  await expect(urgent).toContainText('کار خیلی فوری داره', { timeout: 25_000 })
  await urgent.getByRole('button', { name: 'دارم میام' }).click()
  await expect(urgent).toBeHidden({ timeout: 10_000 })
  await expect(guest.getByRole('button', { name: 'اومد', exact: true })).toBeVisible({ timeout: 25_000 })

  // a reason nobody answers: the guest is told at once
  await guest.getByRole('button', { name: 'یه کاری داشتم' }).click()
  await expect(sheet.getByText('زنگ به پیشخوان نرسید')).toBeVisible({ timeout: 25_000 })
  await expect(guest.getByRole('button', { name: /دوباره زنگ بزن/ }).first()).toBeVisible()

  await alert.getByRole('button', { name: 'دارم میام' }).click()
  await expect(alert).toBeHidden({ timeout: 10_000 })

  await guestCtx.close()
  await staffCtx.close()
  await api.patch(`/api/cafe-tables/${tableId}`, { data: { status: 'blocked' } })
  await api.dispose()
})

test('at a table the waiter joins the dock as a round key, and no key touches another', async ({ browser }) => {
  const api = await adminApi()
  const code = `docktest${Date.now().toString(36)}`
  const made = await api.post('/api/cafe-tables', { data: { name: `میز تست ${code.slice(-4)}`, code, status: 'active' } })
  const tableId = (await made.json()).doc.id as number
  for (const width of [320, 390]) {
    const ctx = await browser.newContext({ baseURL: BASE, viewport: { width, height: 844 }, isMobile: true, hasTouch: true })
    const page = await ctx.newPage()
    await page.goto(`/m/${code}`, { waitUntil: 'domcontentloaded' })
    const bell = page.getByRole('button', { name: /صدا زدن گارسون/ })
    await expect(bell).toBeVisible({ timeout: 30_000 })
    await page.locator('article[data-slug]').getByRole('button', { name: /^افزودن .* به سینی$/ }).first().click()
    await page.evaluate(() => scrollTo(0, innerHeight * 2.5))
    const top = page.getByRole('button', { name: 'برگشت به بالای صفحه' })
    await expect(top).toHaveCSS('transform', 'none')
    const boxes = await page.locator('[role="toolbar"][aria-label="ابزار منو"] > button, #abi-tray > button, [data-table-key] > button').evaluateAll((els) =>
      els.filter((e) => (e as HTMLElement).offsetWidth).map((e) => e.getBoundingClientRect()).map((r) => [r.left, r.right, r.width, r.height]),
    )
    expect(boxes.length).toBe(4)
    const t = (await top.boundingBox())!
    const sorted = boxes.sort((a, b) => a[0]! - b[0]!)
    sorted.forEach(([left, right, w, h], i) => {
      expect(Math.abs(w! - h!)).toBeLessThan(1) // all round, the tray too
      expect(w!).toBeGreaterThanOrEqual(44) // still a thumb's key
      expect(right!).toBeLessThan(t.x)
      expect(left!).toBeGreaterThan(width - t.x)
      if (i) expect(left!).toBeGreaterThanOrEqual(sorted[i - 1]![1]!)
    })
    await ctx.close()
  }
  await api.patch(`/api/cafe-tables/${tableId}`, { data: { status: 'blocked' } })
  await api.dispose()
})
