import { devices, expect, test, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { join } from 'node:path'
import { tehranDate, tehranDayLine } from '../../src/lib/tehran'
import { toJalali } from '../../src/lib/jalali'
import { moveDay } from '../../src/modules/shifts/time'

async function login(page: Page, username: string) {
  await page.goto('/counter/login', { waitUntil: 'networkidle' })
  await page.getByLabel('نام کاربری').fill(username)
  await page.getByLabel('رمز', { exact: true }).fill(process.env.ABI_TASK_QA_PASSWORD!)
  await page.getByRole('button', { name: 'ورود', exact: true }).click()
  await expect(page).toHaveURL(/\/counter\/?$/)
}

async function managerBoard(page: Page) {
  await login(page, 'task-manager')
  await page.goto('/counter/tasks', { waitUntil: 'networkidle' })
}

async function openComposer(page: Page) {
  await page.getByRole('button', { name: 'کار یا یادداشت تازه', exact: true }).click()
  return page.getByRole('form', { name: 'نوشتن کار یا یادداشت' })
}

function cardOptions(card: ReturnType<Page['getByRole']>) {
  return card.locator('summary[aria-label^="گزینه‌های"]')
}

async function openMobileFilters(page: Page) {
  const toggle = page.getByRole('button', { name: /^فیلترها/ })
  if (await toggle.isVisible() && await toggle.getAttribute('aria-expanded') === 'false') await toggle.click()
}

async function recordScreen(page: Page, name: string) {
  if (process.env.E2E_SHOTS) {
    await page.screenshot({
      path: join(process.env.E2E_SHOTS, name),
      style: 'nextjs-portal { display: none !important; }',
    })
  }
}

async function expectScore(page: Page, points: string, completed: string) {
  const card = page.getByRole('region', { name: 'امتیاز کارهای من' })
  await expect(card.locator('strong')).toHaveText([points + 'امتیاز', points, completed])
}

async function expectEmployeeA11y(page: Page, selector: string) {
  const { violations } = await new AxeBuilder({ page: page as never }).include(selector)
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  expect(violations.filter(({ impact }) => impact === 'serious' || impact === 'critical')).toEqual([])
}

test('two mobile employees can see one confirmed volunteer completion and the corresponding score history', async ({ page, browser, baseURL }) => {
  const text = 'بازبینی آسیاب آزمون'
  const other = await browser.newPage({ ...devices['iPhone 14'], baseURL, locale: 'fa-IR' })
  let releaseClaim!: () => void
  const claimMayContinue = new Promise<void>((resolve) => { releaseClaim = resolve })
  let claimHeld!: () => void
  const claimIsHeld = new Promise<void>((resolve) => { claimHeld = resolve })
  try {
    await Promise.all([login(page, 'task-first'), login(other, 'task-second')])
    const open = { name: `ثبت انجام کار «${text}»`, exact: true }
    await expect(other.getByRole('button', open)).toBeEnabled()

    // Reading or tapping the title does not start the race.
    await other.getByRole('heading', { name: text, exact: true }).tap()
    await expect(other.getByRole('button', open)).toBeEnabled()
    await recordScreen(other, '04-employee-open.png')
    await expectEmployeeA11y(page, '[aria-labelledby="for-you"]')

    await other.route('**/counter', async (route) => {
      const request = route.request()
      if (request.method() === 'POST' && request.headers()['next-action'] &&
          /^\[\d+,true,"once"\]$/.test(request.postData() ?? '')) {
        claimHeld()
        await claimMayContinue
      }
      await route.continue()
    })
    await other.getByRole('button', open).click()
    await claimIsHeld
    const pending = other.getByRole('button', { name: `در حال ثبت… «${text}»`, exact: true })
    await expect(pending).toBeDisabled()
    await expect(pending).toHaveText('در حال ثبت…')
    await expect(other.getByText('انجام کار را ثبت کردی', { exact: true })).toHaveCount(0)
    await recordScreen(other, 'employee-race-pending.png')

    await page.getByRole('button', open).click()
    await expect(page.getByRole('status').filter({ hasText: '۱۷ امتیاز' })).toBeVisible()
    const ownResult = page.getByRole('region', { name: /کارهای داوطلبانه انجام‌شده/ })
    await expect(ownResult.getByText('انجام کار را ثبت کردی', { exact: true })).toBeVisible()
    await expect(ownResult.getByRole('button', open)).toHaveCount(0)
    releaseClaim()
    // The other employee sees the confirmed result without reloading the page themselves.
    const otherResult = other.getByRole('region', { name: /کارهای داوطلبانه انجام‌شده/ })
    await expect(otherResult.getByText('باران آزمون انجام داد', { exact: true })).toBeVisible({ timeout: 20_000 })
    await expect(otherResult.getByRole('button', open)).toHaveCount(0)
    await recordScreen(other, 'employee-race-result.png')
    await Promise.all([
      page.getByRole('link', { name: 'امتیازها و سابقه', exact: true }).click(),
      other.goto('/counter/me'),
    ])
    await expectScore(page, '۱۷', '۱')
    await expectScore(other, '۰', '۰')
    await page.getByText('آخرین کارهای انجام‌شده', { exact: true }).click()
    const award = page.getByRole('listitem').filter({ hasText: text })
    await expect(award).toContainText('۱۷ امتیاز')
    await expect(award).toContainText('کار داوطلبانه')
    await expect(other.getByText('آخرین کارهای انجام‌شده', { exact: true })).toHaveCount(0)
    await expectEmployeeA11y(page, '[aria-labelledby="me-score"]')
    await recordScreen(page, '05-employee-score.png')
    const manager = await browser.newPage({ ...devices['iPhone 14'], baseURL, locale: 'fa-IR' })
    try {
      await login(manager, 'task-manager')
      await manager.goto('/counter/tasks')
      const task = manager.getByRole('listitem').filter({ hasText: text })
      await expect(task.getByText('کار داوطلبانه', { exact: true })).toBeVisible()
      await expect(task.getByText('باران آزمون انجام داد', { exact: true })).toBeVisible()
      await manager.getByRole('button', { name: /^جدول امتیازها/ }).click()
      const ranking = manager.getByRole('dialog', { name: 'جدول امتیازها' })
      await expect(ranking.getByRole('button', { name: /رتبه ۱، باران آزمون، ۱۷ امتیاز، ۱ کار/ })).toBeVisible()
      await expect(ranking.getByRole('button', { name: /رتبه ۲ مساوی، پریا آزمون، ۰ امتیاز، ۰ کار/ })).toBeVisible()
      // all time, then only the cashiers: ranks are counted again inside the role
      await ranking.getByRole('radio', { name: /همه زمان‌ها/ }).click()
      await expect(ranking.getByRole('button', { name: /رتبه ۱، باران آزمون، ۱۷ امتیاز/ })).toBeVisible()
      await ranking.getByRole('group', { name: 'نشان دادن فقط یک نقش' }).getByRole('button', { name: 'صندوق‌دار', exact: true }).click()
      await expect(ranking.getByRole('button', { name: /رتبه ۱ ?.*امید آزمون/ })).toBeVisible()
      await expect(ranking.getByRole('button', { name: /باران آزمون/ })).toHaveCount(0)
      await recordScreen(manager, '06-leaderboard-role.png')
    } finally { await manager.close() }
  } finally {
    releaseClaim()
    await other.close()
  }
})

test('a nonrecipient sees no race on their home page', async ({ page }) => {
  await login(page, 'task-evening')
  await expect(page.getByRole('link', { name: /من، شبنم آزمون/ })).toBeVisible()
  await expect(page.getByText('بازبینی آسیاب آزمون', { exact: true })).toHaveCount(0)
  await expect(page.getByRole('region', { name: 'برای تو', exact: true })).toContainText('تطبیق رسید پیش از تحویل')
})

test('the manager receives a view only after the employee can see the task title', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 580 })
  const recordedViews = new Set<string>()
  page.on('request', (request) => {
    if (!request.headers()['next-action'] || !request.postData()?.startsWith('[[')) return
    const [entries] = request.postDataJSON() as [{ id: number; occurrence: string }[]]
    if (Array.isArray(entries)) {
      for (const entry of entries) {
        if (typeof entry?.id === 'number' && typeof entry.occurrence === 'string') {
          recordedViews.add(`${entry.id}:${entry.occurrence}`)
        }
      }
    }
  })
  await login(page, 'task-register')
  const board = page.getByRole('region', { name: 'برای تو', exact: true })
  const first = board.getByRole('heading', { name: 'کنترل رسید آزمون', exact: true })
  const below = board.getByRole('heading', { name: 'W'.repeat(72), exact: true })
  const firstKey = (await first.getAttribute('data-task-seen'))!
  const belowKey = (await below.getAttribute('data-task-seen'))!

  await first.scrollIntoViewIfNeeded()
  expect(await below.evaluate((title) => title.getBoundingClientRect().top >= innerHeight)).toBe(true)
  await expect.poll(() => recordedViews.has(firstKey)).toBe(true)
  expect(recordedViews.has(belowKey)).toBe(false)

  await below.scrollIntoViewIfNeeded()
  await expect.poll(() => recordedViews.has(belowKey)).toBe(true)
})

