import { expect, test, type Page, type Request } from '@playwright/test'
import { Pool } from 'pg'
import { addMonths, jalaliDayMonth, monthsRange, toJalali } from '../../src/lib/jalali'
import { toFaDigits } from '../../src/lib/persian'
import { tehranDate } from '../../src/lib/tehran'
import { elapsed, weekdays } from '../../src/modules/counter/rooms/shifts/attendanceView'
import { dateLabel, spanLabel } from '../../src/modules/counter/rooms/shifts/timelineLogic'
import { instant, moveDay, tehranMinute } from '../../src/modules/shifts/time'
import { requireShiftTestDatabase } from './environment'

async function login(page: Page, user: string) {
  await page.goto('/counter/login')
  await expect(page.getByRole('form', { name: 'پشت پیشخوان' })).toHaveAttribute('novalidate', '')
  await page.getByLabel('نام کاربری').fill(user)
  await page.getByLabel('رمز', { exact: true }).fill(process.env.ABI_SHIFT_TEST_PASSWORD!)
  await page.getByRole('button', { name: 'ورود', exact: true }).click()
  await expect(page).toHaveURL(/\/counter\/?$/)
}
test('cashier display and staff clock verify both ends of an attendance record', async ({ page, browser, baseURL }, info) => {
  const counter = await browser.newContext({ baseURL })
  const cashier = await counter.newPage()
  try {
    await login(cashier, 'shift-keeper')
    await cashier.goto('/counter/shifts?view=clock')
    const setup = cashier.getByRole('link',{name:'تنظیم محدوده کافه'})
    if (await setup.isVisible()) await setup.click()
    else {
      await cashier.goto('/counter/shifts?view=month')
      await cashier.getByText('بازه گزارش و تنظیمات حضور', { exact: true }).click()
      await cashier.getByRole('button', { name:'تنظیم محدوده کافه' }).click()
    }
    const form = cashier.getByRole('dialog', {name:'محدوده محل کافه'})
    await expect(form).toBeVisible()
    await form.getByRole('checkbox').check()
    await counter.grantPermissions(['geolocation'],{origin:baseURL})
    await counter.setGeolocation({latitude:0,longitude:0,accuracy:5})
    await form.getByRole('button',{name:'استفاده از مکان فعلی من در کافه'}).click()
    await expect(form.getByLabel('عرض جغرافیایی مرکز')).toHaveValue('0')
    await expect(form.getByLabel('طول جغرافیایی مرکز')).toHaveValue('0')
    await form.getByLabel('شعاع به متر').fill('90')
    await form.getByRole('button',{name:'ذخیره محدوده'}).click()
    await expect(form).not.toBeVisible()
    await counter.clearCookies()
    await login(cashier, 'shift-register')
    // A fast local wall clock must not hide the still-valid code from the server.
    await cashier.addInitScript(() => {
      const actualNow = Date.now
      Date.now = () => actualNow() + 75_000
    })
    await cashier.goto('/counter/shifts/cashier')
    const terminal = cashier.getByRole('region', { name: 'نمایشگر صندوق' })
    const display = terminal.locator('strong')
    await expect(display).toHaveText(/^[۰-۹]{6}$/)
    async function freshCashierCode() {
      await expect(terminal.getByRole('progressbar')).toHaveAttribute('value', /^(?:[2-5]\d|60)$/, { timeout: 35_000 })
      await expect(display).toHaveText(/^[۰-۹]{6}$/)
      return (await display.textContent())!.trim()
    }
    await login(page,'shift-member')
    await page.goto('/counter/shifts/cashier')
    await expect(page).not.toHaveURL(/\/cashier$/)
    const clockPath = '/counter/shifts?view=clock'
    await page.goto(clockPath)
    await expect(page.getByRole('form', { name:'ثبت با کد صندوق' })).toBeVisible()
    const receiptIds = (view: Page) => view.getByRole('region', { name:'رسیدهای امروز' }).getByRole('article')
      .evaluateAll(rows => rows.map(row => row.getAttribute('data-receipt-id')))
    // Other viewport projects may have already completed attendance today.
    const existingReceipts = await receiptIds(page)
    const staffSession = await page.context().storageState()
    const browserOptions = { baseURL, storageState: staffSession, viewport: page.viewportSize() ?? undefined }
    const insecureContext = await browser.newContext(browserOptions)
    try {
      await insecureContext.addInitScript(() => {
        Object.defineProperty(window, 'isSecureContext', { value: false })
      })
      const insecure = await insecureContext.newPage()
      await insecure.goto(clockPath)
      await expect(insecure.getByText('این صفحه را با نشانی امن (HTTPS) باز کن تا مرورگر بتواند مکانت را دریافت کند.',
        { exact: true })).toBeVisible()
      await expect(insecure.getByText('بعد از باز کردن صفحه در مرورگر، کد همان لحظه را از صندوق بگیر.',
        { exact: true })).toBeVisible()
      await expect(insecure.getByRole('form', { name:'ثبت با کد صندوق' })).toHaveCount(0)
      await expect(insecure.getByLabel(/کد شش‌رقمی/)).toHaveCount(0)
      expect(await receiptIds(insecure)).toEqual(existingReceipts)
    } finally { await insecureContext.close() }

    const deniedContext = await browser.newContext(browserOptions)
    try {
      await deniedContext.addInitScript(() => {
        Object.defineProperty(navigator.geolocation, 'getCurrentPosition', {
          value: (_success: PositionCallback, fail: PositionErrorCallback) =>
            fail({ code: 1, message: 'Denied', PERMISSION_DENIED: 1, POSITION_UNAVAILABLE: 2, TIMEOUT: 3 }),
        })
      })
      const denied = await deniedContext.newPage()
      await denied.goto(clockPath)
      const form = denied.getByRole('form', { name:'ثبت با کد صندوق' })
      await expect(form).toBeVisible()
      const input = form.getByLabel(/کد شش‌رقمی/)
      await input.fill('123456')
      const punch = form.getByRole('button', { name:'ثبت ورود', exact:true })
      const writes: string[] = []
      denied.on('request', request => { if (request.method() === 'POST') writes.push(request.url()) })
      await punch.click()
      await expect(form.getByRole('alert')).toHaveText(
        'دسترسی مکان برای سایت بسته است. در تنظیمات مرورگر یا گوشی اجازه بده و دوباره ثبت کن.',
      )
      await expect(input).toHaveValue('۱۲۳۴۵۶')
      await expect(punch).toBeEnabled()
      expect(writes).toHaveLength(0)
      expect(await receiptIds(denied)).toEqual(existingReceipts)
    } finally { await deniedContext.close() }
    await page.context().grantPermissions(['geolocation'],{origin:baseURL})
    const accurateFix = { latitude: 0, longitude: 0, accuracy: 5 }
    await page.context().setGeolocation(accurateFix)
    await page.goto(clockPath)
    if (info.project.name === '320') {
      const stalled = await page.context().newPage()
      try {
        await stalled.clock.install()
        await stalled.goto(clockPath)
        const isAction = (request: Request) => request.method() === 'POST' && !!request.headers()['next-action']
        await stalled.route(url => url.pathname === '/counter/shifts' && url.searchParams.get('view') === 'clock', route => {
          // Hold the write inside the test browser so nothing reaches the database.
          if (!isAction(route.request())) return route.continue()
        })
        const form = stalled.getByRole('form', { name: 'ثبت با کد صندوق' })
        await form.getByLabel(/کد شش‌رقمی/).fill(await freshCashierCode())
        await Promise.all([stalled.waitForRequest(isAction), form.getByRole('button', { name: 'ثبت ورود', exact: true }).click()])
        await expect(form.getByRole('button', { name: 'در حال ثبت ساعت…', exact: true })).toBeDisabled()
        await stalled.clock.runFor(8500)
        await expect(form.getByRole('status')).toContainText('پیش از تلاش دوباره، آخرین رسیدت را بررسی کن')
        const reload = form.getByRole('button', { name: 'بازخوانی و بررسی رسید', exact: true })
        await Promise.all([stalled.waitForEvent('domcontentloaded'), reload.click()])
        await expect(form.getByLabel(/کد شش‌رقمی/)).toHaveValue('')
        expect(await receiptIds(stalled)).toEqual(existingReceipts)
      } finally { await stalled.close() }
    }
    const activeReceipt = page.getByRole('region', { name: 'رسیدهای امروز' }).getByRole('article')
      .filter({ hasText: 'نوبت باز است' })
    for (const label of ['ثبت ورود','ثبت خروج']) {
      const sheet = page.getByRole('form',{name:'ثبت با کد صندوق'})
      const submit = sheet.getByRole('button',{name:label,exact:true})
      await expect(submit).toBeDisabled()
      const otherAction = label === 'ثبت ورود' ? 'ثبت خروج' : 'ثبت ورود'
      await expect(page.getByRole('button', { name: otherAction, exact: true })).toHaveCount(0)
      if (label === 'ثبت خروج') {
        const tracking = await page.context().newPage()
        try {
          await tracking.goto('/counter/shifts?view=month&section=queue')
          await expect(tracking.getByText('نوبتی برای بررسی وجود ندارد.')).toBeVisible()
          await tracking.getByRole('navigation', { name:'وضعیت نوبت حضور' }).getByRole('link', { name:'در حال کار' }).click()
          await expect(tracking.getByRole('article')).toContainText('نوبت باز است')
          await expect(tracking.getByRole('button', {name:'بررسی نوبت',exact:true})).toHaveCount(0)
        } finally { await tracking.close() }
        await page.getByRole('button', { name: 'خروج قبلی را فراموش کردی؟' }).click()
        const restart = page.getByRole('dialog', { name: 'ورود تازه بعد از خروج فراموش‌شده' })
        await expect(restart.getByRole('button', { name: 'ثبت ورود تازه' })).toBeDisabled()
        await page.keyboard.press('Escape')
        await expect(restart).toBeHidden()
        await expect(submit).toBeVisible()
      }
      const input = sheet.getByLabel(/کد شش‌رقمی/)
      const fillCode = (value: string) => input.fill(value.slice(0, 3) + ' ' + value.slice(3))
      let retainedCode: string | undefined
      // The three viewports share one staff account and its cashier attempt limit.
      if (label === 'ثبت ورود' && info.project.name === '320') {
        const current = await freshCashierCode()
        const incorrect = current.slice(0,5) + (current.endsWith('۰') ? '۱' : '۰')
        await input.fill(incorrect)
        await submit.click()
        await expect(sheet.getByRole('alert')).toContainText('کد تازه صندوق را وارد کن')
        await expect(input).toHaveValue('')
        await expect(input).toBeFocused()
        await expect(submit).toBeDisabled()
        await expect(activeReceipt).toHaveCount(0)

        await page.context().setGeolocation({ ...accurateFix, accuracy: 76 })
        retainedCode = await freshCashierCode()
        await fillCode(retainedCode)
        await expect(submit).toBeEnabled()
        await submit.click()
        await expect(sheet.getByRole('alert')).toContainText('دقت مکان کافی نیست')
        await expect(input).toHaveValue(retainedCode)
        await expect(submit).toBeEnabled()
        await expect(activeReceipt).toHaveCount(0)
        await page.context().setGeolocation(accurateFix)
      }
      const cashierCode = await freshCashierCode()
      if (cashierCode !== retainedCode) await fillCode(cashierCode)
      await expect(input).toHaveValue(cashierCode)
      const actions: string[] = []
      const recordAction = (request: Request) => {
        if (request.method() === 'POST' && request.headers()['next-action']) actions.push(request.url())
      }
      page.on('request', recordAction)
      try {
        await submit.click()
        await expect(input).toHaveValue('')
        await expect(page.getByRole('status').filter({ hasText: label.replace('ثبت ', '') + ' ثبت شد' })).toBeVisible()
        expect(actions).toHaveLength(1)
      } finally { page.off('request', recordAction) }
      if (label === 'ثبت ورود') await expect(activeReceipt).toHaveCount(1)
    }
    await page.getByRole('link', { name: 'کارکرد این ماه' }).click()
    await page.getByRole('button', { name: 'دیدن کارکرد روزها' }).click()
    await expect(page.getByRole('heading', { name:'کارکرد روزها' })).toBeFocused()
    await page.getByText('تأخیر، اضافه‌کاری و اختلاف ساعت‌ها', { exact: true }).click()
    await page.getByRole('button',{name:'دیدن روزهای تأخیر ورود'}).click()
    await expect(page.getByRole('button',{name:/نمایش روزها: با تأخیر ورود/})).toBeVisible()
    await page.getByRole('link',{name:'پیگیری نوبت‌های من',exact:true}).click()
    await expect(page.getByRole('heading',{name:'پیگیری نوبت‌های من'})).toBeVisible()
    await expect(page.getByRole('group',{name:'بازه گزارش'})).toHaveCount(0)
    await expect(page).toHaveURL(/section=queue/)
    await page.reload()
    await expect(page.getByRole('heading',{name:'پیگیری نوبت‌های من'})).toBeVisible()
    await page.getByRole('link',{name:'گزارش فردی',exact:true}).click()
    await page.getByRole('button',{name:/نمایش روزها:/}).click()
    await page.getByRole('option',{name:'دارای ثبت حضور'}).click()
    const days = page.getByRole('region',{name:'کارکرد روزها'})
    const day = days.locator('summary').filter({ hasText: 'کار تأییدشده' }).first()
    await expect(day).toBeVisible()
    await day.click()
    await expect(days.getByText('داخل محدوده', { exact: true }).first()).toBeVisible()
  } finally { await counter.close() }
})

