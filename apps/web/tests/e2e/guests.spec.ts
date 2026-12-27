import { expect, request, test } from '@playwright/test'
import { BASE, axe, getCard, isOn, latin, ownVisitor, readCode, signInStaff } from './helpers'

/**
 * «دفتر مهمان‌ها» and «مهر فاکتور» together: a guest makes a card, the till stamps their printed
 * bill by its number (once, whoever tries again), and the café finds them in the book, labels
 * them, leaves the till a line, writes notes, closes and opens the card.
 */
test.describe.configure({ mode: 'serial' })
test.use(ownVisitor)

const letters = (n: number) => [...String(Date.now()).slice(-n)].map((d) => 'ابپتجدرزسش'[Number(d)]).join('')

test('a bill is stamped once by its number, and the guest is in the book with all of it', async ({ browser }) => {
  test.skip(!(await isOn('/me')), 'cards are off here')
  test.setTimeout(180_000)
  const guestCtx = await browser.newContext({ baseURL: BASE })
  const staffCtx = await browser.newContext({ baseURL: BASE, viewport: { width: 1360, height: 900 } })
  const guest = await guestCtx.newPage()
  const staff = await staffCtx.newPage()
  const name = `مهمان ${letters(4)}`
  const label = `نشان ${letters(5)}`
  const bill = String(Date.now()).slice(-8)
  const phone = await getCard(guest, name)
  const no = latin((await guest.getByText(/عضو [۰-۹]{3,}/).first().textContent())!).replace(/\D/g, '')
  const code = await readCode(guest)
  await signInStaff(staff)

  // the till: the card, the sum, the number on the paper
  await staff.goto('/counter/points', { waitUntil: 'load' })
  await staff.getByLabel('کد کارت مهمان').fill(code)
  await expect(staff.getByRole('heading', { name })).toBeVisible({ timeout: 15_000 })
  await expect(staff.getByLabel('مبلغ فاکتور (تومان)')).toBeFocused()
  await staff.getByLabel('مبلغ فاکتور (تومان)').fill('۴۲۰۰۰۰')
  await staff.getByLabel(/شماره فاکتور/).fill(bill)
  await staff.getByRole('button', { name: 'مهر فاکتور' }).click()
  await expect(staff.getByRole('status')).toContainText(`۴۲ صدف برای ${name}`)
  const slip = staff.locator('ol li').filter({ hasText: name })
  await expect(slip.first()).toContainText('فاکتور')

  // the same paper again: refused, whatever the sum
  await staff.getByLabel('کد کارت مهمان').fill(code)
  await expect(staff.getByRole('heading', { name })).toBeVisible({ timeout: 15_000 })
  await staff.getByLabel('مبلغ فاکتور (تومان)').fill('۵۰۰۰۰۰')
  await staff.getByLabel(/شماره فاکتور/).fill(bill)
  await staff.getByRole('button', { name: 'مهر فاکتور' }).click()
  await expect(staff.locator('#points-error')).toContainText('مهر خورده')
  await expect(slip).toHaveCount(1)
  // …until the first stamp is taken back
  await slip.getByRole('button', { name: `برگرداندن مهر ${name}` }).click()
  await expect(slip.first()).toContainText('برگشت خورد')
  await staff.getByRole('button', { name: 'مهر فاکتور' }).click()
  await expect(staff.getByRole('status')).toContainText(`۵۰ صدف برای ${name}`)

  // the book finds them by name, membership number, full phone number and card code
  const rows = staff.getByRole('table').getByRole('row').filter({ hasText: name })
  await staff.goto('/counter/guests', { waitUntil: 'networkidle' })
  await axe(staff)
  const search = staff.getByPlaceholder(/^اسم، برچسب/)
  for (const q of [name, no, phone, code]) {
    await search.fill(q)
    await expect(rows).toHaveCount(1)
    await expect(staff.getByRole('table').locator('tbody tr')).toHaveCount(1)
  }
  await expect(rows).toContainText('تازه')
  await expect(rows).toContainText('۵۰۰٬۰۰۰')
  expect(await staff.content()).not.toContain(phone) // staff never see the whole number
  await rows.getByRole('link', { name }).click()

  // the file: numbers, then what the café adds to it
  await expect(staff.getByRole('heading', { name }).first()).toBeVisible()
  await axe(staff)
  const line = staff.getByLabel('خط صندوق')
  await line.fill('شیر بادام می‌خورد')
  await staff.getByRole('region', { name: 'برای کافه' }).getByRole('button', { name: /ذخیره/ }).click()
  await expect(staff.getByRole('status')).toContainText('خط صندوق ذخیره شد')
  await staff.getByPlaceholder('برچسب تازه').fill(label)
  await staff.getByPlaceholder('برچسب تازه').press('Enter')
  await expect(staff.getByRole('button', { name: `برداشتن برچسب ${label}` })).toBeVisible()
  await staff.getByLabel('یادداشت تازه').fill('تولدش پنجم دی است')
  await staff.getByRole('button', { name: 'نوشتن یادداشت' }).click()
  const story = staff.getByRole('region', { name: 'تاریخچه' })
  await expect(story).toContainText('تولدش پنجم دی است')
  await axe(staff)
  await story.getByRole('button', { name: 'پاک کردن یادداشت' }).click()
  await axe(staff)
  await staff.getByRole('dialog', { name: 'پاک کردن یادداشت' }).getByRole('button', { name: 'پاک کردن', exact: true }).click()
  await expect(story).not.toContainText('تولدش پنجم دی است')
  const file = staff.url()

  // the line and the label wait at the till, and the label is a way into the book
  await staff.getByRole('link', { name: /مهر فاکتور/ }).last().click()
  await expect(staff.getByRole('heading', { name })).toBeVisible({ timeout: 15_000 })
  await expect(staff.getByText('شیر بادام می‌خورد')).toBeVisible()
  await staff.goto(`/counter/guests?tag=${encodeURIComponent(label)}`, { waitUntil: 'networkidle' })
  await expect(rows).toHaveCount(1)

  // the list as a file
  const [download] = await Promise.all([staff.waitForEvent('download'), staff.getByRole('link', { name: /گرفتن همین فهرست/ }).click()])
  const csv = await (await download.createReadStream()).toArray().then((c) => Buffer.concat(c).toString('utf8'))
  expect(csv.trim().split('\r\n')).toHaveLength(2)
  expect(csv).toContain(name)
  expect(csv).not.toContain(phone.slice(-4) + ',')

  // closed: signed out at once, no stamp; open again
  await staff.goto(file, { waitUntil: 'networkidle' })
  await staff.getByRole('button', { name: /بستن کارت/ }).click()
  await staff.getByRole('dialog').getByRole('button', { name: 'بستن کارت' }).click()
  await expect(staff.getByRole('status')).toContainText('بسته شد')
  await guest.goto('/me', { waitUntil: 'load' })
  await expect(guest.getByLabel('شماره موبایل', { exact: true })).toBeVisible()
  await staff.reload({ waitUntil: 'networkidle' })
  await staff.getByRole('button', { name: /باز کردن کارت/ }).click()
  await expect(staff.getByRole('status')).toContainText('دوباره باز است')

  await guestCtx.close()
  await staffCtx.close()
})

