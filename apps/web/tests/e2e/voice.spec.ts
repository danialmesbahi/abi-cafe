import { expect, test, type APIRequestContext } from '@playwright/test'
import { adminApi } from './helpers'

let admin: APIRequestContext
const created: string[] = []

test.beforeAll(async () => {
  admin = await adminApi()
})
test.afterAll(async () => {
  for (const id of created) await admin.delete(`/api/voices/${id}`)
})

test('record → review → consent → upload → pending → moderator approves → public', async ({ page }) => {
  const title = `صدای آزمون ${Date.now()}`
  await page.goto('/voices/record')
  await page.getByRole('radio', { name: 'یک خاطره' }).check()

  await page.getByRole('button', { name: 'شروع ضبط' }).click()
  await expect(page.getByText('در حال ضبط')).toBeVisible()
  await page.waitForTimeout(3200)
  await page.getByRole('button', { name: 'پایان ضبط' }).click()

  // Review stage
  await expect(page.getByRole('button', { name: 'دوباره ضبط کن' })).toBeVisible()
  await page.getByRole('button', { name: 'بفرست برای آبی' }).click()
  await expect(page.getByText('حالت را انتخاب کن.')).toBeVisible()

  await page.getByRole('radio', { name: 'شاد' }).check()
  await page.getByLabel('یک عنوان کوتاه (اختیاری)').fill(title)
  await page.getByRole('checkbox', { name: /شرایط صداها/ }).check()
  await page.getByRole('checkbox', { name: /اجازه می‌دهم/ }).check()
  await page.getByRole('button', { name: 'بفرست برای آبی' }).click()
  await expect(page.getByRole('status')).toContainText('صدایت رسید', { timeout: 20_000 })

  // It is pending: not public yet.
  const list = await (await page.request.get(`/api/voices?where[title][equals]=${encodeURIComponent(title)}`)).json()
  expect(list.totalDocs).toBe(0)
  const staff = await (await admin.get(`/api/voices?where[title][equals]=${encodeURIComponent(title)}&depth=0`)).json()
  expect(staff.totalDocs).toBe(1)
  const voice = staff.docs[0]
  created.push(String(voice.id))
  expect(voice.status).toBe('pending')
  expect(voice.consentPublish).toBe(true)
  expect(voice.mood).toBe('joy')
  expect(voice.durationMs).toBeGreaterThan(2000)

  // Pending audio is not downloadable by the public.
  const audioPath = new URL(voice.url, 'http://localhost').pathname
  const fileRes = await page.request.get(audioPath)
  expect(fileRes.status()).toBe(403)

  // Moderator approves → appears on the public listening room.
  const approve = await admin.patch(`/api/voices/${voice.id}`, { data: { status: 'approved' } })
  expect(approve.ok()).toBeTruthy()
  await expect(async () => {
    await page.goto('/voices')
    await expect(page.getByRole('article', { name: title })).toBeVisible({ timeout: 1000 })
  }).toPass({ timeout: 15_000 })
  expect((await page.request.get(audioPath)).status()).toBe(200)
})

test('a voice without publication consent can never be approved', async ({ page }) => {
  await page.goto('/voices/record')
  await page.getByRole('button', { name: 'شروع ضبط' }).click()
  await page.waitForTimeout(2600)
  await page.getByRole('button', { name: 'پایان ضبط' }).click()
  await page.getByRole('radio', { name: 'آرام' }).check()
  const title = `خصوصی ${Date.now()}`
  await page.getByLabel('یک عنوان کوتاه (اختیاری)').fill(title)
  await page.getByRole('checkbox', { name: /شرایط صداها/ }).check()
  await page.getByRole('button', { name: 'بفرست برای آبی' }).click()
  await expect(page.getByRole('status')).toContainText('فقط برای خود کافه')

  const v = (await (await admin.get(`/api/voices?where[title][equals]=${encodeURIComponent(title)}&depth=0`)).json()).docs[0]
  created.push(String(v.id))
  const res = await admin.patch(`/api/voices/${v.id}`, { data: { status: 'approved' } })
  expect(res.status()).toBe(400)
})

test('microphone denied shows guidance and the file fallback', async ({ browser }) => {
  const ctx = await browser.newContext({ permissions: [] })
  const page = await ctx.newPage()
  await page.addInitScript(() => {
    navigator.mediaDevices.getUserMedia = () => Promise.reject(new DOMException('denied', 'NotAllowedError'))
  })
  await page.goto('/voices/record')
  await page.getByRole('button', { name: 'شروع ضبط' }).click()
  await expect(page.getByText('اجازهٔ میکروفون داده نشد')).toBeVisible()
  await expect(page.getByText('یا یک فایل صوتی انتخاب کن')).toBeVisible()
  await ctx.close()
})

test('public upload endpoint rejects spoofed files and cross-site posts', async ({ request, baseURL }) => {
  const token = (await (await request.get('/api/public/token?for=voice')).json()).token
  await new Promise((r) => setTimeout(r, 1700))
  const meta = JSON.stringify({ mood: 'calm', theme: 'story', durationMs: 3000, peaks: Array(16).fill(0.5), consentTerms: true, consentPublish: false, formToken: token })
  const spoof = await request.post('/api/public/voices', {
    headers: { Origin: baseURL! },
    multipart: { meta, file: { name: 'x.webm', mimeType: 'audio/webm', buffer: Buffer.from('<html><script>alert(1)</script></html>'.padEnd(200, ' ')) } },
  })
  expect(spoof.status()).toBe(415)
  const cross = await request.post('/api/public/voices', { headers: { Origin: 'https://evil.example' }, multipart: { meta, file: { name: 'x.webm', mimeType: 'audio/webm', buffer: Buffer.alloc(100) } } })
  expect(cross.status()).toBe(403)
})