test('a manager assigns by role and shift and sees the explicit roster after reload', async ({ page }) => {
  await managerBoard(page)
  const firstTask = page.getByText('کنترل رسید آزمون', { exact: true })
  const firstTaskBox = await firstTask.boundingBox()
  const viewport = page.viewportSize()!
  expect(firstTaskBox && firstTaskBox.y + firstTaskBox.height).toBeLessThan(viewport.height)
  await recordScreen(page, '01-board.png')
  const form = await openComposer(page)
  const title = 'کنترل فیلتر شیفت صبح'
  await form.getByText('انتخاب گروهی بر اساس نقش و ساعت شیفت', { exact: true }).click()
  const role = form.getByRole('group', { name: /بر اساس نقش/ }).getByRole('button', { name: /باریستا/ })
  await role.click()
  await expect(role).toHaveAttribute('aria-pressed', 'true')
  const taskText = form.getByRole('textbox', { name: 'کار', exact: true })
  await taskText.fill(title)
  const race = form.getByRole('radio', { name: /کار داوطلبانه/ })
  await race.click()
  await expect(race).toBeChecked()
  await expect(taskText).toHaveValue(title)
  await form.getByRole('group', { name: /بر اساس شیفت/ }).getByRole('button', { name: /۰۸:۰۰ تا ۱۳:۰۰/ }).click()
  await recordScreen(page, '02-compose.png')
  await page.getByRole('dialog', { name: 'کار یا یادداشت تازه' }).getByRole('button', { name: /بفرست.*۲ نفر/ }).click()
  await expect(page.getByText(title, { exact: true })).toBeVisible()
  await page.reload()
  const card = page.locator('li').filter({ has: page.getByText(title, { exact: true }) }).first()
  await card.getByText(/وضعیت گیرندگان/).click()
  await expect(card).toContainText('باران آزمون')
  await expect(card).toContainText('پریا آزمون')
  await expect(card).not.toContainText('شبنم آزمون')
  await expect(card).not.toContainText('امید آزمون')
  await expect(page.getByRole('button', { name: /^جدول امتیازها/ })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
})

test('the shift calendar feeds the task form and a schedule edit requires reviewing the new roster', async ({ page }) => {
  await managerBoard(page)
  await page.getByRole('link', { name: 'برنامه شیفت‌ها', exact: true }).click()
  await expect(page).toHaveURL(/\/counter\/shifts\?day=/)
  const taskLink = page.getByRole('link', { name: 'فرستادن کار برای شیفت‌ها', exact: true })
  await expect(taskLink.getByText('فرستادن کار', { exact: true })).toBeVisible()
  await taskLink.click()
  const form = page.getByRole('form', { name: 'نوشتن کار یا یادداشت' })
  const shifts = form.getByRole('group', { name: 'فیلتر گیرنده بر اساس شیفت' })
  const title = 'رسیدگی به برنامه تغییرکرده'
  await form.getByRole('textbox', { name: 'کار', exact: true }).fill(title)
  await shifts.getByRole('button', { name: /۱۴:۰۰ تا ۱۹:۰۰/ }).click()
  const composer = page.getByRole('dialog', { name: 'کار یا یادداشت تازه' })
  const before = composer.getByRole('button', { name: 'بفرست برای شبنم آزمون', exact: true })
  await expect(before).toBeEnabled()

  const calendar = await page.context().newPage()
  try {
    const tomorrow = moveDay(tehranDate(), 1)
    await calendar.goto(`/counter/shifts?day=${tomorrow}`)
    await calendar.getByRole('link', { name: 'فرستادن کار برای شیفت‌ها', exact: true }).click()
    await expect(calendar.getByRole('group', { name: 'فیلتر گیرنده بر اساس شیفت' }).getByRole('button', { name: /۰۰:۰۰ تا ۰۲:۰۰/ })).toBeVisible()

    const originalViewport = calendar.viewportSize()
    await calendar.setViewportSize({ width: 320, height: 568 })
    const yesterday = moveDay(tehranDate(), -1)
    await calendar.goto(`/counter/shifts?day=${yesterday}`)
    const reportLink = calendar.getByRole('link', { name: 'گزارش کارهای این روز', exact: true })
    await expect(reportLink.getByText('کارهای این روز', { exact: true })).toBeVisible()
    const [titleBox, linkBox] = await Promise.all([
      calendar.getByRole('heading', { name: 'برنامه شیفت‌ها', exact: true }).boundingBox(),
      reportLink.boundingBox(),
    ])
    expect(titleBox).not.toBeNull()
    expect(linkBox).not.toBeNull()
    expect(linkBox!.height).toBeGreaterThanOrEqual(44)
    expect(linkBox!.y).toBeLessThan(titleBox!.y + titleBox!.height)
    expect(linkBox!.y + linkBox!.height).toBeGreaterThan(titleBox!.y)
    await reportLink.click()
    await expect(calendar).toHaveURL(`/counter/tasks?day=${yesterday}`)
    if (originalViewport) await calendar.setViewportSize(originalViewport)

    await calendar.goto('/counter/shifts')
    await calendar.getByRole('button', { name: 'افزودن شیفت برای پریا آزمون', exact: true }).click()
    const editor = calendar.getByRole('dialog', { name: 'افزودن شیفت', exact: true })
    await editor.getByLabel('ساعت آغاز', { exact: true }).fill('۱۴:۰۰')
    await editor.getByLabel('ساعت پایان', { exact: true }).fill('۱۹:۰۰')
    await editor.getByRole('button', { name: 'ثبت شیفت', exact: true }).click()
    await expect(editor).toBeHidden()
  } finally { await calendar.close() }

  await before.click()
  await expect(composer.getByRole('alert')).toContainText('برنامه شیفت‌ها تغییر کرده است')
  await composer.getByRole('button', { name: 'بفرست برای ۲ نفر', exact: true }).click()
  const card = page.getByRole('listitem').filter({ hasText: title })
  await expect(card).toHaveCount(1)
  await card.getByText(/وضعیت گیرندگان/).click()
  await expect(card).toContainText('شبنم آزمون')
  await expect(card).toContainText('پریا آزمون')
})

test('manager can exclude one person from the team and keep the verified recipient list', async ({ page }) => {
  await managerBoard(page)
  const form = await openComposer(page)
  const title = 'مرور برنامه تحویل صندوق'
  await form.getByRole('textbox', { name: 'کار', exact: true }).fill(title)
  const roster = form.getByRole('group', { name: 'برای چه کسی' })
  await roster.getByRole('button', { name: 'همه', exact: true }).click()
  const excluded = roster.getByRole('button', { name: 'امید آزمون', exact: true })
  await expect(excluded).toHaveAttribute('aria-pressed', 'true')
  await excluded.click()
  await expect(excluded).toHaveAttribute('aria-pressed', 'false')
  await page.getByRole('dialog', { name: 'کار یا یادداشت تازه' }).getByRole('button', { name: /بفرست برای ۳ نفر/ }).click()
  const card = page.getByRole('listitem').filter({ has: page.getByText(title, { exact: true }) })
  await expect(card).toBeVisible()
  await page.reload({ waitUntil: 'networkidle' })
  await card.getByText(/وضعیت گیرندگان/).click()
  for (const name of ['باران آزمون', 'پریا آزمون', 'شبنم آزمون']) await expect(card).toContainText(name)
  await expect(card).not.toContainText('امید آزمون')
})

test('manager cards wrap identifiers and all board filters remain reachable at 320px', async ({ page }) => {
  await managerBoard(page)
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 640 })
    for (const length of [72, 120]) {
      const identifier = 'W'.repeat(length)
      const title = page.getByText(identifier, { exact: true })
      const card = page.getByRole('listitem').filter({ has: title })
      const options = cardOptions(card)
      await expect(options).toBeVisible()
      const box = (await card.boundingBox())!
      const button = (await options.boundingBox())!
      expect(button.x).toBeGreaterThanOrEqual(box.x)
      expect(button.x + button.width).toBeLessThanOrEqual(box.x + box.width)
      expect(await title.evaluate(el => el.clientHeight > parseFloat(getComputedStyle(el).lineHeight)
        && el.scrollWidth <= el.clientWidth)).toBe(true)
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  }

  await page.setViewportSize({ width: 320, height: 640 })
  const form = await openComposer(page)
  const title = form.getByRole('textbox', { name: 'کار', exact: true })
  const sections = page.getByRole('button', { name: 'بخش‌ها', exact: true })
  await title.focus()
  await expect(title).toBeFocused()
  await expect(sections).toBeHidden()
  await page.getByRole('dialog').getByRole('button', { name: 'بستن', exact: true }).click()
  await expect(sections).toBeVisible()

  const filters = page.getByRole('region', { name: 'جستجو و فیلتر کارها' })
  await openMobileFilters(page)
  await filters.getByText('فیلتر بیشتر', { exact: true }).click()
  for (const chip of await filters.getByRole('group').getByRole('button').all()) {
    const box = (await chip.boundingBox())!
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44)
  }
  const type = filters.getByRole('group', { name: 'فیلتر نوع' })
  const last = type.getByRole('button').last()
  await last.click()
  await expect(last).toHaveAttribute('aria-pressed', 'true')
})

