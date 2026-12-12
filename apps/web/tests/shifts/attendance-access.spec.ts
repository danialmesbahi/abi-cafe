import { test, expect } from '@playwright/test'

test('the signed-in keeper uses the counter while raw attendance collections stay private', async ({ page, context, baseURL }) => {
  await page.goto('/counter/login')
  await page.getByLabel('نام کاربری').fill('shift-keeper')
  await page.getByLabel('رمز', { exact: true }).fill(process.env.ABI_SHIFT_TEST_PASSWORD!)
  await page.getByRole('button', { name: 'ورود', exact: true }).click()
  await expect(page).toHaveURL(/\/counter\/?$/)
  const session = await page.request.get('/api/users/me')
  expect((await session.json()).user?.username).toBe('shift-keeper')
  for (const name of ['attendance-entries', 'attendance-plans', 'attendance-sites']) {
    const result = await page.request.get('/api/' + name)
    expect(result.status()).toBe(403)
  }
  const publicResponse = await page.request.get('/brand/favicon.svg')
  expect(publicResponse.headers()['permissions-policy']).toContain('geolocation=()')
  const response = await page.goto('/counter/shifts?view=clock')
  expect(response?.headers()['permissions-policy']).toContain('geolocation=(self)')
})
