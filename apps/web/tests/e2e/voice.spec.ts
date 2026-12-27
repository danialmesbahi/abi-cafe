import path from 'path'
import { fileURLToPath } from 'url'
import { expect, test, type APIRequestContext, type Page } from '@playwright/test'
import { adminApi, guestCard, KEEPER } from './helpers'

/**
 * The voice endpoint's burst limiter (4 posts per visitor in 10 minutes) and its daily cap
 * (8 per visitor) count every post, rejected ones too, and the burst one lives as long as the
 * server. Each test therefore comes from a visitor of its own (a documentation address, read
 * through X-Forwarded-For or X-Real-IP whatever TRUSTED_PROXY_HOPS is), so a rerun or a retry
 * against the same server never meets a 429 left by the last run.
 */
test.use({
  extraHTTPHeaders: async ({}, use) => {
    const ip = `198.51.${100 + Math.floor(Math.random() * 14)}.${1 + Math.floor(Math.random() * 254)}`
    await use({ 'X-Forwarded-For': ip, 'X-Real-IP': ip })
  },
})

let admin: APIRequestContext
const created: string[] = []
const photoFile = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../../design/references/12.jpg')

test.beforeAll(async () => {
  admin = await adminApi()
})
test.afterAll(async () => {
  for (const id of created) await admin.delete(`/api/voices/${id}`)
})

// a tape belongs to a guest with a card (the sign-in itself: guest-gate.spec.ts)
test.beforeEach(async ({ context }) => guestCard(context, 'سارا'))

/** Press REC on the recorder, speak for a moment after the beep, stop. */
async function speak(page: Page, ms = 3200) {
  await page.goto('/voices/record')
  await page.getByRole('button', { name: 'گوشی را بردار' }).click()
  await expect(page.getByRole('heading', { name: 'در حال ضبط…' })).toBeVisible()
  await page.waitForTimeout(ms)
  await page.getByRole('button', { name: 'گوشی را بگذار' }).click()
  await expect(page.getByRole('heading', { name: 'نوارت درباره‌ی چیست؟' })).toBeVisible()
}

/** Record, then say what the tape is about and pick its feeling; a pick stays put until «بعدی». */
async function call(page: Page, theme: string, mood: string, ms = 3200) {
  await speak(page, ms)
  await page.getByRole('button', { name: new RegExp(`^${theme}`) }).click()
  await expect(page.getByRole('button', { name: new RegExp(`^${theme}`) })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('heading', { name: 'نوارت درباره‌ی چیست؟' })).toBeVisible()
  await page.getByRole('button', { name: 'بعدی' }).click()
  await expect(page.getByRole('heading', { name: 'حالت چه رنگی است؟' })).toBeVisible()
  await page.getByRole('button', { name: mood, exact: true }).click()
  await page.getByRole('button', { name: 'بعدی' }).click()
  await expect(page.getByRole('heading', { name: 'برچسبش را بنویس' })).toBeVisible()
}

test('listening back to the tape, and stepping back and forth meanwhile, keeps the flow', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await speak(page)
  await page.getByRole('button', { name: 'شنیدن نوارت' }).click()
  await expect(page.getByRole('button', { name: 'مکث' })).toBeVisible()
  await page.waitForTimeout(1200)
  await page.getByRole('button', { name: /^یک قصه/ }).click()
  await page.getByRole('button', { name: 'بعدی' }).click()
  await expect(page.getByRole('heading', { name: 'حالت چه رنگی است؟' })).toBeVisible()
  await page.getByRole('button', { name: 'برگشت' }).click()
  await expect(page.getByRole('button', { name: /^یک قصه/ })).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'بعدی' }).click()
  await page.getByRole('button', { name: 'آرام', exact: true }).click()
  await page.getByRole('button', { name: 'بعدی' }).click()
  await expect(page.getByRole('heading', { name: 'برچسبش را بنویس' })).toBeVisible()
  await page.getByRole('button', { name: /موضوع$/ }).click()
  await expect(page.getByRole('heading', { name: 'نوارت درباره‌ی چیست؟' })).toBeVisible()
  expect(errors).toEqual([])
})