test('manager edits every detail of a sent task and restores an archived assignment after reload', async ({ page }) => {
  await managerBoard(page)
  const title = 'کنترل رسید آزمون'
  const edited = 'بازبینی نسخه تازه رسید'
  const card = (name: string) => page.getByRole('listitem').filter({ has: page.getByText(name, { exact: true }) })
  await cardOptions(card(title)).click()
  await card(title).getByRole('button', { name: `ویرایش «${title}»` }).click()
  const editor = page.getByRole('dialog', { name: 'ویرایش کار' })
  await expect(editor.getByRole('textbox', { name: 'کار', exact: true })).toHaveValue(title)
  await editor.getByRole('textbox', { name: 'کار', exact: true }).fill(edited)
  await editor.getByRole('button', { name: '+ توضیح بیشتر' }).click()
  await editor.getByRole('textbox', { name: 'توضیح' }).fill('رسید را با تراکنش صندوق تطبیق بده.')
  await editor.getByText('فوری', { exact: true }).click()
  await expect(editor.getByRole('switch', { name: /فوری/ })).toBeChecked()
  // points and repeat open already in the editor
  await editor.getByRole('button', { name: '۵', exact: true }).click()
  // add the baristas on the morning window to the cashier already on it
  await editor.getByText('انتخاب گروهی بر اساس نقش و ساعت شیفت').click()
  await editor.getByRole('group', { name: 'فیلتر گیرنده بر اساس نقش' }).getByRole('button', { name: /باریستا/ }).click()
  await editor.getByRole('group', { name: 'فیلتر گیرنده بر اساس شیفت' }).getByRole('button', { name: /۰۸:۰۰ تا ۱۳:۰۰/ }).click()
  await expect(editor.getByRole('list', { name: 'فهرست گیرندگان واقعی' })).toContainText('امید آزمون')
  await expect(editor.getByRole('list', { name: 'فهرست گیرندگان واقعی' })).toContainText('باران آزمون')
  await expect(editor.getByRole('list', { name: 'فهرست گیرندگان واقعی' })).not.toContainText('شبنم آزمون')
  await recordScreen(page, '07-full-edit.png')
  await page.getByRole('button', { name: 'ذخیره تغییرات' }).click()
  await expect(card(edited)).toBeVisible()
  await expect(card(edited)).toContainText('فوری')
  await expect(card(edited)).toContainText('۵ امتیاز')
  await expect(card(edited)).toContainText('۳ گیرنده')
  await page.reload({ waitUntil: 'networkidle' })
  await expect(card(edited)).toContainText('۳ گیرنده')
  await cardOptions(card(edited)).click()
  await card(edited).getByRole('button', { name: `برداشتن «${edited}»` }).click()
  await expect(card(edited)).toHaveCount(0)

  await page.reload({ waitUntil: 'networkidle' })
  await openMobileFilters(page)
  await page.getByRole('button', { name: /^بایگانی/ }).click()
  await expect(card(edited)).toBeVisible()
  await recordScreen(page, '03-archive.png')
  await cardOptions(card(edited)).click()
  await card(edited).getByRole('button', { name: /^بازگرداندن/ }).click()
  await expect(card(edited)).toHaveCount(0)
  await page.reload({ waitUntil: 'networkidle' })
  await expect(card(edited)).toBeVisible()
  await cardOptions(card(edited)).click()
  await card(edited).getByRole('button', { name: `ویرایش «${edited}»` }).click()
  // put it back as the later tests expect it: the cashier alone, three points, not urgent
  const back = page.getByRole('dialog', { name: 'ویرایش کار' })
  await back.getByRole('textbox', { name: 'کار', exact: true }).fill(title)
  await back.getByText('فوری', { exact: true }).click()
  await back.getByRole('textbox', { name: 'امتیاز کار' }).fill('۳')
  await back.getByRole('button', { name: 'پاک کردن انتخاب' }).click()
  await back.getByRole('group', { name: 'برای چه کسی' }).getByRole('button', { name: /امید آزمون/ }).click()
  await page.getByRole('button', { name: 'ذخیره تغییرات' }).click()
  await expect(card(title)).toBeVisible()
  await expect(card(title)).toContainText('۱ گیرنده')
  await expect(card(title)).toContainText('۳ امتیاز')
})

