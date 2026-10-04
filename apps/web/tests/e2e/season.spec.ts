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
const SECOND = 'espresso'
const now = toJalali(tehranDate())
const thisMonth = monthsRange(now.jy, now.jm)
const lastYear = (() => {
  const m = addMonths(now.jy, now.jm, -12)
  return monthsRange(m.jy, m.jm)
})()

async function setSeason(data: Record<string, unknown>, slug = SLUG) {
  const api = await adminApi()
  const found = await (await api.get(`/api/menu-items?where[slug][equals]=${slug}&depth=0`)).json()
  const id = found.docs[0].id
  const res = await api.patch(`/api/menu-items/${id}`, { data })
  expect(res.ok()).toBeTruthy()
  await api.dispose()
}

const OFF = { seasonal: false, seasonStart: null, seasonEnd: null, seasonLabel: null, seasonNote: null }
test.afterAll(async () => {
  await setSeason(OFF)
  await setSeason(OFF, SECOND)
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

test('several at once ride a rail on a phone: side by side, swiped, with dots', async ({ page }) => {
  await setSeason({ seasonal: true, seasonStart: thisMonth.start, seasonEnd: thisMonth.end })
  await setSeason({ seasonal: true, seasonStart: thisMonth.start, seasonEnd: thisMonth.end }, SECOND)
  await page.goto('/')
  const rail = page.getByRole('list', { name: 'آیتم‌های فصلی' })
  const cards = rail.getByRole('article')
  expect(await cards.count()).toBeGreaterThan(1)
  // side by side: the second card starts on the same line as the first
  const [a, b] = [await cards.nth(0).boundingBox(), await cards.nth(1).boundingBox()]
  expect(Math.abs(a!.y - b!.y)).toBeLessThan(2)
  const dots = page.getByRole('group', { name: 'کارت‌های فصلی' }).getByRole('button')
  await expect(dots.first()).toHaveAttribute('aria-current', 'true')
  await dots.nth(1).click()
  await expect(dots.nth(1)).toHaveAttribute('aria-current', 'true')
  await setSeason(OFF, SECOND)
})

test('after its last day it is gone from the menu and the homepage', async ({ page }) => {
  await setSeason({ seasonal: true, seasonStart: lastYear.start, seasonEnd: lastYear.end })
  await page.goto('/menu')
  await expect(page.locator(`article[data-slug="${SLUG}"]`)).toHaveCount(0)
  await page.goto('/')
  await expect(page.getByRole('article', { name: 'موکا' })).toHaveCount(0)
})
