import { expect, test, type Locator, type Page } from '@playwright/test'
import { Pool } from 'pg'
import { toFaDigits } from '../../src/lib/persian'
import { tehranDate } from '../../src/lib/tehran'
import { moveDay, periodDays } from '../../src/modules/shifts/time'

// Reserve whole weeks per project and suite so repeated runs never inherit older requests.
function caseDay(project: string, days: number) {
  const first = periodDays(tehranDate(new Date(process.env.ABI_SHIFT_EPOCH!)), 'week')[0]
  const index = ['320','390','1280'].indexOf(project)
  return moveDay(first, Number(process.env.ABI_SHIFT_SUITE) * 84 + index * 28 + days)
}

async function login(page: Page, username: string) {
  await page.goto('/counter/login')
  await page.getByLabel('نام کاربری').fill(username)
  await page.getByLabel('رمز', { exact: true }).fill(process.env.ABI_SHIFT_TEST_PASSWORD!)
  await page.getByRole('button', { name: 'ورود', exact: true }).click()
  await expect(page).toHaveURL(/\/counter\/?$/)
  const door = page.locator('a[href="/counter/shifts"]').filter({ hasText: 'برنامه شیفت‌ها' }).last()
  await door.click()
  await expect(page.getByRole('heading', { name: 'برنامه شیفت‌ها' })).toBeVisible()
  await expect(page.locator('[data-week-day]')).toHaveCount(7)
}

async function selectMember(page: Page) {
  await expect(page.locator('[data-shift-room]')).toHaveAttribute('aria-busy', 'false')
  const list = page.getByRole('complementary', { name: 'انتخاب همکار' })
  if (await list.isVisible()) {
    if (await list.locator('details').getAttribute('open') === null) await list.locator('summary').click()
    await list.getByRole('button', {name:/همکار آزمایشی/}).click()
  } else {
    await page.getByRole('button',{name:/همکار: /}).click()
    await page.getByRole('option',{name:'همکار آزمایشی'}).click()
  }
}

async function moreTools(dialog: Locator) {
  const details = dialog.locator('details').filter({has: dialog.page().getByText('شیفت چندبخشی و کپی',{exact:true})})
  if (await details.getAttribute('open') === null) await details.locator('summary').click()
}

async function setTime(dialog: Locator, label: string, value: string) {
  const date = value.slice(0, 10)
  const picker = dialog.getByRole('button', {name:'انتخاب روز ' + label, exact:true})
  if (await picker.getAttribute('data-selected-date') !== date) {
    await picker.click()
    const target = dialog.locator('[data-date="' + date + '"]')
    if (!await target.count()) {
      const current = await picker.getAttribute('data-selected-date')
      await dialog.getByRole('button',{name:date > current! ? 'ماه بعد' : 'ماه قبل'}).click()
    }
    await target.click()
  }
  await dialog.getByLabel('ساعت ' + label,{exact:true}).fill(value.slice(11))
}

async function drag(page: Page, lane: 'shift' | 'absence', start: number, end: number, cancel = false) {
  const track = page.locator('[data-track="' + lane + '"]:visible').first()
  await expect(track).toHaveAttribute('data-editable', 'true')
  await track.scrollIntoViewIfNeeded()
  const box = (await track.boundingBox())!
  const x = (m: number) => box.x + box.width * (1 - (480 + m) / 1440)
  const y = box.y + box.height / 2
  const dx = x(end) - x(start)
  if (test.info().project.use.hasTouch) {
    const device = await page.context().newCDPSession(page)
    try {
      await device.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x(start), y }] })
      for (const fraction of [.25, .5, .75, 1]) await device.send('Input.dispatchTouchEvent', {
        type: 'touchMove', touchPoints: [{ x: x(start) + fraction * dx, y }],
      })
      await expect(page.locator('output')).toBeVisible()
      await device.send('Input.dispatchTouchEvent', { type: cancel ? 'touchCancel' : 'touchEnd', touchPoints: [] })
    } finally { await device.detach() }
  } else {
    await page.mouse.move(x(start), y)
    await page.mouse.down()
    await page.mouse.move(x(end), y, { steps: 5 })
    await expect(page.locator('output')).toBeVisible()
    if (cancel) await page.keyboard.press('Escape')
    await page.mouse.up()
  }
}