test('manager deletes a task for good only after confirming', async ({ page }) => {
  await managerBoard(page)
  const title = 'W'.repeat(72)
  const card = page.getByRole('listitem').filter({ has: page.getByText(title, { exact: true }) })
  await cardOptions(card).click()
  await expect(card.getByRole('button', { name: `حذف کامل «${title}»` })).toBeInViewport()
  await card.getByRole('button', { name: `حذف کامل «${title}»` }).click()
  const confirm = page.getByRole('dialog', { name: 'حذف کامل' })
  await expect(confirm).toContainText('برگشت ندارد')
  await recordScreen(page, '08-delete-confirm.png')
  await confirm.getByRole('button', { name: 'نگه داشتن' }).click()
  await expect(card).toBeVisible()
  await cardOptions(card).click()
  await card.getByRole('button', { name: `حذف کامل «${title}»` }).click()
  await page.getByRole('dialog', { name: 'حذف کامل' }).getByRole('button', { name: 'حذف برای همیشه' }).click()
  await expect(card).toHaveCount(0)
  await page.reload({ waitUntil: 'networkidle' })
  await expect(page.getByText(title, { exact: true })).toHaveCount(0)
  await openMobileFilters(page)
  await page.getByRole('button', { name: /^بایگانی/ }).click()
  await expect(page.getByText(title, { exact: true })).toHaveCount(0)
})

