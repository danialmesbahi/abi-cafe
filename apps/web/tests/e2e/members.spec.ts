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
  await expect(page.getByRole('tablist')).toBeVisible()
}

async function readCode(page: Page) {
  // one press from anywhere on the card tab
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
  await expect(guest.getByRole('banner').getByRole('link', { name: `کارت آبی من، ${name}` })).toBeVisible() // the header's stamp wears their face
  await expect(guest.getByText(/عضو [۰-۹]{3,}/).first()).toBeVisible()
  await expect(tab(guest, 'کارت')).toHaveAttribute('aria-selected', 'true')
  await axe(guest)
  const code = await readCode(guest)
  await axe(guest)
  await tab(guest, 'تنظیمات').click()
  await guest.getByRole('button', { name: 'کارت چاپی می‌خواهم' }).click()
  await expect(guest.getByRole('button', { name: 'درخواستت رسید' })).toBeDisabled()
  await tab(guest, 'کارت').click()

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
  await staff.getByLabel('مبلغ سفارش (تومان)').fill('1,200,000')
  await expect(staff.locator('#points-earned')).toHaveText('۱۲۰ صدف')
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
  await expect(guest.getByRole('region', { name: 'راه تا توفان' })).toContainText('جایزه آزمایشی')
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

  // a game ticket claimed while signed in shows under «فعالیت»
  await staff.goto('/counter/games', { waitUntil: 'load' })
  await staff.getByRole('button', { name: /بلیت بده/ }).click()
  const ticket = staff.getByRole('dialog', { name: /بلیت نفر/ }).locator('p[dir="ltr"]')
  await expect(ticket).toHaveText(/[۰-۹]/, { timeout: 15_000 })
  const claim = await guest.request.post('/api/public/games/claim', { data: { code: latin((await ticket.textContent())!).replace(/\D/g, '') }, headers: { Origin: BASE } })
  expect(claim.ok()).toBe(true)

  // deep link, and every tab is clean
  await guest.goto('/me?tab=points', { waitUntil: 'load' })
  await expect(tab(guest, 'صدف')).toHaveAttribute('aria-selected', 'true')
  await expect(tab(guest, 'صدف')).toHaveAttribute('aria-selected', 'true')
  await expect(guest.getByRole('dialog', { name: 'کارتت مد شد' })).toBeHidden() // seen once is seen
  const history = guest.getByRole('region', { name: 'تاریخچه' })
  await expect(history.locator('[data-line]')).toHaveCount(1) // the undone stamp cancels out
  await expect(history).toContainText('۱٬۲۰۰٬۰۰۰ تومان')
  await expect(guest.getByRole('region', { name: 'لیگ‌ها', exact: true }).locator('li[aria-current="step"]')).toContainText('مد')
  await axe(guest)
  await tab(guest, 'کارت').click()
  await expect(guest.getByText('۱۲۰ از ۳۰۰ صدف تا توفان')).toBeVisible()
  const road = guest.getByRole('region', { name: 'راه تا توفان' })
  await expect(road.getByText('قدم بعدی')).toBeVisible() // what to do now comes first
  await expect(road.locator('li').first()).toContainText('یک صدا بگذار')
  await expect(road).toContainText('۱۸۰ صدف دیگر تا توفان')
  await expect(road).toContainText('به‌زودی') // what cannot be measured yet is not pretended
  await expect(road.getByText('نظرسنجی')).toHaveCount(0)
  await axe(guest)
  await tab(guest, 'صدف').click()

  // keyboard: left is next in a right-to-left row; the last tab comes back without the address
  await tab(guest, 'صدف').focus()
  await guest.keyboard.press('ArrowLeft')
  await expect(tab(guest, 'فعالیت')).toBeFocused()
  await expect(guest).toHaveURL(/tab=activity/)
  await expect(guest.getByRole('tabpanel')).toContainText('بازی‌های آبی')
  await expect(guest.getByRole('tabpanel')).toContainText('کارتت مد شد') // one timeline: stamps, games, rank changes
  await expect(guest.getByRole('tabpanel')).toContainText('۱۲۰ صدف گرفتی')
  await axe(guest)
  await guest.goto('/me', { waitUntil: 'load' })
  await expect(tab(guest, 'فعالیت')).toHaveAttribute('aria-selected', 'true')

  // settings that really save
  await tab(guest, 'تنظیمات').click()
  await axe(guest)
  // «شب»: the look follows the choice at once, stays on the card, and goes back to the device's
  const mode = () => guest.evaluate(() => document.documentElement.dataset.mode)
  await guest.getByRole('button', { name: 'تاریک', exact: true }).click()
  await expect.poll(mode).toBe('dark')
  await guest.reload({ waitUntil: 'load' })
  expect(await mode()).toBe('dark')
  await axe(guest)
  await guest.getByRole('button', { name: 'مثل دستگاهم' }).click()
  await expect.poll(mode).toBe('light')
  await guest.getByRole('button', { name: 'ویرایش اسم' }).click()
  await guest.getByRole('tabpanel').getByLabel('اسم روی کارت').fill(`${name}ی`)
  await guest.getByRole('button', { name: 'ذخیره', exact: true }).click()
  await expect(guest.getByRole('heading', { level: 1, name: `${name}ی` })).toBeVisible()
  await guest.getByRole('button', { name: 'برگردون' }).click()
  await expect(guest.getByRole('heading', { level: 1, name, exact: true })).toBeVisible()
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
  await tab(guest, 'کارت').click()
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
  await tab(guest, 'تنظیمات').click()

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
  await expect(guest.getByRole('region', { name: 'کیف مزیت‌ها' })).toHaveCount(0)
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
  const bag = guest.getByRole('region', { name: 'کیف مزیت‌ها' })
  await expect(bag).toContainText('هدیه خوش‌آمد آزمایشی')
  await expect(bag).toContainText('با رسیدن به مد')
  await expect(bag).toContainText('مزیت مد آزمایشی')
  // the club table: every league with its lines and gifts, the rules, and one bill reckoned
  const club = guest.getByRole('region', { name: 'لیگ‌های کارت آبی' })
  await expect(club.locator('li[aria-current="step"]')).toContainText('لیگ موج')
  await expect(club.locator('ol > li').filter({ hasText: 'لیگ مد' })).toContainText('ورود با ۱۰۰ صدف')
  await expect(club.locator('ol > li').filter({ hasText: 'لیگ مد' })).toContainText('ماندن با ۷۰ صدف')
  await expect(club.locator('ol > li').filter({ hasText: 'لیگ مد' })).toContainText('هدیه رسیدن: هدیه مد آزمایشی')
  await expect(club).toContainText('۷۰ درصد خط ورود لیگت')
  await club.getByLabel('مبلغ یک خرید (تومان)').fill('300000')
  await expect(club).toContainText('۳۰ صدف')
  await expect(club).toContainText('تا لیگ مد: حدود ۴ خرید')
  await axe(guest)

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
  await book.getByLabel('چند صدف').fill('۱۲۰')
  await expect(book.getByRole('button', { name: 'هدیه را ثبت کن' })).toBeDisabled() // a line for the guest is required
  await book.getByLabel('نوشته برای مهمان').fill('تولدت مبارک')
  await axe(staff)
  await book.getByRole('button', { name: 'هدیه را ثبت کن' }).click()
  await expect(staff.getByRole('status')).toContainText(`۱۲۰ صدف هدیه برای ${name}`)
  await expect(staff.getByRole('status')).toContainText('کارتش شد «مد»')
  await expect(book.locator('ol li').filter({ hasText: 'تولدت مبارک' }).first()).toContainText('+۱۲۰')

  // the guest reads the gift's line, and the rank's gift and perk now wait for them
  await guest.reload({ waitUntil: 'load' })
  const rite = guest.getByRole('dialog', { name: 'کارتت مد شد' })
  await expect(rite).toBeVisible({ timeout: 15_000 })
  await Promise.all([guest.waitForResponse((r) => r.url().endsWith('/members/seen') && r.ok()), rite.getByRole('button', { name: 'باشه' }).click()])
  await expect(bag).toContainText('هدیه مد آزمایشی')
  await expect(bag).toContainText('تا وقتی مد هستی')
  await expect(bag).toContainText('مزیت مد آزمایشی')
  await expect(bag).not.toContainText('هدیه خوش‌آمد آزمایشی') // given once
  await tab(guest, 'صدف').click()
  await expect(guest.getByRole('region', { name: 'تاریخچه' })).toContainText('«تولدت مبارک»')
  await axe(guest)

  // taken back from the book: a line against it, the guest's history forgets it
  await book.locator('ol li').filter({ hasText: 'تولدت مبارک' }).first().getByRole('button', { name: /برگرداندن خط دستی/ }).click()
  await expect(staff.getByRole('status')).toContainText('خط دستی برگشت خورد')
  await guest.reload({ waitUntil: 'load' })
  await expect(guest.getByRole('region', { name: 'تاریخچه' })).not.toContainText('تولدت مبارک')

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

  await tab(guest, 'تنظیمات').click()
  await guest.getByRole('button', { name: 'پاک کردن حساب' }).click()
  await guest.getByRole('button', { name: 'پاکش کن' }).click()
  await expect(guest.getByLabel('شماره موبایل', { exact: true })).toBeVisible()
  // someone without a card reads the same table before signing up (the rules are back to one line)
  await guest.reload({ waitUntil: 'load' })
  await guest.locator('summary', { hasText: 'لیگ‌ها و قاعده‌هایشان' }).click()
  await expect(guest.getByText('لیگ نهنگ')).toBeVisible()
  await expect(guest.getByText('ماندن با همین خط').first()).toBeVisible()
  await axe(guest)
  await guestCtx.close()
  await staffCtx.close()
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
