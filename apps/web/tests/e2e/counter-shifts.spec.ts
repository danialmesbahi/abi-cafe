import { expect, test } from '@playwright/test'
import { KEEPER } from './helpers'

test('an iPhone user can reach the staff picker in the shift sheet', async ({ page }) => {
  await page.goto('/counter/login')
  await page.getByLabel('نام کاربری').fill(KEEPER.id)
  await page.getByLabel('رمز', { exact: true }).fill(KEEPER.password)
  await page.getByRole('button', { name: 'ورود', exact: true }).click()
  await expect(page).toHaveURL(/\/counter\/?$/)
  await page.goto('/counter/shifts')
  const nextDay = page.getByRole('group', { name: 'انتخاب روز هفته' }).getByRole('button').nth(1)
  await nextDay.click()
  await page.getByRole('button', { name: 'افزودن شیفت', exact: true }).click()
  const sheet = page.getByRole('dialog')
  await expect(sheet.getByRole('button', { name: 'ثبت شیفت', exact: true })).toBeDisabled()
  await sheet.getByLabel('ساعت آغاز', {exact:true}).fill('05:00')
  await sheet.getByLabel('ساعت پایان', {exact:true}).fill('05:30')
  await sheet.locator('label[data-state="free"]').first().getByRole('checkbox').tap()
  await expect(sheet.getByRole('button', { name: 'ثبت شیفت', exact: true })).toBeEnabled()
  await sheet.getByRole('button', { name: 'لغو', exact: true }).tap()
  await expect(sheet).toBeHidden()
  await expect(nextDay).toHaveAttribute('aria-pressed', 'true')
})