test('an open attendance clock shows a missed checkout when its review threshold passes', async ({ page }) => {
  requireShiftTestDatabase()
  const db = new Pool({ connectionString: process.env.DATABASE_URL })
  const today = tehranDate()
  const tomorrow = instant(moveDay(today, 1) + 'T00:00')
  const ahead = 120_000
  let receiptId: number | undefined
  let siteId: number | undefined
  try {
    await login(page, 'shift-member')
    await page.goto('/counter/shifts?view=clock')
    // The real midnight refresh is exercised separately from a foreground timer update.
    test.skip(tomorrow - Date.now() < ahead + 30_000, 'Foreground cutoff simulation keeps the same Tehran date')
    const { rows: [person] } = await db.query<{ id: number }>('SELECT id FROM users WHERE username = $1', ['shift-member'])
    const { rows: [site] } = await db.query<{ id: number }>(`
      INSERT INTO attendance_sites (code, fence) VALUES ('cafe', $1::jsonb)
      ON CONFLICT (code) DO NOTHING RETURNING id
    `, [JSON.stringify({ latitude: 0, longitude: 0, radius: 90 })])
    siteId = site?.id
    const { rows: [receipt] } = await db.query<{ id: number }>(`
      INSERT INTO attendance_entries (person_id, revision, status, arrival, start)
      VALUES ($1, 1, 'open', 'inside', $2) RETURNING id
    `, [person.id, new Date(Date.now() - 16 * 3_600_000 + 90_000).toISOString()])
    receiptId = receipt.id

    await page.clock.install()
    await page.reload()
    await expect(page.getByRole('heading', { name: 'پایان کار؟ خروجت را ثبت کن', exact: true })).toBeVisible()
    await expect(page.getByRole('form', { name: 'ثبت با کد صندوق' })).toBeVisible()
    await page.clock.fastForward(ahead)
    await expect(page.getByRole('heading', { name: 'خروج نوبت قبلی را مشخص کن', exact: true })).toBeVisible()
    await expect(page.getByText('از آخرین ورود بیش از ۱۶ ساعت گذشته. مدیر این نوبت را بررسی می‌کند.', { exact: true })).toBeVisible()
    await expect(page.getByRole('button', { name: 'ثبت خروج', exact: true })).toBeVisible()
  } finally {
    if (receiptId) await db.query('DELETE FROM attendance_entries WHERE id = $1', [receiptId])
    if (siteId) await db.query('DELETE FROM attendance_sites WHERE id = $1', [siteId])
    await db.end()
  }
})

test('a calendar shift reaches the staff clock and the manager sees its approved receipt and deviations', async ({ page, browser, baseURL }) => {
  requireShiftTestDatabase()
  const db = new Pool({ connectionString: process.env.DATABASE_URL })
  const memberName = 'همکار گردش شیفت'
  const viewport = page.viewportSize() ?? undefined
  const mobile = (viewport?.width ?? 1280) < 700
  const browserOptions = { baseURL, viewport, isMobile: mobile, hasTouch: mobile, locale: 'fa-IR', timezoneId: 'Asia/Tehran' }
  const counter = await browser.newContext(browserOptions)
  const employee = await browser.newContext(browserOptions)
  let cleanup: { person: number; start: string; end: string; since: Date } | undefined
  try {
    const { rows: [{ id: person, now }] } = await db.query<{ id: number; now: Date }>(
      'SELECT id, now() AS now FROM users WHERE username = $1', ['shift-handoff'],
    )
    const day = tehranDate(now)
    const midnight = instant(day + 'T00:00')
    // Both live punches must share the report day. The scheduled end may be tomorrow.
    test.skip(instant(moveDay(day, 1) + 'T00:00') - now.getTime() < 180_000,
      'This scenario compares both live punches in one Tehran report day.')
    const start = tehranMinute(new Date(Math.max(midnight, now.getTime() - 35 * 60_000)))
    const end = tehranMinute(new Date(now.getTime() + 60 * 60_000))
    const shift = { start, end }
    cleanup = { person, start, end, since: now }
    const timeRange = spanLabel(shift)
    const exact = (name: string) => ({ name, exact: true })

    await login(page, 'shift-keeper')
    let { rows: [{ fence } = { fence: null }] } = await db.query<{
      fence: { latitude: number; longitude: number; radius: number } | null
    }>(`SELECT fence FROM attendance_sites WHERE code = 'cafe'`)
    if (!fence) {
      await page.goto('/counter/shifts?view=month')
      await page.getByText('بازه گزارش و تنظیمات حضور', { exact: true }).click()
      await page.getByRole('button', exact('تنظیم محدوده کافه')).click()
      const venue = page.getByRole('dialog', exact('محدوده محل کافه'))
      await page.context().grantPermissions(['geolocation'], { origin: baseURL })
      await page.context().setGeolocation({ latitude: 0, longitude: 0, accuracy: 5 })
      await venue.getByRole('checkbox').check()
      await venue.getByRole('button', exact('استفاده از مکان فعلی من در کافه')).click()
      await expect(venue.getByLabel('عرض جغرافیایی مرکز')).toHaveValue('0')
      await expect(venue.getByLabel('طول جغرافیایی مرکز')).toHaveValue('0')
      await venue.getByLabel('شعاع به متر').fill('90')
      await venue.getByRole('button', exact('ذخیره محدوده')).click()
      await expect(venue).toBeHidden()
      fence = { latitude: 0, longitude: 0, radius: 90 }
    }

    await page.goto('/counter/shifts?day=' + day)
    await page.getByRole('button', exact('افزودن شیفت برای ' + memberName)).click()
    const editor = page.getByRole('dialog', exact('افزودن شیفت'))
    await editor.getByLabel('ساعت آغاز', { exact: true }).fill(start.slice(11))
    const endDay = end.slice(0, 10)
    if (endDay !== day) {
      await editor.getByRole('button', exact('انتخاب روز پایان')).click()
      const picker = page.getByRole('dialog', exact('انتخاب روز پایان'))
      const target = picker.locator(`[data-date="${endDay}"]`)
      if (!await target.count()) await picker.getByRole('button', exact('ماه بعد')).click()
      await target.click()
    }
    await editor.getByLabel('ساعت پایان', { exact: true }).fill(end.slice(11))
    await editor.getByRole('button', exact('ثبت شیفت')).click()
    await expect(editor).toBeHidden()

    await employee.grantPermissions(['geolocation'], { origin: baseURL })
    const inside = { latitude: fence.latitude, longitude: fence.longitude, accuracy: 5 }
    await employee.setGeolocation({ ...inside, latitude: inside.latitude + (inside.latitude < 0 ? 1 : -1) })
    const cashier = await counter.newPage()
    const staff = await employee.newPage()
    await login(cashier, 'shift-register')
    await cashier.goto('/counter/shifts/cashier')
    const terminal = cashier.getByRole('region', exact('نمایشگر صندوق'))
    const code = terminal.locator('strong')
    await login(staff, 'shift-handoff')
    await staff.goto('/counter/shifts?view=clock')
    await expect(staff.getByText(toFaDigits(start.slice(11)) + ' تا ' + toFaDigits(end.slice(11)), { exact: true })).toBeVisible()
    const receipts = staff.getByRole('region', exact('رسیدهای امروز'))
    async function enterCashierCode() {
      await expect(terminal.getByRole('progressbar')).toHaveAttribute('value', /^(?:[2-5]\d|60)$/, { timeout: 35_000 })
      await expect(code).toHaveText(/^[۰-۹]{6}$/)
      await staff.getByRole('form', exact('ثبت با کد صندوق')).getByLabel(/کد شش‌رقمی/).fill((await code.textContent())!.trim())
    }
    const attempt = staff.getByRole('form', exact('ثبت با کد صندوق'))
    await enterCashierCode()
    await attempt.getByRole('button', exact('ثبت ورود')).click()
    await expect(attempt.getByRole('alert')).toContainText('بیرون محدوده کافه هستی. ساعت ثبت نشد.')
    await expect(receipts.getByRole('article')).toHaveCount(0)
    await employee.setGeolocation(inside)
    let receiptId = ''
    for (const action of ['ورود', 'خروج']) {
      const punch = staff.getByRole('form', exact('ثبت با کد صندوق'))
      await expect(punch).toBeVisible()
      await enterCashierCode()
      await punch.getByRole('button', exact('ثبت ' + action)).click()
      await expect(staff.getByRole('status').filter({ hasText: action + ' ثبت شد' })).toBeVisible()
      if (action === 'ورود') {
        const open = receipts.getByRole('article').filter({ hasText: 'نوبت باز است' })
        await expect(open).toBeVisible()
        receiptId = (await open.getAttribute('data-receipt-id'))!
        expect(receiptId).toMatch(/^\d+$/)
      }
    }
    const ownedReceipt = `article[data-receipt-id="${receiptId}"]`
    await expect(receipts.locator(ownedReceipt)).toContainText('تأییدشده')

    const { rows: [persisted] } = await db.query<{
      start: Date; end: Date; status: string; arrival: string; departure: string
    }>(`SELECT start, "end", status, arrival, departure FROM attendance_entries WHERE id = $1 AND person_id = $2`,
      [receiptId, person])
    expect(persisted).toMatchObject({ status: 'approved', arrival: 'inside', departure: 'inside' })
    const late = persisted.start.getTime() - instant(start)
    const early = instant(end) - persisted.end.getTime()
    const worked = persisted.end.getTime() - persisted.start.getTime()
    expect(late).toBeGreaterThan(0)
    expect(early).toBeGreaterThan(0)
    expect(worked).toBeGreaterThan(0)

    await page.getByRole('link', exact('کارکرد ماه')).click()
    const team = page.getByRole('region', exact('کارکرد تیم'))
    await team.getByRole('link', { name: new RegExp('^' + memberName) }).click()
    const total = page.getByRole('region', exact('جمع کارکرد'))
    await expect(total.getByRole('heading', exact(memberName))).toBeVisible()
    await expect(total.getByText('ساعت کارِ تأییدشده', { exact: true }).locator('..').locator('dd')).toHaveText(elapsed(worked))

    await total.getByRole('button', exact('تنظیم ساعت کاری')).click()
    const duty = page.getByRole('dialog', exact('موظفی ' + memberName))
    await duty.getByLabel('تاریخ اثر').fill(day)
    await duty.getByLabel('ساعت روزانه').fill('۸')
    await duty.getByLabel('دقیقه اضافه بر ساعت').fill('۰')
    for (const weekday of await duty.getByRole('checkbox').all()) await weekday.check()
    await duty.getByRole('button', exact('ذخیره موظفی')).click()
    await expect(duty).toBeHidden()
    await expect(total.getByText(/^ساعت کاری مورد انتظار/).locator('..').getByText('۸ ساعت', { exact: true })).toBeVisible()

    const dayReport = page.getByRole('region', exact('کارکرد روزها')).locator('details')
      .filter({ has: page.getByText(dateLabel(day), { exact: true }) })
    await dayReport.locator(':scope > summary').click()
    const part = dayReport.getByText(timeRange, { exact: true }).locator('..')
    await expect(part).toContainText(elapsed(late) + ' تأخیر ورود')
    await expect(part).toContainText(elapsed(early) + ' خروج زودتر')
    const receipt = dayReport.locator(ownedReceipt)
    await expect(receipt).toContainText('تأییدشده')
    await expect(receipt.getByText('داخل محدوده', { exact: true })).toHaveCount(2)
    await expect(receipt.locator('time').nth(0)).toHaveAttribute('datetime', persisted.start.toISOString())
    await expect(receipt.locator('time').nth(1)).toHaveAttribute('datetime', persisted.end.toISOString())
  } finally {
    await employee.close()
    await counter.close()
    if (cleanup) {
      const { person, start, end, since } = cleanup
      await db.query('DELETE FROM attendance_plans WHERE person_id = $1 AND effective = $2 AND created_at >= $3',
        [person, start.slice(0, 10), since])
      await db.query('DELETE FROM attendance_entries WHERE person_id = $1 AND start >= $2', [person, since])
      await db.query('DELETE FROM staff_shifts WHERE person_id = $1 AND start = $2 AND "end" = $3 AND created_at >= $4',
        [person, start, end, since])
    }
    await db.end()
  }
})

