import AxeBuilder from '@axe-core/playwright'
import { expect, test, type APIRequestContext, type Page } from '@playwright/test'
import { adminApi, BASE, guestCard, ownVisitor } from './helpers'

test.use(ownVisitor)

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
        { blockType: 'multiple', prompt: 'کدام‌ها؟', options: [{ label: 'پ', value: 'p' }, { label: 'ت', value: 't' }, { label: 'ث', value: 's' }] },
        { blockType: 'scale', prompt: 'چقدر؟' },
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
  await expect(page.getByRole('list', { name: 'پرسش ۱ از ۶' })).toBeVisible()

  // required question guards
  await page.getByRole('button', { name: /بعدی/ }).click()
  await expect(page.getByText('این پرسش پاسخ لازم دارد.')).toBeVisible()

  await page.getByRole('radio', { name: 'آرام' }).click() // auto-advances
  await expect(page.getByRole('heading', { name: 'امتیاز؟' })).toBeVisible()
  await page.getByRole('radio', { name: '۴ از ۵' }).click()
  await expect(page.getByRole('heading', { name: 'کدام؟' })).toBeVisible()
  await page.getByRole('radio', { name: 'ب' }).click()
  // several answers: the guest says when they are done
  await expect(page.getByRole('heading', { name: 'کدام‌ها؟' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'رد شو' })).toBeVisible() // optional and still empty
  await page.getByRole('checkbox', { name: 'پ' }).click()
  await page.getByRole('checkbox', { name: 'ث' }).click()
  await page.getByRole('button', { name: 'بعدی' }).click()
  // the float on the rope, by the keyboard
  await expect(page.getByRole('heading', { name: 'چقدر؟' })).toBeVisible()
  await page.getByRole('slider').focus()
  await page.keyboard.press('End')
  await expect(page.getByRole('slider')).toHaveAttribute('aria-valuetext', '۱۰ از ۱۰')
  await page.getByRole('button', { name: 'بعدی' }).click()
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

for (const colorScheme of ['light', 'dark'] as const)
  test(`every step of the dive is clear to read and to use (${colorScheme})`, async ({ page }) => {
    const check = async (step: string) => {
      const { violations } = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
      const bad = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
      expect(bad.map((v) => `${step}, ${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([])
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${step}: sideways scroll`).toBeLessThanOrEqual(0)
    }
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    await page.goto(`/surveys/${slug}`)
    await check('start')
    await page.getByRole('button', { name: /شروع/ }).click()
    const steps: [string, (p: Page) => Promise<void>][] = [
      ['حالت؟', (p) => p.getByRole('radio', { name: 'شاد' }).click()],
      ['امتیاز؟', (p) => p.getByRole('radio', { name: '۳ از ۵' }).click()],
      ['کدام؟', (p) => p.getByRole('radio', { name: 'الف' }).click()],
      ['کدام‌ها؟', (p) => p.getByRole('checkbox', { name: 'ت' }).click()],
      ['چقدر؟', (p) => p.getByRole('slider').press('Home')],
      ['چیزی بگو', (p) => p.getByRole('textbox').fill('خوب بود')],
    ]
    for (const [prompt, answer] of steps) {
      await expect(page.getByRole('heading', { name: prompt, exact: true })).toBeVisible()
      await check(prompt)
      await answer(page)
      const next = page.getByRole('button', { name: 'بعدی' })
      // these two wait for the key; the others go on by themselves
      if (prompt === 'کدام‌ها؟' || prompt === 'چقدر؟') await next.click()
    }
    await check('answered')
  })

test('every knot sits exactly on the rope and the float exactly on its line', async ({ page }) => {
  await page.goto(`/surveys/${slug}`)
  await page.getByRole('button', { name: /شروع/ }).click()
  const rope = page.getByRole('list', { name: /^پرسش . از/ })
  await rope.getByRole('button', { name: 'پرسش ۵' }).click()
  await expect(page.getByRole('heading', { name: 'چقدر؟' })).toBeVisible()
  // how far each circle's middle is from the middle of the line beside it, in pixels
  const off = await rope.evaluate((ol) =>
    [...ol.children].slice(1).map((li) => {
      const box = li.getBoundingClientRect()
      const line = getComputedStyle(li, '::before')
      const knot = li.querySelector('span')!.getBoundingClientRect()
      return Math.abs(knot.x + knot.width / 2 - (box.x + parseFloat(line.left) + parseFloat(line.width) / 2))
    }),
  )
  expect(Math.max(...off)).toBeLessThan(0.1)
  // the untouched float waits on the middle mark (0 to 10: the sixth of eleven)
  const [slider, mark] = await Promise.all([page.getByRole('slider').boundingBox(), page.getByRole('slider').evaluate((el) => el.parentElement!.querySelectorAll('i')[5].getBoundingClientRect().toJSON())])
  expect(Math.abs(slider!.x + slider!.width / 2 - (mark.x + mark.width / 2))).toBeLessThan(0.6)
  expect(Math.abs(slider!.y + slider!.height / 2 - (mark.y + mark.height / 2))).toBeLessThan(0.6)
})

test('the list, a survey and every question are one sea: nothing is drawn again, and «قبلی» leads all the way back up', async ({ page }) => {
  await page.goto('/surveys')
  const sea = page.locator('[data-daypart][data-clear-corner]')
  await sea.evaluate((el) => el.setAttribute('data-same', ''))
  await page.locator(`a[href$="/surveys/${slug}"]`).first().click()
  await page.getByRole('button', { name: /شروع/ }).click()
  await page.getByRole('radio', { name: 'آرام' }).click()
  await expect(page.getByRole('heading', { name: 'امتیاز؟' })).toBeVisible()
  await expect(sea).toHaveAttribute('data-same', '')
  // the question that leaves and the one that comes never share the reader: one heading at a time
  await expect(page.getByRole('heading', { level: 2 })).toHaveCount(1)
  await page.getByRole('button', { name: 'قبلی' }).click()
  await expect(page.getByRole('radio', { name: 'آرام' })).toHaveAttribute('aria-checked', 'true')
  await page.getByRole('button', { name: 'قبلی' }).click()
  // at the surface again, the answer kept
  await expect(page.getByRole('button', { name: 'ادامه' })).toBeInViewport()
  await expect(page.getByRole('button', { name: 'قبلی' })).toHaveCount(0)
})

test('the back-to-top key steps aside while the home page’s question is under it', async ({ page }) => {
  await page.goto('/')
  const visit = page.locator('[data-slot=visit]')
  const top = page.getByRole('button', { name: 'برگشت به بالای صفحه' })
  await visit.scrollIntoViewIfNeeded()
  await visit.evaluate((el) => scrollTo({ top: el.getBoundingClientRect().top + scrollY - 40, behavior: 'instant' }))
  await expect(top).toBeHidden()
  await page.evaluate(() => scrollTo({ top: innerHeight * 1.6, behavior: 'instant' }))
  await expect(top).toBeVisible()
  await top.click()
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
})
