import { devices, expect, test, type Page } from '@playwright/test'

async function login(page: Page, username: string) {
  await page.goto('/counter/login')
  await page.getByLabel('نام کاربری').fill(username)
  await page.getByLabel('رمز', { exact: true }).fill(process.env.ABI_TASK_QA_PASSWORD!)
  await page.getByRole('button', { name: 'ورود', exact: true }).click()
  await expect(page).toHaveURL(/\/counter\/?$/)
}

async function expectScore(page: Page, points: string, completed: string) {
  const card = page.getByRole('region', { name: 'امتیاز کارهای من' })
  await expect(card.locator('strong')).toHaveText([points + 'امتیاز', points, completed])
}

test('two mobile employees see one winner, one disabled task and the corresponding profile scores', async ({ page, browser, baseURL }) => {
  const text = 'بازبینی آسیاب آزمون'
  const other = await browser.newPage({ ...devices['iPhone 14'], baseURL, locale: 'fa-IR' })
  try {
    await Promise.all([login(page, 'task-first'), login(other, 'task-second')])
    const open = { name: new RegExp('انجام رقابتی.*' + text) }
    await expect(other.getByRole('button', open)).toBeEnabled()
    await page.getByRole('button', open).click()
    await expect(page.getByRole('status').filter({ hasText: '۱۷ امتیاز' })).toBeVisible()
    await expect(page.getByRole('button', { name: new RegExp('برنده شدی.*' + text) })).toBeDisabled()
    // The other device already has the task open. It should update without a manual reload.
    await expect(other.getByRole('button', { name: new RegExp('بسته شد.*باران آزمون.*' + text) })).toBeDisabled({ timeout: 20_000 })
    await Promise.all([page.goto('/counter/me'), other.goto('/counter/me')])
    await expectScore(page, '۱۷', '۱')
    await expectScore(other, '۰', '۰')
    const manager = await browser.newPage({ ...devices['iPhone 14'], baseURL, locale: 'fa-IR' })
    try {
      await login(manager, 'task-manager')
      await manager.goto('/counter/tasks')
      const ranking = manager.getByRole('region', { name: /رتبه‌بندی ماه/ })
      await expect(ranking.getByRole('button', { name: /رتبه ۱، باران آزمون، ۱۷ امتیاز، ۱ کار/ })).toBeVisible()
      await expect(ranking.getByRole('button', { name: /رتبه ۲ مساوی، پریا آزمون، ۰ امتیاز، ۰ کار/ })).toBeVisible()
    } finally { await manager.close() }
  } finally { await other.close() }
})

test('a nonrecipient sees no race on their home page', async ({ page }) => {
  await login(page, 'task-evening')
  await expect(page.getByRole('link', { name: /من، شبنم آزمون/ })).toBeVisible()
  await expect(page.getByText('بازبینی آسیاب آزمون', { exact: true })).toHaveCount(0)
})