test('a fresh arrival sends the prior month’s missed checkout to review and keeps its receipt reachable', async ({ page, browser, baseURL }) => {
  requireShiftTestDatabase()
  const db = new Pool({ connectionString: process.env.DATABASE_URL })
  const counter = await browser.newContext({ baseURL })
  const cashier = await counter.newPage()
  const current = toJalali(tehranDate())
  const { jy, jm } = addMonths(current.jy, current.jm, -1)
  const { end: oldDay } = monthsRange(jy, jm)
  const oldMonth = jy + '-' + jm
  const clockURL = '/counter/shifts?view=clock'
  let memberId: number | undefined
  let previousId: number | undefined
  let testSiteId: number | undefined
  try {
    const { rows: [person] } = await db.query<{ id: number }>('SELECT id FROM users WHERE username = $1', ['shift-member'])
    memberId = person.id
    const { rows: [testSite] } = await db.query<{ id: number }>(`
      INSERT INTO attendance_sites (code, fence) VALUES ('cafe', $1::jsonb)
      ON CONFLICT (code) DO NOTHING RETURNING id
    `, [JSON.stringify({ latitude: 0, longitude: 0, radius: 90 })])
    testSiteId = testSite?.id
    const { rows: [{ fence }] } = await db.query<{ fence: { latitude: number; longitude: number; radius: number } }>(
      `SELECT fence FROM attendance_sites WHERE code = 'cafe'`,
    )
    const { rows: [previous] } = await db.query<{ id: number }>(`
      INSERT INTO attendance_entries (person_id, revision, status, arrival, start)
      VALUES ($1, 1, 'open', 'inside', $2) RETURNING id
    `, [memberId, new Date(instant(oldDay + 'T22:00')).toISOString()])
    previousId = previous.id

    await login(cashier, 'shift-register')
    await cashier.goto('/counter/shifts/cashier')
    const display = cashier.getByRole('region', { name: 'نمایشگر صندوق' })
    await page.context().grantPermissions(['geolocation'], { origin: baseURL })
    await page.context().setGeolocation({ latitude: fence.latitude, longitude: fence.longitude, accuracy: Math.min(5, fence.radius) })
    await login(page, 'shift-member')
    await page.goto(clockURL)
    await page.getByRole('button', { name: 'خروج قبلی را فراموش کردی؟', exact: true }).click()
    const restart = page.getByRole('dialog', { name: 'ورود تازه بعد از خروج فراموش‌شده' })
    await expect(restart).toBeVisible()
    const digits = display.locator('strong')
    await expect(display.getByRole('progressbar')).toHaveAttribute('value', /^(?:[2-5]\d|60)$/, { timeout: 35_000 })
    await expect(digits).toHaveText(/^[۰-۹]{6}$/)
    await restart.getByLabel(/کد شش‌رقمی/).fill((await digits.innerText()).replace(/\s/g, ''))
    await restart.getByRole('button', { name: 'ثبت ورود تازه', exact: true }).click()
    await expect(restart).toBeHidden()
    const success = page.getByRole('status').filter({ hasText: 'ورود تازه ثبت شد' })
    await expect(success).toContainText(/(?:نوبت|رسید) قبلی.*بررسی مدیر/)

    const previousReceipt = `article[data-receipt-id="${previousId}"]`
    const followup = page.getByRole('region', { name: 'پیگیری نوبت قبلی' })
    const previousLink = followup.getByRole('link', { name: 'دیدن رسید قبلی', exact: true })
    const immediateLink = page.getByRole('link', { name: 'دیدن رسید قبلی', exact: true })
    await expect(immediateLink).toBeVisible()
    await expect(immediateLink).toBeFocused()
    const oldHref = (await immediateLink.getAttribute('href'))!
    const oldURL = new URL(oldHref, page.url())
    expect(oldURL.pathname).toBe('/counter/shifts')
    expect(oldURL.searchParams.get('month')).toBe(oldMonth)
    expect(oldURL.searchParams.get('receiptDay')).toBe(oldDay)
    expect(oldURL.searchParams.get('receiptId')).toBe(String(previousId))
    expect(oldURL.searchParams.has('person')).toBe(false)

    const today = page.getByRole('region', { name: 'رسیدهای امروز' })
    await expect(today.locator(previousReceipt)).toHaveCount(0)
    await expect(today.getByRole('article').filter({ hasText: 'نوبت باز است' })).toHaveCount(1)
    await immediateLink.click()
    const receipt = page.getByRole('region', { name: 'کارکرد روزها' }).locator(previousReceipt)
    await expect(receipt).toBeFocused()
    await expect(receipt).toHaveAttribute('data-receipt-target', '')
    await expect(receipt).toContainText('خروج ثبت نشده • نیازمند بررسی')
    await expect(receipt).toContainText('۲۲:۰۰')

    await page.goto(clockURL)
    await page.reload()
    await expect(previousLink).toHaveAttribute('href', oldHref)
    await expect(today.getByRole('article').filter({ hasText: 'نوبت باز است' })).toBeVisible()

    await counter.clearCookies()
    const manager = cashier
    await login(manager, 'shift-keeper')
    const reviewQuery = new URLSearchParams({
      view: 'month', section: 'queue', queueScope: 'report', person: String(memberId), month: oldMonth, through: oldDay,
    })
    await manager.goto('/counter/shifts?' + reviewQuery)
    const pending = manager.getByRole('region', { name: 'بررسی نوبت‌های حضور' }).locator(previousReceipt)
    await pending.getByRole('button', { name: 'بررسی نوبت', exact: true }).click()
    const review = manager.getByRole('dialog', { name: /بررسی نوبت/ })
    const reason = 'خروج در دفتر صندوق تأیید شد'
    await review.getByLabel('ساعت خروج', { exact: true }).fill('۲۳')
    await review.getByLabel('دلیل تصمیم').fill(reason)
    await review.getByRole('button', { name: 'ثبت تصمیم', exact: true }).click()
    await expect(review).toBeHidden()

    await page.goto(clockURL)
    await expect(followup.locator('a[href="' + oldHref + '"]')).toHaveCount(0)
    await page.goto(oldHref)
    await expect(receipt).toBeFocused()
    await expect(receipt).toContainText('خروج ثبت‌شده توسط مدیر')
    await expect(receipt).toContainText('۲۳:۰۰')
    await receipt.getByText('سابقه بررسی مدیر', { exact: true }).click()
    await expect(receipt.getByText(reason, { exact: true })).toBeVisible()
  } finally {
    await counter.close()
    // Only this fixture and the new self-punch it may have already created.
    if (previousId) await db.query('DELETE FROM attendance_entries WHERE person_id = $1 AND id >= $2', [memberId, previousId])
    if (testSiteId) await db.query('DELETE FROM attendance_sites WHERE id = $1', [testSiteId])
    await db.end()
  }
})

test('the clock shows the signed-in person’s Tehran day and opens their next shift', async ({ page }) => {
  requireShiftTestDatabase()
  const db = new Pool({ connectionString: process.env.DATABASE_URL })
  const shiftIds: number[] = []
  const today = tehranDate()
  const yesterday = moveDay(today, -1)
  const tomorrow = moveDay(today, 1)

  async function seedShift(person: number, from: string, until: string) {
    const { rows: [shift] } = await db.query<{ id: number }>(`
      INSERT INTO staff_shifts (person_id, start, "end") VALUES ($1, $2, $3) RETURNING id
    `, [person, from, until])
    shiftIds.push(shift.id)
    await db.query(`
      INSERT INTO staff_shifts_segments (_order, _parent_id, id, start, "end") VALUES (1, $1, $2, $3, $4)
    `, [shift.id, 'clock-today-' + shift.id, from, until])
    return shift.id
  }

  try {
    // This non-manager staff account has no weekly test shifts on the actual Tehran dates.
    const { rows: people } = await db.query<{ id: number; username: string }>(
      'SELECT id, username FROM users WHERE username IN ($1, $2)', ['shift-register', 'shift-member'],
    )
    const self = people.find(person => person.username === 'shift-register')!.id
    const coworker = people.find(person => person.username === 'shift-member')!.id
    const midnight = await seedShift(self, yesterday + 'T18:40', today + 'T00:00')
    await seedShift(self, today + 'T09:00', today + 'T12:00')
    await seedShift(self, today + 'T22:00', tomorrow + 'T02:00')
    await seedShift(coworker, today + 'T13:15', today + 'T14:45')
    await seedShift(self, tomorrow + 'T19:15', moveDay(tomorrow, 1) + 'T02:45')
    await seedShift(coworker, tomorrow + 'T13:15', tomorrow + 'T14:45')

    await login(page, 'shift-register')
    await page.clock.install()
    await page.goto('/counter/shifts?view=clock&person=' + coworker)
    const program = page.getByRole('region', { name: 'برنامه امروز', exact: true })
    const receipts = page.getByRole('region', { name: 'رسیدهای امروز', exact: true })
    const rows = program.getByRole('listitem')
    await expect(receipts.getByRole('heading', { name: 'رسیدهای امروز', exact: true })).toBeVisible()
    await expect(program.getByRole('heading', { name: 'برنامه امروز', exact: true })).toBeVisible()
    await expect(receipts.getByRole('heading', { name: 'برنامه امروز', exact: true })).toHaveCount(0)
    await expect(rows).toHaveCount(2)
    await expect(program).not.toContainText('ادامه از دیروز')
    await expect(program).not.toContainText('۱۳:۱۵')

    // Substitute the midnight boundary fixture so the member never has overlapping work.
    await db.query('DELETE FROM staff_shifts WHERE id = $1', [midnight])
    await seedShift(self, yesterday + 'T22:00', today + 'T06:00')
    await page.reload()
    await expect(rows).toHaveCount(3)
    await expect(rows.filter({ hasText: '۰۰:۰۰ تا ۰۶:۰۰' })).toContainText('ادامه از دیروز')
    await expect(rows.filter({ hasText: '۰۹:۰۰ تا ۱۲:۰۰' })).toBeVisible()
    await expect(rows.filter({ hasText: '۲۲:۰۰ تا ۰۲:۰۰' })).toContainText('پایان فردا')
    await expect(program).not.toContainText('۱۳:۱۵')
    const next = program.getByRole('link', { name: /شیفت بعدی/ })
    const now = tehranMinute(new Date())
    if (now < today + 'T22:00') {
      const startsThisDay = now < today + 'T09:00' ? '۰۹:۰۰ تا ۱۲:۰۰' : '۲۲:۰۰ تا ۰۲:۰۰'
      await expect(next).toContainText(startsThisDay)
      await page.clock.fastForward(instant(today + 'T22:00') - Date.now() + 2000)
    }
    await expect(next).toHaveCount(1)
    await expect.poll(async () => {
      // Rendering can finish before the clock's live interval has been installed.
      await page.clock.fastForward(15_000)
      return next.textContent()
    }).toContain('۱۹:۱۵ تا ۰۲:۴۵')
    await expect(next).toContainText('پایان')
    await expect(next).toHaveAttribute('href', '/counter/shifts?day=' + tomorrow + '&person=' + self + '&focusMinute=1155')
    await next.click()
    await expect(page.getByRole('region', { name: 'تقویم روزانه' })).toContainText('۱۹:۱۵ تا ۲۴:۰۰')

    await db.query('DELETE FROM staff_shifts WHERE id = ANY($1::int[])', [shiftIds])
    await page.goto('/counter/shifts?view=clock')
    await expect(next).toHaveCount(0)
    await expect(program).toContainText('شیفتی از امروز به بعد ثبت نشده.')
    await expect(program.getByRole('link', { name: 'دیدن تقویم', exact: true })).toBeVisible()
  } finally {
    if (shiftIds.length) await db.query('DELETE FROM staff_shifts WHERE id = ANY($1::int[])', [shiftIds])
    await db.end()
  }
})

