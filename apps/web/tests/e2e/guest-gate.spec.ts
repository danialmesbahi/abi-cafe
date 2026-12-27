import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { adminApi, BASE, guestCard, ownVisitor, signInOnSheet } from './helpers'

/**
 * «اول وارد شو، بعد ادامه بده»: reading is open to everyone; what a guest does on the site asks for
 * their card first, in one short sheet over the page, and then carries on by itself.
 */
test.use(ownVisitor)
test.beforeEach(async ({ request }) => {
  test.skip((await request.get('/api/public/members/me')).status() === 404, 'the cards are switched off here')
})

const axe = async (page: Page) => {
  await page.waitForTimeout(700)
  const r = await new AxeBuilder({ page: page as never }).include('dialog[open]').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  expect(r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([])
}

test('a voice: the sheet asks, closing it changes nothing, and after signing in the handset waits', async ({ page }) => {
  await page.goto('/voices/record')
  await page.getByRole('button', { name: 'گوشی را بردار' }).click()
  const sheet = page.getByRole('dialog', { name: 'برای گذاشتن صدا، وارد شو' })
  await expect(sheet).toBeVisible()
  await expect(sheet.getByLabel('شماره موبایل', { exact: true })).toBeFocused()
  await axe(page)
  await sheet.getByRole('button', { name: 'بستن' }).click()
  await expect(sheet).toBeHidden()
  await expect(page.getByRole('heading', { name: 'گوشی را بردار و حرف بزن' })).toBeVisible()

  await page.getByRole('button', { name: 'گوشی را بردار' }).click()
  await signInOnSheet(page, 'سارا')
  await expect(page.getByRole('heading', { name: 'سارا، حالا گوشی را بردار' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'کارت آبی من، سارا' })).toBeVisible()
  await page.getByRole('button', { name: 'گوشی را بردار' }).click()
  await expect(page.getByRole('heading', { name: 'در حال ضبط…' })).toBeVisible()
})

test('a guest who left after the code is asked only for the name', async ({ page }) => {
  await guestCard({ request: page.request }, null)
  await page.goto('/voices/record')
  await page.getByRole('button', { name: 'گوشی را بردار' }).click()
  const naming = page.getByRole('dialog', { name: 'اسمت چیه؟' })
  await expect(naming.getByLabel('اسم روی کارت')).toBeFocused()
  await naming.getByLabel('اسم روی کارت').fill('مینا')
  await naming.getByRole('button', { name: 'ادامه' }).click()
  await expect(page.getByRole('heading', { name: 'مینا، حالا گوشی را بردار' })).toBeVisible()
})

test('a survey carries on by itself, and a sign-in that ended meanwhile loses no answer', async ({ page, context }) => {
  const admin = await adminApi()
  const slug = `gate-${Date.now()}`
  const made = await admin.post('/api/surveys', { data: { title: 'آزمون ورود', slug, status: 'open', oncePerVisitor: true, questions: [{ blockType: 'text', prompt: 'چیزی بگو', maxLength: 200, required: true }] } })
  const id = (await made.json()).doc.id
  try {
    await page.goto(`/surveys/${slug}`)
    await page.getByRole('button', { name: /شروع/ }).click()
    await expect(page.getByRole('dialog', { name: 'برای جواب دادن، وارد شو' })).toBeVisible()
    await signInOnSheet(page, 'سارا')
    await expect(page.getByRole('heading', { name: 'چیزی بگو' })).toBeVisible()
    await page.getByRole('textbox').fill('جواب من')
    await page.waitForTimeout(3100)
    await context.clearCookies({ name: 'abi_member' })
    await page.getByRole('button', { name: 'بفرست' }).click()
    await signInOnSheet(page, 'نگار')
    await expect(page.getByRole('status')).toContainText('رسید')
    const { docs } = await (await admin.get(`/api/survey-responses?where[survey][equals]=${id}&depth=1`)).json()
    expect(docs).toHaveLength(1)
    expect(docs[0].member.name).toBe('نگار')
  } finally {
    const all = await (await admin.get(`/api/survey-responses?where[survey][equals]=${id}&depth=0`)).json()
    for (const r of all.docs ?? []) await admin.delete(`/api/survey-responses/${r.id}`)
    await admin.delete(`/api/surveys/${id}`)
    await admin.dispose()
  }
})

test('a ticket from the counter opens after signing in', async ({ page }) => {
  await page.goto('/games/join#00000000')
  await expect(page.getByRole('dialog', { name: 'برای بازی، وارد شو' })).toBeVisible()
  await signInOnSheet(page, 'سارا')
  await expect(page.locator('#door-error')).toContainText('این کد را نشناختیم')
})

test('the server asks too: nothing is written without a card', async ({ request }) => {
  const headers = { Origin: BASE }
  const claim = await request.post('/api/public/games/claim', { headers, data: { code: '12345678' } })
  expect(claim.status()).toBe(401)
  expect((await claim.json()).error).toBe('signed_out')
  expect((await request.post('/api/public/surveys/any', { headers, data: {} })).status()).toBe(401)
  const voice = await request.post('/api/public/voices', { headers, multipart: { meta: '{}', file: { name: 'v.webm', mimeType: 'audio/webm', buffer: Buffer.alloc(100) } } })
  expect(voice.status()).toBe(401)
})
