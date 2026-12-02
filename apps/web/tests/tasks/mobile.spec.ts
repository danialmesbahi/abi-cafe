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