test('coverage uses the same role across legacy spellings in needs, proposals and the calendar', async ({ page }, info) => {
  requireShiftTestDatabase()
  const db = new Pool({ connectionString: process.env.DATABASE_URL })
  const day = moveDay('2098-08-01', ['320', '390', '1280'].indexOf(info.project.name))
  const role = 'سالن دار آزمایشی'
  const signature = JSON.stringify([role, '09:00', '10:00', 127])
  let employee: { id: number; title: string | null; name: string } | undefined
  try {
    employee = (await db.query<{ id: number; title: string | null; name: string }>(
      "SELECT id, title, name FROM users WHERE username = 'shift-handoff'",
    )).rows[0]
    if (!employee) throw Error('Missing test staff account')
    await db.query('UPDATE users SET title = $1 WHERE id = $2', ['سالن‌دار آزمایشی', employee.id])
    await db.query(`INSERT INTO shift_coverage (signature, role, "from", until, weekdays, count)
      VALUES ($1, $2, '09:00', '10:00', 127, 2)`, [signature, role])

    await login(page, 'shift-keeper')
    await page.goto('/counter/shifts?day=' + day)
    await page.getByRole('button', { name: 'پیشنهاد چیدمان', exact: true }).click()
    const desk = page.getByRole('dialog', { name: 'پیشنهاد چیدمان', exact: true })
    const roleBand = desk.getByRole('region', { name: role, exact: true })
    const proposals = desk.getByRole('region', { name: 'شیفت‌های پیشنهادی', exact: true })
    await expect(proposals.getByRole('checkbox', { name: new RegExp(employee.name) })).toBeChecked()
    await expect(roleBand).toContainText('کمبود ۱ ' + role)
    await desk.getByRole('button', { name: 'نیروی لازم', exact: true }).click()
    const stored = desk.getByRole('article').filter({ hasText: role })
    await expect(stored).toBeVisible()
    await expect(stored.getByText('همکاری با این عنوان ثبت نشده است.')).toHaveCount(0)
    await desk.getByRole('button', { name: 'افزودن نیاز', exact: true }).click()
    await desk.getByRole('button', { name: /^عنوان کاری:/ }).click()
    await desk.getByRole('option', { name: 'عنوان دیگری وارد کن', exact: true }).click()
    await desk.getByLabel('نام عنوان دیگر', { exact: true }).fill('سالن‌دار آزمایشی')
    await desk.getByLabel('از ساعت', { exact: true }).fill('۹')
    await desk.getByLabel('تا ساعت', { exact: true }).fill('۱۰')
    await desk.getByLabel('تا ساعت', { exact: true }).blur()
    await expect(desk.getByRole('status').filter({ hasText: 'از قبل یک نیاز ثبت شده است' })).toBeVisible()
    await expect(desk.getByRole('button', { name: 'ذخیره نیاز این بازه', exact: true })).toBeDisabled()
    await expect(desk.getByRole('button', { name: 'ذخیره و افزودن نقش دیگر', exact: true })).toBeDisabled()
    if (info.project.name === '390') {
      const { default: AxeBuilder } = await import('@axe-core/playwright')
      const audit = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
      expect(audit.violations.filter(violation => ['serious', 'critical'].includes(violation.impact ?? ''))
        .map(violation => [violation.id, violation.nodes.map(node => node.target)])).toEqual([])
    }
    await desk.getByRole('button', { name: 'ویرایش نیاز ثبت‌شده', exact: true }).click()
    await expect(desk.getByLabel('تعداد نفرات')).toHaveValue('۲')
    await expect(desk.getByRole('button', { name: 'عنوان کاری: ' + role, exact: true })).toBeVisible()
    await expect(desk.getByText('همکارهای دارای این عنوان در فهرست کارکنان • ۱ نفر')).toBeVisible()
    await desk.getByRole('button', { name: 'لغو', exact: true }).click()
    await desk.getByRole('button', { name: 'پیشنهادها', exact: true }).click()

    await roleBand.getByRole('button', { name: 'دیدن بازه در تقویم', exact: true }).click()
    const calendar = page.getByRole('region', { name: 'تقویم روزانه' })
    const rows = calendar.locator('[data-calendar-member]')
    await expect(rows).toHaveCount(1)
    await expect(rows.first()).toHaveAttribute('data-calendar-member', employee.name)
    await calendar.getByRole('button', { name: 'افزودن شیفت همین بازه', exact: true }).click()
    const editor = page.getByRole('dialog', { name: 'افزودن شیفت', exact: true })
    await expect(editor.getByRole('checkbox', { name: employee.name, exact: true })).toBeVisible()
    await editor.getByRole('button', { name: 'لغو', exact: true }).click()
    await calendar.getByRole('button', { name: 'بازگشت به پیشنهادها', exact: true }).click()
    await desk.getByRole('button', { name: 'ثبت ۱ بازه پیشنهادی در تقویم', exact: true }).click()
    await expect(desk.getByText('۱ شیفت پیشنهادی در تقویم ثبت شد.')).toBeVisible()
    await expect(roleBand.getByText('در برنامه').locator('..')).toContainText('۱ نفر')
  } finally {
    await db.query('DELETE FROM shift_coverage WHERE signature = $1', [signature])
    if (employee) {
      await db.query('DELETE FROM staff_shifts WHERE person_id = $1 AND start = $2', [employee.id, day + 'T09:00'])
      await db.query('UPDATE users SET title = $1 WHERE id = $2', [employee.title, employee.id])
    }
    await db.end()
  }
})

test('manager reviews overlapping roles, absence and residual shortage before accepting shifts', async ({page, browser, browserName, baseURL}, info) => {
  await login(page,'shift-keeper')
  const day = '2095-06-' + (info.project.name === '320' ? '12' : info.project.name === '390' ? '13' : '14')
  const staff = await browser.newPage({ baseURL })
  try {
    await login(staff, 'shift-member')
    await staff.goto('/counter/shifts?day=' + day)
    await staff.getByRole('button', { name: 'اعلام عدم حضور من', exact: true }).click()
    const absence = staff.getByRole('dialog')
    await absence.getByLabel('ساعت آغاز', { exact:true }).fill('۱۰')
    await absence.getByLabel('ساعت پایان', { exact:true }).fill('۱۱')
    await absence.getByLabel('دلیل عدم حضور', { exact:true }).fill('کلاس دانشگاه')
    await absence.getByRole('button', { name:'ثبت عدم حضور', exact:true }).click()
    await expect(absence).toBeHidden()
  } finally {
    await staff.close()
  }
  await page.goto('/counter/shifts?day=' + day)
  const timetable = page.getByRole('region', { name:'تقویم روزانه' })
  const grid = timetable.getByRole('region', { name:'جدول ساعت‌های کاری', exact:true })
  const rows = grid.locator('[data-calendar-member]')
  async function filterCalendar(name: string) {
    await timetable.getByRole('button', { name:/^همکار:/ }).click()
    await page.getByRole('listbox', { name:'نمایش برنامه', exact:true })
      .getByRole('option', { name, exact:true }).click()
    await expect(timetable.getByRole('button', { name:'همکار: ' + name, exact:true })).toBeVisible()
  }
  await filterCalendar('صندوق آزمایشی')
  await expect(rows).toHaveCount(1)
  await expect(rows.first()).toHaveAttribute('data-calendar-member', 'صندوق آزمایشی')
  await page.getByRole('button',{name:'پیشنهاد چیدمان'}).click()
  const planner = page.getByRole('dialog',{name:'پیشنهاد چیدمان'})
  const needs = planner.getByRole('button',{name:'نیروی لازم',exact:true})
  const add = planner.getByRole('button',{name:'افزودن نیاز',exact:true})
  const role = planner.getByRole('button', { name: /^عنوان کاری:/ })
  const roles = planner.getByRole('listbox', { name: 'عنوان کاری', exact: true })
  const savedNeeds = planner.getByRole('region', { name: 'نیازهای ثبت‌شده', exact:true })
  const unstaffed = savedNeeds.getByRole('article').filter({ hasText:'عنوان آزمایشی بدون همکار' })
  const workingRole = savedNeeds.getByRole('article').filter({ hasText:'باریستا' })
  async function addNeed() {
    await needs.click()
    await expect(role.or(add).first()).toBeVisible()
    if (!await role.isVisible()) await add.click()
    await expect(role).toBeVisible()
  }
  await addNeed()
  await role.press('Enter')
  await expect(roles).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(roles).toBeHidden()
  await expect(role).toBeFocused()
  async function chooseRole(name: string) {
    await role.click()
    await roles.getByRole('option', { name, exact: true }).click()
  }
  await chooseRole('عنوان دیگری وارد کن')
  await planner.getByLabel('نام عنوان دیگر', { exact: true }).fill('عنوان آزمایشی بدون همکار')
  await expect(planner.getByText('همکاری با این عنوان ثبت نشده است. این نیاز در چیدمان به‌صورت کمبود نیرو دیده می‌شود.')).toBeVisible()
  await planner.getByLabel('از ساعت').fill('۹')
  await planner.getByLabel('تا ساعت').fill('۱۳')
  await planner.getByLabel('تا ساعت').blur()
  await expect(planner.getByLabel('از ساعت')).toHaveValue('۰۹:۰۰')
  await expect(planner.getByLabel('تا ساعت')).toHaveValue('۱۳:۰۰')
  await planner.getByLabel('تعداد نفرات').fill('۱۰۰')
  await expect(planner.getByText('۱ تا ۹۹ نفر وارد کن.')).toBeVisible()
  await expect(planner.getByRole('button',{name:'ذخیره نیاز این بازه'})).toBeDisabled()
  await planner.getByLabel('تعداد نفرات').fill('۱')
  await planner.getByRole('button',{name:'ذخیره نیاز این بازه'}).click()
  await expect(planner.getByText('کمبود ۱ عنوان آزمایشی بدون همکار', { exact: true })).toBeVisible()
  await needs.click()
  await expect(unstaffed).toBeVisible()
  await expect(role).toBeHidden()
  await unstaffed.getByRole('button',{name:'ویرایش',exact:true}).click()
  await expect(planner.getByLabel('از ساعت')).toHaveValue('۰۹:۰۰')
  await expect(planner.getByLabel('تا ساعت')).toHaveValue('۱۳:۰۰')
  await planner.getByLabel('تا ساعت').fill('۱۲۳۰')
  await planner.getByLabel('تعداد نفرات').fill('۲')
  await planner.getByRole('button',{name:'ذخیره تغییرات نیاز',exact:true}).click()
  const unsupported = planner.getByRole('region', { name:'عنوان آزمایشی بدون همکار', exact:true })
  await expect(unsupported).toContainText('کمبود ۲ عنوان آزمایشی بدون همکار')
  await expect(unsupported).toContainText('۰۹:۰۰ تا ۱۲:۳۰')
  await expect(unsupported.getByText('برای این نقش همکار ثبت نشده است.', { exact:true })).toBeVisible()
  await expect(unsupported.getByRole('button', { name:'دیدن بازه در تقویم', exact:true })).toHaveCount(0)
  await addNeed()
  await chooseRole('باریستا')
  await expect(planner.getByText('همکارهای دارای این عنوان در فهرست کارکنان • ۱ نفر')).toBeVisible()
  await planner.getByLabel('از ساعت').fill('۹')
  await planner.getByLabel('تا ساعت').fill('۱۳')
  await planner.getByLabel('تعداد نفرات').fill('2')
  await planner.getByRole('button',{name:'ذخیره نیاز این بازه'}).click()
  await expect(planner.getByRole('button',{name:'پیشنهادها',exact:true})).toHaveAttribute('aria-pressed','true')
  const staffing = planner.getByRole('region', { name:'باریستا', exact:true })
  const beforeClass = staffing.getByRole('article').filter({ hasText:'۰۹:۰۰ تا ۱۰:۰۰' })
  const classTime = staffing.getByRole('article').filter({ hasText:'۱۰:۰۰ تا ۱۱:۰۰' })
  const afterClass = staffing.getByRole('article').filter({ hasText:'۱۱:۰۰ تا ۱۳:۰۰' })
  const proposed = planner.getByRole('region', { name:'شیفت‌های پیشنهادی', exact:true })
  const beforeClassName = /همکار آزمایشی.*۰۹:۰۰.*۱۰:۰۰/
  const afterClassName = /همکار آزمایشی.*۱۱:۰۰.*۱۳:۰۰/
  const beforeClassProposal = proposed.getByRole('checkbox', { name:beforeClassName })
  const afterClassProposal = proposed.getByRole('checkbox', { name:afterClassName })
  const register = planner.getByRole('button', { name:/بازه پیشنهادی در تقویم/ })
  const registerOne = 'ثبت ۱ بازه پیشنهادی در تقویم'
  await expect(classTime).toContainText('کمبود ۲ باریستا')
  await expect(classTime).toContainText('همکار آزمایشی')
  await expect(staffing.getByRole('article')).toHaveCount(3)
  await expect(unsupported).toBeVisible()
  await expect(beforeClassProposal).toBeChecked()
  await expect(afterClassProposal).toBeChecked()
  await expect(afterClass).toContainText('کمبود ۱ باریستا')
  await afterClassProposal.uncheck()
  await expect(register).toHaveText(registerOne)
  await expect(beforeClass.getByText('پیشنهادی', { exact:true }).locator('..')).toContainText('۱ نفر')
  await expect(afterClass.getByText('پیشنهادی', { exact:true }).locator('..')).toContainText('۰ نفر')
  await expect(afterClass).toContainText('کمبود ۲ باریستا')

  const coverageContext = timetable.getByRole('region', { name:'بررسی پوشش در تقویم', exact:true })
  const openClassCoverage = classTime.getByRole('button', { name:'دیدن بازه در تقویم', exact:true })
  const returnToPlan = coverageContext.getByRole('button', { name:'بازگشت به پیشنهادها', exact:true })
  await expect(classTime.getByText('پیشنهادی', { exact:true }).locator('..')).toContainText('۰ نفر')
  await openClassCoverage.click()
  await expect(planner).toBeHidden()
  await expect(coverageContext).toContainText('پوشش باریستا')
  await expect(coverageContext.getByRole('heading')).toBeFocused()
  await expect(coverageContext).toContainText('۱۰:۰۰ تا ۱۱:۰۰')
  await expect(rows).toHaveCount(1)
  await expect(rows.first()).toHaveAttribute('data-calendar-member', 'همکار آزمایشی')
  await expect(timetable.getByRole('button', { name:/همکار آزمایشی.*۱۰:۰۰.*۱۱:۰۰.*عدم حضور/ })).toBeInViewport()
  await coverageContext.getByRole('button', { name:'افزودن شیفت همین بازه', exact:true }).click()
  const draft = page.getByRole('dialog', { name:'افزودن شیفت', exact:true })
  await expect(draft.getByLabel('ساعت آغاز', { exact:true })).toHaveValue('۱۰:۰۰')
  await expect(draft.getByLabel('ساعت پایان', { exact:true })).toHaveValue('۱۱:۰۰')
  const members = draft.getByRole('region', { name:'انتخاب همکار', exact:true })
  await expect(members.getByRole('checkbox')).toHaveCount(1)
  const barista = members.getByRole('checkbox', { name:'همکار آزمایشی', exact:true })
  await expect(barista).not.toBeChecked()
  await expect(barista).toHaveAccessibleDescription(/عدم حضور.*کلاس دانشگاه/)
  await expect(draft.getByRole('button', { name:'ثبت شیفت', exact:true })).toBeDisabled()
  await draft.getByRole('button', { name:'لغو', exact:true }).click()
  await expect(draft).toBeHidden()
  await expect(coverageContext).toContainText('پوشش باریستا')
  await expect(coverageContext).toContainText('۱۰:۰۰ تا ۱۱:۰۰')
  await returnToPlan.click()
  await expect(classTime).toBeFocused({ timeout: 5_000 })
  await expect(classTime).toBeInViewport()
  await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab')
  await expect(openClassCoverage).toBeFocused()
  await expect(beforeClassProposal).toBeChecked()
  await expect(afterClassProposal).not.toBeChecked()
  await expect(register).toHaveText(registerOne)

  const secondPlanner = await page.context().newPage()
  try {
    await secondPlanner.goto('/counter/shifts?day=' + day)
    await secondPlanner.getByRole('button', { name: 'پیشنهاد چیدمان', exact: true }).click()
    const otherDesk = secondPlanner.getByRole('dialog', { name: 'پیشنهاد چیدمان', exact: true })
    await otherDesk.getByRole('button', { name: 'نیروی لازم', exact: true }).click()
    await otherDesk.getByRole('region', { name: 'نیازهای ثبت‌شده', exact: true })
      .getByRole('article').filter({ hasText: 'باریستا' }).getByRole('button', { name: 'ویرایش', exact: true }).click()
    await otherDesk.getByLabel('تعداد نفرات').fill('۳')
    await otherDesk.getByRole('button', { name: 'ذخیره تغییرات نیاز', exact: true }).click()
    await expect(otherDesk.getByText('کمبود ۳ باریستا', { exact: true })).toBeVisible()
  } finally { await secondPlanner.close() }

  await register.click()
  await expect(planner.getByRole('alert')).toContainText('پیشنهادها به‌روز شدند.')
  await expect(planner.locator('h3[tabindex="-1"]')).toBeFocused()
  await expect(planner.getByRole('button', { name: 'به‌روزرسانی پیشنهادها', exact: true })).toBeEnabled()
  await expect(classTime).toContainText('کمبود ۳ باریستا')
  await expect(beforeClass.getByText('در برنامه').locator('..')).toContainText('۰ نفر')
  await expect(beforeClassProposal).toBeChecked()
  await expect(afterClassProposal).not.toBeChecked()
  await expect(afterClass).toContainText('کمبود ۳ باریستا')
  await expect(register).toHaveText(registerOne)
  await register.click()
  await expect(planner.getByRole('status').filter({ hasText: '۱ شیفت پیشنهادی در تقویم ثبت شد.' })).toBeVisible()
  await expect(beforeClass.getByText('در برنامه').locator('..')).toContainText('۱ نفر')
  await expect(afterClass.getByText('در برنامه').locator('..')).toContainText('۰ نفر')
  await expect(classTime).toContainText('کمبود ۳ باریستا')
  const undo = planner.getByRole('button', { name: 'برگرداندن این ثبت', exact: true })
  await expect(undo).toBeFocused()
  await expect(undo).toBeInViewport({ ratio: 1 })
  const close = planner.getByRole('button', { name: 'بستن', exact: true })
  const open = page.getByRole('button', { name: 'پیشنهاد چیدمان', exact: true })
  await openClassCoverage.click()
  await expect(coverageContext).toBeVisible()
  await returnToPlan.click()
  await expect(undo).toBeEnabled()
  await close.click()
  await expect(coverageContext).toHaveCount(0)
  await expect(timetable.getByRole('button', { name:'همکار: صندوق آزمایشی', exact:true })).toBeVisible()
  await expect(rows).toHaveCount(1)
  await expect(rows.first()).toHaveAttribute('data-calendar-member', 'صندوق آزمایشی')
  await filterCalendar('همه همکاران')
  await expect(timetable).toContainText('۰۹:۰۰ تا ۱۰:۰۰')
  await expect(timetable).not.toContainText('۱۱:۰۰ تا ۱۳:۰۰')

  const independent = await page.context().newPage()
  try {
    await independent.goto('/counter/shifts?day=' + day)
    await independent.getByRole('button', { name:'پیشنهاد چیدمان', exact:true }).click()
    const desk = independent.getByRole('dialog', { name:'پیشنهاد چیدمان', exact:true })
    await expect(desk.getByRole('checkbox', { name:afterClassName })).toBeChecked()
    await desk.getByRole('button', { name:registerOne, exact:true }).click()
    await expect(desk.getByRole('status').filter({ hasText:'۱ شیفت پیشنهادی در تقویم ثبت شد.' })).toBeVisible()
  } finally { await independent.close() }

  await open.click()
  await undo.click()
  await expect(planner.getByRole('status').filter({ hasText: 'شیفت‌های این ثبت از تقویم برداشته شدند.' })).toBeVisible()
  await expect(undo).toHaveCount(0)
  await expect(planner.locator('h3[tabindex="-1"]')).toBeFocused()
  await expect(beforeClass.getByText('در برنامه').locator('..')).toContainText('۰ نفر')
  await expect(afterClass.getByText('در برنامه').locator('..')).toContainText('۱ نفر')
  await expect(classTime).toContainText('همکار آزمایشی')
  await close.click()
  await expect(timetable).not.toContainText('۰۹:۰۰ تا ۱۰:۰۰')
  await expect(timetable).toContainText('۱۱:۰۰ تا ۱۳:۰۰')
  await open.click()
  await register.click()
  await expect(undo).toBeEnabled()
  await needs.click()
  for (const rule of [unstaffed, workingRole]) {
    await rule.getByRole('button',{name:'برداشتن',exact:true}).click()
    await rule.getByRole('button',{name:'تأیید برداشتن',exact:true}).click()
    await expect(rule).toHaveCount(0)
  }
  await planner.getByRole('button', { name: 'بستن' }).click()
  await expect(page.getByRole('region', { name: 'تقویم روزانه' })).toContainText('۰۹:۰۰ تا ۱۰:۰۰')
  await expect(page.getByRole('region', { name: 'تقویم روزانه' })).toContainText('۱۱:۰۰ تا ۱۳:۰۰')
  await page.getByRole('link', { name: 'روز بعد' }).click()
  await expect(page.getByRole('button', { name:'انتخاب تاریخ' })).toHaveAttribute('data-selected-date', moveDay(day, 1))
  await expect(page.getByRole('region', { name: 'تقویم روزانه' })).not.toContainText('۰۹:۰۰ تا ۱۰:۰۰')
})