test('a barista leaves an urgent note for the cashier on shift, who reads it, and the sender sees it was read', async ({ page, browser, baseURL }) => {
  await login(page, 'task-second')
  // its own room, in the home's «بخش‌ها» like every other, not a button inside «برای تو»
  await expect(page.getByRole('region', { name: 'برای تو', exact: true }).getByRole('button', { name: /یادداشت برای همکار/ })).toHaveCount(0)
  const door = page.getByRole('main').getByRole('link', { name: /یادداشت برای همکار/ })
  await door.scrollIntoViewIfNeeded()
  await recordScreen(page, '11-notes-door.png')
  await door.click()
  await expect(page).toHaveURL(/\/counter\/notes$/)
  await expect(page.getByText('هنوز یادداشتی نفرستادی', { exact: false })).toBeVisible()
  await recordScreen(page, '12-notes-room.png')
  await page.getByRole('button', { name: /یادداشت تازه/ }).click()
  const composer = page.getByRole('dialog', { name: 'یادداشت برای همکار' })
  await expect(composer.getByRole('radiogroup', { name: 'نوع' })).toHaveCount(0)
  await composer.getByRole('textbox', { name: 'یادداشت' }).fill('شیر سویا ته یخچال است')
  await composer.getByText('فوری', { exact: true }).click()
  await expect(composer.getByRole('switch', { name: /فوری/ })).toBeChecked()
  await composer.getByText('انتخاب گروهی بر اساس نقش و ساعت شیفت').click()
  await composer.getByRole('group', { name: 'فیلتر گیرنده بر اساس نقش' }).getByRole('button', { name: /صندوق‌دار/ }).click()
  await expect(composer.getByRole('list', { name: 'فهرست گیرندگان واقعی' })).toContainText('امید آزمون')
  await recordScreen(page, '09-peer-note.png')
  await page.getByRole('button', { name: /بفرست برای امید آزمون/ }).click()
  await expect(composer).toHaveCount(0)
  const other = await browser.newPage({ ...devices['iPhone 14'], baseURL, locale: 'fa-IR' })
  try {
    await login(other, 'task-register')
    const note = other.getByRole('listitem').filter({ hasText: 'شیر سویا ته یخچال است' })
    await expect(note).toContainText('فوری')
    await expect(note).toContainText('از پریا آزمون')
    await note.getByRole('button', { name: /خواندم/ }).click()
    await page.reload({ waitUntil: 'networkidle' })
    const sent = page.getByRole('listitem').filter({ hasText: 'شیر سویا ته یخچال است' })
    await expect(sent).toContainText('همه خواندند')
    await expectEmployeeA11y(page, 'main')
    await recordScreen(page, '10-peer-sent.png')
    await sent.getByRole('button', { name: /^پس گرفتن/ }).click()
    await expect(sent).toContainText('پس گرفته شد')
    await other.reload({ waitUntil: 'networkidle' })
    await expect(other.getByText('شیر سویا ته یخچال است', { exact: true })).toHaveCount(0)
  } finally { await other.close() }
})

test('manager can inspect a previous day and copy an assignment without sending it', async ({ page }) => {
  await managerBoard(page)
  await page.getByRole('button', { name: 'روز قبل', exact: true }).click()
  await expect(page).toHaveURL(/\/counter\/tasks\?day=\d{4}-\d{2}-\d{2}$/)
  await expect(page.getByRole('heading', { name: 'گزارش کارهای روز' })).toBeVisible()
  await page.getByRole('button', { name: 'بازگشت به امروز' }).click()
  await expect(page).toHaveURL(/\/counter\/tasks$/)

  const title = 'کنترل رسید آزمون'
  const card = page.getByRole('listitem').filter({ has: page.getByText(title, { exact: true }) })
  await cardOptions(card).click()
  await card.getByRole('button', { name: 'ساخت از روی این' }).click()
  const dialog = page.getByRole('dialog', { name: 'کار یا یادداشت تازه' })
  await expect(dialog.getByRole('textbox', { name: 'کار', exact: true })).toHaveValue(title)
  await dialog.getByRole('button', { name: 'بستن', exact: true }).click()
  await expect(card).toHaveCount(1)
})