test('record a tape → write its label with a photo → send → pending → approved → in the list and in the recorder', async ({ page }) => {
  const title = `صدای آزمون ${Date.now()}`
  await call(page, 'یک خاطره', 'شاد')

  // a step answered can be gone back to: the feeling, changed to one of the newer ones
  await page.getByRole('button', { name: 'برگشت' }).click()
  await expect(page.getByRole('button', { name: 'شاد', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'عاشق', exact: true }).click()
  await page.getByRole('button', { name: 'بعدی' }).click()
  await expect(page.getByRole('heading', { name: 'برچسبش را بنویس' })).toBeVisible()

  await page.getByLabel('عنوان روی برچسب').fill(title)
  await page.locator('input[type=file][accept*=image]').setInputFiles(photoFile)
  // the tape in the recorder takes its label as it is written, photo and all
  await expect(page.getByText(title).first()).toBeVisible()
  await expect(page.locator('img[src^="blob:"]').first()).toBeVisible()
  // and the card's name is already on it
  await expect(page.getByLabel('اسمت روی برچسب')).toHaveValue('سارا')
  await page.getByRole('button', { name: 'ادامه' }).click()
  await expect(page.getByRole('heading', { name: 'نوارت آماده است' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'عاشق' })).toBeVisible()
  await page.getByRole('checkbox', { name: /شرایط صداها/ }).check()
  await page.getByRole('checkbox', { name: /در «صداهای آبی» پخش شود/ }).check()
  await page.getByRole('button', { name: 'نوار را دربیاور و بفرست' }).click()
  await expect(page.getByRole('status')).toContainText('نوارت به آبی رسید', { timeout: 20_000 })

  // It is pending: neither the voice nor its photo is public yet.
  const list = await (await page.request.get(`/api/voices?where[title][equals]=${encodeURIComponent(title)}`)).json()
  expect(list.totalDocs).toBe(0)
  const staff = await (await admin.get(`/api/voices?where[title][equals]=${encodeURIComponent(title)}&depth=1`)).json()
  expect(staff.totalDocs).toBe(1)
  const voice = staff.docs[0]
  created.push(String(voice.id))
  expect(voice.status).toBe('pending')
  expect(voice.consentPublish).toBe(true)
  expect(voice.mood).toBe('love')
  expect(voice.theme).toBe('memory')
  expect(voice.durationMs).toBeGreaterThan(2000)
  expect(voice.photo?.public).toBe(false)
  expect(voice.photo?.mimeType).toBe('image/webp') // re-encoded: the original file is never kept

  const audioPath = new URL(voice.url, 'http://localhost').pathname
  const photoPath = new URL(voice.photo.url, 'http://localhost').pathname
  expect((await page.request.get(audioPath)).status()).toBe(403)
  expect((await page.request.get(photoPath)).status()).toBe(403)

  // A moderator approves it → its tape is in the list of new tapes, its photo with it.
  const approve = await admin.patch(`/api/voices/${voice.id}`, { data: { status: 'approved' } })
  expect(approve.ok()).toBeTruthy()
  const tape = page.getByRole('button', { name: new RegExp(`پخش نوار «${title}»`) })
  await expect(async () => {
    await page.goto('/voices')
    await expect(tape).toBeVisible({ timeout: 1000 })
  }).toPass({ timeout: 15_000 })
  expect((await page.request.get(audioPath)).status()).toBe(200)
  expect((await page.request.get(photoPath)).status()).toBe(200)

  // Staff can hide the photo without losing it: off the site at once, back when shown again.
  expect((await admin.patch(`/api/voices/${voice.id}`, { data: { photoShown: false } })).ok()).toBeTruthy()
  expect((await page.request.get(photoPath)).status()).toBe(403)
  expect((await admin.get(`/api/voices/${voice.id}?depth=0`).then((r) => r.json())).photo).toBeTruthy()
  expect((await admin.patch(`/api/voices/${voice.id}`, { data: { photoShown: true } })).ok()).toBeTruthy()
  expect((await page.request.get(photoPath)).status()).toBe(200)

  // Pressed in the list, the tape plays and goes into the recorder; its link brings it back there.
  await tape.click()
  await expect(tape).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('heading', { name: title, level: 2 })).toBeVisible()
  await expect(page).toHaveURL(new RegExp(`#v-${voice.id}$`))
  await page.reload()
  await expect(page.getByRole('heading', { name: title, level: 2 })).toBeVisible()

  // In the counter's «صداها», the voice is found by a Finglish word on the wall and set aside
  // («فقط ما») → it leaves the site's pages at once (a voice with a photo used to stay), and
  // its photo goes private with it.
  await signIn(page)
  await page.goto('/counter/voices')
  await page.getByRole('tab', { name: /روی دیوار/ }).click()
  await page.getByLabel('پیدا کردن صدا').fill('azmoon')
  await page.getByRole('button', { name: new RegExp(`^${title}`) }).click()
  // it opens as the top tape of the shelf's deck, with all it knows on its face (the tabs too)
  const deck = page.getByRole('dialog')
  await expect(deck.getByRole('region', { name: title })).toBeVisible()
  await expect(deck.getByRole('button', { name: 'روی دیوار' })).toHaveAttribute('aria-pressed', 'true')
  await deck.getByRole('tab', { name: 'جزئیات' }).click()
  await expect(deck.getByRole('button', { name: 'برگرداندن به صف' })).toBeVisible()
  await deck.getByRole('button', { name: 'فقط ما' }).click()
  await expect(page.getByRole('status')).toContainText('از سایت برداشته شد')
  await page.keyboard.press('Escape')
  await expect(deck).toBeHidden()
  await expect(page.getByRole('tab', { name: /فقط ما/ })).toContainText('۱')
  await expect.poll(async () => (await admin.get(`/api/voices/${voice.id}?depth=0`).then((r) => r.json())).status, { timeout: 10_000 }).toBe('hidden')
  await expect(async () => {
    await page.goto('/voices')
    await expect(page.getByRole('main')).toBeVisible({ timeout: 2000 })
    await expect(tape).toHaveCount(0, { timeout: 500 })
  }).toPass({ timeout: 15_000 })
  await page.context().clearCookies() // as a guest again: staff may still see it
  expect((await page.request.get(photoPath)).status()).toBe(403)
})

