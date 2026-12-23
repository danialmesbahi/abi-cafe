import { expect, test, type Page } from '@playwright/test'
import { KEEPER } from './helpers'

test('a signed-out counter opens the login form without refreshing the protected page', async ({ page }) => {
  // A returning browser already has the scripts that used to refresh the page during the redirect.
  await page.goto('/counter/login')
  await expect(page.getByRole('form', { name: 'پشت پیشخوان' })).toBeVisible()
  const visits: string[] = []
  page.on('request', (request) => {
    if (new URL(request.url()).pathname === '/counter') visits.push(request.resourceType())
  })
  await page.goto('/counter', { waitUntil: 'commit' })
  await expect(page).toHaveURL(/\/counter\/login$/)
  await expect(page.getByLabel('نام کاربری')).toBeVisible()
  expect(visits).toEqual(['document'])
})

test('the password toggle has its own 44px touch target and preserves the text', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/counter/login')
  const password = page.getByLabel('رمز', { exact: true })
  const toggle = page.getByRole('button', { name: 'نمایش رمز' })
  await expect(toggle).toBeVisible()
  const eye = (await toggle.boundingBox())!
  const input = (await password.boundingBox())!
  expect(eye.width).toBeGreaterThanOrEqual(44)
  expect(eye.height).toBeGreaterThanOrEqual(44)
  expect(eye.x + eye.width).toBeLessThan(input.x) // the button is at the end of the RTL row

  await password.fill('sample')
  await toggle.click()
  await expect(password).toHaveAttribute('type', 'text')
  await page.getByRole('button', { name: 'پنهان کردن رمز' }).click()
  await expect(password).toHaveAttribute('type', 'password')
  await expect(password).toHaveValue('sample')
})

test('the manager signs out only this device without editing the staff profile', async ({ page, browser, baseURL }) => {
  const other = await browser.newPage({ baseURL })
  const room = { name: 'کارها و یادداشت‌ها' }
  const login = /\/counter\/login\/?$/

  async function signIn(device: Page) {
    await device.goto('/counter/login')
    await device.getByLabel('نام کاربری').fill(KEEPER.id)
    await device.getByLabel('رمز', { exact: true }).fill(KEEPER.password)
    await device.getByRole('button', { name: 'ورود', exact: true }).click()
    await expect(device).toHaveURL(/\/counter\/?$/)
    await device.goto('/counter/tasks')
    await expect(device.getByRole('heading', room)).toBeVisible()
  }

  async function profile() {
    const response = await other.request.get('/api/users/me?depth=0')
    expect(response.ok()).toBe(true)
    const { user } = await response.json()
    return { updatedAt: user.updatedAt as string, sessionCount: (user.sessions as unknown[]).length }
  }

  try {
    await signIn(page)
    await signIn(other)
    const before = await profile()

    await page.getByRole('link', { name: /^من،/ }).click()
    await page.getByRole('button', { name: 'خروج از این دستگاه' }).click()
    const ask = page.getByRole('dialog', { name: 'از این دستگاه خارج می‌شوی؟' })
    // Navigating to «من» can also POST a badge refresh. Observe the logout's redirect or error.
    const posted = page.waitForResponse((response) =>
      response.request().method() === 'POST' &&
      new URL(response.url()).pathname === '/counter/me' &&
      (response.status() >= 400 || Boolean(response.headers()['x-action-redirect'])),
    )
    await ask.getByRole('button', { name: 'خروج', exact: true }).click()
    expect((await posted).status()).toBeLessThan(400)
    await expect(page).toHaveURL(login)
    await expect(page.getByLabel('رمز', { exact: true })).toBeVisible()

    await page.goto('/counter/tasks')
    await expect(page).toHaveURL(login)
    await other.reload()
    await expect(other.getByRole('heading', room)).toBeVisible()
    // Editing the profile ran field validation on historical keys that this version no longer offers.
    expect(await profile()).toEqual({ updatedAt: before.updatedAt, sessionCount: before.sessionCount - 1 })
    await signIn(page)
  } finally {
    await other.close()
  }
})