test('staffing needs reuse the same hours and weekdays when the manager adds another role', async ({ page }) => {
  requireShiftTestDatabase()
  const db = new Pool({ connectionString: process.env.DATABASE_URL })
  const day = '2095-06-19'
  const weekday = (new Date(day + 'T12:00Z').getUTCDay() + 1) % 7
  const firstRole = 'باریستا'
  const secondRole = 'گردش شیفت'
  try {
    await login(page, 'shift-keeper')
    await page.goto('/counter/shifts?day=' + day)
    await page.getByRole('button', { name: 'پیشنهاد چیدمان', exact: true }).click()
    const desk = page.getByRole('dialog', { name: 'پیشنهاد چیدمان' })
    const role = desk.getByRole('button', { name: /^عنوان کاری:/ })
    const add = desk.getByRole('button', { name: 'افزودن نیاز', exact: true })
    await desk.getByRole('button', { name: 'نیروی لازم', exact: true }).click()
    await expect(role.or(add).first()).toBeVisible()
    if (await add.isVisible()) await add.click()
    const from = desk.getByLabel('از ساعت', { exact: true })
    const until = desk.getByLabel('تا ساعت', { exact: true })
    const count = desk.getByLabel('تعداد نفرات')
    const another = desk.getByRole('button', { name: 'ذخیره و افزودن نقش دیگر', exact: true })
    const legend = desk.locator('legend').filter({ hasText: 'نیروی لازم در هر بازه' })
    const days = desk.getByRole('group', { name: 'تکرار در روزهای هفته' })
    async function chooseRole(name: string) {
      await role.click()
      await desk.getByRole('listbox', { name: 'عنوان کاری' }).getByRole('option', { name, exact: true }).click()
    }
    await chooseRole(firstRole)
    await from.fill('۶۲۰')
    await until.fill('۸۴۰')
    await count.fill('۲')
    for (const [index, name] of weekdays.entries()) {
      if (index !== weekday) await days.getByRole('checkbox', { name, exact: true }).uncheck()
    }
    await another.click()
    await expect(desk.getByText('نیاز ثبت شد. ساعت و روزها برای نقش بعدی حفظ شدند.')).toBeVisible()
    await expect(legend).toBeFocused()
    await expect(role).toContainText('انتخاب کن')
    await expect(from).toHaveValue('۰۶:۲۰')
    await expect(until).toHaveValue('۰۸:۴۰')
    await expect(count).toHaveValue('۱')
    await expect(days.getByRole('checkbox', { checked: true })).toHaveCount(1)
    await expect(days.getByRole('checkbox', { name: weekdays[weekday], exact: true })).toBeChecked()
    await expect(another).toBeDisabled()

    await chooseRole(secondRole)
    await desk.getByRole('button', { name: 'ذخیره نیاز این بازه', exact: true }).click()
    const coverage = desk.getByRole('region', { name: 'پوشش نقش‌ها' })
    for (const name of [firstRole, secondRole]) {
      await expect(coverage.getByRole('region', { name, exact: true })).toContainText('۰۶:۲۰ تا ۰۸:۴۰')
    }
    const { rows } = await db.query('SELECT count FROM shift_coverage WHERE signature = ANY($1) ORDER BY count', [
      [firstRole, secondRole].map(name => JSON.stringify([name, '06:20', '08:40', 1 << weekday])),
    ])
    expect(rows.map(row => Number(row.count))).toEqual([1, 2])
  } finally {
    await db.query('DELETE FROM shift_coverage WHERE signature = ANY($1)', [
      [firstRole, secondRole].map(name => JSON.stringify([name, '06:20', '08:40', 1 << weekday])),
    ])
    await db.end()
  }
})

test('the monthly team report opens the selected colleague and keeps the queue separate', async ({ page }) => {
  await login(page, 'shift-keeper')
  await page.goto('/counter/shifts?view=month')
  await expect(page.getByRole('region',{name:'جمع کارکرد'})).toContainText('تعیین نشده')
  await expect(page.getByText('جمع کسری کار روزها')).toHaveCount(0)

  const menu = page.getByRole('navigation',{name:'بخش‌های کارکرد ماه'})
  await menu.getByRole('link',{name:'کارکرد تیم'}).click()
  await expect(page.getByRole('heading',{name:'کارکرد تیم'})).toBeVisible()
  await expect(page.getByRole('button',{name:/^همکار:/})).toHaveCount(0)
  await page.getByRole('link',{name:/همکار آزمایشی.*ساعت کارِ تأییدشده/}).click()
  await expect(page.getByRole('region',{name:'جمع کارکرد'}).getByRole('heading',{name:'همکار آزمایشی'})).toBeVisible()
  await page.getByRole('region',{name:'جمع کارکرد'}).getByRole('button',{name:'تنظیم ساعت کاری'}).click()
  const duty = page.getByRole('dialog')
  const hours = duty.getByLabel('ساعت روزانه')
  const minutes = duty.getByLabel('دقیقه اضافه بر ساعت')
  await hours.fill('۲۴')
  await minutes.fill('٣٠')
  for (const checkbox of await duty.getByRole('checkbox').all()) await checkbox.check()
  await duty.getByRole('button',{name:'ذخیره موظفی'}).click()
  await expect(duty.getByRole('alert')).toContainText('برای ۲۴ ساعت، دقیقه باید صفر باشد')
  await hours.clear()
  await hours.focus()
  await page.keyboard.insertText('۸')
  await expect(hours).toHaveValue('۸')
  await duty.getByRole('button',{name:'ذخیره موظفی'}).click()
  await expect(duty).toBeHidden()
  await expect(page.getByRole('region',{name:'جمع کارکرد'})).toContainText('۸ ساعت و ۳۰ دقیقه')
  await page.getByText('تأخیر، اضافه‌کاری و اختلاف ساعت‌ها', { exact: true }).click()
  await expect(page.getByText('جمع کسری کار روزها')).toBeVisible()
  await expect(page.getByText('جمع اختلاف روزها موقت است و با پایان روز یا تکمیل نوبت‌ها می‌تواند تغییر کند.')).toBeVisible()
  const currentDay = page.getByRole('region', { name: 'کارکرد روزها' }).locator('details')
    .filter({ has: page.getByText(dateLabel(tehranDate()), { exact: true }) })
  await currentDay.locator(':scope > summary').click()
  await expect(currentDay.getByText(/اختلاف موقت/)).toBeVisible()
  await menu.getByRole('link',{name:'بررسی نوبت‌های حضور'}).click()
  await expect(page.getByRole('heading',{name:'بررسی نوبت‌های حضور'})).toBeVisible()
  await expect(page.getByRole('group', {name:'محدوده نوبت‌ها'})).toContainText('همه ماه‌ها')
  await expect(page.getByRole('link',{name:'نیازمند بررسی',exact:true})).toHaveAttribute('aria-current','page')
  await expect(page.getByRole('group',{name:'بازه گزارش'})).toHaveCount(0)
  await expect(page.getByRole('region',{name:'جمع کارکرد'})).toHaveCount(0)
})

