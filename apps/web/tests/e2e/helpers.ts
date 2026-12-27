import AxeBuilder from '@axe-core/playwright'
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
 * An address of its own for one visitor (a documentation address, read through X-Forwarded-For or
 * X-Real-IP whatever TRUSTED_PROXY_HOPS is). The site's limits count by address and live as long as
 * the server, so a long run, a rerun or a retry would otherwise meet a 429 left by other tests' guests.
 */
const newAddress = () => {
  const ip = `198.51.${100 + Math.floor(Math.random() * 14)}.${1 + Math.floor(Math.random() * 254)}`
  return { 'X-Forwarded-For': ip, 'X-Real-IP': ip }
}

/**
 * `test.use(ownVisitor)`: each test is a visitor of its own, in every context it opens. Not for a page
 * that talks to the game server: another origin, and its CORS refuses the extra headers.
 */
export const ownVisitor = {
  extraHTTPHeaders: async ({}, use: (headers: Record<string, string>) => Promise<void>) => use(newAddress()),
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

/** «موتورخانه»: is this guest section switched on here? */
export async function isOn(path: string): Promise<boolean> {
  const ctx = await request.newContext({ baseURL: BASE })
  const status = (await ctx.get(path)).status()
  await ctx.dispose()
  return status !== 404
}

/** No serious accessibility problem on what is showing now. */
export const axe = async (page: Page) => {
  await page.waitForTimeout(700) // the page's own fade-in, read halfway, is not a contrast problem
  const results = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
  expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([])
}

export const latin = (s: string) => s.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
export const newMobile = () => `0912${String(Math.floor(Math.random() * 1e7)).padStart(7, '0')}`

/** Behind the counter as the keeper. */
export async function signInStaff(page: Page) {
  await page.goto('/counter/login', { waitUntil: 'networkidle' })
  await page.getByLabel('نام کاربری').fill(KEEPER.id)
  await page.getByLabel('رمز', { exact: true }).fill(KEEPER.password)
  await page.getByRole('button', { name: 'ورود' }).click()
  await expect(page).not.toHaveURL(/\/counter\/login$/, { timeout: 20_000 })
}

/** A new card, the way a guest makes one (the dev SMS shows its code on the page); returns the phone number. */
export async function getCard(page: Page, name: string) {
  const phone = newMobile()
  await page.goto('/me', { waitUntil: 'networkidle' })
  await axe(page)
  await page.getByLabel('شماره موبایل', { exact: true }).fill(phone)
  await page.waitForTimeout(900) // the form's token refuses anything quicker than a person
  await page.getByRole('button', { name: 'کد را بفرست' }).click()
  const code = latin((await page.locator('b.num').first().textContent())!)
  await axe(page)
  await page.getByLabel('کد پیامک').fill(code)
  await expect(page.getByLabel('اسم روی کارت')).toBeVisible()
  await axe(page)
  await page.getByLabel('اسم روی کارت').fill(name)
  await page.getByRole('button', { name: 'کارتم را بساز' }).click()
  await expect(page.getByRole('button', { name: 'نشان دادن کد به صندوق' })).toBeVisible()
  return phone
}

/** The card's eight digits, as the guest shows them at the till. */
export async function readCode(page: Page) {
  // one press, right under the card
  await page.getByRole('button', { name: 'نشان دادن کد به صندوق' }).click()
  const digits = page.locator('[data-pass-code]').first()
  await expect(digits).toHaveAttribute('data-pass-code', /^\d{8}$/, { timeout: 15_000 })
  const code = (await digits.getAttribute('data-pass-code'))!
  await page.getByRole('button', { name: 'بستن' }).click()
  return code
}

/**
 * Give this browser a guest's card without walking the form (guest-gate.spec.ts walks it): what a
 * guest does on the site asks for one first. Without a `name` it stops where a guest who left after
 * the code did. Nothing to do where the cards are switched off.
 */
export async function guestCard(ctx: { request: APIRequestContext }, name: string | null) {
  const api = ctx.request
  const headers = { Origin: BASE, ...newAddress() }
  const post = (url: string, data: unknown) => api.post(url, { data, headers })
  const phone = newMobile()
  const { token } = await (await api.get('/api/public/token?for=member')).json()
  await new Promise((r) => setTimeout(r, 900)) // the form's token refuses anything quicker than a person
  const sent = await post('/api/public/members/code', { phone, token })
  if (sent.status() === 404) return
  const { devCode } = await sent.json()
  expect((await post('/api/public/members/verify', { phone, code: latin(devCode) })).ok()).toBeTruthy()
  if (!name) return
  const saved = await api.post('/api/public/members/me', { multipart: { meta: JSON.stringify({ name, avatar: 'humpback' }) }, headers })
  expect(saved.ok(), await saved.text()).toBeTruthy()
}

/** The quick sign-in sheet over a page, filled as a new guest would; the sheet goes at the end. */
export async function signInOnSheet(page: Page, name: string) {
  const sheet = page.getByRole('dialog').filter({ has: page.getByLabel('شماره موبایل', { exact: true }) })
  await sheet.getByLabel('شماره موبایل', { exact: true }).fill(newMobile())
  await sheet.getByRole('button', { name: 'کد را بفرست' }).click()
  const step = page.getByRole('dialog', { name: 'کد را بزن' })
  await step.getByLabel('کد پیامک').fill(latin((await step.locator('b.num').first().textContent())!))
  const naming = page.getByRole('dialog', { name: 'اسمت چیه؟' })
  await naming.getByLabel('اسم روی کارت').fill(name)
  await naming.getByRole('button', { name: 'ادامه' }).click()
  await expect(naming).toBeHidden()
}