test('a manager assigns by role and shift and sees the explicit roster after reload', async ({ page }) => {
  await login(page, 'task-manager')
  await page.goto('/counter/tasks')
  const form = page.getByRole('form', { name: /نوشتن/ })
  const title = 'کنترل فیلتر شیفت صبح'
  const role = form.getByRole('group', { name: /بر اساس نقش/ }).getByRole('button', { name: /باریستا/ })
  await role.click()
  await expect(role).toHaveAttribute('aria-pressed', 'true')
  const taskText = form.getByRole('textbox', { name: 'کار', exact: true })
  await taskText.fill(title)
  const race = form.getByRole('radio', { name: /رقابتی/ })
  await race.click()
  await expect(race).toBeChecked()
  await expect(taskText).toHaveValue(title)
  await form.getByRole('group', { name: /بر اساس شیفت/ }).getByRole('button', { name: /صبح/ }).click()
  await form.getByRole('button', { name: /بفرست.*۲ نفر/ }).click()
  await expect(page.getByText(title, { exact: true })).toBeVisible()
  await page.reload()
  const card = page.locator('li').filter({ has: page.getByText(title, { exact: true }) }).first()
  await expect(card).toContainText('باران آزمون')
  await expect(card).toContainText('پریا آزمون')
  await expect(card).not.toContainText('شبنم آزمون')
  await expect(card).not.toContainText('امید آزمون')
  await expect(page.getByRole('heading', { name: /رتبه‌بندی ماه/ })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
})

test('the manager can tap a shift on mobile and clear the last assignment', async ({ page }) => {
  await login(page, 'task-manager')
  await page.goto('/counter/tasks')
  const trigger = page.getByRole('button', { name: 'مدیریت شیفت‌ها', exact: true })
  const shifts = page.getByRole('group', { name: 'شیفت‌های شبنم آزمون', exact: true })
  const evening = shifts.getByRole('button', { name: 'عصر', exact: true })

  await trigger.click()
  await expect(evening).toHaveAttribute('aria-pressed', 'true')
  await evening.click()
  await expect(page.getByRole('status').filter({ hasText: 'برداشته شد' })).toBeVisible()
  await page.reload()
  await trigger.click()
  await expect(shifts).toBeVisible()
  await expect(shifts.locator('[aria-pressed="true"]')).toHaveCount(0)
})

test('manager cards wrap identifiers and all board filters remain reachable at 320px', async ({ page }) => {
  await login(page, 'task-manager')
  await page.goto('/counter/tasks')
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 640 })
    for (const length of [72, 120]) {
      const identifier = 'W'.repeat(length)
      const title = page.getByText(identifier, { exact: true })
      const card = page.getByRole('listitem').filter({ has: title })
      const remove = card.getByRole('button', { name: 'برداشتن «' + identifier + '»' })
      await expect(remove).toBeVisible()
      const box = (await card.boundingBox())!
      const button = (await remove.boundingBox())!
      expect(button.x).toBeGreaterThanOrEqual(box.x)
      expect(button.x + button.width).toBeLessThanOrEqual(box.x + box.width)
      expect(await title.evaluate(el => el.clientHeight > parseFloat(getComputedStyle(el).lineHeight)
        && el.scrollWidth <= el.clientWidth)).toBe(true)
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  }

  await page.setViewportSize({ width: 320, height: 640 })
  const title = page.getByRole('textbox', { name: 'کار', exact: true })
  const sections = page.getByRole('button', { name: 'بخش‌ها', exact: true })
  await title.focus()
  await expect(title).toBeFocused()
  await expect(sections).toBeHidden()
  await title.press('Tab')
  await expect(sections).toBeVisible()

  const filters = page.getByRole('region', { name: 'جستجو و فیلتر کارها' })
  for (const chip of await filters.getByRole('group').getByRole('button').all()) {
    const box = (await chip.boundingBox())!
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44)
  }
  const type = filters.getByRole('group', { name: 'فیلتر نوع' })
  expect(await type.evaluate(el => el.scrollWidth > el.clientWidth)).toBe(true)
  const last = type.getByRole('button').last()
  await last.click()
  await expect(last).toHaveAttribute('aria-pressed', 'true')
  expect(await type.evaluate(el => Math.abs(el.scrollLeft))).toBeGreaterThan(0)
})

test('manager can undo removal of a 120-character identifier from the receipt', async ({ page }) => {
  await login(page, 'task-manager')
  await page.goto('/counter/tasks')
  const title = 'W'.repeat(120)
  const remove = page.getByRole('button', { name: 'برداشتن «' + title + '»', exact: true })
  const receipt = page.getByRole('status').filter({ hasText: title })
  const message = receipt.getByText('«' + title + '» برداشته شد.', { exact: true })
  const undo = receipt.getByRole('button', { name: 'برگردون' })

  for (const width of [320, 1280]) {
    await test.step(`tap undo at ${width}px and verify the restored task after reload`, async () => {
      await page.setViewportSize({ width, height: 640 })
      await remove.tap()
      await expect(remove).toHaveCount(0)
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
      await expect(remove).toBeVisible()
      await page.waitForLoadState('networkidle')
      await page.reload()
      await expect(remove).toBeVisible()
    })
  }
})

test('each RTL choice group takes one tab stop and arrow keys update the checked option', async ({ page }) => {
  await login(page, 'task-manager')
  await page.goto('/counter/tasks')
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
  for (const source of ['list', 'receipt']) {
    await action.click()
    await expect(status).toContainText('۳ امتیاز گرفتی')
    const undo = status.getByRole('button', { name: 'برگردون' })
    const box = (await undo.boundingBox())!
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44)
    if (source === 'list') {
      await section.getByRole('button', { name: /انجام‌شده امروز/ }).click()
      const completed = section.getByRole('button', { name: 'انجام شد، برگرداندن «' + title + '»' })
      await expect(completed).toContainText('انجام شد • برگرداندن')
      await completed.press('Enter')
    } else {
      await undo.press('Enter')
    }
    await expect(status).toBeVisible()
    await expect(status).toContainText('کار به فهرست کارهای باز برگشت.')
    await expect(action).toBeFocused()
    await expect(section.getByRole('button', { name: /انجام‌شده امروز/ })).toHaveCount(0)
  }
  await page.reload()
  await expect(action).toBeEnabled()
})
