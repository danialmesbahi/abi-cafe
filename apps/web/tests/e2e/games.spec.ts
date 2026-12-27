import { devices, expect, test, type Browser, type Page } from '@playwright/test'
import { guestCard, KEEPER } from './helpers'

/**
 * «بازی‌های آبی»: the cashier hands out two tickets, two guests open them on their phones, see
 * each other in the hall, one invites the other to دوز and they play a round to the end.
 * Needs the game server (apps/games) on :2567; the Playwright config starts it.
 */
test.describe.configure({ mode: 'serial' })

const latin = (s: string) => s.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/\D/g, '')

/** A guest's phone, their card on it: a ticket opens for nobody else. */
async function phone(browser: Browser, name = 'مهمان'): Promise<Page> {
  const ctx = await browser.newContext({ ...devices['Pixel 7'], locale: 'fa-IR' })
  await guestCard(ctx, name)
  return ctx.newPage()
}

async function enter(page: Page, code: string, name: string) {
  await page.goto(`/games/join#${code}`, { waitUntil: 'networkidle' })
  await expect(page.getByRole('heading', { level: 1, name: 'خوش آمدی!' })).toBeVisible({ timeout: 20_000 })
  // the name on their card is already written
  await expect(page.getByLabel('اسمت چیه؟')).toHaveValue(name)
  await page.getByRole('button', { name: 'بریم تو' }).click()
  await expect(page.getByText(`سلام ${name}`)).toBeVisible()
}

let codes: string[] = []
// a guest from an earlier run may still be in the hall for a while (the server waits for a dropped phone)
const tag = Array.from({ length: 3 }, () => 'ابپتجدرزسشفکگلمنوه'[Math.floor(Math.random() * 18)]).join('')
const SARA = `سارا ${tag}`
const OMID = `امید ${tag}`

test('the ticket booth gives one ticket per person, each with its own code', async ({ page }) => {
  await page.goto('/counter/login', { waitUntil: 'networkidle' })
  await page.getByLabel('نام کاربری').fill(KEEPER.id)
  await page.getByLabel('رمز', { exact: true }).fill(KEEPER.password)
  await page.getByRole('button', { name: 'ورود' }).click()
  await expect(page).not.toHaveURL(/\/counter\/login$/, { timeout: 15_000 })

  await page.goto('/counter/games', { waitUntil: 'networkidle' })
  const fewer = page.getByRole('button', { name: 'یک نفر کمتر' })
  while (await fewer.isEnabled()) await fewer.click()
  await page.getByRole('button', { name: 'یک نفر بیشتر' }).click()
  await page.getByRole('button', { name: /۲ بلیت بده/ }).click()

  const shown = page.getByRole('dialog', { name: /بلیت نفر/ })
  await expect(shown).toBeVisible()
  await expect(shown.getByRole('img', { name: 'کد QR بلیت' })).toBeVisible()
  for (let i = 0; i < 2; i++) {
    const code = latin((await shown.locator('p[dir="ltr"]').textContent()) ?? '')
    expect(code).toMatch(/^\d{8}$/)
    codes.push(code)
    await shown.getByRole('button', { name: 'بلیت بعدی' }).click()
  }
  expect(new Set(codes).size).toBe(2)
})

test('two guests meet in the hall and play a round of دوز; a used ticket opens nowhere else', async ({ browser }) => {
  test.skip(codes.length < 2, 'needs the tickets from the booth')
  const sara = await phone(browser, SARA)
  const omid = await phone(browser, OMID)
  await enter(sara, codes[0]!, SARA)
  await enter(omid, codes[1]!, OMID)

  // each sees the other, live
  const omidInHall = sara.getByRole('button', { name: new RegExp(OMID) })
  await expect(omidInHall).toBeEnabled({ timeout: 15_000 })
  await expect(omid.getByRole('button', { name: new RegExp(SARA) })).toBeVisible()

  // the hall is axe-clean
  const { default: AxeBuilder } = await import('@axe-core/playwright')
  const r = await new AxeBuilder({ page: sara as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  expect(r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => `${v.id}: ${v.nodes.slice(0, 4).map((n) => n.target.join(' ') + ' ' + n.failureSummary?.split('\n')[1]).join(' | ')}`)).toEqual([])

  // invite → accept → both at the table
  await omidInHall.click()
  await sara.getByRole('dialog').getByRole('button', { name: /دوز/ }).click()
  await expect(sara.getByText(`منتظر جواب ${OMID}…`)).toBeVisible()
  await omid.getByRole('button', { name: 'بزن بریم' }).click()
  for (const p of [sara, omid]) await expect(p.getByRole('grid', { name: 'صفحه‌ی دوز' })).toBeVisible()

  // whoever starts takes the top row; the other plays the middle row
  await expect(sara.getByText(/نوبت/)).toBeVisible()
  const saraFirst = await sara.getByText('نوبت تو').isVisible()
  const [first, second] = saraFirst ? [sara, omid] : [omid, sara]
  const move = async (p: Page, cell: number) => {
    await expect(p.getByText('نوبت تو')).toBeVisible()
    await p.getByRole('gridcell', { name: `خانه‌ی ${(cell + 1).toLocaleString('fa-IR')}`, exact: true }).click()
  }
  await move(first, 0)
  await move(second, 3)
  await move(first, 1)
  await move(second, 4)
  await move(first, 2)
  await expect(first.getByText('بردی!')).toBeVisible()
  await expect(second.getByText(/برد$/)).toBeVisible()
  await expect(first.getByRole('button', { name: 'یک دست دیگر' })).toBeVisible()

  // back to the hall
  await first.getByRole('button', { name: 'برگشت به جمع' }).click()
  await expect(first.getByRole('heading', { name: 'الان در کافه' })).toBeVisible()

  // the first ticket is now bound to Sara's phone
  const stranger = await phone(browser)
  await stranger.goto(`/games/join#${codes[0]}`, { waitUntil: 'networkidle' })
  await expect(stranger.locator('#door-error')).toContainText('قبلاً روی گوشی دیگری باز شده')

  for (const p of [sara, omid, stranger]) await p.context().close()
})
