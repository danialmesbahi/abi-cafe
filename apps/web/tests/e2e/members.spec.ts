import AxeBuilder from '@axe-core/playwright'
import { expect, request, test, type Page } from '@playwright/test'
import { BASE, KEEPER, isOn } from './helpers'

/**
 * «کارت من» end to end: a guest gets a card (the dev SMS shows its code on the page), reads the
 * code that changes every minute; the cashier stamps a bill in «امتیاز» and can take it back; the
 * guest walks the whole profile page and its sheets, changes settings, asks for a printed card and deletes it all.
 */
test.describe.configure({ mode: 'serial' })

const axe = async (page: Page) => {
  await page.waitForTimeout(700) // the page's own fade-in, read halfway, is not a contrast problem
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

async function readCode(page: Page) {
  // one press, right under the card
  await page.getByRole('button', { name: 'نشان دادن کد به صندوق' }).click()
  const digits = page.locator('[data-pass-code]').first()
  await expect(digits).toHaveAttribute('data-pass-code', /^\d{8}$/, { timeout: 15_000 })
  const code = (await digits.getAttribute('data-pass-code'))!
  await page.getByRole('button', { name: 'بستن' }).click()
  return code
}

/** After a new code: the page has read the card again. */
async function readCodeWhenNot(page: Page, old: string) {
  await page.getByRole('button', { name: 'نشان دادن کد به صندوق' }).click()
  const digits = page.locator('[data-pass-code]').first()
  await expect(digits).not.toHaveAttribute('data-pass-code', old, { timeout: 15_000 })
  const code = (await digits.getAttribute('data-pass-code'))!
  await page.getByRole('button', { name: 'بستن' }).click()
  return code
}

/** The card's page leads to its settings (a page of their own), and the settings lead back. */
const settings = (page: Page) => page.getByRole('button', { name: /^تنظیمات کارت/ }).click()
const backToCard = (page: Page) => page.getByRole('button', { name: 'برگشت به کارت' }).click()

test('the whole profile: card, code, stamp, undo, sheets, settings, print request, delete', async ({ browser }) => {
  test.skip(!(await isOn('/me')), 'cards are off here')
  test.setTimeout(180_000)
  const guestCtx = await browser.newContext({ baseURL: BASE })
  const staffCtx = await browser.newContext({ baseURL: BASE, viewport: { width: 1360, height: 900 } })
  const guest = await guestCtx.newPage()
  const staff = await staffCtx.newPage()
  const name = `تست ${[...String(Date.now()).slice(-4)].map((d) => 'ابپتجدرزسش'[Number(d)]).join('')}`

  const phone = await getCard(guest, name)
  await expect(guest.getByRole('heading', { level: 1, name })).toBeVisible()
  await expect(guest.getByRole('banner').getByRole('link', { name: `کارت آبی من، ${name}` })).toBeVisible() // the header's stamp wears their face
  await expect(guest.getByText(/عضو [۰-۹]{3,}/).first()).toBeVisible()
  await expect(guest.getByText('صدف‌های ۹۰ روز اخیر', { exact: false })).toBeVisible()
  await expect(guest.getByRole('tablist')).toHaveCount(0) // one page, no tabs
  await axe(guest)
  const code = await readCode(guest)
  await axe(guest)
  await settings(guest)
  await expect(guest).toHaveURL(/tab=settings/)
  await guest.getByRole('button', { name: 'کارت چاپی می‌خواهم' }).click()
  await expect(guest.getByRole('button', { name: 'درخواستت رسید' })).toBeDisabled()
  await guest.goBack() // the phone's back key goes back to the card
  await expect(guest.getByRole('button', { name: 'نشان دادن کد به صندوق' })).toBeVisible()

  await signInStaff(staff)
  await staff.goto('/counter/points', { waitUntil: 'load' })
  await axe(staff)
  await staff.getByLabel('کد کارت مهمان').fill('00000000')
  await expect(staff.getByRole('alert').first()).toContainText(/کد|کارت/)
  await staff.getByLabel('کد کارت مهمان').fill(code)
  await expect(staff.getByRole('heading', { name })).toBeVisible({ timeout: 15_000 })
  await expect(staff.getByRole('img', { name: `چهره ${name}` })).toBeVisible() // the cashier checks the person, not a code that changes
  await expect(staff.getByRole('img', { name: `چهره ${name}` })).toHaveAttribute('src', /\/brand\/avatars\//)
  await axe(staff)
  await staff.getByLabel('مبلغ سفارش (تومان)').fill('۳۲۹۰۰۰')
  await expect(staff.locator('#points-earned')).toHaveText('۳۲ صدف')
  await staff.getByRole('button', { name: 'مهرش کن' }).click()
  await expect(staff.getByRole('status')).toContainText(`۳۲ صدف برای ${name}`)
  const spike = staff.locator('ol li').filter({ hasText: name }).first()
  await expect(spike).toContainText('+۳۲')

  // the moment the cashier presses, the guest's page knows: the stamp lands, the words are read out
  await expect(guest.getByText('مهر خورد')).toBeVisible({ timeout: 15_000 })
  await expect(guest.locator('p[role="status"]')).toHaveText('۳۲ صدف به کارتت اضافه شد.')
  await axe(guest)

  // undone from the toast: a new line in the ledger, the receipt stays on the spike, struck through
  await staff.getByRole('button', { name: 'برگردون' }).first().click()
  await expect(spike).toContainText('برگشت خورد')
  await expect(guest.getByText('یک مهر برگشت خورد.')).toBeVisible({ timeout: 15_000 })

  // a fresh stamp on the same card, with the day's slot given back
  await staff.getByLabel('کد کارت مهمان').fill(code)
  await expect(staff.getByRole('heading', { name })).toBeVisible({ timeout: 15_000 })
  await staff.getByLabel('مبلغ سفارش (تومان)').fill('2,500,000')
  await expect(staff.locator('#points-earned')).toHaveText('۲۵۰ صدف')
  await staff.getByRole('button', { name: 'مهرش کن' }).click()
  await expect(staff.getByRole('status')).toContainText('کارتش شد «مد»')

  // a new rank: the stamp first, then the old card turns into the new one, once
  await expect(guest.getByText('مهر خورد')).toBeVisible({ timeout: 15_000 })
  const rite = guest.getByRole('dialog', { name: 'کارتت مد شد' })
  await expect(rite).toBeVisible({ timeout: 15_000 })
  await expect(rite.getByRole('button', { name: 'ذخیره برای استوری' })).toBeVisible()
  await axe(guest)
  await Promise.all([guest.waitForResponse((r) => r.url().endsWith('/members/seen') && r.ok()), rite.getByRole('button', { name: 'باشه' }).click()])
  await expect(rite).toBeHidden()

  // the manager writes the road's rewards in the room, and the guest reads them
  await staff.getByRole('button', { name: 'قواعد کارت آبی' }).click()
  const rulesSheet = staff.getByRole('dialog', { name: 'قواعد کارت آبی' })
  await rulesSheet.getByRole('group', { name: 'لیگ', exact: true }).getByRole('button', { name: 'توفان' }).click()
  const reward = rulesSheet.getByRole('group', { name: 'یک صدا بگذار' }).getByLabel('جایزه')
  await reward.fill('جایزه آزمایشی')
  await axe(staff)
  await rulesSheet.getByRole('button', { name: 'ذخیره' }).click()
  await expect(staff.getByRole('status')).toContainText('قواعد ذخیره شد')
  await guest.reload({ waitUntil: 'load' })
  await expect(guest.getByRole('region', { name: 'کارهای لیگ توفان' })).toContainText('جایزه آزمایشی')
  await staff.reload({ waitUntil: 'load' })
  await staff.getByRole('button', { name: 'قواعد کارت آبی' }).click()
  await staff.getByRole('dialog', { name: 'قواعد کارت آبی' }).getByRole('group', { name: 'لیگ', exact: true }).getByRole('button', { name: 'توفان' }).click()
  await staff.getByRole('dialog', { name: 'قواعد کارت آبی' }).getByRole('group', { name: 'یک صدا بگذار' }).getByLabel('جایزه').fill('جایزه')
  await staff.getByRole('dialog', { name: 'قواعد کارت آبی' }).getByRole('button', { name: 'ذخیره' }).click()
  await expect(staff.getByRole('status')).toContainText('قواعد ذخیره شد')

  // the till can see what still stands between this card and its next rank
  await staff.getByLabel('کد کارت مهمان').fill(code)
  await expect(staff.getByText('برای رسیدن به توفان هنوز مانده:')).toBeVisible({ timeout: 15_000 })
  await expect(staff.getByText('یک صدا بگذار')).toBeVisible()
  await staff.getByRole('button', { name: 'کارت دیگر' }).click()

  // the print request reaches the room, and leaves it when done
  await staff.reload({ waitUntil: 'load' })
  // what goes on the card's back is in the request
  const faCode = (c: string) => `${c.slice(0, 4)} ${c.slice(4)}`.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]!)
  await expect(staff.getByRole('region', { name: 'درخواست کارت چاپی' })).toContainText(faCode(code))
  await staff.getByRole('button', { name: `چاپ کارت ${name} انجام شد` }).click()
  await expect(staff.getByRole('button', { name: `چاپ کارت ${name} انجام شد` })).toHaveCount(0)

  // a game ticket claimed while signed in shows in the card's book
  await staff.goto('/counter/games', { waitUntil: 'load' })
  await staff.getByRole('button', { name: /بلیت بده/ }).click()
  const ticket = staff.getByRole('dialog', { name: /بلیت نفر/ }).locator('p[dir="ltr"]')
  await expect(ticket).toHaveText(/[۰-۹]/, { timeout: 15_000 })
  const claim = await guest.request.post('/api/public/games/claim', { data: { code: latin((await ticket.textContent())!).replace(/\D/g, '') }, headers: { Origin: BASE } })
  expect(claim.ok()).toBe(true)

  // the old tabs' addresses still land: the card's book opens as a sheet
  await guest.goto('/me?tab=points', { waitUntil: 'load' })
  const book = guest.getByRole('dialog', { name: 'دفتر کارت' })
  await expect(book).toBeVisible()
  await expect(guest.getByRole('dialog', { name: 'کارتت مد شد' })).toBeHidden() // seen once is seen
  const history = book.getByRole('region', { name: 'مهرها' })
  await expect(history.locator('[data-line]')).toHaveCount(1) // the undone stamp cancels out
  await expect(history).toContainText('۲٬۵۰۰٬۰۰۰ تومان')
  const rest = book.getByRole('region', { name: 'صداها، بازی‌ها و لیگ‌ها' })
  await expect(rest).toContainText('بازی‌های آبی')
  await expect(rest).toContainText('کارتت مد شد')
  await expect(rest).not.toContainText('صدف گرفتی') // each thing is said once
  await axe(guest)
  await book.getByRole('button', { name: 'بستن' }).click()

  // one page: the صدف that count, the sea to the next league, and that league's missions
  await expect(guest.getByText('۲۵۰ صدف تا لیگ توفان')).toBeVisible()
  await expect(guest.getByRole('progressbar', { name: 'راه مد تا توفان' })).toHaveAttribute('aria-valuenow', '50')
  const road = guest.getByRole('region', { name: 'کارهای لیگ توفان' })
  await expect(road).toContainText('یک صدا بگذار')
  await expect(road.getByRole('link', { name: 'بگذار' })).toBeVisible()
  await expect(road).not.toContainText('به‌زودی') // what can't be done yet isn't on the page
  await expect(road).not.toContainText('جایزه') // nor a reward nobody wrote
  await expect(road.getByText('نظرسنجی')).toHaveCount(0)
  await expect(guest.getByRole('region', { name: 'آخرین مهر' })).toContainText('+۲۵۰')
  await axe(guest)
  await guest.getByRole('button', { name: /پنج لیگ آبی/ }).click()
  const leagues = guest.getByRole('dialog', { name: 'پنج لیگ آبی' })
  await expect(leagues.locator('li[aria-current="step"]')).toContainText('لیگ مد')
  await expect(leagues.locator('ol > li').filter({ hasText: 'لیگ توفان' })).toContainText('۲۵۰ صدف مانده')
  await axe(guest)
  await leagues.getByRole('button', { name: 'بستن' }).click()

  // how the card goes down, in its own facts: the صدف window, and the two checks of the 1st
  const down = guest.getByRole('region', { name: 'صدف و لیگت چطور پایین می‌آیند' })
  await expect(down).toContainText('هر مهر ۹۰ روز در آن می‌ماند')
  await expect(down.getByRole('listitem')).toHaveCount(2)
  await expect(down).toContainText('سر جایش می‌ماند')

  // «تنظیمات سایت» sits on «کارت من» apart from the card's settings; a card keeps the look for another phone
  const mode = () => guest.evaluate(() => document.documentElement.dataset.mode)
  await guest.getByRole('button', { name: /^تنظیمات سایت/ }).click()
  const site = guest.getByRole('dialog', { name: 'تنظیمات سایت' })
  const kept = guest.waitForResponse((r) => r.url().endsWith('/api/public/members/me') && r.request().method() === 'PATCH')
  await site.getByRole('group', { name: 'ظاهر سایت' }).getByRole('button', { name: 'شب' }).click()
  await expect.poll(mode).toBe('dark')
  expect((await kept).ok()).toBe(true)
  await axe(guest)
  await site.getByRole('button', { name: 'بستن' }).click()
  await guest.evaluate(() => localStorage.clear()) // as on another phone
  await guest.goto('/me?tab=site', { waitUntil: 'load' }) // the address opens the sheet too
  await expect.poll(mode).toBe('dark')
  const back = guest.waitForResponse((r) => r.url().endsWith('/api/public/members/me') && r.request().method() === 'PATCH')
  await site.getByRole('button', { name: 'مثل گوشی' }).click()
  await expect.poll(mode).toBe('light')
  await back
  await site.getByRole('button', { name: 'بستن' }).click()

  // settings that really save, and only the card's
  await settings(guest)
  await axe(guest)
  await expect(guest.getByRole('group', { name: 'ظاهر سایت' })).toHaveCount(0)
  const fa = (d: string) => d.replace(/\d/g, (x) => '۰۱۲۳۴۵۶۷۸۹'[Number(x)]!)
  // the guest's own number, in full: nothing hidden in the middle
  await expect(guest.getByRole('region', { name: 'حساب' }).getByText(fa(`${phone.slice(0, 4)} ${phone.slice(4, 7)} ${phone.slice(7)}`), { exact: true })).toBeVisible()
  const nameField = guest.getByRole('region', { name: 'تنظیمات کارت' }).getByLabel('اسم روی کارت')
  await expect(nameField).toHaveValue(name) // the name is a plain field, nothing to open first
  await expect(guest.getByRole('button', { name: 'ذخیره اسم' })).toHaveCount(0)
  await nameField.fill(`${name}ی`)
  await guest.getByRole('button', { name: 'ذخیره اسم' }).click()
  await expect(guest.getByRole('heading', { level: 1, name: `${name}ی` })).toBeVisible()
  await guest.getByRole('button', { name: 'برگردون' }).click()
  await expect(guest.getByRole('heading', { level: 1, name, exact: true })).toBeVisible()
  await expect(nameField).toHaveValue(name)
  await axe(guest)
  await expect(guest.getByRole('group', { name: 'چهره کارت' }).getByRole('button')).toHaveCount(13) // the twelve characters and one's own photo
  await expect(guest.getByRole('button', { name: 'کرک' })).toHaveCount(0) // no more menu items as faces
  await guest.getByRole('button', { name: 'گربه' }).click()
  await expect(guest.getByRole('button', { name: 'گربه' })).toHaveAttribute('aria-pressed', 'true')
  await expect(guest.getByText('چهره‌ات عوض شد.')).toBeVisible()
  await guest.getByLabel('پیامک خبرهای آبی را می‌خواهم').check()
  await expect(guest.getByText('ذخیره شد.')).toBeVisible()
  await guest.reload({ waitUntil: 'load' })
  await expect(guest.getByLabel('پیامک خبرهای آبی را می‌خواهم')).toBeChecked()

  // a lost card: a new code from the guest, then from the till; each time the old one stops working
  await guest.getByRole('button', { name: 'کد تازه بساز', exact: true }).click()
  await axe(guest)
  await guest.getByRole('button', { name: 'بله، کد تازه بساز' }).click()
  await expect(guest.getByText('کد تازه ساخته شد.', { exact: false })).toBeVisible()
  await backToCard(guest)
  const second = await readCodeWhenNot(guest, code)
  await staff.goto('/counter/points', { waitUntil: 'load' })
  await staff.getByLabel('کد کارت مهمان').fill(code)
  await expect(staff.getByRole('alert').first()).toContainText('نخورد')
  await staff.getByLabel('کد کارت مهمان').fill(second)
  await expect(staff.getByRole('heading', { name })).toBeVisible({ timeout: 15_000 })
  await staff.getByRole('button', { name: 'کارت گم شده؟ کد تازه بساز' }).click()
  await axe(staff)
  await staff.getByRole('button', { name: 'بله، کد تازه بساز' }).click()
  await expect(staff.getByRole('status')).toContainText('عوض شد')
  await staff.getByLabel('کد کارت مهمان').fill(second)
  await expect(staff.getByRole('alert').first()).toContainText('نخورد')
  await settings(guest)

  await guest.getByRole('button', { name: 'پاک کردن حساب' }).click()
  await guest.getByRole('button', { name: 'نه، بماند' }).click()
  await guest.getByRole('button', { name: 'پاک کردن حساب' }).click()
  await guest.getByRole('button', { name: 'پاکش کن' }).click()
  await expect(guest.getByLabel('شماره موبایل', { exact: true })).toBeVisible()
  await guest.reload({ waitUntil: 'load' })
  await expect(guest.getByLabel('شماره موبایل', { exact: true })).toBeVisible()
  await guestCtx.close()
  await staffCtx.close()
})

