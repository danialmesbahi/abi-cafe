import { expect, test, type APIRequestContext } from '@playwright/test'
import { adminApi, BASE, guestCard } from './helpers'

let admin: APIRequestContext
let surveyId: number
const slug = `e2e-${Date.now()}`

test.beforeAll(async () => {
  admin = await adminApi()
  const res = await admin.post('/api/surveys', {
    data: {
      title: 'آزمون خودکار',
      slug,
      status: 'open',
      oncePerVisitor: true,
      intro: 'نظرسنجی آزمایشی',
      outro: 'رسید آزمایشی',
      questions: [
        { blockType: 'mood', prompt: 'حالت؟', required: true },
        { blockType: 'rating', prompt: 'امتیاز؟', max: 5, required: true },
        { blockType: 'single', prompt: 'کدام؟', options: [{ label: 'الف', value: 'a' }, { label: 'ب', value: 'b' }] },
        { blockType: 'text', prompt: 'چیزی بگو', maxLength: 200 },
      ],
    },
  })
  expect(res.status()).toBe(201)
  surveyId = (await res.json()).doc.id
})

// an answer belongs to a guest with a card (the sign-in itself: guest-gate.spec.ts)
test.beforeEach(async ({ context }) => guestCard(context, 'سارا'))

test.afterAll(async () => {
  const responses = await admin.get(`/api/survey-responses?where[survey][equals]=${surveyId}&limit=50&depth=0`)
  for (const r of (await responses.json()).docs ?? []) await admin.delete(`/api/survey-responses/${r.id}`)
  await admin.delete(`/api/surveys/${surveyId}`)
})

test('guest answers a survey end to end, results reach the admin, and repeat is prevented', async ({ page }) => {
  await page.goto(`/s/${slug}/t3`)
  await expect(page).toHaveURL(new RegExp(`/surveys/${slug}$`))
  await page.getByRole('button', { name: /شروع/ }).click()

  // required question guards
  await page.getByRole('button', { name: /بعدی/ }).click()
  await expect(page.getByText('این پرسش پاسخ لازم دارد.')).toBeVisible()

  await page.getByRole('radio', { name: 'آرام' }).click() // auto-advances
  await expect(page.getByRole('heading', { name: 'امتیاز؟' })).toBeVisible()
  await page.getByRole('radio', { name: '۴ از ۵' }).click()
  await expect(page.getByRole('heading', { name: 'کدام؟' })).toBeVisible()
  await page.getByRole('radio', { name: 'ب' }).click()
  await expect(page.getByRole('heading', { name: 'چیزی بگو' })).toBeVisible()
  await page.getByRole('textbox').fill('  آزمون پاسخ متنی  ')
  await page.waitForTimeout(3100) // form token minimum age (anti-bot)
  await page.getByRole('button', { name: 'بفرست' }).click()
  await expect(page.getByRole('status')).toContainText('رسید')

  const results = await (await admin.get(`/api/surveys/${surveyId}/results`)).json()
  expect(results.total).toBe(1)
  expect(results.bySource[0].source).toBe('qr:t3')
  const rating = results.questions.find((q: { type: string }) => q.type === 'rating')
  expect(rating.average).toBe(4)
  const text = results.questions.find((q: { type: string }) => q.type === 'text')
  expect(text.latest[0].text).toBe('آزمون پاسخ متنی')

  // Revisit: already answered
  await page.goto(`/surveys/${slug}`)
  await expect(page.getByText('پاسخت را قبلاً گرفته‌ایم')).toBeVisible()

  // …and on another visit too: the answer is the card's, whatever the phone remembers
  await page.evaluate(() => localStorage.clear())
  const { token } = await (await page.request.get('/api/public/token?for=survey')).json()
  await page.waitForTimeout(3100)
  const twice = await page.request.post(`/api/public/surveys/${slug}`, { headers: { Origin: BASE }, data: { answers: {}, formToken: token, website: '' } })
  expect(twice.status()).toBe(409)

  // CSV export requires staff
  const anon = await page.request.get(`/api/surveys/${surveyId}/export.csv`)
  expect(anon.status()).toBe(403)
  const csv = await admin.get(`/api/surveys/${surveyId}/export.csv`)
  expect(csv.status()).toBe(200)
  expect(await csv.text()).toContain('آزمون پاسخ متنی')
})

test('closed survey shows a calm closed state', async ({ page }) => {
  await admin.patch(`/api/surveys/${surveyId}`, { data: { status: 'closed' } })
  // Static pages refresh within moments of a CMS change (revalidate + background warm-up).
  await expect(async () => {
    await page.goto(`/surveys/${slug}`)
    await expect(page.getByText('این نظرسنجی بسته شده')).toBeVisible({ timeout: 1000 })
  }).toPass({ timeout: 15_000 })
  await admin.patch(`/api/surveys/${surveyId}`, { data: { status: 'open' } })
})

test('the home page asks the first question and the survey carries on from the second', async ({ page }) => {
  await page.goto('/')
  // the survey «صفحه اول» chose, else the newest open one
  const keys = page.locator('[data-slot=visit]').getByRole('radio')
  test.skip(!(await keys.count()), 'no survey with a one-tap first question on the home page')
  const first = keys.first()
  const label = (await first.innerText()).trim().split('\n')[0]
  await first.click()
  // the guest's answer is now the chosen one; the rest is one key away
  await expect(first).toHaveAttribute('aria-checked', 'true')
  await page.locator('[data-slot=visit]').getByRole('link', { name: /پرسش دیگر|فرستادن/ }).click()
  await expect(page).toHaveURL(/\/surveys\/[^/]+$/)
  // straight on the second question, no intro
  await expect(page.getByRole('list', { name: /^پرسش ۲ از/ })).toBeVisible()
  await page.getByRole('button', { name: 'قبلی' }).click()
  await expect(page.getByRole('radio', { name: label })).toHaveAttribute('aria-checked', 'true')
})

test('«به آبی بگو» lists the other ways, each leading somewhere real', async ({ page }) => {
  await page.goto('/')
  const ways = page.locator('[data-slot=visit]').getByRole('navigation', { name: /راه‌های/ })
  test.skip(!(await ways.count()), 'no other way to tell the café anything is on')
  const links = ways.getByRole('link')
  expect(await links.count()).toBeGreaterThan(0)
  const record = ways.getByRole('link', { name: /با صدای خودت بگو/ })
  if (await record.count()) await expect(record).toHaveAttribute('href', '/voices/record')
  // reviews go to Google Maps
  await expect(ways.getByRole('link', { name: /گوگل مپ/ })).toHaveAttribute('href', /google\.|goo\.gl|g\.page/)
})