test('real timetable, pointer input, precise edits and a fresh absence decision', async ({ page, browser, baseURL }, info) => {
  const width = Number(info.project.name)
  const member = await browser.newPage({ baseURL, viewport: { width, height: 850 }, hasTouch: width < 700,
    isMobile: width < 700, timezoneId: 'Asia/Tehran', locale: 'fa-IR', reducedMotion: 'reduce', serviceWorkers: 'block' })
  const day = caseDay(info.project.name, 0)
  const route = '/counter/shifts?day=' + day + '&period=day'
  const managerDraft = page.getByRole('dialog')
  const memberDraft = member.getByRole('dialog')
  const row = page.locator('[data-track="shift"] [data-part]').first()
  const absence = member.getByRole('region', { name: 'عدم حضورها' })
  const button = (name: string) => ({ name, exact: true })
  const receipt = (p: Page) => p.getByRole('status').filter({ hasText: 'برگردون' })
  try {
    await login(page, 'shift-planner')
    await login(member, 'shift-member')
    await member.goto(route)
    await expect(member.getByRole('button', button('افزودن شیفت'))).toHaveCount(0)
    await page.goto(route)
    await selectMember(page)
    await expect(page.getByRole('region', { name: 'برنامه همکار آزمایشی' })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await drag(page, 'shift', 60, 180, true)
    await expect(row).toHaveCount(0)
    await drag(page, 'shift', 60, 180)
    await expect(row).toHaveAttribute('title', '۰۹:۰۰ تا ۱۱:۰۰')
    await drag(page, 'shift', 120, 150)
    await expect(row).toHaveAttribute('title', '۰۹:۳۰ تا ۱۱:۳۰')
    await drag(page, 'shift', 95, 65)
    await expect(row).toHaveAttribute('title', '۰۹:۰۰ تا ۱۱:۳۰')
    await drag(page, 'shift', 205, 235)
    await expect(row).toHaveAttribute('title', '۰۹:۰۰ تا ۱۲:۰۰')
    await receipt(page).getByRole('button', button('برگردون')).click()
    await expect(row).toHaveAttribute('title', '۰۹:۰۰ تا ۱۱:۳۰')
    await page.reload()
    await expect(page.locator('[data-shift-room]')).toHaveAttribute('aria-busy', 'false')
    await expect(row).toHaveAttribute('title', '۰۹:۰۰ تا ۱۱:۳۰')
    await page.locator('[data-label=shift]').first().press('Enter')
    await setTime(managerDraft, 'آغاز', day + 'T09:07')
    await moreTools(managerDraft)
    await managerDraft.getByRole('button', button('افزودن پاره')).click()
    await setTime(managerDraft, 'آغاز', day + 'T23:57')
    await setTime(managerDraft, 'پایان', moveDay(day, 1) + 'T00:13')
    await managerDraft.getByRole('button', {name:/^ثبت (شیفت|عدم حضور)$/}).press('Enter')
    await expect(row).toHaveAttribute('title', '۰۹:۰۷ تا ۱۱:۳۰')
    await expect(page.getByRole('region', {name:'برنامه همکار آزمایشی'}).getByText('۲ ساعت و ۲۶ دقیقه', { exact:true })).toBeVisible()
    await expect(page.getByText(/فاصله آزاد/)).toBeVisible()
    await page.getByRole('link', button('هفته')).click()
    await expect(page.locator('[data-week-day]')).toHaveCount(7)
    await expect(page.locator('[data-week-day="' + day + '"]')).toHaveAttribute('aria-pressed','true')
    await page.getByRole('link',{name:/خط زمان/}).click()
    await member.reload()
    await expect(member.locator('[data-shift-room]')).toHaveAttribute('aria-busy', 'false')
    await drag(member, 'absence', 15, 45)
    await memberDraft.getByLabel('دلیل عدم حضور').fill('قرار اول')
    await memberDraft.getByRole('button', {name:/^ثبت (شیفت|عدم حضور)$/}).click()
    await expect(absence).toContainText('قرار اول')
    await absence.getByRole('button', button('ویرایش عدم حضور')).click()
    await memberDraft.getByLabel('دلیل عدم حضور').fill('قرار تغییر کرد')
    await memberDraft.getByRole('button', {name:/^ثبت (شیفت|عدم حضور)$/}).click()
    await expect(absence).toContainText('قرار تغییر کرد')
    await absence.getByRole('button', button('ویرایش عدم حضور')).click()
    await memberDraft.getByRole('button', button('حذف بازه')).click()
    await expect(absence).not.toContainText('قرار تغییر کرد')
    await receipt(member).getByRole('button', button('برگردون')).click()
    await expect(absence).toContainText('قرار تغییر کرد')
    await drag(page, 'shift', 5, 55)
    await expect(managerDraft).toContainText('قرار تغییر کرد')
    await absence.getByRole('button', button('ویرایش عدم حضور')).click()
    await memberDraft.getByLabel('دلیل عدم حضور').fill('آخرین نسخه')
    await memberDraft.getByRole('button', {name:/^ثبت (شیفت|عدم حضور)$/}).click()
    await expect(absence).toContainText('آخرین نسخه')
    await managerDraft.getByLabel('دلیل رد عدم حضور').fill('پوشش برنامه')
    await managerDraft.getByRole('button', button('رد عدم حضور و ثبت شیفت')).click()
    await expect(managerDraft).toContainText('آخرین نسخه')
    await expect(managerDraft.getByLabel('دلیل رد عدم حضور')).toBeEmpty()
    await managerDraft.getByLabel('دلیل رد عدم حضور').fill('هماهنگی با همکار')
    await managerDraft.getByRole('button', button('رد عدم حضور و ثبت شیفت')).click()
    await expect(managerDraft).not.toBeVisible()
    await page.getByRole('link',button('هفته')).click()
    await page.getByRole('button', {name:/درخواست‌های تیم/}).click()
    await expect(managerDraft).toContainText('هماهنگی با همکار')
    await managerDraft.getByRole('button', {name:'بستن',exact:true}).click()
    await expect(managerDraft).not.toBeVisible()
    await member.reload()
    await expect(member.locator('[data-shift-room]')).toHaveAttribute('aria-busy', 'false')
    await expect(absence).toContainText('رد شده')
    await expect(absence).toContainText('هماهنگی با همکار')
    await expect(absence.getByRole('button', button('ویرایش عدم حضور'))).toHaveCount(0)
    const { default: AxeBuilder } = await import('@axe-core/playwright')
    const audit = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
    expect(audit.violations.filter(v => v.impact === 'serious' || v.impact === 'critical')
      .map(v => [v.id, v.nodes.map(n => n.target)])).toEqual([])
    await page.waitForLoadState('networkidle')
    await page.screenshot({ animations:'disabled', path: info.outputPath('timetable.png'), fullPage: true })
    await page.goto('/counter/shifts?period=day&person=' + new URL(page.url()).searchParams.get('person') + '&day=' + moveDay(day, 1))
    await expect(page.getByRole('region', { name:'برنامه همکار آزمایشی' }).getByText('۱۳ دقیقه', { exact:true })).toBeVisible()
  } finally { await member.close() }
})


test('keyboard cancellation, undo against a new conflict and stale editor retention', async ({ page, browser, baseURL }, info) => {
  const day = caseDay(info.project.name, 3)
  const route = '/counter/shifts?period=day&day=' + day
  const member = await browser.newPage({ baseURL })
  const other = await browser.newPage({ baseURL })
  const dialog = page.getByRole('dialog')
  const bar = page.locator('[data-track=shift] [data-part]')
  const save = (p: Page) => p.getByRole('dialog').getByRole('button', {name:/^ثبت (شیفت|عدم حضور)$/}).click()
  try {
    await login(page, 'shift-planner')
    await login(member, 'shift-member')
    await page.goto(route)
    await selectMember(page)
    await expect(page.getByRole('region', { name: 'برنامه همکار آزمایشی' })).toBeVisible()
    await drag(page, 'shift', 60, 180)
    await expect(bar).toHaveAttribute('title', '۰۹:۰۰ تا ۱۱:۰۰')
    await bar.press('ArrowLeft')
    await expect(page.locator('output')).toContainText('۰۹:۰۱')
    await bar.press('Escape')
    await expect(page.locator('output')).toHaveCount(0)
    await bar.press('Shift+ArrowLeft')
    await bar.press('Enter')
    await expect(bar).toHaveAttribute('title', '۰۹:۰۰ تا ۱۱:۰۱')
    await bar.press('Enter')
    await dialog.getByRole('button', { name: 'حذف بازه' }).click()
    await expect(bar).toHaveCount(0)
    await member.goto(route)
    await member.getByRole('button', { name: 'ثبت عدم حضور', exact: true }).click()
    const mine = member.getByRole('dialog')
    await setTime(mine, 'آغاز', day + 'T09:15')
    await setTime(mine, 'پایان', day + 'T09:50')
    await mine.getByLabel('دلیل عدم حضور').fill('درخواست تازه')
    await save(member)
    await expect(mine).not.toBeVisible()
    await page.getByRole('button', { name: 'برگردون' }).click()
    await expect(dialog).toContainText('درخواست تازه')
    await expect(bar).toHaveCount(0)
    await setTime(dialog, 'آغاز', day + 'T10:00')
    await expect(dialog.getByLabel('دلیل رد عدم حضور')).toHaveCount(0)
    await save(page)
    await expect(bar).toHaveAttribute('title', '۱۰:۰۰ تا ۱۱:۰۱')
    await login(other, 'shift-planner')
    await other.goto(page.url())
    await bar.press('Enter')
    await setTime(dialog, 'پایان', day + 'T12:13')
    const second = other.locator('[data-track=shift] [data-part]')
    await other.locator('[data-label=shift]').first().click()
    await setTime(other.getByRole('dialog'), 'پایان', day + 'T11:02')
    await save(other)
    await expect(second).toHaveAttribute('title', '۱۰:۰۰ تا ۱۱:۰۲')
    await save(page)
    await expect(dialog.getByRole('alert')).toBeVisible()
    await expect(dialog.getByLabel('ساعت پایان',{exact:true})).toHaveValue(toFaDigits('12:13'))
    await expect(bar).toHaveAttribute('title', '۱۰:۰۰ تا ۱۱:۰۲')
    await dialog.getByRole('button', { name: 'جایگزینی پیش‌نویس با نسخه تازه' }).click()
    await expect(dialog.getByLabel('ساعت پایان',{exact:true})).toHaveValue(toFaDigits('11:02'))
  } finally { await member.close(); await other.close() }
})

test('split a part, copy across midnight, check the destination and scroll on the full-day chart', async ({ page }, info) => {
  const day = caseDay(info.project.name, 5)
  const tomorrow = moveDay(day, 1)
  await login(page, 'shift-planner')
  await page.goto('/counter/shifts?period=day&day=' + day)
  await page.getByRole('button', { name: 'افزودن شیفت', exact: true }).click()
  const dialog = page.getByRole('dialog')
  await setTime(dialog, 'آغاز', day + 'T22:32')
  await setTime(dialog, 'پایان', tomorrow + 'T02:19')
  await dialog.getByRole('button', {name:/^ثبت (شیفت|عدم حضور)$/}).click()
  const labels = page.locator('[data-label=shift]')
  await expect(labels).toHaveCount(1)
  await labels.first().click()
  await moreTools(dialog)
  await dialog.getByRole('button', { name: 'تقسیم پاره' }).click()
  await dialog.getByLabel('زمان تقسیم').fill(day + 'T23:17')
  await dialog.getByRole('button', { name: 'تقسیم در این ساعت' }).click()
  await expect(dialog.getByLabel('ساعت آغاز',{exact:true})).toHaveValue(toFaDigits('23:17'))
  await setTime(dialog, 'آغاز', day + 'T23:48')
  await dialog.getByRole('button', {name:/^ثبت (شیفت|عدم حضور)$/}).click()
  await expect(labels).toHaveCount(2)
  await expect(page.getByText('۳۱ دقیقه', { exact: true })).toBeVisible()
  await expect(page.getByRole('region', {name:'برنامه برنامه‌ریز آزمایشی'}).getByText('۵۷ دقیقه',{exact:true})).toBeVisible()
  if (info.project.use.hasTouch) {
    // Start the vertical pan on the track itself. The browser must scroll without saving a part.
    const track = page.locator('[data-track=shift]')
    await track.evaluate(el => el.scrollIntoView({ block: 'center', behavior:'instant' }))
    const before = await page.evaluate(() => scrollY)
    const r = (await track.boundingBox())!
    const dy = before > 70 ? 90 : -90
    const touch = await page.context().newCDPSession(page)
    try {
      const x = r.x + r.width / 2, y = r.y + r.height / 2
      await touch.send('Input.dispatchTouchEvent', { type:'touchStart', touchPoints:[{x, y}] })
      for (const fraction of [.25,.5,.75,1]) await touch.send('Input.dispatchTouchEvent', {type:'touchMove', touchPoints:[{x, y:y + fraction * dy}]})
      await touch.send('Input.dispatchTouchEvent', { type:'touchEnd', touchPoints:[] })
      await expect.poll(() => page.evaluate(() => scrollY)).not.toBe(before)
      await expect(labels).toHaveCount(2)
    } finally { await touch.detach() }
  }
  const destination = moveDay(day, 2)
  async function copy() {
    await labels.last().click()
    await expect(dialog.getByLabel('ساعت آغاز',{exact:true})).toHaveValue(toFaDigits('23:48'))
    await moreTools(dialog)
    await dialog.getByRole('button', { name: 'کپی شیفت به روز دیگر' }).click()
    await dialog.getByLabel('روز مقصد').fill(destination)
    await dialog.getByRole('button', { name: 'آماده کردن کپی' }).click()
    await dialog.getByRole('button', { name: 'ثبت کپی شیفت' }).click()
  }
  await copy()
  await expect(dialog).not.toBeVisible()
  const destinationLink = await page.getByRole('link', { name: 'دیدن روز مقصد' }).getAttribute('href')
  await copy()
  await expect(dialog.getByRole('alert')).toContainText('شیفت دیگری')
  await dialog.getByRole('button', { name: 'لغو', exact: true }).click()
  await page.goto(destinationLink!)
  await expect(labels).toHaveCount(2)
  await expect(page.getByText('۳۱ دقیقه', { exact: true })).toBeVisible()
  await page.getByRole('link', { name: 'دوره بعد' }).click()
  await expect(page.getByRole('region', {name:'برنامه برنامه‌ریز آزمایشی'}).getByText('۲ ساعت و ۱۹ دقیقه',{exact:true})).toBeVisible()
})

test('pick a day, add a split shift, edit a listed time and read the whole week', async ({ page, browser, baseURL }, info) => {
  const member = await browser.newPage({ baseURL, viewport:page.viewportSize()!, locale:'fa-IR' })
  try {
    await login(page,'shift-planner')
    const first = caseDay(info.project.name,14)
    const date = moveDay(first,2)
    await page.goto('/counter/shifts?day=' + first)
    await page.getByRole('button',{name:'انتخاب تاریخ'}).click()
    const picker = page.getByRole('dialog')
    const jump = picker.locator('[data-date="' + moveDay(first,7) + '"]')
    if (!await jump.count()) await picker.getByRole('button',{name:'ماه بعد'}).click()
    await jump.click()
    await expect(page.locator('[data-week-day]').first()).toHaveAttribute('data-week-day',moveDay(first,7))
    await page.getByRole('link',{name:'دوره قبل'}).click()
    const selected = page.locator('[data-week-day="' + date + '"]')
    await selected.click()
    await expect(selected).toHaveAttribute('aria-pressed','true')
    await page.getByRole('button',{name:/جدول ساعتی روز/}).click()
    await page.reload()
    await expect(selected).toHaveAttribute('aria-pressed','true')
    await expect(page.getByRole('button',{name:'روز',exact:true})).toHaveAttribute('aria-pressed','true')
    await selectMember(page)
    const agenda = page.locator('[data-agenda-day="' + date + '"]')
    await page.getByRole('button',{name:'افزودن شیفت',exact:true}).click()
    const dialog = page.getByRole('dialog')
    await expect(dialog.getByRole('button',{name:'انتخاب روز آغاز'})).toHaveAttribute('data-selected-date',date)
    await setTime(dialog,'آغاز',date+'T08:12')
    await setTime(dialog,'پایان',date+'T11:37')
    await moreTools(dialog)
    await dialog.getByRole('button',{name:'افزودن پاره'}).click()
    await setTime(dialog,'آغاز',date+'T16:24')
    await setTime(dialog,'پایان',date+'T19:02')
    await dialog.getByRole('button',{name:'ثبت شیفت',exact:true}).click()
    await agenda.getByRole('button',{name:/۱۶:۲۴.*ویرایش/}).click()
    await setTime(dialog,'آغاز',date+'T16:35')
    await dialog.getByRole('button',{name:'ثبت شیفت',exact:true}).click()
    await expect(agenda).toContainText('۱۶:۳۵')
    await expect(selected).toHaveAttribute('aria-pressed','true')
    await login(member,'shift-member')
    await member.goto('/counter/shifts?day=' + first)
    await member.getByRole('button',{name:'هفته',exact:true}).click()
    await expect(member.locator('[data-agenda-day]')).toHaveCount(7)
    const mine = member.locator('[data-agenda-day="' + date + '"]')
    await expect(mine).toContainText('۰۸:۱۲ تا ۱۱:۳۷')
    await mine.getByRole('button',{name:/۱۶:۳۵.*جزئیات/}).click()
    await expect(member.getByRole('dialog')).toContainText('۱۶:۳۵')
    await expect(member.getByRole('button',{name:'ثبت شیفت',exact:true})).toHaveCount(0)
    expect(await member.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  } finally { await member.close() }
})

test('an ordinary member enters through their profile and sees only their own calendar', async ({page}) => {
  await login(page,'shift-member')
  await page.goto('/counter/me')
  await page.getByRole('main').getByRole('link',{name:/برنامه شیفت‌ها/}).click()
  await expect(page.getByRole('heading',{name:'تقویم من'})).toBeVisible()
  await page.goto('/counter/shifts?person=999999999')
  await expect(page.locator('[data-week-day]')).toHaveCount(7)
  await expect(page.getByRole('region',{name:'دفتر هفته'})).not.toContainText('برنامه‌ریز آزمایشی')
  await expect(page.getByRole('button',{name:'افزودن شیفت'})).toHaveCount(0)
})

for (const [index, scope] of (['whole', 'one part', 'changed part'] as const).entries()) {
  test(`copy survives a concurrent change and an empty start: ${scope}`, async ({ page, browser, baseURL }, info) => {
    const day = caseDay(info.project.name, 18 + 3 * index)
    const destination = moveDay(day, 2)
    const route = '/counter/shifts?period=day&day=' + day
    const other = await browser.newPage({ baseURL })
    const dialog = page.getByRole('dialog')
    const copy = dialog.getByRole('button', { name: 'ثبت کپی شیفت', exact: true })
    const db = new Pool({ connectionString: process.env.DATABASE_URL })
    const records = async (date: string) => (await db.query(`
      SELECT s.id, s.revision::int, s.updated_at, json_agg(ARRAY[p.start,p."end"] ORDER BY p._order) AS parts
      FROM staff_shifts s JOIN staff_shifts_segments p ON p._parent_id=s.id JOIN users u ON u.id=s.person_id
      WHERE u.username='shift-planner' AND left(s.start,10)=$1 GROUP BY s.id ORDER BY s.id`, [date])).rows
    try {
      await login(page, 'shift-planner')
      await page.goto(route)
      await page.getByRole('button', { name: 'افزودن شیفت', exact: true }).click()
      await setTime(dialog, 'آغاز', day + 'T08:00')
      await setTime(dialog, 'پایان', day + 'T10:00')
      await moreTools(dialog)
      await dialog.getByRole('button', { name: 'افزودن پاره' }).click()
      await setTime(dialog, 'آغاز', day + 'T15:00')
      await setTime(dialog, 'پایان', day + 'T17:00')
      await dialog.getByRole('button', {name:/^ثبت (شیفت|عدم حضور)$/}).click()
      await expect(dialog).toBeHidden()
      await page.locator('[data-label=shift]').last().click()
      await moreTools(dialog)
      await dialog.getByRole('button', { name: scope === 'whole' ? 'کپی شیفت به روز دیگر' : 'کپی همین پاره به روز دیگر' }).click()
      await dialog.getByLabel('روز مقصد').fill(destination)
      await dialog.getByRole('button', { name: 'آماده کردن کپی' }).click()

      await login(other, 'shift-planner')
      await other.goto(route)
      await other.locator('[data-label=shift]').nth(scope === 'changed part' ? 1 : 0).click()
      const concurrent = other.getByRole('dialog')
      await setTime(concurrent, 'پایان', day + (scope === 'changed part' ? 'T17:20' : 'T10:20'))
      await concurrent.getByRole('button', {name:/^ثبت (شیفت|عدم حضور)$/}).click()
      await expect(concurrent).toBeHidden()
      const source = await records(day)
      expect(source).toHaveLength(1)
      expect(source[0].revision).toBe(2)

      await copy.click()
      await dialog.getByRole('button', { name: 'جایگزینی پیش‌نویس با نسخه تازه' }).click()
      await expect(dialog).toHaveAccessibleName('کپی شیفت')
      if (scope === 'changed part') {
        await expect(copy).toBeDisabled()
        await dialog.getByRole('button', { name: /انتخاب پاره ۲/ }).click()
      }
      const firstStart = destination + (scope === 'whole' ? 'T08:00' : 'T15:00')
      const start = dialog.getByLabel('ساعت آغاز',{exact:true})
      await expect(start).toHaveValue(toFaDigits(firstStart.slice(11)))
      await start.fill('')
      await expect(dialog).toBeVisible()
      await expect(copy).toBeDisabled()
      await start.press('Enter')
      if (scope === 'whole') {
        await dialog.getByRole('button', { name:'پاره ۲', exact:true }).click()
        await expect(copy).toBeDisabled() // invalid first part is no longer the visible input
        await dialog.getByRole('button', { name:'پاره ۱', exact:true }).click()
      }
      expect(await records(destination)).toHaveLength(0)
      await setTime(dialog, 'آغاز', firstStart)
      await copy.click()
      await expect(dialog).toBeHidden()
      await page.getByRole('link', { name:'دیدن روز مقصد' }).click()
      await expect(page).toHaveURL(url => url.searchParams.get('day') === destination)
      await page.reload()
      await expect(page.locator('[data-label=shift]')).toHaveCount(scope === 'whole' ? 2 : 1)

      expect(await records(day)).toEqual(source)
      const created = await records(destination)
      expect(created).toHaveLength(1)
      expect(created[0].revision).toBe(1)
      expect(created[0].id).not.toBe(source[0].id)
      const parts = scope === 'whole' ? source[0].parts : source[0].parts.slice(1)
      expect(created[0].parts).toEqual(parts.map((p: string[]) => p.map(time => destination + time.slice(10))))
    } finally { await other.close(); await db.end() }
  })
}

test('the staff and manager can add time directly from the week header', async ({page}, info) => {
  const day = caseDay(info.project.name, 21)
  await login(page, 'shift-member')
  await page.goto('/counter/shifts?day=' + day)
  await page.getByRole('button', {name:'اعلام عدم حضور من',exact:true}).click()
  const dialog = page.getByRole('dialog')
  await dialog.getByRole('button',{name:'دانشگاه',exact:true}).click()
  await expect(dialog.getByLabel('دلیل عدم حضور')).toHaveValue('دانشگاه')
  await dialog.getByRole('button',{name:'انتخاب روز آغاز'}).click()
  await dialog.locator('[data-date="' + day + '"]').click()
  await dialog.getByRole('button',{name:/^ثبت (شیفت|عدم حضور)$/}).click()
  await expect(dialog).toBeHidden()
  await expect(page.locator('[data-agenda-day="' + day + '"]')).toContainText('عدم حضور')
  await page.context().clearCookies()
  await login(page, 'shift-planner')
  await page.goto('/counter/shifts?day=' + day)
  await expect(page.getByRole('button',{name:'همکار: همه همکاران'})).toBeVisible()
  await expect(page.locator('[data-agenda-day="' + day + '"]')).toContainText('همکار آزمایشی')
  await page.getByRole('button',{name:'افزودن شیفت',exact:true}).click()
  await expect(dialog.getByRole('button',{name:'انتخاب روز آغاز'})).toHaveAttribute('data-selected-date',day)
  await dialog.getByRole('checkbox',{name:'همکار آزمایشی',exact:true}).check()
  await setTime(dialog, 'آغاز', day + 'T14:00')
  await setTime(dialog, 'پایان', day + 'T18:00')
  await dialog.getByRole('button',{name:/^ثبت (شیفت|عدم حضور)$/}).click()
  await expect(dialog).toBeHidden()
  await selectMember(page)
  await expect(page.locator('[data-agenda-day="' + day + '"]')).toContainText('۱۴:۰۰ تا ۱۸:۰۰')
  await expect(page.locator('[data-agenda-day="' + day + '"]').getByRole('button',{name:/همکار آزمایشی.*ویرایش/})).toBeVisible()
})

test('select time on the calendar and confirm a moved shift', async ({page},info) => {
  await login(page,'shift-planner')
  const date = caseDay(info.project.name, 8)
  await page.goto('/counter/shifts?day=' + date)
  await selectMember(page)
  const calendar = page.getByRole('region',{name:'جدول ساعت‌های کاری'})
  const target = page.locator('[data-agenda-day="'+date+'"]')
  await page.locator('[data-week-day="'+date+'"]').click()
  await calendar.scrollIntoViewIfNeeded()
  await calendar.evaluate(el => { el.scrollTop = (el.querySelector('[data-agenda-day]') as HTMLElement).clientHeight * 8 / 24 })
  const box = (await target.boundingBox())!
  const x = box.x + box.width/2
  const y = (hour: number) => box.y + box.height * (hour+0.02)/24
  const mobile = !!info.project.use.hasTouch
  if (mobile) await page.touchscreen.tap(x,y(10))
  else {
    await page.mouse.move(x,y(10)); await page.mouse.down()
    await page.mouse.move(x,y(12),{steps:8}); await page.mouse.up()
  }
  const dialog = page.getByRole('dialog')
  await expect(dialog.getByLabel('ساعت آغاز',{exact:true})).toHaveValue('۱۰:۰۰')
  await expect(dialog.getByLabel('ساعت پایان',{exact:true})).toHaveValue(mobile?'۱۱:۰۰':'۱۲:۰۰')
  await dialog.getByRole('button',{name:'ثبت شیفت',exact:true}).click()
  const event = target.getByRole('button',{name:/۱۰:۰۰.*ویرایش/})
  await expect(event).toBeVisible()
  if (mobile) return
  await page.getByRole('button',{name:'هفته',exact:true}).click()
  await event.scrollIntoViewIfNeeded()
  const next = moveDay(date,1)
  const dest = page.locator('[data-agenda-day="'+next+'"]')
  const sourceBox = (await event.boundingBox())!
  const destBox = (await dest.boundingBox())!
  const xx = destBox.x + destBox.width/2
  const yy = destBox.y + destBox.height * 11.02/24
  await page.mouse.move(sourceBox.x+sourceBox.width/2,sourceBox.y+3)
  await page.mouse.down()
  await page.mouse.move(xx,yy,{steps:12})
  await page.mouse.move(xx,yy+1); await page.mouse.up()
  await expect(dialog.getByRole('button',{name:'انتخاب روز آغاز'})).toHaveAttribute('data-selected-date',next)
  await expect(dialog.getByLabel('ساعت آغاز',{exact:true})).toHaveValue('۱۱:۰۰')
  await dialog.getByRole('button',{name:'ثبت شیفت',exact:true}).click()
  await expect(dest.getByRole('button',{name:/۱۱:۰۰.*ویرایش/})).toBeVisible()
  await expect(event).toHaveCount(0)
})

test('schedule a shared time, undo the group and inspect individual day columns', async ({page}, info) => {
  const day = caseDay(info.project.name, 11)
  const names = ['همکار آزمایشی','برنامه‌ریز آزمایشی','صندوق آزمایشی']
  await login(page,'shift-planner')
  await page.goto('/counter/shifts?day=' + day)
  const dialog = page.getByRole('dialog')
  async function assign() {
    await page.getByRole('button',{name:'افزودن شیفت',exact:true}).click()
    await setTime(dialog,'آغاز',day+'T10:00')
    await setTime(dialog,'پایان',day+'T14:00')
    for (const name of names) await dialog.getByRole('checkbox',{name,exact:true}).check()
    await dialog.getByRole('button',{name:'ثبت شیفت برای ۳ نفر'}).click()
    await expect(dialog).toBeHidden()
  }
  const agenda = page.locator('[data-agenda-day="'+day+'"]')
  const row = (name: string) => agenda.getByRole('button',{name:new RegExp(name+'.*ویرایش شیفت')})
  await assign()
  for (const name of names) await expect(row(name)).toContainText('۱۰:۰۰ تا ۱۴:۰۰')
  await page.getByRole('button',{name:'برگردون'}).click()
  await expect(agenda.getByRole('button',{name:/ویرایش شیفت/})).toHaveCount(0)
  await assign()

  // An overlapping shift with a different start and finish has its own text and bar.
  await row(names[1]).click()
  await setTime(dialog,'آغاز',day+'T11:00')
  await setTime(dialog,'پایان',day+'T15:00')
  await dialog.getByRole('button',{name:'ثبت شیفت',exact:true}).click()
  await expect(row(names[1])).toContainText('۱۱:۰۰ تا ۱۵:۰۰')
  await expect(row(names[0])).toContainText('۱۰:۰۰ تا ۱۴:۰۰')
  const bar = (name: string) => row(name).locator('[data-agenda-bar]')
  await expect(bar(names[0])).toHaveCSS('inset-inline-start', '0px')
  expect(await bar(names[1]).evaluate(el => parseFloat(getComputedStyle(el).insetInlineStart))).toBeGreaterThan(0)
  await agenda.getByRole('button',{name:/جدول ساعتی روز/}).click()
  for (const name of names) {
    await expect(page.locator('[data-calendar-member="'+name+'"]').getByRole('button',{name:/ویرایش/})).toHaveCount(1)
  }
})