test('gifts, manual corrections, the league table and what each league gives', async ({ browser }) => {
  test.skip(!(await isOn('/me')), 'cards are off here')
  test.setTimeout(180_000)
  const guestCtx = await browser.newContext({ baseURL: BASE })
  const staffCtx = await browser.newContext({ baseURL: BASE, viewport: { width: 1360, height: 900 } })
  const guest = await guestCtx.newPage()
  const staff = await staffCtx.newPage()
  const name = `هدیه ${[...String(Date.now()).slice(-4)].map((d) => 'ابپتجدرزسش'[Number(d)]).join('')}`
  await getCard(guest, name)
  const no = latin((await guest.getByText(/عضو [۰-۹]{3,}/).first().textContent())!).replace(/\D/g, '')
  const code = await readCode(guest)

  // the manager writes a welcome gift and what «مد» gives; nothing shows until then
  await expect(guest.getByRole('list', { name: 'هدیه‌های منتظر تو' })).toHaveCount(0)
  await signInStaff(staff)
  await staff.goto('/counter/points', { waitUntil: 'load' })
  const rules = staff.getByRole('dialog', { name: 'قواعد کارت آبی' })
  const perkRank = (rank: string) => rules.getByRole('group', { name: 'لیگ مزیت‌ها' }).getByRole('button', { name: rank, exact: true }).click()
  await staff.getByRole('button', { name: 'قواعد کارت آبی' }).click()
  await perkRank('موج')
  await rules.getByLabel('هدیه خوش‌آمد').fill('هدیه خوش‌آمد آزمایشی')
  await perkRank('مد')
  await rules.getByLabel('هدیه رسیدن به مد').fill('هدیه مد آزمایشی')
  await rules.getByLabel('مزیت ۱').fill('مزیت مد آزمایشی')
  // a lower keep line: the guest's own sentence changes with it, before saving
  await rules.getByLabel('خط ماندن (درصد خط ورود)').fill('70')
  await expect(rules.getByRole('region', { name: 'مهمان این را می‌خواند' })).toContainText('۷۰ درصد خط ورود لیگت')
  await axe(staff)
  await rules.getByRole('button', { name: 'ذخیره' }).click()
  await expect(staff.getByRole('status')).toContainText('قواعد ذخیره شد')

  await guest.reload({ waitUntil: 'load' })
  const gifts = guest.getByRole('list', { name: 'هدیه‌های منتظر تو' })
  await expect(gifts).toContainText('هدیه خوش‌آمد آزمایشی')
  // the five leagues: every league with its lines and gifts, then the rules
  await guest.getByRole('button', { name: /پنج لیگ آبی/ }).click()
  const club = guest.getByRole('dialog', { name: 'پنج لیگ آبی' })
  await expect(club.locator('li[aria-current="step"]')).toContainText('لیگ موج')
  await expect(club.locator('ol > li').filter({ hasText: 'لیگ مد' })).toContainText('ورود ۲۰۰ صدف')
  await expect(club.locator('ol > li').filter({ hasText: 'لیگ مد' })).toContainText('ماندن ۱۴۰ صدف')
  await expect(club.locator('ol > li').filter({ hasText: 'لیگ مد' })).toContainText('هدیه رسیدن: هدیه مد آزمایشی')
  await expect(club.locator('ol > li').filter({ hasText: 'لیگ مد' })).toContainText('مزیت مد آزمایشی')
  await expect(club).toContainText('۷۰ درصد خط ورود لیگت')
  await axe(guest)
  await club.getByRole('button', { name: 'بستن' }).click()

  // the till sees the welcome gift and hands it over, once
  await staff.getByLabel('کد کارت مهمان').fill(code)
  await expect(staff.getByRole('heading', { name })).toBeVisible({ timeout: 15_000 })
  const tag = staff.getByRole('group', { name: 'هدیه‌های منتظر' })
  await expect(tag).toContainText('هدیه خوش‌آمد آزمایشی')
  await axe(staff)
  await tag.getByRole('button', { name: 'دادمش' }).click()
  await expect(staff.getByRole('status')).toContainText(`هدیه موج به ${name} داده شد`)
  await expect(staff.getByRole('group', { name: 'هدیه‌های منتظر' })).toHaveCount(0)

  // a gift by hand, with a line for the guest: the card rises to «مد»
  await staff.getByRole('button', { name: 'هدیه و اصلاح دستی' }).click()
  const book = staff.getByRole('dialog', { name: 'هدیه و اصلاح دستی' })
  await expect(book).toContainText(name) // the card on the desk comes along
  await book.getByLabel('چند صدف').fill('۲۵۰')
  await expect(book.getByRole('button', { name: 'هدیه را ثبت کن' })).toBeDisabled() // a line for the guest is required
  await book.getByLabel('نوشته برای مهمان').fill('تولدت مبارک')
  await axe(staff)
  await book.getByRole('button', { name: 'هدیه را ثبت کن' }).click()
  await expect(staff.getByRole('status')).toContainText(`۲۵۰ صدف هدیه برای ${name}`)
  await expect(staff.getByRole('status')).toContainText('کارتش شد «مد»')
  await expect(book.locator('ol li').filter({ hasText: 'تولدت مبارک' }).first()).toContainText('+۲۵۰')

  // the guest reads the gift's line, and the rank's gift and perk now wait for them
  await guest.reload({ waitUntil: 'load' })
  const rite = guest.getByRole('dialog', { name: 'کارتت مد شد' })
  await expect(rite).toBeVisible({ timeout: 15_000 })
  await Promise.all([guest.waitForResponse((r) => r.url().endsWith('/members/seen') && r.ok()), rite.getByRole('button', { name: 'باشه' }).click()])
  await expect(gifts).toContainText('هدیه مد آزمایشی')
  await expect(gifts).not.toContainText('هدیه خوش‌آمد آزمایشی') // given once
  await expect(guest.getByRole('region', { name: 'مزیت‌های لیگ مد' })).toContainText('مزیت مد آزمایشی')
  await expect(guest.getByRole('region', { name: 'آخرین مهر' })).toContainText('«تولدت مبارک»')
  await guest.getByRole('button', { name: /دفتر کارت/ }).click()
  await expect(guest.getByRole('dialog', { name: 'دفتر کارت' }).getByRole('region', { name: 'مهرها' })).toContainText('«تولدت مبارک»')
  await axe(guest)

  // taken back from the book: a line against it, the guest's history forgets it
  await book.locator('ol li').filter({ hasText: 'تولدت مبارک' }).first().getByRole('button', { name: /برگرداندن خط دستی/ }).click()
  await expect(staff.getByRole('status')).toContainText('خط دستی برگشت خورد')
  await guest.reload({ waitUntil: 'load' })
  await guest.getByRole('button', { name: /دفتر کارت/ }).click()
  await expect(guest.getByRole('dialog', { name: 'دفتر کارت' }).getByRole('region', { name: 'مهرها' })).not.toContainText('تولدت مبارک')
  await guest.getByRole('dialog', { name: 'دفتر کارت' }).getByRole('button', { name: 'بستن' }).click()

  // found by membership number, with the guest away; a correction can't take more than the card holds
  await book.getByRole('button', { name: 'کارت دیگر' }).click()
  await book.getByLabel('کد کارت یا شماره عضویت').fill(no)
  await book.getByRole('button', { name: 'پیدا کن' }).click()
  await expect(book).toContainText(name)
  await book.getByRole('group', { name: 'نوع خط' }).getByRole('button', { name: 'اصلاح' }).click()
  await book.getByRole('group', { name: 'جهت اصلاح' }).getByRole('button', { name: 'کم کن' }).click()
  await book.getByLabel('چند صدف').fill('5')
  await book.getByLabel('نوشته برای مهمان').fill('آزمایش')
  await expect(book).toContainText('این کارت در بازه فقط ۰ صدف دارد.')
  await expect(book.getByRole('button', { name: 'اصلاح را ثبت کن' })).toBeDisabled()
  await book.getByRole('button', { name: 'بستن' }).click()

  // the rules go back to empty for the other tests
  await staff.reload({ waitUntil: 'load' })
  await staff.getByRole('button', { name: 'قواعد کارت آبی' }).click()
  await perkRank('موج')
  await rules.getByLabel('هدیه خوش‌آمد').fill('')
  await perkRank('مد')
  await rules.getByLabel('هدیه رسیدن به مد').fill('')
  await rules.getByLabel('مزیت ۱').fill('')
  await rules.getByLabel('خط ماندن (درصد خط ورود)').fill('100')
  await rules.getByRole('button', { name: 'ذخیره' }).click()
  await expect(staff.getByRole('status')).toContainText('قواعد ذخیره شد')

  await settings(guest)
  await guest.getByRole('button', { name: 'پاک کردن حساب' }).click()
  await guest.getByRole('button', { name: 'پاکش کن' }).click()
  await expect(guest.getByLabel('شماره موبایل', { exact: true })).toBeVisible()
  // someone without a card reads the same table before signing up (the rules are back to one line)
  await guest.reload({ waitUntil: 'load' })
  await guest.getByRole('button', { name: /^پنج لیگ آبی/ }).click()
  await expect(guest.getByText('لیگ نهنگ')).toBeVisible()
  await expect(guest.getByRole('dialog', { name: 'پنج لیگ آبی' }).locator('ol > li').filter({ hasText: 'لیگ مد' })).toContainText('ماندن همین خط')
  await axe(guest)
  await guestCtx.close()
  await staffCtx.close()
})

