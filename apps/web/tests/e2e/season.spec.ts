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
const MORE = ['latte', 'cappuccino']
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
  for (const slug of [SLUG, SECOND, ...MORE]) await setSeason(OFF, slug)
})

test('in its month: its seasonal card counts down on the homepage, the menu card wears its label', async ({ page }) => {
  await setSeason({ seasonal: true, seasonStart: thisMonth.start, seasonEnd: thisMonth.end, seasonLabel: null, seasonNote: 'فقط همین ماه.' })

  await page.goto('/')
  const sheet = page.getByRole('article', { name: 'موکا' })
  await expect(sheet).toBeVisible()
  await expect(sheet.getByText('آیتم فصلی')).toBeVisible()
  await expect(sheet.getByRole('timer')).toBeVisible()
  await expect(sheet.getByText('دیگر سرو نمی‌شود')).toBeVisible()
  // one month: the card wears that month's decorations around its empty panel (a fan behind it,
  // the garland, a sprig in each corner, its things on the panel's edge, the bottom strip)
  const theme = MONTH_THEMES[now.jm - 1]!
  await expect(sheet).toHaveAttribute('data-theme', theme)
  for (const piece of ['garland', 'perch', 'back', 'strip']) await expect(sheet.locator(`img[data-piece="${piece}"]`)).toHaveAttribute('src', `/brand/seasons/layers/${theme}/${piece}.webp`)
  await expect(sheet.locator('img[data-piece="corner"]')).toHaveCount(4)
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

test.describe('a desktop with four or more', () => {
  test.use({ viewport: { width: 1440, height: 900 }, isMobile: false, hasTouch: false })

  test("they become the season's deck: the list names every card, a key or a row deals the next", async ({ page }) => {
    const on = { seasonal: true, seasonStart: thisMonth.start, seasonEnd: thisMonth.end }
    for (const slug of [SLUG, SECOND, ...MORE]) await setSeason(on, slug)
    await page.goto('/')
    const list = page.getByRole('navigation', { name: 'فهرست آیتم‌های فصلی' })
    await expect(list).toBeVisible()
    const rows = list.getByRole('listitem')
    expect(await rows.count()).toBeGreaterThan(3)
    const first = list.locator('[aria-current]')
    const name = await first.locator('strong').textContent()
    // the card in hand is the marked row's; the others lie under it
    await expect(page.locator('[data-pos="0"] h3')).toHaveText(name!)
    await list.getByRole('button', { name: 'کارت بعدی' }).click()
    await expect(page.locator('[data-pos="0"] h3')).not.toHaveText(name!)
    await expect(list.getByText(/^۲ از /)).toBeVisible()
    // a row brings its own card to the top
    const last = rows.last().getByRole('button')
    const lastName = await last.locator('strong').textContent()
    await last.click()
    await expect(last).toHaveAttribute('aria-current', 'true')
    await expect(page.locator('[data-pos="0"] h3')).toHaveText(lastName!)
    for (const slug of [SECOND, ...MORE]) await setSeason(OFF, slug)
  })

  test('the deck deals by itself every few seconds, waits under the mouse, and its key stops it', async ({ page }) => {
    const on = { seasonal: true, seasonStart: thisMonth.start, seasonEnd: thisMonth.end }
    for (const slug of [SLUG, SECOND, ...MORE]) await setSeason(on, slug)
    await page.goto('/')
    const list = page.getByRole('navigation', { name: 'فهرست آیتم‌های فصلی' })
    await list.scrollIntoViewIfNeeded()
    await page.mouse.move(2, 2)
    const top = page.locator('[data-pos="0"] h3')
    const name = await top.textContent()
    await expect(top).not.toHaveText(name!, { timeout: 9_000 })
    // under the mouse it waits
    await page.locator('[data-pos="0"]').hover()
    const held = await top.textContent()
    await page.waitForTimeout(7_500)
    await expect(top).toHaveText(held!)
    // the round key stops it, even with the mouse away
    await list.getByRole('button', { name: 'نگه داشتن ورق خوردن خودکار' }).click()
    await expect(list.getByRole('button', { name: 'ادامه ورق خوردن خودکار' })).toHaveAttribute('aria-pressed', 'true')
    await page.mouse.move(2, 2)
    await page.waitForTimeout(7_500)
    await expect(top).toHaveText(held!)
    for (const slug of [SECOND, ...MORE]) await setSeason(OFF, slug)
  })
})

test('after its last day it is gone from the menu and the homepage', async ({ page }) => {
  await setSeason({ seasonal: true, seasonStart: lastYear.start, seasonEnd: lastYear.end })
  await page.goto('/menu')
  await expect(page.locator(`article[data-slug="${SLUG}"]`)).toHaveCount(0)
  await page.goto('/')
  await expect(page.getByRole('article', { name: 'موکا' })).toHaveCount(0)
})