test('an overdue handoff remains actionable and a future deadline is visible before and after sending', async ({ page, browser, baseURL }) => {
  await managerBoard(page)
  await openMobileFilters(page)
  const sorting = page.getByRole('radiogroup', { name: 'مرتب‌سازی' })
  const recent = sorting.getByRole('radio', { name: 'تازه‌ترین' })
  const nearest = sorting.getByRole('radio', { name: 'نزدیک‌ترین مهلت' })
  await expect(recent).toBeChecked()
  await recent.press('ArrowDown')
  await expect(nearest).toBeChecked()
  await expect(nearest).toBeFocused()
  await page.getByRole('button', { name: 'مهلت گذشته', exact: true }).click()
  const handoff = page.getByRole('listitem').filter({ hasText: 'تطبیق رسید پیش از تحویل' }).first()
  await expect(handoff).toBeVisible()
  await recordScreen(page, '06-deadline-manager.png')

  const employee = await browser.newPage({ ...devices['iPhone 14'], baseURL })
  try {
    await login(employee, 'task-evening')
    const queue = employee.getByRole('region', { name: 'برای تو' })
    const action = queue.getByRole('button', { name: 'ثبت انجام کار «تطبیق رسید پیش از تحویل»' })
    await expect(action).toBeEnabled()
    await expect(queue.getByText('مهلت گذشته', { exact: true })).toBeVisible()
    await recordScreen(employee, '07-deadline-staff.png')
    await action.click()
    await expect(queue.getByRole('status')).toContainText('۲ امتیاز')
    await queue.getByRole('button', { name: /فعالیت امروز/ }).click()
    const entry = queue.getByRole('listitem').filter({ hasText: 'تطبیق رسید پیش از تحویل' }).first()
    await expect(entry).toContainText('با تأخیر')
    await page.getByRole('button', { name: 'تازه کردن' }).click()
    await expect(handoff).toHaveCount(0)
  } finally { await employee.close() }

  const form = await openComposer(page)
  const title = 'چک نهایی صندوق فردا'
  await form.getByRole('textbox', { name: 'کار', exact: true }).fill(title)
  await form.getByRole('button', { name: 'افزودن مهلت' }).click()
  await form.getByRole('button', { name: 'روز مهلت' }).click()
  const today = tehranDate()
  const tomorrow = moveDay(today, 1)
  const tomorrowLabel = tehranDayLine(new Date(tomorrow + 'T12:00Z'))
  if (toJalali(today).jm !== toJalali(tomorrow).jm) await page.getByRole('button', { name: 'ماه بعد' }).click()
  await page.getByRole('button', { name: tomorrowLabel, exact: true }).click()
  const clock = form.getByRole('textbox', { name: 'ساعت مهلت', exact: true })
  await clock.fill('۱۵۳۰')
  await clock.press('Tab')
  await expect(clock).toHaveValue(/(?:۱۵|15):(?:۳۰|30)/)
  await form.getByRole('group', { name: 'برای چه کسی' }).getByRole('button', { name: 'شبنم آزمون', exact: true }).click()
  const composer = page.getByRole('dialog', { name: 'کار یا یادداشت تازه' })
  await expect(composer).toContainText('۱۵:۳۰')
  await composer.getByRole('button', { name: 'بفرست برای شبنم آزمون' }).click()
  await expect(page.getByText(title, { exact: true })).toBeVisible()
  await page.reload({ waitUntil: 'networkidle' })
  await expect(page.getByRole('listitem').filter({ hasText: title }).first()).toContainText('۱۵:۳۰')
})

test('a note can be acknowledged without a deadline or score', async ({ page, browser, baseURL }) => {
  await managerBoard(page)
  const form = await openComposer(page)
  await form.getByRole('radio', { name: /یادداشت/ }).click()
  await expect(form.getByRole('button', { name: 'افزودن مهلت' })).toHaveCount(0)
  const text = 'راهنمای نمونه برای تحویل'
  await form.getByRole('textbox', { name: 'یادداشت', exact: true }).fill(text)
  await form.getByRole('button', { name: /توضیح بیشتر/ }).click()
  const detail = form.getByRole('textbox', { name: 'توضیح', exact: true })
  await expect(detail).toHaveAccessibleDescription('اختیاری')
  await expect(form.locator('label').filter({ hasText: /^توضیح$/ })).toBeVisible()
  await detail.fill('رسید را بعد از تحویل بررسی کن.')
  await form.getByRole('group', { name: 'برای چه کسی' }).getByRole('button', { name: 'امید آزمون', exact: true }).click()
  await page.getByRole('dialog', { name: 'کار یا یادداشت تازه' }).getByRole('button', { name: 'بفرست برای امید آزمون' }).click()
  await expect(page.getByText(text, { exact: true })).toBeVisible()

  const employee = await browser.newPage({ ...devices['iPhone 14'], baseURL })
  try {
    await login(employee, 'task-register')
    const queue = employee.getByRole('region', { name: 'برای تو' })
    const note = queue.getByText(text, { exact: true })
    await expect(note).toBeVisible()
    await expect(queue.getByText('رسید را بعد از تحویل بررسی کن.', { exact: true })).toBeVisible()
    await queue.getByRole('button', { name: `خواندم «${text}»`, exact: true }).click()
    await expect(queue.getByRole('status')).toContainText('خوانده شد')
    await employee.goto('/counter/me')
    await expectScore(employee, '۰', '۰')
    await page.getByRole('button', { name: 'تازه کردن' }).click()
    const card = page.getByRole('listitem').filter({ has: page.getByText(text, { exact: true }) })
    await card.getByText(/وضعیت گیرندگان/).click()
    await expect(card).toContainText('خواند')
  } finally { await employee.close() }
})

