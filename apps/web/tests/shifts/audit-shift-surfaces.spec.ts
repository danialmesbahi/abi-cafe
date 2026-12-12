import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const room = '/counter/shifts'
const clock = '/counter/attendance'
const modal = (page: Page) => page.getByRole('dialog')

async function login(page: Page, user: string) {
  await page.context().clearCookies()
  await page.goto('/counter/login')
  await expect(page.getByRole('form', { name: 'پشت پیشخوان' })).toHaveAttribute('novalidate', '')
  await page.getByLabel('نام کاربری').fill(user)
  await page.getByLabel('رمز', { exact: true }).fill(process.env.ABI_SHIFT_TEST_PASSWORD!)
  await page.getByRole('button', { name: 'ورود', exact: true }).click()
  await expect(page).toHaveURL(/\/counter\/?$/)
}

async function check(page: Page, label: string) {
  await test.step(label, async () => {
    const scan = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
    expect.soft(scan.violations.map(item => [item.id, item.impact, item.nodes.map(node => node.target)]), label).toEqual([])
    expect.soft(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), label + ' fits width').toBe(true)
  })
}

test('audit: keyboard, overflow and accessibility throughout the manager workspace', async ({ page }) => {
  await login(page, 'shift-keeper')
  await page.goto(room)
  await expect(page.getByRole('region', { name: 'تقویم روزانه' })).toBeVisible()
  await check(page, 'Manager daily calendar')
  await page.getByRole('button', { name: 'انتخاب تاریخ', exact: true }).press('Enter')
  await expect(modal(page)).toBeVisible()
  await check(page, 'Calendar date picker')
  await page.keyboard.press('Escape')
  await expect(modal(page)).toHaveCount(0)
  await page.getByRole('button', { name: 'افزودن شیفت', exact: true }).press('Enter')
  await expect(modal(page)).toBeVisible()
  await check(page, 'New shift editor')
  await page.keyboard.press('Escape')
  await expect(modal(page)).toHaveCount(0)
  await page.getByRole('button', { name: 'درخواست‌های تیم', exact: true }).press('Enter')
  await expect(modal(page)).toBeVisible()
  await check(page, 'Team unavailability requests')
  await page.keyboard.press('Escape')
  await expect(modal(page)).toHaveCount(0)
  await page.getByRole('button', { name: 'پیشنهاد چیدمان', exact: true }).press('Enter')
  await expect(modal(page)).toBeVisible()
  await check(page, 'Staffing suggestions and needs')
  await page.keyboard.press('Escape')
  await expect(modal(page)).toHaveCount(0)
  for (const [section, label] of [['report', 'Monthly individual report'], ['team', 'Team report'], ['queue', 'Attendance queue']]) {
    await page.goto(clock + '?view=month&section=' + section)
    await expect(page.getByRole('navigation', { name: 'بخش‌های کارکرد ماه' })).toBeVisible()
    await check(page, label)
  }
  await page.getByRole('link', { name: 'گزارش فردی', exact: true }).click()
  await page.getByRole('button', { name: 'تنظیم ساعت کاری', exact: true }).press('Enter')
  await expect(modal(page)).toBeVisible()
  await check(page, 'Work expectation editor')
})

test('audit: colleague permissions, mobile flow and accessibility', async ({ page, context, baseURL }) => {
  await login(page, 'shift-member')
  await page.goto(room + '/cashier')
  await expect(page).toHaveURL(/\/counter\/attendance$/)
  await page.goto(room)
  await expect(page.getByRole('heading', { name: 'تقویم من' })).toBeVisible()
  await check(page, 'Colleague calendar')
  await page.getByRole('button', { name: 'اعلام عدم حضور من', exact: true }).first().press('Enter')
  await expect(modal(page)).toBeVisible()
  await check(page, 'Unavailability editor')
  await page.keyboard.press('Escape')
  await expect(modal(page)).toHaveCount(0)
  await page.getByRole('button', { name: 'برنامه من', exact: true }).press('Enter')
  await expect(modal(page)).toBeVisible()
  await page.getByRole('button', { name: 'پیش رو', exact: true }).press('Enter')
  await check(page, 'Upcoming shifts and unavailability')
  await page.goto(room + '?view=mine')
  await expect(page.getByRole('heading', { level: 2 }).first()).toBeVisible()
  await check(page, 'Own week')
  await page.goto(room + '?view=mine&span=month')
  await check(page, 'Own month')
  await context.grantPermissions(['geolocation'], { origin: baseURL })
  await page.goto(clock)
  await expect(page.locator('#clock-task')).toBeVisible()
  await check(page, 'Colleague clock')
  await page.goto(clock + '?view=month&section=team')
  await expect(page.getByRole('link', { name: 'کارکرد تیم', exact: true })).toHaveCount(0)
  await check(page, 'Colleague month report')
})
