import { expect, test, type Page } from '@playwright/test'
import { Pool } from 'pg'
import { addMonths, monthsRange, toJalali } from '../../src/lib/jalali'
import { tehranDate } from '../../src/lib/tehran'
import { dateLabel } from '../../src/modules/counter/rooms/shifts/timelineLogic'
import { instant, moveDay } from '../../src/modules/shifts/time'
import { requireShiftTestDatabase } from './environment'

async function login(page: Page, user: string) {
  await page.goto('/counter/login')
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
    const display = cashier.getByRole('region',{name:'نمایشگر صندوق'}).locator('strong')
    await expect(display).toHaveText(/^[۰-۹]{6}$/)
    await login(page,'shift-member')
    await page.goto('/counter/shifts/cashier')
    await expect(page).not.toHaveURL(/\/cashier$/)
    const denied = await page.context().newPage()
    try {
      await denied.addInitScript(() => {
        Object.defineProperty(navigator.geolocation, 'getCurrentPosition', {
          value: (_success: PositionCallback, fail: PositionErrorCallback) =>
            fail({ code: 1, message: 'Denied', PERMISSION_DENIED: 1, POSITION_UNAVAILABLE: 2, TIMEOUT: 3 }),
        })
      })
      await denied.goto('/counter/shifts?view=clock')
      const form = denied.getByRole('form', { name:'ثبت با کد صندوق' })
      const input = form.getByLabel(/کد شش‌رقمی/)
      await input.fill('123456')
      const punch = form.getByRole('button', { name:'ثبت ورود', exact:true })
      const writes: string[] = []
      denied.on('request', request => { if (request.method() === 'POST') writes.push(request.url()) })
      await punch.click()
      await expect(form.getByRole('alert')).toContainText('در تنظیمات مرورگر یا گوشی اجازه بده')
      await expect(input).toHaveValue('۱۲۳۴۵۶')
      await expect(punch).toBeEnabled()
      expect(writes).toHaveLength(0)
    } finally { await denied.close() }
    await page.context().grantPermissions(['geolocation'],{origin:baseURL})
    await page.context().setGeolocation({latitude:0,longitude:0,accuracy:5})
    await page.goto('/counter/shifts?view=clock')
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
      await expect(cashier.getByText(/اعتبار/)).not.toHaveText(/ • [۰-۹] ثانیه$/)
      const input = sheet.getByLabel(/کد شش‌رقمی/)
      // The three viewports share one staff account and its cashier attempt limit.
      if (label === 'ثبت ورود' && info.project.name === '320') {
        const current = (await display.textContent())!.trim()
        const incorrect = current.slice(0,5) + (current.endsWith('۰') ? '۱' : '۰')
        await input.fill(incorrect)
        await submit.click()
        await expect(sheet.getByRole('alert')).toBeVisible()
        await expect(input).toHaveValue(incorrect)
      }
      const cashierCode = (await display.textContent())!.trim()
      await input.fill(cashierCode.slice(0, 3) + ' ' + cashierCode.slice(3))
      await expect(input).toHaveValue(cashierCode)
      await submit.click()
      await expect(input).toHaveValue('')
      await expect(page.getByRole('status').filter({ hasText: label.replace('ثبت ', '') + ' ثبت شد' })).toBeVisible()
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

test('manager previews role coverage and accepts the proposed shifts in the calendar', async ({page}, info) => {
  await login(page,'shift-keeper')
  const day = '2095-06-' + (info.project.name === '320' ? '12' : info.project.name === '390' ? '13' : '14')
  await page.goto('/counter/shifts?day=' + day)
  await page.getByRole('button',{name:'پیشنهاد چیدمان'}).click()
  const planner = page.getByRole('dialog',{name:'پیشنهاد چیدمان'})
  await planner.getByRole('button',{name:'نیروی لازم',exact:true}).click()
  const role = planner.getByRole('button', { name: /^عنوان کاری:/ })
  const roles = planner.getByRole('listbox', { name: 'عنوان کاری', exact: true })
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
  await planner.getByRole('button',{name:'ذخیره نیاز این بازه'}).click()
  await expect(planner.getByText('کمبود ۱ عنوان آزمایشی بدون همکار', { exact: true })).toBeVisible()
  await planner.getByRole('button',{name:'نیروی لازم',exact:true}).click()
  const unstaffed = planner.getByRole('article').filter({ hasText: 'عنوان آزمایشی بدون همکار' })
  await unstaffed.getByRole('button',{name:'برداشتن',exact:true}).click()
  await unstaffed.getByRole('button',{name:'تأیید برداشتن',exact:true}).click()
  await expect(unstaffed).toHaveCount(0)
  await chooseRole('باریستا')
  await expect(planner.getByText('همکارهای دارای این عنوان در فهرست کارکنان • ۱ نفر')).toBeVisible()
  await planner.getByLabel('تعداد نفرات').fill('2')
  await planner.getByRole('button',{name:'ذخیره نیاز این بازه'}).click()
  await expect(planner.getByRole('button',{name:'پیشنهادها',exact:true})).toHaveAttribute('aria-pressed','true')
  await expect(planner.getByText(/کمبود ۱ باریستا/)).toBeVisible()
  await planner.getByRole('button',{name:/بازه پیشنهادی در تقویم/}).click()
  await expect(planner.getByRole('status')).toContainText('وارد تقویم شدند')
  await expect(planner.getByRole('button',{name:/بازه پیشنهادی در تقویم/})).toHaveCount(0)
  await planner.getByRole('button', { name: 'بستن' }).click()
  await expect(page.getByRole('region', { name: 'تقویم روزانه' })).toContainText('۰۹:۰۰ تا ۱۳:۰۰')
  await page.getByRole('link', { name: 'روز بعد' }).click()
  await expect(page.getByRole('region', { name: 'تقویم روزانه' })).not.toContainText('۰۹:۰۰ تا ۱۳:۰۰')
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
  await page.getByText('بازه گزارش و تنظیمات حضور', { exact: true }).click()
  await page.getByRole('button',{name:'تنظیم ساعت کاری'}).click()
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
  await menu.getByRole('link',{name:'بررسی نوبت‌های حضور'}).click()
  await expect(page.getByRole('heading',{name:'بررسی نوبت‌های حضور'})).toBeVisible()
  await expect(page.getByRole('group', {name:'محدوده نوبت‌ها'})).toContainText('همه ماه‌ها')
  await expect(page.getByRole('link',{name:'نیازمند بررسی',exact:true})).toHaveAttribute('aria-current','page')
  await expect(page.getByRole('group',{name:'بازه گزارش'})).toHaveCount(0)
  await expect(page.getByRole('region',{name:'جمع کارکرد'})).toHaveCount(0)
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

    await rows.first().getByRole('button', { name:'بررسی نوبت', exact:true }).click()
    const review = page.getByRole('dialog')
    await review.getByLabel('دلیل تصمیم').fill('ساعت‌ها با رسید صندوق تطبیق داده شد')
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
    await expect(receiptDay.locator(':scope > summary')).toBeFocused()
    await expect(receipt).toContainText('سهم این روز از نوبت شبانه ۳۰ دقیقه')
    await receipt.getByText('سابقه بررسی مدیر').click()
    await expect(receipt).toContainText('ساعت‌ها با رسید صندوق تطبیق داده شد')
    await expect(report).toContainText('۳۰ دقیقه')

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