test('keeps approved hours with unknown targets visible without offsetting known duty in the month balance', async ({ page }) => {
  requireShiftTestDatabase()
  const db = new Pool({ connectionString: process.env.DATABASE_URL })
  const current = toJalali(tehranDate())
  const { jy, jm } = addMonths(current.jy, current.jm, -10)
  const { start } = monthsRange(jy, jm)
  const effective = moveDay(start, 1)
  let entryId: number | undefined
  let planId: number | undefined
  try {
    const { rows: [member] } = await db.query<{ id: number; name: string }>(
      'SELECT id, name FROM users WHERE username = $1', ['shift-handoff'],
    )
    const { rows: [receipt] } = await db.query<{ id: number }>(`
      INSERT INTO attendance_entries (person_id, revision, status, arrival, departure, start, "end")
      VALUES ($1, 1, 'approved', 'inside', 'inside', $2, $3) RETURNING id
    `, [member.id, new Date(instant(start + 'T22:00')), new Date(instant(effective + 'T03:00'))])
    entryId = receipt.id
    const { rows: [plan] } = await db.query<{ id: number }>(`
      INSERT INTO attendance_plans (person_id, revision, effective, daily_minutes, week_mask)
      VALUES ($1, 1, $2, 240, 127) RETURNING id
    `, [member.id, effective])
    planId = plan.id

    await login(page, 'shift-keeper')
    await page.goto('/counter/shifts?view=month&section=team&month=' + jy + '-' + jm + '&through=' + effective)
    const team = page.getByRole('region', { name: 'کارکرد تیم' })
    const colleague = team.getByRole('link').filter({ hasText: member.name })
    await expect(colleague).toContainText('۱ ساعت کمتر از موظفی معلوم')
    await expect(colleague).toContainText('۲ ساعت کار با موظفی نامشخص')
    await colleague.click()

    const report = page.getByRole('region', { name: 'جمع کارکرد' })
    await expect(report.getByText('۵ ساعت', { exact: true })).toBeVisible()
    await expect(report.getByText('۱ ساعت کمتر از موظفی معلوم', { exact: true })).toBeVisible()
    await expect(report.getByText('۲ ساعت از کار تأییدشده مربوط به روزهایی با موظفی نامشخص است.', { exact: true })).toBeVisible()
    const days = page.getByRole('region', { name: 'کارکرد روزها' })
    await days.getByText('تأخیر، اضافه‌کاری و اختلاف ساعت‌ها', { exact: true }).click()
    await expect(days.getByText('جمع کسری کار روزها', { exact: true }).locator('..')).toContainText('۱ ساعت')
  } finally {
    if (entryId !== undefined) await db.query('DELETE FROM attendance_entries WHERE id = $1', [entryId])
    if (planId !== undefined) await db.query('DELETE FROM attendance_plans WHERE id = $1', [planId])
    await db.end()
  }
})

test('the team report finds colleagues needing follow-up before opening the same report period', async ({ page }) => {
  requireShiftTestDatabase()
  const db = new Pool({ connectionString: process.env.DATABASE_URL })
  const { jy: year, jm: month } = toJalali(tehranDate())
  const { jy, jm } = addMonths(year, month, -9)
  const { start } = monthsRange(jy, jm)
  const cutoff = moveDay(start, 4)
  let inserted: number | undefined
  try {
    const { rows: [member] } = await db.query<{ id: number; name: string }>(
      'SELECT id, name FROM users WHERE username = $1', ['shift-handoff'],
    )
    const { rows: [receipt] } = await db.query<{ id: number }>(`
      INSERT INTO attendance_entries (person_id, revision, status, arrival, departure, start, "end")
      VALUES ($1, 1, 'pending', 'inside', 'outside', $2, $3) RETURNING id
    `, [member.id, new Date(instant(start + 'T09:00')), new Date(instant(start + 'T10:00'))])
    inserted = receipt.id

    await login(page, 'shift-keeper')
    await page.goto('/counter/shifts?view=month&section=team&month=' + jy + '-' + jm + '&through=' + cutoff)
    const team = page.getByRole('region', { name: 'کارکرد تیم' })
    const colleague = team.getByRole('link').filter({ hasText: member.name })
    await expect(colleague).toContainText('۱ نوبت در انتظار بررسی')
    await expect(team.getByRole('link').filter({ hasText: 'برنامه‌ریز آزمایشی' })).toBeVisible()
    await team.getByRole('button', { name: 'همه همکاران', exact: true }).click()
    await page.getByRole('option', { name: 'نیازمند پیگیری (۱)' }).click()
    await expect(team.getByRole('status')).toHaveText('۱ همکار در این فهرست')
    await expect(team.getByRole('link').filter({ hasText:'برنامه‌ریز آزمایشی' })).toHaveCount(0)
    await colleague.click()
    await expect(page).toHaveURL(new RegExp('through=' + cutoff))
    await expect(page.getByRole('region', { name: 'جمع کارکرد' }).getByRole('heading', { name: member.name })).toBeVisible()
    const followUp = page.getByRole('link', { name: /بررسی نوبت‌های این بازه/ })
    await expect(followUp).toContainText('۱ نوبت در انتظار بررسی')
    await followUp.click()
    await expect(page.getByRole('heading', { name: 'بررسی نوبت‌های حضور' })).toBeVisible()
    await page.getByRole('navigation', { name: 'بخش‌های کارکرد ماه' }).getByRole('link', { name: 'کارکرد تیم', exact: true }).click()
    await expect(team.getByRole('button', { name: 'نیازمند پیگیری (۱)', exact: true })).toBeVisible()
    await expect(team.getByRole('status')).toHaveText('۱ همکار در این فهرست')
    await expect(page).toHaveURL(url => url.searchParams.get('through') === cutoff &&
      url.searchParams.get('teamFilter') === 'follow-up')
    await page.reload()
    await expect(colleague).toBeVisible()
    await expect(team.getByRole('link').filter({ hasText: 'برنامه‌ریز آزمایشی' })).toHaveCount(0)
    await team.getByRole('button', { name: 'نیازمند پیگیری (۱)', exact: true }).click()
    await page.getByRole('option', { name: 'همه همکاران', exact: true }).click()
    await expect(team.getByRole('link').filter({ hasText: 'برنامه‌ریز آزمایشی' })).toBeVisible()
    await expect(page).toHaveURL(url => !url.searchParams.has('teamFilter'))
  } finally {
    if (inserted !== undefined) await db.query('DELETE FROM attendance_entries WHERE id = $1', [inserted])
    await db.end()
  }
})

test('a review from a colleague report keeps the person and cutoff until the manager broadens it', async ({ page, browser, baseURL }, info) => {
  requireShiftTestDatabase()
  const db = new Pool({ connectionString: process.env.DATABASE_URL })
  const ids: number[] = []
  const current = toJalali(tehranDate())
  const { jy, jm } = addMonths(current.jy, current.jm, -3 - ['320','390','1280'].indexOf(info.project.name))
  const { start } = monthsRange(jy, jm)
  const cutoff = moveDay(start, 4)
  const iso = (time: string) => new Date(instant(time)).toISOString()
  const query = new URLSearchParams({ view:'month', month:jy + '-' + jm, through:cutoff })
  const member = await browser.newPage({ baseURL, viewport:page.viewportSize()!, locale:'fa-IR' })
  try {
    const { rows: users } = await db.query<{ id: number; username: string }>(
      'SELECT id, username FROM users WHERE username IN ($1, $2)', ['shift-member', 'shift-planner'],
    )
    const selected = users.find(user => user.username === 'shift-member')!.id
    const colleague = users.find(user => user.username === 'shift-planner')!.id
    const previous = moveDay(start, -1)
    const later = moveDay(cutoff, 1)
    for (const [person, from, to, state] of [
      [selected, previous + 'T23:40', start + 'T00:30', 'pending'],
      [selected, later + 'T19:20', later + 'T21:00', 'pending'],
      [colleague, start + 'T10:00', start + 'T12:00', 'pending'],
      [selected, moveDay(start, -2) + 'T22:10', previous + 'T00:00', 'approved'],
    ] as const) {
      const { rows: [row] } = await db.query<{ id: number }>(`
        INSERT INTO attendance_entries (person_id, revision, status, arrival, departure, start, "end")
        VALUES ($1, 1, $2, 'inside', 'outside', $3, $4) RETURNING id
      `, [person, state, iso(from), iso(to)])
      ids.push(row.id)
    }

    await login(page, 'shift-keeper')
    query.set('person', String(selected))
    const reportURL = '/counter/shifts?' + query
    const report = page.getByRole('region', { name:'جمع کارکرد' })
    const reviewLink = report.getByRole('link', { name:/بررسی نوبت‌های این بازه/ })
    await page.goto(reportURL)
    await expect(reviewLink).toContainText('۱ نوبت در انتظار بررسی')
    await reviewLink.click()
    const queue = page.getByRole('region', { name:'بررسی نوبت‌های حضور' })
    const scope = queue.getByRole('group', { name:'محدوده نوبت‌ها' })
    const status = queue.getByRole('navigation', { name:'وضعیت نوبت حضور' })
    const rows = queue.getByRole('article')
    await expect(scope).toContainText('همکار آزمایشی')
    await expect(rows).toHaveCount(1)
    await expect(rows.first()).toContainText('۲۳:۴۰')

    const scopedURL = new URL(page.url())
    scopedURL.searchParams.set('queue','9')
    await page.goto(scopedURL.toString())
    await expect(rows).toHaveCount(1)
    expect(new URL(page.url()).searchParams.has('queue')).toBe(false)

    await status.getByRole('link', { name:'در حال کار' }).click()
    await expect(queue.getByText('در این بازه نوبت در حال کاری پیدا نشد.')).toBeVisible()
    await expect(scope).toContainText('همکار آزمایشی')
    await status.getByRole('link', { name:'نیازمند بررسی' }).click()
    await expect(rows).toHaveCount(1)
    await scope.getByRole('button').click()
    await page.getByRole('option', { name:/همه همکاران/ }).click()
    await expect(scope).toContainText('همه همکاران')
    await expect(rows.filter({ hasText:'برنامه‌ریز آزمایشی' }).first()).toBeVisible()
    await expect(rows.filter({ hasText:'۱۹:۲۰' }).first()).toBeVisible()
    await scope.getByRole('button').click()
    await page.getByRole('option', { name:/همکار آزمایشی/ }).click()
    await expect(rows).toHaveCount(1)
    await page.getByRole('link', { name:'بازگشت به گزارش' }).click()
    await expect(page).toHaveURL(url => url.pathname === '/counter/shifts' && !url.searchParams.has('section') &&
      url.searchParams.get('person') === String(selected) && url.searchParams.get('through') === cutoff)
    await reviewLink.click()

    await login(member, 'shift-member')
    const foreign = new URL(page.url())
    foreign.searchParams.set('person', String(colleague))
    await member.goto(foreign.toString())
    const own = member.getByRole('region', { name:'پیگیری نوبت‌های من' })
    await expect(own.getByRole('article')).toHaveCount(1)
    await expect(own.getByRole('article')).toContainText('۲۳:۴۰')
    await expect(own.getByRole('button', { name:'بررسی نوبت', exact:true })).toHaveCount(0)
    await own.getByRole('link', { name: /^دیدن رسید/ }).click()
    const ownReceipt = member.locator('[data-receipt-target][data-receipt-id="' + ids[0] + '"]')
    await expect(ownReceipt).toBeFocused()
    await expect(member).toHaveURL(url => url.searchParams.get('receiptDay') === start &&
      url.searchParams.get('through') === cutoff && !url.searchParams.has('person'))
    await member.goto('/counter/shifts?view=month&section=queue')
    await own.locator('[data-receipt-id="' + ids[0] + '"]').getByRole('link', { name: /^دیدن رسید/ }).click()
    await expect(ownReceipt).toBeFocused()
    await expect(member).toHaveURL(url => url.searchParams.get('receiptDay') === previous &&
      !url.searchParams.has('person'))

    await rows.first().getByRole('button', { name:'بررسی نوبت', exact:true }).click()
    const review = page.getByRole('dialog')
    await review.getByLabel('ساعت خروج', { exact: true }).fill('۰۰۴۰')
    await review.getByLabel('دلیل تصمیم').fill('ساعت خروج با رسید صندوق تطبیق داده شد')
    await review.getByRole('button', { name:'ثبت تصمیم' }).click()
    await expect(review).toBeHidden()
    await expect(queue.getByText('در این بازه نوبتی برای بررسی نیست.')).toBeVisible()
    await expect(queue.getByRole('heading', { name:'بررسی نوبت‌های حضور' })).toBeFocused()
    await queue.getByRole('link', { name:'دیدن رسید در کارکرد روز' }).click()
    await expect(report.getByRole('heading', { name:'همکار آزمایشی' })).toBeVisible()
    expect(new URL(page.url()).searchParams.get('through')).toBe(cutoff)
    expect(new URL(page.url()).searchParams.get('receiptDay')).toBe(start)
    await expect(reviewLink).toHaveCount(0)
    const days = page.getByRole('region', { name:'کارکرد روزها' })
    const receiptDay = days.locator('details[open]').filter({ hasText:'۲۳:۴۰' })
    const receipt = receiptDay.getByRole('article')
    await expect(receipt).toBeFocused()
    await expect(receipt).toContainText('سهم این روز از نوبت شبانه ۴۰ دقیقه')
    const confirmed = receipt.locator('dl[aria-label="ساعت‌های نوبت"]')
    const departure = confirmed.locator('div').filter({ has: page.getByText('خروج', { exact: true }) })
    await expect(departure).toContainText('۰۰:۴۰')
    await expect(departure).toContainText('ساعت اصلاح‌شده توسط مدیر')
    await expect(departure.getByText('بیرون محدوده', { exact: true })).toHaveCount(0)
    await expect(confirmed).toContainText('داخل محدوده')
    await receipt.getByText('سابقه بررسی مدیر').click()
    const original = receipt.getByRole('group', { name: 'ثبت اولیه', exact: true })
    await expect(original).toContainText('۰۰:۳۰')
    await expect(original).toContainText('بیرون محدوده')
    await expect(receipt).toContainText('ساعت خروج با رسید صندوق تطبیق داده شد')
    await expect(report).toContainText('۴۰ دقیقه')

    await report.getByRole('link', { name:'ماه قبل' }).click()
    const previousLabel = dateLabel(previous)
    const previousDay = days.locator('details').filter({ has:page.getByText(previousLabel, { exact:true }) })
    await previousDay.getByText(previousLabel, { exact:true }).click()
    await expect(previousDay.getByRole('article')).toHaveCount(1)
    await expect(previousDay.getByRole('article')).toContainText('سهم این روز از نوبت شبانه ۲۰ دقیقه')
    const midnightLabel = dateLabel(moveDay(start, -2))
    const exactMidnightDay = days.locator('details').filter({ has:page.getByText(midnightLabel, { exact:true }) })
    await exactMidnightDay.getByText(midnightLabel, { exact:true }).click()
    await expect(exactMidnightDay.getByRole('article')).toContainText('۰۰:۰۰')
    await expect(exactMidnightDay.getByRole('article')).not.toContainText('سهم این روز از نوبت شبانه')
  } finally {
    await member.close()
    if (ids.length) await db.query('DELETE FROM attendance_entries WHERE id = ANY($1::int[])', [ids])
    await db.end()
  }
})