async function signIn(page: Page) {
  await page.goto('/counter/login', { waitUntil: 'networkidle' })
  await page.getByLabel('نام کاربری').fill(KEEPER.id)
  await page.getByLabel('رمز', { exact: true }).fill(KEEPER.password)
  await page.getByRole('button', { name: 'ورود' }).click()
  await expect(page).not.toHaveURL(/\/counter\/login$/, { timeout: 20_000 })
}

test('a voice without publication consent can never be approved', async ({ page }) => {
  await call(page, 'یک حس', 'آرام', 2600)
  const title = `خصوصی ${Date.now()}`
  await page.getByLabel('عنوان روی برچسب').fill(title)
  await page.getByRole('button', { name: 'ادامه' }).click()
  await page.getByRole('checkbox', { name: /شرایط صداها/ }).check()
  await page.getByRole('button', { name: 'نوار را دربیاور و بفرست' }).click()
  await expect(page.getByRole('status')).toContainText('فقط برای خود کافه', { timeout: 20_000 })

  const v = (await (await admin.get(`/api/voices?where[title][equals]=${encodeURIComponent(title)}&depth=0`)).json()).docs[0]
  created.push(String(v.id))
  expect(v.theme).toBe('feeling')
  const res = await admin.patch(`/api/voices/${v.id}`, { data: { status: 'approved' } })
  expect(res.status()).toBe(400)
})

test('microphone denied shows guidance and the file fallback', async ({ browser }) => {
  const ctx = await browser.newContext({ permissions: [] })
  await guestCard(ctx, 'سارا')
  const page = await ctx.newPage()
  await page.addInitScript(() => {
    navigator.mediaDevices.getUserMedia = () => Promise.reject(new DOMException('denied', 'NotAllowedError'))
  })
  await page.goto('/voices/record')
  await page.getByRole('button', { name: 'گوشی را بردار' }).click()
  await expect(page.getByText('اجازه میکروفون داده نشد')).toBeVisible()
  await expect(page.getByText('یا یک فایل صوتی بفرست', { exact: true })).toBeVisible()
  await ctx.close()
})

test('public upload endpoint rejects spoofed files, spoofed photos and cross-site posts', async ({ context, baseURL }) => {
  const request = context.request // (the guest's own card with it)
  const token = (await (await request.get('/api/public/token?for=voice')).json()).token
  await new Promise((r) => setTimeout(r, 1700))
  const meta = JSON.stringify({ mood: 'calm', theme: 'story', durationMs: 3000, peaks: Array(16).fill(0.5), consentTerms: true, consentPublish: false, formToken: token })
  const spoof = await request.post('/api/public/voices', {
    headers: { Origin: baseURL! },
    multipart: { meta, file: { name: 'x.webm', mimeType: 'audio/webm', buffer: Buffer.from('<html><script>alert(1)</script></html>'.padEnd(200, ' ')) } },
  })
  expect(spoof.status()).toBe(415)

  // a real (silent) WAV with a "photo" that is really a script
  const wav = Buffer.alloc(44 + 2000)
  wav.write('RIFF', 0)
  wav.writeUInt32LE(36 + 2000, 4)
  wav.write('WAVE', 8)
  const photo = await request.post('/api/public/voices', {
    headers: { Origin: baseURL! },
    multipart: { meta, file: { name: 'v.wav', mimeType: 'audio/wav', buffer: wav }, photo: { name: 'p.jpg', mimeType: 'image/jpeg', buffer: Buffer.from('<svg onload=alert(1)>'.padEnd(200, ' ')) } },
  })
  expect(photo.status()).toBe(415)
  expect((await photo.json()).error).toBe('photo_type')

  const cross = await request.post('/api/public/voices', { headers: { Origin: 'https://evil.example' }, multipart: { meta, file: { name: 'x.webm', mimeType: 'audio/webm', buffer: Buffer.alloc(100) } } })
  expect(cross.status()).toBe(403)
})