test('manager can undo removal of a 120-character identifier from the receipt', async ({ page }) => {
  const updateLoops: string[] = []
  page.on('console', (entry) => {
    const message = entry.text()
    if (message.includes('Maximum update depth exceeded')) updateLoops.push(message)
  })
  await managerBoard(page)
  const title = 'W'.repeat(120)
  const card = page.getByRole('listitem').filter({ has: page.getByText(title, { exact: true }) })
  const remove = card.getByRole('button', { name: 'برداشتن «' + title + '»', exact: true })
  const receipt = page.getByRole('status').filter({ hasText: title })
  const message = receipt.getByText('«' + title + '» برداشته شد.', { exact: true })
  const undo = receipt.getByRole('button', { name: 'برگردون' })

  for (const width of [320, 1280]) {
    await test.step(`tap undo at ${width}px and verify the restored task after reload`, async () => {
      await page.setViewportSize({ width, height: 640 })
      await cardOptions(card).tap()
      await remove.tap()
      await expect(card).toHaveCount(0)
      await expect(message).toBeVisible()
      const bounds = (await receipt.boundingBox())!
      for (const element of [message, undo]) {
        const box = (await element.boundingBox())!
        expect(box.x).toBeGreaterThanOrEqual(Math.max(0, bounds.x))
        expect(box.x + box.width).toBeLessThanOrEqual(Math.min(width, bounds.x + bounds.width))
        expect(box.y).toBeGreaterThanOrEqual(Math.max(0, bounds.y))
        expect(box.y + box.height).toBeLessThanOrEqual(Math.min(640, bounds.y + bounds.height))
      }
      expect(await message.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true)
      const target = (await undo.boundingBox())!
      expect(Math.min(target.width, target.height)).toBeGreaterThanOrEqual(44)

      const saved = page.waitForResponse(response =>
        response.url().endsWith('/counter/tasks') && Boolean(response.request().headers()['next-action']),
      )
      await undo.tap()
      expect((await saved).ok()).toBe(true)
      await expect(receipt).toHaveCount(0)
      await expect(card).toBeVisible()
      await page.waitForLoadState('networkidle')
      await page.reload()
      await expect(card).toBeVisible()
    })
  }
  expect(updateLoops).toEqual([])
})

test('each RTL choice group takes one tab stop and arrow keys update the checked option', async ({ page }) => {
  await managerBoard(page)
  const form = await openComposer(page)
  await form.getByText('تنظیم امتیاز و تکرار', { exact: true }).click()
  for (const name of ['نوع', 'شیوه انجام', 'تکرار']) {
    const group = page.getByRole('radiogroup', { name, exact: true })
    const first = group.getByRole('radio').first()
    const second = group.getByRole('radio').last()
    await first.focus()
    await first.press('ArrowLeft')
    await expect(second).toBeFocused()
    await expect(second).toBeChecked()
    await second.press('ArrowRight')
    await expect(first).toBeChecked()
    await first.press('ArrowUp')
    await expect(second).toBeChecked()
    await second.press('ArrowDown')
    await expect(first).toBeFocused()
    await expect(first).toBeChecked()
    await first.press('Tab')
    expect(await group.evaluate(el => el.contains(document.activeElement))).toBe(false)
    await page.keyboard.press('Shift+Tab')
    await expect(first).toBeFocused()
  }
})

test('undo from the done list and points receipt confirms reopening and restores focus', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await login(page, 'task-register')
  const section = page.getByRole('region', { name: 'برای تو' })
  const title = 'کنترل رسید آزمون'
  const action = section.getByRole('button', { name: 'ثبت انجام کار «' + title + '»' })
  const status = section.getByRole('status')
  const activity = section.getByRole('button', { name: /^فعالیت امروز/ })
  for (const source of ['list', 'receipt']) {
    await action.press('Enter')
    await expect(status).toContainText('۳ امتیاز گرفتی')
    await expect(section.getByRole('region', { name: /^کارهای باز/ }).locator('[data-task-action]').first()).toBeFocused()
    const undo = status.getByRole('button', { name: 'برگردون' })
    const box = (await undo.boundingBox())!
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44)
    if (source === 'list') {
      await activity.click()
      const completed = section.getByRole('button', { name: 'برگرداندن «' + title + '»' })
      await expect(completed).toHaveText('برگرداندن')
      await expect(completed.locator('..')).toContainText('انجام شد')
      await completed.press('Enter')
    } else {
      await undo.press('Enter')
    }
    await expect(status).toBeVisible()
    await expect(status).toContainText('کار به فهرست کارهای باز برگشت.')
    await expect(action).toBeFocused()
    await expect(section.getByRole('button', { name: `برگرداندن «${title}»`, exact: true })).toHaveCount(0)
  }
  await page.reload()
  await expect(action).toBeEnabled()
})

