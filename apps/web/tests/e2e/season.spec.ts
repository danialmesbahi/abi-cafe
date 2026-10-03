import { expect, test } from '@playwright/test'
import { addMonths, monthsRange, toJalali } from '../../src/lib/jalali'
import { tehranDate } from '../../src/lib/tehran'
import { MONTH_THEMES } from '../../src/modules/menu/season'
import { adminApi } from './helpers'

/**
 * A seasonal item («فقط مهرماه») is on the menu and on the homepage (a compact seasonal card) only in its
 * days, with a countdown; before its first day and after its last it is nowhere for guests.
 */
test.describe.configure({ mode: 'serial' })

const SLUG = 'mocha'
const now = toJalali(tehranDate())
const thisMonth = monthsRange(now.jy, now.jm)
const lastYear = (() => {
  const m = addMonths(now.jy, now.jm, -12)
  return monthsRange(m.jy, m.jm)
})()

async function setSeason(data: Record<string, unknown>) {
  const api = await adminApi()
  const found = await (await api.get(`/api/menu-items?where[slug][equals]=${SLUG}&depth=0`)).json()
  const id = found.docs[0].id
  const res = await api.patch(`/api/menu-items/${id}`, { data })
  expect(res.ok()).toBeTruthy()
  await api.dispose()
}

test.afterAll(async () => {
  await setSeason({ seasonal: false, seasonStart: null, seasonEnd: null, seasonLabel: null, seasonNote: null })
})

test('in its month: its seasonal card counts down on the homepage, the menu card wears its label', async ({ page }) => {
  await setSeason({ seasonal: true, seasonStart: thisMonth.start, seasonEnd: thisMonth.end, seasonLabel: null, seasonNote: 'فقط همین ماه.' })

  await page.goto('/')
  const sheet = page.getByRole('article', { name: 'موکا' })
  await expect(sheet).toBeVisible()
  await expect(sheet.getByText('آیتم فصلی')).toBeVisible()
  await expect(sheet.getByRole('timer')).toBeVisible()
  await expect(sheet.getByText('دیگر سرو نمی‌شود')).toBeVisible()
  // one month: the card wears that month's print
  const theme = MONTH_THEMES[now.jm - 1]!
  await expect(sheet).toHaveAttribute('data-theme', theme)
  await expect(sheet.locator('img').first()).toHaveAttribute('src', new RegExp(`seasons(%2F|/)${theme}\\.webp`))
  // it is not repeated among the day's picks (the menu's own cards) below
  await expect(page.locator(`section[data-slot="today"] article[data-slug="${SLUG}"]`)).toHaveCount(0)

  await page.goto('/menu')
  const card = page.locator(`article[data-slug="${SLUG}"]`)
  await expect(card).toHaveAttribute('data-season', 'true')
  await expect(card.getByText(/^فقط /)).toBeVisible()
})

test('after its last day it is gone from the menu and the homepage', async ({ page }) => {
  await setSeason({ seasonal: true, seasonStart: lastYear.start, seasonEnd: lastYear.end })
  await page.goto('/menu')
  await expect(page.locator(`article[data-slug="${SLUG}"]`)).toHaveCount(0)
  await page.goto('/')
  await expect(page.getByRole('article', { name: 'موکا' })).toHaveCount(0)
})