test('a correction from the monthly report opens the exact receipt in its new month', async ({ page }, info) => {
  requireShiftTestDatabase()
  const db = new Pool({ connectionString: process.env.DATABASE_URL })
  const ids: number[] = []
  const current = toJalali(tehranDate())
  const viewport = ['320', '390', '1280'].indexOf(info.project.name)
  const { jy, jm } = addMonths(current.jy, current.jm, -16 - viewport * 2)
  const { end: cutoff } = monthsRange(jy, jm)
  const target = moveDay(cutoff, 1)
  const next = toJalali(target)
  const iso = (time: string) => new Date(instant(time)).toISOString()
  const reason = 'تاریخ و ساعت نوبت با دفتر صندوق تطبیق داده شد'
  const exact = (name: string) => ({ name, exact: true })

  try {
    const { rows: people } = await db.query<{ id: number; name: string; username: string }>(
      'SELECT id, name, username FROM users WHERE username IN ($1, $2, $3)', ['shift-member', 'shift-keeper', 'shift-planner'],
    )
    const person = people.find(user => user.username === 'shift-member')!
    const manager = people.find(user => user.username === 'shift-keeper')!
    const colleague = people.find(user => user.username === 'shift-planner')!
    const original = { start: iso(cutoff + 'T09:10'), end: iso(cutoff + 'T10:35') }
    const history = [{ byId: manager.id, byName: manager.name, at: iso(target + 'T12:00'),
      reason: 'بررسی اولیه رسید', before: { ...original, status: 'pending' }, after: { ...original, status: 'approved' } }]
    for (const [start, end, audit] of [
      [original.start, original.end, JSON.stringify(history)],
      [iso(target + 'T06:10'), iso(target + 'T07:05'), null],
    ] as const) {
      const { rows: [row] } = await db.query<{ id: number }>(`
        INSERT INTO attendance_entries (person_id, revision, status, arrival, departure, start, "end", history)
        VALUES ($1, $2, 'approved', 'inside', 'inside', $3, $4, $5::jsonb) RETURNING id
      `, [person.id, audit ? 2 : 1, start, end, audit])
      ids.push(row.id)
    }

    await login(page, 'shift-keeper')
    const month = jy + '-' + jm
    const query = new URLSearchParams({ view: 'month', month, through: cutoff, person: String(person.id),
      receiptDay: cutoff, receiptId: String(ids[0]) })
    const managerBookmark = '/counter/shifts?' + query
    await page.goto(managerBookmark)
    const report = page.getByRole('region', exact('جمع کارکرد'))
    await expect(report.getByRole('heading', exact(person.name))).toBeVisible()
    const days = page.getByRole('region', exact('کارکرد روزها'))
    const sourceDay = days.locator('details[open]').filter({ has: page.getByText(dateLabel(cutoff), { exact: true }) })
    const sourceReceipt = sourceDay.locator('article[data-receipt-id="' + ids[0] + '"]')
    await expect(sourceReceipt).toBeFocused()
    await expect(sourceReceipt).toContainText('۰۹:۱۰')
    await sourceReceipt.getByRole('button', exact('اصلاح تصمیم')).click()
    const review = page.getByRole('dialog', exact('بررسی نوبت ' + person.name))
    for (const label of ['ورود', 'خروج']) {
      const pickDay = 'انتخاب روز ' + label
      const trigger = review.getByRole('button', exact(pickDay))
      await trigger.click()
      const picker = page.getByRole('dialog', exact(pickDay))
      await picker.getByRole('button', exact('ماه بعد')).click()
      await picker.locator('[data-date="' + target + '"]').click()
      await expect(trigger).toHaveAttribute('data-selected-date', target)
    }
    await review.getByLabel('ساعت ورود', { exact: true }).fill('۰۹:۲۰')
    await review.getByLabel('ساعت خروج', { exact: true }).fill('۱۱:۴۰')
    await review.getByLabel('دلیل تصمیم').fill(reason)
    await review.getByRole('button', exact('ثبت تصمیم')).click()
    await expect(review).toBeHidden()
    await expect(sourceReceipt).toHaveCount(0)

    const link = page.getByRole('link', exact('دیدن رسید در کارکرد روز'))
    await expect(link).toBeVisible()
    await expect(link).toBeFocused()
    await expect(page).toHaveURL(url => url.searchParams.get('person') === String(person.id) &&
      url.searchParams.get('month') === month && url.searchParams.get('through') === cutoff &&
      url.searchParams.get('receiptDay') === cutoff && url.searchParams.get('receiptId') === String(ids[0]) &&
      !url.searchParams.has('section'))
    await link.click()

    await expect(page).toHaveURL(url => url.searchParams.get('person') === String(person.id) &&
      url.searchParams.get('month') === next.jy + '-' + next.jm && url.searchParams.get('receiptDay') === target &&
      url.searchParams.get('receiptId') === String(ids[0]) && !url.searchParams.has('section'))
    await expect(report.getByRole('heading', exact(person.name))).toBeVisible()
    const targetDay = days.locator('details[open]').filter({ has: page.getByText(dateLabel(target), { exact: true }) })
    const receipts = targetDay.getByRole('article')
    await expect(receipts).toHaveCount(2)
    const neighbor = receipts.first()
    const corrected = targetDay.locator('article[data-receipt-id="' + ids[0] + '"]')
    await expect(neighbor).toHaveAttribute('data-receipt-id', String(ids[1]))
    await expect(neighbor).toContainText('۰۶:۱۰')
    await expect(neighbor).not.toBeFocused()
    await expect(targetDay.locator('article[data-receipt-target]')).toHaveAttribute('data-receipt-id', String(ids[0]))
    await expect(corrected).toBeFocused()
    const correctedTimes = corrected.locator('dl[aria-label="ساعت‌های نوبت"]')
    await expect(correctedTimes).toContainText('۰۹:۲۰')
    await expect(correctedTimes).toContainText('۱۱:۴۰')
    await corrected.getByText('سابقه بررسی مدیر', { exact: true }).click()
    await expect(corrected.getByText(reason, { exact: true })).toBeVisible()

    await page.goto(managerBookmark)
    const isMovedReceipt = (url: URL) => url.pathname === '/counter/shifts' && url.searchParams.get('view') === 'month' &&
      url.searchParams.get('month') === next.jy + '-' + next.jm && url.searchParams.get('receiptDay') === target &&
      url.searchParams.get('receiptId') === String(ids[0])
    await expect(page).toHaveURL(url => isMovedReceipt(url) && url.searchParams.get('person') === String(person.id))
    await expect(corrected).toBeFocused()
    await expect(neighbor).not.toBeFocused()

    await page.context().clearCookies()
    await login(page, 'shift-member')
    const ownerBookmark = new URLSearchParams(query)
    ownerBookmark.delete('person')
    await page.goto('/counter/shifts?' + ownerBookmark)
    await expect(page).toHaveURL(url => isMovedReceipt(url) && !url.searchParams.has('person'))
    await expect(page.getByRole('link', { name: new RegExp('^من، ' + person.name) })).toBeVisible()
    await expect(report.getByRole('heading', exact('کارکرد من'))).toBeVisible()
    await expect(corrected).toBeFocused()
    await expect(correctedTimes).toContainText('۰۹:۲۰')

    await page.context().clearCookies()
    await login(page, 'shift-planner')
    await page.goto(managerBookmark)
    await expect(page.getByRole('link', { name: new RegExp('^من، ' + colleague.name) })).toBeVisible()
    await expect(report.getByRole('heading', exact('کارکرد من'))).toBeVisible()
    await expect(page).toHaveURL(url => url.searchParams.get('month') === month && url.searchParams.get('through') === cutoff)
    await expect(days.locator('article[data-receipt-target]')).toHaveCount(0)
  } finally {
    if (ids.length) await db.query('DELETE FROM attendance_entries WHERE id = ANY($1::int[])', [ids])
    await db.end()
  }
})