test('a colleague\'s face opens their profile, and their photo opens large to pinch, tap or key closer', async ({ page, browser, baseURL }) => {
  // the cashier puts up a photo of their own (a drawn face, larger than the screen's fit)
  const cashier = await browser.newPage({ ...devices['iPhone 14'], baseURL, locale: 'fa-IR' })
  try {
    await login(cashier, 'task-register')
    await cashier.goto('/counter/me', { waitUntil: 'networkidle' })
    const png = await cashier.evaluate(() => {
      const c = document.createElement('canvas')
      c.width = c.height = 900
      const g = c.getContext('2d')!
      g.fillStyle = '#1b2563'
      g.fillRect(0, 0, 900, 900)
      g.fillStyle = '#f6c445'
      g.beginPath()
      g.arc(450, 380, 220, 0, Math.PI * 2)
      g.fill()
      return c.toDataURL('image/png').split(',')[1]!
    })
    await cashier.locator('input[type=file]').setInputFiles({ name: 'me.png', mimeType: 'image/png', buffer: Buffer.from(png, 'base64') })
    await expect(cashier.getByRole('status')).toContainText('عکست گذاشته شد')
    // on «من» the photo itself opens large; the camera beside it changes it
    await expect(cashier.getByRole('button', { name: 'عوض کردن عکس من' })).toBeVisible()
    await cashier.getByRole('button', { name: 'دیدن عکس من در اندازه بزرگ' }).click()
    const mine = cashier.getByRole('dialog', { name: 'عکس امید آزمون' })
    await expect(mine.getByRole('img', { name: 'عکس امید آزمون' })).toBeVisible()
    await cashier.keyboard.press('Escape')
    await expect(mine).toBeHidden()
  } finally { await cashier.close() }

  await managerBoard(page)
  await page.getByRole('button', { name: /^جدول امتیازها/ }).click()
  const ranking = page.getByRole('dialog', { name: 'جدول امتیازها' })
  await ranking.getByRole('button', { name: 'پروفایل امید آزمون', exact: true }).click()
  const profile = page.getByRole('dialog', { name: 'پروفایل همکار' })
  await expect(profile.getByRole('heading', { name: 'امید آزمون' })).toBeVisible()
  await expect(profile).toContainText('صندوق‌دار')
  await expect(profile.getByText('امتیاز این ماه', { exact: true })).toBeVisible()
  // the manager holds «کارکنان»: the sections this colleague opens, and the way to change them
  await expect(profile.getByText('بخش‌هایی که باز می‌کند')).toBeVisible()
  await expect(profile.getByRole('link', { name: 'تغییر دسترسی‌ها در «کارکنان»' })).toBeVisible()
  await expectEmployeeA11y(page, 'dialog[open]:has([data-person-profile])')
  await recordScreen(page, '14-profile.png')

  await profile.getByRole('button', { name: 'دیدن عکس امید آزمون در اندازه بزرگ' }).click()
  const zoom = page.getByRole('dialog', { name: 'عکس امید آزمون' })
  const photo = zoom.getByRole('img', { name: 'عکس امید آزمون' })
  await expect(photo).toBeVisible()
  await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(480)
  const level = zoom.getByRole('button', { name: /^اندازه/ })
  await expect(level).toHaveText('۱۰۰٪')
  await recordScreen(page, '15-photo-whole.png')
  await zoom.getByRole('button', { name: 'بزرگ‌تر' }).click()
  await expect(level).toHaveText('۱۶۰٪')
  for (const key of [zoom.getByRole('button', { name: 'بزرگ‌تر' }), zoom.getByRole('button', { name: 'کوچک‌تر' }), zoom.getByRole('button', { name: 'بستن عکس' })]) {
    const box = (await key.boundingBox())!
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44)
  }
  // a pinch of two fingers spreads it further, around where they are
  const frame = (await photo.boundingBox())!
  const cx = frame.x + frame.width / 2
  const cy = frame.y + frame.height / 2
  await zoom.locator('[data-zoomed]').evaluate((stage, [x, y]) => {
    const fire = (type: string, id: number, px: number) =>
      stage.dispatchEvent(new PointerEvent(type, { pointerId: id, clientX: px, clientY: y, bubbles: true, pointerType: 'touch', isPrimary: id === 1 }))
    fire('pointerdown', 1, x - 30)
    fire('pointerdown', 2, x + 30)
    fire('pointermove', 1, x - 60)
    fire('pointermove', 2, x + 60)
    fire('pointerup', 1, x - 60)
    fire('pointerup', 2, x + 60)
  }, [cx, cy])
  await expect(level).toHaveText('۳۲۰٪')
  await recordScreen(page, '16-photo-zoom.png')
  await level.click()
  await expect(level).toHaveText('۱۰۰٪')
  await expectEmployeeA11y(page, 'dialog[open][data-photo-zoom]')
  await page.keyboard.press('Escape')
  await expect(zoom).toBeHidden()
  await expect(profile).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(profile).toBeHidden()
  await expect(ranking).toBeVisible()
})

test('a note\'s sender opens their profile from «برای تو», without the keeper\'s details', async ({ page }) => {
  await login(page, 'task-register')
  const section = page.getByRole('region', { name: 'برای تو' })
  await section.getByRole('button', { name: 'مدیر آزمون', exact: true }).first().click()
  const profile = page.getByRole('dialog', { name: 'پروفایل همکار' })
  await expect(profile.getByRole('heading', { name: 'مدیر آزمون' })).toBeVisible()
  await expect(profile).toContainText('مدیر')
  // a cashier without «کارها» or «کارکنان» sees the tag only
  await expect(profile.getByText('امتیاز این ماه')).toHaveCount(0)
  await expect(profile.getByText('بخش‌هایی که باز می‌کند')).toHaveCount(0)
  await page.keyboard.press('Escape')
  await expect(profile).toBeHidden()
})