test('signing out is on the card page itself', async ({ page }) => {
  test.skip(!(await isOn('/me')), 'cards are off here')
  const name = `خروج ${[...String(Date.now()).slice(-3)].map((d) => 'ابپتجدرزسش'[Number(d)]).join('')}`
  await getCard(page, name)
  const out = page.getByRole('button', { name: 'خروج از حساب' })
  await expect(out).toBeVisible()
  await out.click()
  await expect(page.getByLabel('شماره موبایل', { exact: true })).toBeVisible()
  await expect(page.getByRole('banner').getByRole('link', { name: 'کارت آبی', exact: true })).toBeVisible() // the header's stamp is empty again
  await page.reload({ waitUntil: 'load' })
  await expect(page.getByLabel('شماره موبایل', { exact: true })).toBeVisible()
})

test('the header holds the way to a card, before there is one', async ({ page }) => {
  test.skip(!(await isOn('/me')), 'cards are off here')
  await page.goto('/menu', { waitUntil: 'load' })
  const stamp = page.getByRole('banner').getByRole('link', { name: 'کارت آبی', exact: true })
  await expect(stamp).toBeVisible()
  const box = (await stamp.boundingBox())!
  expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44)
  await stamp.click()
  await expect(page).toHaveURL(/\/me$/)
  await expect(page.getByLabel('شماره موبایل', { exact: true })).toBeVisible()
})

test('nothing of a card can be reached around it', async () => {
  test.skip(!(await isOn('/me')), 'cards are off here')
  const anon = await request.newContext({ baseURL: BASE, extraHTTPHeaders: { Origin: BASE } })
  expect((await anon.get('/api/member-points')).status()).toBe(403)
  expect((await anon.post('/api/member-points', { data: { member: 1, points: 999, reason: 'gift', note: 'x' } })).status()).toBe(403)
  expect((await anon.get('/api/member-print-requests')).status()).toBe(403)
  for (const path of ['/api/public/members/pulse', '/api/public/members/ledger']) expect((await anon.get(path)).status()).toBe(401)
  expect((await anon.post('/api/public/members/print')).status()).toBe(401)
  expect((await anon.post('/api/public/members/renew')).status()).toBe(401)
  expect((await anon.patch('/api/public/members/me', { data: { marketing: true } })).status()).toBe(401)
  await anon.dispose()
})
