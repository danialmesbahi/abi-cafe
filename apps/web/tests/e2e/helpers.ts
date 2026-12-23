import { expect, request, type APIRequestContext, type Page } from '@playwright/test'

export const BASE = process.env.E2E_BASE_URL || 'http://localhost:3000'

/**
 * Blocks and rows rising into view (ui/SiteMotion.tsx) move for a moment, each row a little
 * after the one before; wait until nothing is mid-rise before comparing positions.
 */
export async function settled(page: Page) {
  await expect(page.locator('[data-shown="in"]')).toHaveCount(0)
}

/**
 * The keeper the tests act as: a dedicated test account when the local .env has one
 * (COUNTER_TEST_USER / COUNTER_TEST_PASSWORD, so the café's real manager password is never
 * needed), otherwise the seeded admin (SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD, as in CI).
 */
export const KEEPER = process.env.COUNTER_TEST_USER
  ? { id: process.env.COUNTER_TEST_USER, password: process.env.COUNTER_TEST_PASSWORD ?? '' }
  : { id: process.env.SEED_ADMIN_EMAIL ?? '', password: process.env.SEED_ADMIN_PASSWORD ?? '' }

/** Admin API session as the keeper. */
export async function adminApi(): Promise<APIRequestContext> {
  if (!KEEPER.id || !KEEPER.password) throw new Error('COUNTER_TEST_USER/PASSWORD or SEED_ADMIN_EMAIL/PASSWORD must be set for admin e2e steps')
  const ctx = await request.newContext({ baseURL: BASE, extraHTTPHeaders: { Origin: BASE } })
  const res = await ctx.post('/api/users/login', { data: KEEPER.id.includes('@') ? { email: KEEPER.id, password: KEEPER.password } : { username: KEEPER.id, password: KEEPER.password } })
  if (!res.ok()) throw new Error(`admin login failed: ${res.status()}`)
  // Production cookies require HTTPS; API tests on loopback can use the returned JWT.
  const { token } = await res.json()
  await ctx.dispose()
  return request.newContext({ baseURL: BASE, extraHTTPHeaders: { Origin: BASE, Authorization: `JWT ${token}` } })
}

/** «موتورخانه»: is this guest section switched on here? (The journal starts off until it is opened.) */
export async function isOn(path: string): Promise<boolean> {
  const ctx = await request.newContext({ baseURL: BASE })
  const status = (await ctx.get(path)).status()
  await ctx.dispose()
  return status !== 404
}

/**
 * A guest signs in on the sheet that rises over whatever they pressed (members/gate.ts): the phone
 * number, the code the dev SMS shows on the page, a name. Does nothing where cards are off.
 */
export async function signInOverPage(page: Page, name = 'مهمان آزمون') {
  if (!(await isOn('/me'))) return
  const sheet = page.getByRole('dialog')
  await sheet.getByLabel('شماره موبایل', { exact: true }).fill(`0912${String(Date.now()).slice(-7)}`)
  await page.waitForTimeout(900) // the form's token refuses anything quicker than a person
  await sheet.getByRole('button', { name: 'کد را بفرست' }).click()
  const code = (await sheet.locator('b.num').first().textContent())!.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
  await sheet.getByLabel('کد پیامک').fill(code)
  await sheet.getByLabel('اسم روی کارت').fill(name)
  await sheet.getByRole('button', { name: 'ادامه' }).click()
  await expect(sheet).toHaveCount(0)
}