test('on a phone the book is a list of cards, and nothing runs off the side', async ({ browser }) => {
  const ctx = await browser.newContext({ baseURL: BASE, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
  const page = await ctx.newPage()
  await signInStaff(page)
  await page.goto('/counter/guests', { waitUntil: 'networkidle' })
  await axe(page)
  const wide = () => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(await wide()).toBeLessThanOrEqual(0)
  const first = page.getByRole('table').getByRole('link').first()
  if (await first.count()) {
    await first.click()
    await expect(page).toHaveURL(/\/counter\/guests\/\d+/)
    await expect(page.getByRole('region', { name: 'تاریخچه' })).toBeVisible()
    await axe(page)
    expect(await wide()).toBeLessThanOrEqual(0)
  }
  await ctx.close()
})

test('nobody reads the book without its key', async ({ page }) => {
  const anon = await request.newContext({ baseURL: BASE, extraHTTPHeaders: { Origin: BASE } })
  expect((await anon.get('/api/member-notes')).status()).toBe(403)
  expect((await anon.get('/counter/guests/export', { maxRedirects: 0 })).status()).toBe(307)
  // the room's outline may stream first, but never a guest
  for (const path of ['/counter/guests', '/counter/guests/1']) expect(await (await anon.get(path)).text()).not.toContain('عضو')
  await anon.dispose()
  await page.goto('/counter/guests')
  await expect(page).toHaveURL(/\/counter\/login/)
})
