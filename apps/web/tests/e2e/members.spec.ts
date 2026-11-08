import AxeBuilder from '@axe-core/playwright'
import { expect, request, test, type Page } from '@playwright/test'
import { BASE, KEEPER, isOn } from './helpers'

/**
 * «کارت من» end to end: a guest gets a card (the dev SMS shows its code on the page), reads the
 * code that changes every minute; the cashier stamps a bill in «امتیاز» and can take it back; the
 * guest walks every tab of the profile, changes settings, asks for a printed card and deletes it all.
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
  await axe(page)
  await page.getByLabel('شماره موبایلت').fill(phone)
  await page.waitForTimeout(900) // the form's token refuses anything quicker than a person
  await page.getByRole('button', { name: 'کد را بفرست' }).click()
  const code = latin((await page.locator('b.num').first().textContent())!)
  await axe(page)
  await page.getByLabel('کد پیامک').fill(code)
  await expect(page.getByLabel('اسم روی کارت')).toBeVisible()
  await axe(page)
  await page.getByLabel('اسم روی کارت').fill(name)
  await page.getByRole('button', { name: 'کارتم را بساز' }).click()
  await expect(page.getByRole('button', { name: 'نشان دادن کد کارت' })).toBeVisible()
}

async function readCode(page: Page) {
  await page.getByRole('button', { name: 'نشان دادن کد کارت' }).click()
  const digits = page.locator('[aria-live="polite"][dir="ltr"]')
  await expect(digits).toHaveText(/^[۰-۹]{6}$/, { timeout: 15_000 })
  return latin((await digits.textContent())!)
}

const tab = (page: Page, name: string) => page.getByRole('tab', { name, exact: true })

test('the whole profile: card, code, stamp, undo, every tab, settings, print request, delete', async ({ browser }) => {
  test.skip(!(await isOn('/me')), 'cards are off here')
  test.setTimeout(180_000)
  const guestCtx = await browser.newContext({ baseURL: BASE })
  const staffCtx = await browser.newContext({ baseURL: BASE, viewport: { width: 1360, height: 900 } })
  const guest = await guestCtx.newPage()
  const staff = await staffCtx.newPage()
  const name = `تست ${[...String(Date.now()).slice(-4)].map((d) => 'ابپتجدرزسش'[Number(d)]).join('')}`

  await getCard(guest, name)
  await expect(guest.getByRole('heading', { level: 1, name })).toBeVisible()
  await expect(guest.getByText(/عضو [۰-۹]{3,}/).first()).toBeVisible()
  await expect(tab(guest, 'کارت')).toHaveAttribute('aria-selected', 'true')
  await axe(guest)
  const code = await readCode(guest)
  await axe(guest)
  await guest.getByRole('button', { name: 'کارت چاپی می‌خواهم' }).click()
  await expect(guest.getByRole('button', { name: 'درخواستت رسید' })).toBeDisabled()

  await signInStaff(staff)
  await staff.goto('/counter/points', { waitUntil: 'networkidle' })
  await axe(staff)
  await staff.getByLabel('کد کارت مهمان').fill('000000')
  await expect(staff.getByRole('alert').first()).toContainText(/کد|کارت/)
  await staff.getByLabel('کد کارت مهمان').fill(code)
  await expect(staff.getByRole('heading', { name })).toBeVisible({ timeout: 15_000 })
  await axe(staff)
  await staff.getByLabel('مبلغ سفارش (تومان)').fill('۳۲۹۰۰۰')
  await expect(staff.locator('#points-earned')).toHaveText('۳۲ امتیاز')
  await staff.getByRole('button', { name: 'مهرش کن' }).click()
  await expect(staff.getByRole('status')).toContainText(`۳۲ امتیاز برای ${name}`)
  const spike = staff.locator('ol li').filter({ hasText: name }).first()
  await expect(spike).toContainText('+۳۲')

  // undone from the toast: a new line in the ledger, the receipt stays on the spike, struck through
  await staff.getByRole('button', { name: 'برگردون' }).first().click()
  await expect(spike).toContainText('برگشت خورد')

  // a fresh stamp on the same card, with the day's slot given back
  await staff.getByLabel('کد کارت مهمان').fill(code)
  await expect(staff.getByRole('heading', { name })).toBeVisible({ timeout: 15_000 })
  await staff.getByLabel('مبلغ سفارش (تومان)').fill('1,200,000')
  await expect(staff.locator('#points-earned')).toHaveText('۱۲۰ امتیاز')
  await staff.getByRole('button', { name: 'مهرش کن' }).click()
  await expect(staff.getByRole('status')).toContainText('کارتش شد «مد»')

  // the print request reaches the room, and leaves it when done
  await staff.reload({ waitUntil: 'networkidle' })
  await staff.getByRole('button', { name: `چاپ کارت ${name} انجام شد` }).click()
  await expect(staff.getByRole('button', { name: `چاپ کارت ${name} انجام شد` })).toHaveCount(0)

  // a game ticket claimed while signed in shows under «فعالیت»
  await staff.goto('/counter/games', { waitUntil: 'networkidle' })
  await staff.getByRole('button', { name: /بلیت بده/ }).click()
  const ticket = staff.getByRole('dialog', { name: /بلیت نفر/ }).locator('p[dir="ltr"]')
  await expect(ticket).toHaveText(/[۰-۹]/, { timeout: 15_000 })
  const claim = await guest.request.post('/api/public/games/claim', { data: { code: latin((await ticket.textContent())!).replace(/\D/g, '') }, headers: { Origin: BASE } })
  expect(claim.ok()).toBe(true)

  // deep link, and every tab is clean
  await guest.goto('/me?tab=points', { waitUntil: 'networkidle' })
  await expect(tab(guest, 'امتیاز')).toHaveAttribute('aria-selected', 'true')
  await expect(guest.getByRole('tabpanel')).toContainText('۱۸۰ امتیاز تا «توفان»')
  await expect(guest.getByRole('region', { name: 'تاریخچه' }).getByRole('listitem')).toHaveCount(1) // the undone stamp cancels out
  await expect(guest.getByRole('region', { name: 'پله‌های کارت' }).getByText('الان اینجایی')).toBeVisible()
  await axe(guest)

  // keyboard: left is next in a right-to-left row; the last tab comes back without the address
  await tab(guest, 'امتیاز').focus()
  await guest.keyboard.press('ArrowLeft')
  await expect(tab(guest, 'فعالیت')).toBeFocused()
  await expect(guest).toHaveURL(/tab=activity/)
  await expect(guest.getByRole('tabpanel')).toContainText('بازی‌های آبی')
  await expect(guest.getByRole('tabpanel')).toContainText('هنوز با این کارت صدایی نگذاشته‌ای')
  await axe(guest)
  await guest.goto('/me', { waitUntil: 'networkidle' })
  await expect(tab(guest, 'فعالیت')).toHaveAttribute('aria-selected', 'true')

  // settings that really save
  await tab(guest, 'تنظیمات').click()
  await axe(guest)
  await guest.getByRole('tabpanel').getByLabel('اسم روی کارت').fill(`${name}ی`)
  await guest.getByRole('button', { name: 'ذخیره', exact: true }).click()
  await expect(guest.getByRole('heading', { level: 1, name: `${name}ی` })).toBeVisible()
  await guest.getByRole('button', { name: 'عوض کردن چهره' }).click()
  await axe(guest)
  await guest.getByRole('button', { name: 'کرک' }).click()
  await guest.getByLabel('پیامک خبرهای آبی را می‌خواهم').check()
  await expect(guest.getByRole('tabpanel').getByRole('status').last()).toHaveText('ذخیره شد.')
  await guest.reload({ waitUntil: 'networkidle' })
  await expect(guest.getByLabel('پیامک خبرهای آبی را می‌خواهم')).toBeChecked()

  await guest.getByRole('button', { name: 'پاک کردن حساب' }).click()
  await guest.getByRole('button', { name: 'نه، بماند' }).click()
  await guest.getByRole('button', { name: 'پاک کردن حساب' }).click()
  await guest.getByRole('button', { name: 'پاکش کن' }).click()
  await expect(guest.getByLabel('شماره موبایلت')).toBeVisible()
  await guest.reload({ waitUntil: 'networkidle' })
  await expect(guest.getByLabel('شماره موبایلت')).toBeVisible()
  await guestCtx.close()
  await staffCtx.close()
})

test('nothing of a card can be reached around it', async () => {
  test.skip(!(await isOn('/me')), 'cards are off here')
  const anon = await request.newContext({ baseURL: BASE, extraHTTPHeaders: { Origin: BASE } })
  expect((await anon.get('/api/member-points')).status()).toBe(403)
  expect((await anon.post('/api/member-points', { data: { member: 1, points: 999, reason: 'gift' } })).status()).toBe(403)
  expect((await anon.get('/api/member-print-requests')).status()).toBe(403)
  for (const path of ['/api/public/members/pass', '/api/public/members/ledger']) expect((await anon.get(path)).status()).toBe(401)
  expect((await anon.post('/api/public/members/print')).status()).toBe(401)
  expect((await anon.patch('/api/public/members/me', { data: { marketing: true } })).status()).toBe(401)
  await anon.dispose()
})
