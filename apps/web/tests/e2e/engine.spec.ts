import { expect, request, test, type Page } from '@playwright/test'
import { base32, totpAt } from '../../src/modules/engine/totp'
import { BASE, KEEPER } from './helpers'

/**
 * «موتورخانه»: the developer's panel. It does not exist for guests or for staff who are not its
 * owner; the owner opens it with the second code; a switch reaches the site at once.
 * The owner steps need the panel set up for the test account (ENGINE_OWNER = the keeper,
 * ENGINE_TOTP_SECRET in this process's env too); without that they are skipped.
 */
test.describe.configure({ mode: 'serial' })

const SECRET = process.env.ENGINE_TOTP_SECRET
const OWNED = Boolean(SECRET && process.env.ENGINE_OWNER && process.env.ENGINE_OWNER.toLowerCase() === KEEPER.id.toLowerCase())

async function signIn(page: Page) {
  await page.goto('/counter/login', { waitUntil: 'networkidle' })
  await page.getByLabel('نام کاربری').fill(KEEPER.id)
  await page.getByLabel('رمز', { exact: true }).fill(KEEPER.password)
  await page.getByRole('button', { name: 'ورود' }).click()
  await expect(page).not.toHaveURL(/\/counter\/login$/, { timeout: 20_000 })
}

const fresh = () => request.newContext({ baseURL: BASE })

test('the panel is not there for anyone who is not signed in', async () => {
  const guest = await fresh()
  expect((await guest.get('/counter/engine', { maxRedirects: 0 })).status()).toBe(404)
  await guest.dispose()
})

test('a section switched off is gone: no page, no link, no sitemap entry', async () => {
  const guest = await fresh()
  const journal = await guest.get('/journal')
  test.skip(journal.status() !== 404, 'the journal is switched on here')
  expect(journal.status()).toBe(404)
  const home = await (await guest.get('/')).text()
  expect(home).not.toMatch(/href="\/journal/)
  expect(await (await guest.get('/sitemap.xml')).text()).not.toContain('/journal')
  await guest.dispose()
})

test('the owner opens the panel with the second code and a switch reaches guests at once', async ({ page }) => {
  test.skip(!OWNED, 'the panel is not set up for the test account')
  test.setTimeout(90_000)
  await signIn(page)
  await page.goto('/counter/engine', { waitUntil: 'networkidle' })
  // a wrong code first: refused, and written in the log
  await page.getByLabel('کد شش‌رقمی برنامه‌ی Authenticator').fill('000000')
  await page.getByRole('button', { name: 'باز کن' }).click()
  await expect(page.locator('#engine-error')).toContainText(/کد درست نبود|قفل/)
  // the right one (a fresh step, since a code is good once)
  const step = Math.floor(Date.now() / 30_000)
  await page.getByLabel('کد شش‌رقمی برنامه‌ی Authenticator').fill(totpAt(base32(SECRET!), step))
  await page.getByRole('button', { name: 'باز کن' }).click()
  await expect(page.getByRole('heading', { name: 'دفتر موتورخانه' })).toBeVisible({ timeout: 20_000 })
  // the lookout's deck: who is aboard, the guest's path, speed, errors, closed doors, health
  await expect(page.getByRole('heading', { name: 'دیدبانی' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'سلامت موتور' })).toBeVisible()

  // voices under repair for guests: the page answers 503 with the door sign, its API refuses
  const voices = page.getByRole('article').filter({ has: page.getByRole('heading', { name: 'صداها' }) })
  const guestLever = voices.getByRole('group', { name: 'مهمان‌ها' })
  if (!(await guestLever.getByRole('radio', { name: 'روشن' }).isChecked())) {
    await guestLever.getByRole('radio', { name: 'روشن' }).check() // left over from an earlier run
    await expect(page.getByRole('status').filter({ hasText: '«صداها»' })).toBeVisible()
  }
  await guestLever.getByRole('radio', { name: 'در دست تعمیر' }).check()
  await expect(page.getByRole('status').filter({ hasText: '«صداها»' })).toContainText('«صداها» برای مهمان‌ها: در دست تعمیر')
  const guest = await fresh()
  const res = await guest.get('/voices')
  expect(res.status()).toBe(503)
  expect(await res.text()).toContain('در دست تعمیر')
  expect((await guest.post('/api/public/voices', { multipart: {} })).status()).toBe(503)

  // undo puts it back
  await page.getByRole('button', { name: 'برگردون' }).click()
  await expect(page.getByRole('status').filter({ hasText: '«صداها»' })).toContainText('برگشت')
  await expect.poll(async () => (await guest.get('/voices')).status()).toBe(200)
  await guest.dispose()

  // every pull is in the log
  await page.reload({ waitUntil: 'networkidle' })
  await expect(page.getByRole('region', { name: 'دفتر موتورخانه' }).locator('li').first()).toContainText('کلید')

  // and locking sends you out
  await page.getByRole('button', { name: 'قفل کن و برو' }).click()
  await expect(page).toHaveURL(/\/counter$/)
  await page.goto('/counter/engine')
  await expect(page.getByLabel('کد شش‌رقمی برنامه‌ی Authenticator')).toBeVisible()
})
