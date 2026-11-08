import AxeBuilder from '@axe-core/playwright'
import { expect, request, test, type Page } from '@playwright/test'
import { BASE, KEEPER, isOn } from './helpers'

/**
 * «کارت آبی» end to end: a guest gets a card (the dev SMS shows its code on the page), turns it
 * over for the code that changes every minute; the cashier reads that code in «امتیاز», stamps a
 * bill and can take it back; the guest sees the points. The card is torn up at the end.
 */
test.describe.configure({ mode: 'serial' })

const axe = async (page: Page) => {
  const results = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
  expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([])
}

const latin = (s: string) => s.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))

async function signInStaff(page: Page) {
  await page.goto('/counter/login', { waitUntil: 'networkidle' })
  await page.getByLabel('نام کاربری').fill(KEEPER.id)
  await page.getByLabel('رمز', { exact: true }).fill(KEEPER.password)
  await page.getByRole('button', { name: 'ورود' }).click()
  await expect(page).not.toHaveURL(/\/counter\/login$/, { timeout: 20_000 })
}

async function getCard(page: Page, name: string) {
  const phone = `0912${String(Date.now()).slice(-7)}`
  await page.goto('/me', { waitUntil: 'networkidle' })
  await page.getByLabel('شماره موبایلت').fill(phone)
  await page.waitForTimeout(900) // the form's token refuses anything quicker than a person
  await page.getByRole('button', { name: 'کد را بفرست' }).click()
  const code = latin((await page.locator('b.num').first().textContent())!)
  await page.getByLabel('کد پیامک').fill(code)
  await page.getByLabel('اسمت چیه؟').fill(name)
  await page.getByRole('button', { name: 'مهرش کن' }).click()
  await expect(page.getByRole('button', { name: 'نشان دادن کد کارت' })).toBeVisible()
}

async function readCode(page: Page) {
  await page.getByRole('button', { name: 'نشان دادن کد کارت' }).click()
  const digits = page.locator('[aria-live="polite"][dir="ltr"]')
  await expect(digits).toHaveText(/^[۰-۹]{6}$/, { timeout: 15_000 })
  return latin((await digits.textContent())!)
}

test('a card, its code, a stamp, an undo, and the points on the card', async ({ browser }) => {
  test.skip(!(await isOn('/me')), 'cards are off here')
  test.setTimeout(120_000)
  const baseURL = BASE
  const guestCtx = await browser.newContext({ baseURL })
  const staffCtx = await browser.newContext({ baseURL, viewport: { width: 1360, height: 900 } })
  const guest = await guestCtx.newPage()
  const staff = await staffCtx.newPage()
  const name = `تست ${[...String(Date.now()).slice(-4)].map((d) => 'ابپتجدرزسش'[Number(d)]).join('')}`

  await getCard(guest, name)
  await expect(guest.getByText('موج', { exact: true }).first()).toBeVisible()
  await expect(guest.getByText(/عضو [۰-۹]{3,}/)).toBeVisible()
  await expect(guest.getByText('مهرهای اخیر')).toBeVisible()
  await axe(guest)
  const code = await readCode(guest)
  await axe(guest)

  await signInStaff(staff)
  await staff.goto('/counter/points', { waitUntil: 'networkidle' })
  await axe(staff)
  await staff.getByLabel('کد کارت مهمان').fill('000000')
  await expect(staff.getByRole('alert').first()).toContainText(/کد|کارت/)
  await staff.getByLabel('کد کارت مهمان').fill(code)
  await expect(staff.getByRole('heading', { name })).toBeVisible({ timeout: 15_000 })
  await axe(staff)

  await staff.getByLabel('مبلغ سفارش (تومان)').fill('۳۲۹۰۰۰')
  await expect(staff.getByText('۳۲ امتیاز')).toBeVisible()
  await staff.getByRole('button', { name: 'مهرش کن' }).click()
  await expect(staff.getByRole('status')).toContainText(`۳۲ امتیاز برای ${name}`)
  await expect(staff.getByRole('listitem').filter({ hasText: name }).first()).toContainText('+۳۲')

  // undone from the toast: a new line in the ledger, the receipt stays on the spike, struck through
  await staff.getByRole('button', { name: 'برگردون' }).first().click()
  await expect(staff.getByRole('listitem').filter({ hasText: name }).first()).toContainText('برگشت خورد')

  // a fresh stamp on the same card, with the day's slot given back
  await staff.getByLabel('کد کارت مهمان').fill(code)
  await expect(staff.getByRole('heading', { name })).toBeVisible({ timeout: 15_000 })
  await staff.getByLabel('مبلغ سفارش (تومان)').fill('1,200,000')
  await expect(staff.getByText('۱۲۰ امتیاز')).toBeVisible()
  await staff.getByRole('button', { name: 'مهرش کن' }).click()
  await expect(staff.getByRole('status')).toContainText('کارتش شد «مد»')

  // the guest's card: the new rank, the total, one line (the undone stamp cancels out)
  await guest.reload({ waitUntil: 'networkidle' })
  await expect(guest.getByText('مد', { exact: true }).first()).toBeVisible()
  await expect(guest.getByRole('region', { name: 'امتیاز' })).toContainText('۱۲۰')
  await expect(guest.getByRole('region', { name: 'امتیاز' })).toContainText('۱۸۰ امتیاز تا «توفان»')
  await expect(guest.getByRole('region', { name: 'مهرهای اخیر' }).getByRole('listitem')).toHaveCount(1)

  await guest.getByRole('button', { name: 'پاره کردن کارت' }).click()
  await guest.getByRole('button', { name: 'پاره‌اش کن' }).click()
  await expect(guest.getByLabel('شماره موبایلت')).toBeVisible()
  await guestCtx.close()
  await staffCtx.close()
})

test('the ledger cannot be written around the room', async () => {
  test.skip(!(await isOn('/me')), 'cards are off here')
  const anon = await request.newContext({ baseURL: BASE })
  expect((await anon.get('/api/member-points')).status()).toBe(403)
  expect((await anon.post('/api/member-points', { data: { member: 1, points: 999, reason: 'gift' } })).status()).toBe(403)
  expect((await anon.get('/api/public/members/pass')).status()).toBe(401)
  await anon.dispose()
})