test('a manager completes a missed overnight checkout without claiming a location check', async ({ page }, info) => {
  requireShiftTestDatabase()
  const db = new Pool({ connectionString: process.env.DATABASE_URL })
  const current = toJalali(tehranDate())
  const { jy, jm } = addMonths(current.jy, current.jm, -7 - ['320', '390', '1280'].indexOf(info.project.name))
  const { start } = monthsRange(jy, jm)
  const arrivalDay = moveDay(start, 2)
  const departureDay = moveDay(arrivalDay, 1)
  const punched = new Date(instant(arrivalDay + 'T22:00') + 12_000).toISOString()
  const end = new Date(instant(departureDay + 'T06:00')).toISOString()
  let id: number | undefined
  try {
    const { rows: [person] } = await db.query<{ id: number }>(
      'SELECT id FROM users WHERE username = $1', ['shift-member'],
    )
    const { rows: [row] } = await db.query<{ id: number }>(`
      INSERT INTO attendance_entries (person_id, revision, status, arrival, start)
      VALUES ($1, 1, 'pending', 'inside', $2) RETURNING id
    `, [person.id, punched])
    id = row.id
    await login(page, 'shift-keeper')
    const query = new URLSearchParams({
      view: 'month', section: 'queue', queueScope: 'report', person: String(person.id),
      month: jy + '-' + jm, through: departureDay,
    })
    await page.goto('/counter/shifts?' + query)
    const queue = page.getByRole('region', { name: 'بررسی نوبت‌های حضور' })
    const pending = queue.getByRole('article').filter({ hasText: '۲۲:۰۰' })
    await pending.getByRole('button', { name: 'بررسی نوبت', exact: true }).click()
    const review = page.getByRole('dialog', { name: /بررسی نوبت/ })
    const exitDay = review.getByRole('group', { name: 'روز خروج', exact: true })
    const checkout = review.getByLabel('ساعت خروج', { exact: true })
    const tomorrow = exitDay.getByRole('button', { name: 'روز بعد', exact: true })
    await checkout.fill('۶')
    await expect(tomorrow).toHaveAttribute('aria-pressed', 'true')
    await expect(review).toContainText('مدت نوبت')
    await expect(review).toContainText('۸ ساعت')
    await exitDay.getByRole('button', { name: 'همان روز', exact: true }).click()
    await review.getByLabel('دلیل تصمیم').fill('خروج شبانه با دفتر صندوق بررسی شد')
    const save = review.getByRole('button', { name: 'ثبت تصمیم', exact: true })
    await expect(save).toBeDisabled()
    await tomorrow.click()
    await save.click()
    await expect(review).toBeHidden()
    await queue.getByRole('link', { name: 'دیدن رسید در کارکرد روز' }).click()
    const receipt = page.getByRole('region', { name: 'کارکرد روزها' }).locator(`details[open] article[data-receipt-id="${id}"]`)
    const times = receipt.locator('dl[aria-label="ساعت‌های نوبت"] time')
    await expect(times).toHaveCount(2)
    const endpoints = [
      { iso: punched, day: arrivalDay, clock: '۲۲:۰۰' },
      { iso: end, day: departureDay, clock: '۰۶:۰۰' },
    ]
    for (const [index, endpoint] of endpoints.entries()) {
      const time = times.nth(index)
      await expect(time).toHaveAttribute('datetime', endpoint.iso)
      await expect(time.locator(':scope > bdi:first-child')).toHaveText(endpoint.clock)
      await expect(time.locator(':scope > span')).toHaveText(toFaDigits(jalaliDayMonth(endpoint.day, true)))
      expect(await time.evaluate(element => {
        const [clock, day] = element.children
        const content = document.createRange()
        content.selectNodeContents(clock)
        return {
          lines: new Set(Array.from(content.getClientRects(), rect => rect.top)).size,
          dateBelowClock: day.getBoundingClientRect().top >= clock.getBoundingClientRect().bottom,
        }
      })).toEqual({ lines: 1, dateBelowClock: true })
    }
    await expect(receipt).toContainText('خروج ثبت‌شده توسط مدیر')
    await expect(receipt).toContainText('سهم این روز از نوبت شبانه ۲ ساعت')
    await receipt.getByText('سابقه بررسی مدیر').click()
    const original = receipt.getByRole('group', { name: 'ثبت اولیه', exact: true })
    await expect(original.locator('time')).toHaveCount(1)
    await expect(original.locator('time')).toHaveAttribute('datetime', punched)
    await expect(original.locator('time > bdi')).toHaveText('۲۲:۰۰')
    await expect(original.locator('dd').first()).toContainText('داخل محدوده')
    await expect(original.locator('dd').last()).toHaveText('ثبت نشده')
    const { rows: [saved] } = await db.query<{ start: Date; end: Date; departure: string | null }>(
      'SELECT start, "end", departure FROM attendance_entries WHERE id = $1', [id],
    )
    expect(saved.start.toISOString()).toBe(punched)
    expect(saved.end.toISOString()).toBe(end)
    expect(saved.departure).toBeNull()
  } finally {
    if (id) await db.query('DELETE FROM attendance_entries WHERE id = $1', [id])
    await db.end()
  }
})

test('the report shows real overlap without inventing early departure for a separate shift', async ({ page }, info) => {
  requireShiftTestDatabase()
  const db = new Pool({ connectionString: process.env.DATABASE_URL })
  const current = toJalali(tehranDate())
  const { jy, jm } = addMonths(current.jy, current.jm, -11 - ['320', '390', '1280'].indexOf(info.project.name))
  const { start } = monthsRange(jy, jm)
  const arrivalDay = moveDay(start, 2)
  const departureDay = moveDay(arrivalDay, 1)
  const iso = (time: string) => new Date(instant(time)).toISOString()
  const shiftIds: number[] = []
  let receiptId: number | undefined
  try {
    const { rows: [person] } = await db.query<{ id: number }>(
      'SELECT id FROM users WHERE username = $1', ['shift-member'],
    )
    for (const [from, until] of [
      [arrivalDay + 'T22:00', departureDay + 'T02:00'],
      [departureDay + 'T02:15', departureDay + 'T06:00'],
    ]) {
      const { rows: [shift] } = await db.query<{ id: number }>(`
        INSERT INTO staff_shifts (person_id, start, "end")
        VALUES ($1, $2, $3) RETURNING id
      `, [person.id, from, until])
      shiftIds.push(shift.id)
      await db.query(`
        INSERT INTO staff_shifts_segments (_order, _parent_id, id, start, "end")
        VALUES (1, $1, $2, $3, $4)
      `, [shift.id, 'report-overlap-' + shift.id, from, until])
    }
    const { rows: [receipt] } = await db.query<{ id: number }>(`
      INSERT INTO attendance_entries (person_id, revision, status, arrival, departure, start, "end")
      VALUES ($1, 1, 'approved', 'inside', 'inside', $2, $3) RETURNING id
    `, [person.id, iso(arrivalDay + 'T22:00'), iso(departureDay + 'T02:20')])
    receiptId = receipt.id

    await login(page, 'shift-keeper')
    const query = new URLSearchParams({
      view: 'month', person: String(person.id), month: jy + '-' + jm, through: departureDay,
    })
    await page.goto('/counter/shifts?' + query)
    await expect(page.getByRole('region', { name: 'جمع کارکرد' })).toContainText('۴ ساعت و ۲۰ دقیقه')
    const days = page.getByRole('region', { name: 'کارکرد روزها' })
    await days.getByText('تأخیر، اضافه‌کاری و اختلاف ساعت‌ها', { exact: true }).click()
    await expect(days.getByRole('button', { name: 'دیدن روزهای خروج زودتر', exact: true })).toContainText('بدون مقایسه')
    await days.getByRole('button', { name: '۱ بازه نیازمند تطبیق ساعت شیفت', exact: true }).click()
    await expect(days.getByRole('button', { name: /نمایش روزها: نیازمند تطبیق ساعت شیفت/ })).toBeVisible()
    const affected = days.locator('details').filter({ has: page.getByText(dateLabel(departureDay), { exact: true }) })
    await affected.locator(':scope > summary').click()
    await expect(affected).toContainText('۰۲:۱۵ تا ۰۶:۰۰')
    await expect(affected).toContainText('۵ دقیقه از ۳ ساعت و ۴۵ دقیقه')
    await expect(affected).toContainText('تطبیق ساعت خروج با این شیفت نیاز به بررسی دارد.')
    await expect(affected.getByRole('article')).toContainText('۰۲:۲۰')
  } finally {
    if (receiptId) await db.query('DELETE FROM attendance_entries WHERE id = $1', [receiptId])
    if (shiftIds.length) await db.query('DELETE FROM staff_shifts WHERE id = ANY($1::int[])', [shiftIds])
    await db.end()
  }
})

test('a day with a pending receipt still identifies its separate shift without a receipt', async ({ page }, info) => {
  requireShiftTestDatabase()
  const db = new Pool({ connectionString: process.env.DATABASE_URL })
  const shiftIds: number[] = []
  const receiptIds: number[] = []
  const current = toJalali(tehranDate())
  const viewport = ['320', '390', '1280'].indexOf(info.project.name)
  const { jy, jm } = addMonths(current.jy, current.jm, -23 - viewport)
  const { start } = monthsRange(jy, jm)
  const day = moveDay(start, 2)
  const previous = moveDay(day, -1)
  const next = moveDay(day, 1)
  const iso = (time: string) => new Date(instant(time)).toISOString()

  try {
    const { rows: [person] } = await db.query<{ id: number }>(
      'SELECT id FROM users WHERE username = $1', ['shift-member'],
    )
    for (const times of [
      [day + 'T08:00', day + 'T12:00'], [day + 'T15:00', day + 'T18:00'], [day + 'T22:00', next + 'T02:00'],
    ]) {
      const { rows: [shift] } = await db.query<{ id: number }>(`
        INSERT INTO staff_shifts (person_id, start, "end")
        VALUES ($1, $2, $3) RETURNING id
      `, [person.id, ...times])
      shiftIds.push(shift.id)
      await db.query(`
        INSERT INTO staff_shifts_segments (_order, _parent_id, id, start, "end")
        VALUES (1, $1, $2, $3, $4)
      `, [shift.id, 'report-receipt-state-' + shift.id, ...times])
    }
    for (const [status, from, until, departure] of [
      ['approved', previous + 'T13:00', previous + 'T14:00', 'inside'],
      ['pending', day + 'T15:00', day + 'T18:00', 'outside'],
      ['pending', next + 'T00:05', next + 'T01:55', 'outside'],
    ]) {
      const { rows: [receipt] } = await db.query<{ id: number }>(`
        INSERT INTO attendance_entries (person_id, revision, status, arrival, departure, start, "end")
        VALUES ($1, 1, $2, 'inside', $3, $4, $5) RETURNING id
      `, [person.id, status, departure, iso(from), iso(until)])
      receiptIds.push(receipt.id)
    }

    await login(page, 'shift-keeper')
    const query = new URLSearchParams({ view: 'month', month: jy + '-' + jm, through: day, person: String(person.id) })
    await page.goto('/counter/shifts?' + query)
    const report = page.getByRole('region', { name: 'جمع کارکرد' })
    const worked = report.getByText('ساعت کارِ تأییدشده', { exact: true }).locator('..').locator('dd')
    await expect(worked).toHaveText('۱ ساعت')
    const days = page.getByRole('region', { name: 'کارکرد روزها' })
    const priorDay = days.getByText(dateLabel(previous), { exact: true })
    await expect(priorDay).toBeVisible()
    await report.getByRole('button', { name: '۱ بازه بدون رسید هم‌زمان', exact: true }).click()
    await expect(days.getByRole('button', { name: /نمایش روزها: بدون رسید هم‌زمان/ })).toBeVisible()
    await expect(priorDay).toHaveCount(0)

    const affected = days.locator('details').filter({ has: page.getByText(dateLabel(day), { exact: true }) })
    const summary = affected.locator(':scope > summary')
    await expect(summary).toContainText('رسید هم‌زمان پیدا نشد')
    await expect(summary).toContainText('منتظر بررسی مدیر')
    await summary.click()
    const missing = affected.getByText('۰۸:۰۰ تا ۱۲:۰۰', { exact: true }).locator('..')
    const pending = affected.getByText('۱۵:۰۰ تا ۱۸:۰۰', { exact: true }).locator('..')
    await expect(missing).toContainText('رسید هم‌زمان پیدا نشد')
    await expect(missing).not.toContainText('رسید هم‌زمان منتظر بررسی مدیر است.')
    await expect(pending).toContainText('رسید هم‌زمان منتظر بررسی مدیر است.')
    await expect(pending).not.toContainText('رسید هم‌زمان پیدا نشد')
    await expect(worked).toHaveText('۱ ساعت')
    await pending.getByRole('link', { name: 'دیدن رسید', exact: true }).click()
    await expect(page).toHaveURL(new RegExp('receiptId=' + receiptIds[1] + '(?:&|$)'))
    await expect(page.locator('[data-receipt-target]')).toBeFocused()
    const overnight = affected.getByText(/^۲۲:۰۰ تا ۰۲:۰۰/).locator('..')
    await overnight.getByRole('link', { name: 'دیدن رسید', exact: true }).click()
    await expect(page).toHaveURL(url => url.searchParams.get('receiptDay') === next &&
      url.searchParams.get('receiptId') === String(receiptIds[2]))
    await expect(page.locator('[data-receipt-target]')).toBeFocused()
    await page.getByRole('link', { name: 'کارکرد تیم', exact: true }).click()
    await expect(page.getByRole('link', { name: /همکار آزمایشی.*۱ بازه بدون رسید هم‌زمان/ })).toBeVisible()
  } finally {
    if (receiptIds.length) await db.query('DELETE FROM attendance_entries WHERE id = ANY($1::int[])', [receiptIds])
    if (shiftIds.length) await db.query('DELETE FROM staff_shifts WHERE id = ANY($1::int[])', [shiftIds])
    await db.end()
  }
})
