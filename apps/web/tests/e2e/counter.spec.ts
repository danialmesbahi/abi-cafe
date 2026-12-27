import { expect, request, test, type Page } from '@playwright/test'
import { adminApi, BASE, KEEPER } from './helpers'

/**
 * «پشت پیشخوان»: the sign-in, the staff page and access enforced on the server.
 * Runs as the test keeper (see helpers) and creates throwaway staff.
 */
const ADMIN = KEEPER

async function signIn(page: Page, id: string, password: string, { expectOpen = true } = {}) {
  await page.goto('/counter/login', { waitUntil: 'networkidle' }) // dev compiles a page on first visit
  await page.getByLabel('نام کاربری').fill(id)
  await page.getByLabel('رمز', { exact: true }).fill(password)
  await page.getByRole('button', { name: 'ورود' }).click()
  // the card lifts away (then «خانه»), or it is nudged with a reason
  if (expectOpen) await expect(page).not.toHaveURL(/\/counter\/login$/, { timeout: 15_000 })
  if (expectOpen) await page.waitForLoadState('networkidle') // the frame draws itself for whoever came in
  else await expect(page.locator('#login-error')).toBeVisible()
}

async function signOut(page: Page) {
  // through the app's own «من» tab, as a person would (no full-page navigation racing a refresh)
  await page.getByRole('navigation', { name: 'پشت پیشخوان' }).getByRole('link', { name: /^من(،|$)/ }).click()
  await expect(page).toHaveURL(/\/counter\/me/)
  await page.getByRole('button', { name: 'خروج از این دستگاه' }).click()
  // it asks first: «بمون» keeps you in, the red «خروج» lets you go
  const ask = page.getByRole('dialog', { name: 'از این دستگاه خارج می‌شوی؟' })
  await ask.getByRole('button', { name: 'بمون' }).click()
  await expect(ask).toBeHidden()
  await expect(page).toHaveURL(/\/counter\/me/)
  await page.getByRole('button', { name: 'خروج از این دستگاه' }).click()
  await ask.getByRole('button', { name: 'خروج', exact: true }).click()
  await expect(page).toHaveURL(/\/counter\/login$/)
}

test.describe.configure({ mode: 'serial' })

const TEST_NAME = 'سارای آزمایشی'
test.beforeAll(async () => {
  // leftovers from an interrupted run
  const admin = await adminApi()
  const old = (await (await admin.get(`/api/users?where[name][equals]=${encodeURIComponent(TEST_NAME)}&depth=0&limit=50`)).json()).docs as { id: number }[]
  for (const u of old) await admin.delete(`/api/users/${u.id}`)
})

test('the sign-in: a wrong password is nudged back, the right one opens «خانه»', async ({ page }) => {
  await page.goto('/counter')
  await expect(page).toHaveURL(/\/counter\/login$/) // not signed in → the sign-in

  // an empty field is said under that field, before anything is sent
  await page.waitForLoadState('networkidle')
  await page.getByRole('button', { name: 'ورود' }).click()
  await expect(page.locator('#si-id-msg')).toContainText('نام کاربری را بنویس')
  await expect(page.getByLabel('نام کاربری')).toBeFocused()
  await page.getByLabel('نام کاربری').fill('someone')
  await expect(page.locator('#si-id-msg')).toHaveCount(0)

  await signIn(page, ADMIN.id, 'not-the-password', { expectOpen: false })
  await expect(page.locator('#login-error')).toContainText('نام کاربری یا رمز درست نیست')

  await signIn(page, ADMIN.id, ADMIN.password)
  await expect(page).toHaveURL(/\/counter$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('بخیر')
  await expect(page.getByRole('link', { name: /کارکنان و دسترسی‌ها/ })).toBeVisible()
})

test('a new barista: one-time password, own password, only their own sections, access enforced on the server', async ({ page }) => {
  const username = `t${Date.now().toString(36)}`

  // the manager makes an account
  await signIn(page, ADMIN.id, ADMIN.password)
  await page.goto('/counter/keys')
  await page.getByRole('button', { name: 'حساب تازه برای یک نفر جدید' }).click()
  const sheet = page.getByRole('dialog', { name: 'نفر تازه' })
  await sheet.getByLabel('نام', { exact: true }).fill(TEST_NAME)
  await sheet.getByLabel('نام کاربری (انگلیسی)').fill(username)
  await sheet.getByRole('button', { name: 'باریستا' }).click()
  await sheet.getByRole('button', { name: 'ساختن حساب' }).click()
  const ticket = page.getByRole('dialog', { name: 'حساب آماده است' })
  const temp = (await ticket.locator('span[dir="ltr"] + span').innerText()).trim()
  expect(temp).toMatch(/^[a-z2-9]{4}-[a-z2-9]{4}-[a-z2-9]{4}$/)
  await ticket.getByRole('button', { name: 'تمام' }).click()
  await expect(page.getByRole('button', { name: /سارای آزمایشی/ })).toBeVisible()
  await signOut(page)

  // the barista's first visit: forced to make their own password
  await signIn(page, username, temp)
  await expect(page).toHaveURL(/\/counter\/me\?first=1$/)
  await page.goto('/counter') // cannot skip it
  await expect(page).toHaveURL(/\/counter\/me\?first=1$/)
  await page.getByLabel('رمز تازه', { exact: true }).fill('a-new-secret-1')
  await page.getByLabel('رمز تازه، یک بار دیگر').fill('a-new-secret-1')
  await page.getByRole('button', { name: 'بساز و برو به خانه' }).click()
  await expect(page).toHaveURL(/\/counter$/)

  // only the doors their keys open
  await expect(page.getByText('امروز پشت پیشخوان')).toBeVisible()
  await expect(page.getByRole('link', { name: /کارکنان/ })).toHaveCount(0)
  await expect(page.getByRole('navigation', { name: 'پشت پیشخوان' }).getByRole('link', { name: 'کلیدها' })).toHaveCount(0)
  await page.goto('/counter/keys')
  await expect(page).toHaveURL(/\/counter$/)

  // the server enforces keys, whatever the UI shows: a barista cannot rename an item or change a price
  const staff = await request.newContext({ baseURL: BASE, extraHTTPHeaders: { Origin: BASE } })
  const login = await staff.post('/api/users/login', { data: { username, password: 'a-new-secret-1' } })
  expect(login.ok()).toBeTruthy()
  const { token } = await login.json()
  const asBarista = await request.newContext({ baseURL: BASE, extraHTTPHeaders: { Origin: BASE, Authorization: `JWT ${token}` } })
  const admin = await adminApi()
  const item = (await (await admin.get('/api/menu-items?where[slug][equals]=latte&depth=0')).json()).docs[0]
  await asBarista.patch(`/api/menu-items/${item.id}`, { data: { title: 'نام دستکاری‌شده', price: 1 } })
  const after = (await (await admin.get(`/api/menu-items/${item.id}?depth=0`)).json()) as { title: string; price: number }
  expect(after.title).toBe(item.title)
  expect(after.price).toBe(item.price)
  // … but «امروز» lets them mark it sold out (and back)
  expect((await asBarista.patch(`/api/menu-items/${item.id}`, { data: { status: 'soldOut' } })).ok()).toBeTruthy()
  expect((await asBarista.patch(`/api/menu-items/${item.id}`, { data: { status: item.status } })).ok()).toBeTruthy()
  // … and cannot read the people on the board's keys to give themselves more
  const me = (await (await asBarista.get('/api/users/me')).json()).user
  await asBarista.patch(`/api/users/${me.id}`, { data: { keys: ['staff', 'prices'] } })
  const still = (await (await admin.get(`/api/users/${me.id}?depth=0`)).json()) as { keys: string[] }
  expect(still.keys).toEqual(['today'])
  await signOut(page)

  // the manager sets them aside: that account no longer signs in
  await signIn(page, ADMIN.id, ADMIN.password)
  await page.goto('/counter/keys')
  await page.getByRole('button', { name: /سارای آزمایشی/ }).click()
  const ring = page.getByRole('dialog', { name: /دسترسی‌های سارای آزمایشی/ })
  await ring.getByRole('switch', { name: /قیمت‌ها/ }).click()
  await expect(page.getByRole('status')).toContainText('داده شد')
  await expect(ring.getByRole('switch', { name: /قیمت‌ها/ })).toHaveAttribute('aria-checked', 'true')
  await ring.getByRole('button', { name: 'کنار گذاشتن' }).click()
  await ring.getByRole('button', { name: 'مطمئنم، کنار بگذار' }).click()
  await expect(page.getByText(/کنار گذاشته شد/)).toBeVisible()
  await signOut(page)

  await signIn(page, username, 'a-new-secret-1', { expectOpen: false })
  await expect(page.locator('#login-error')).toContainText('این حساب دیگر فعال نیست')

  // tidy up
  await admin.delete(`/api/users/${me.id}`)
})

test('the keeper cannot lock themselves out', async ({ page }) => {
  await signIn(page, ADMIN.id, ADMIN.password)
  await page.goto('/counter/keys')
  await page.getByRole('button', { name: /خودت/ }).click()
  const ring = page.getByRole('dialog', { name: /دسترسی‌های/ })
  await expect(ring.getByRole('switch', { name: /کارکنان/ })).toBeDisabled()
  await expect(ring.getByRole('button', { name: 'کنار گذاشتن' })).toHaveCount(0)

  const admin = await adminApi()
  const me = (await (await admin.get('/api/users/me')).json()).user
  const res = await admin.patch(`/api/users/${me.id}`, { data: { keys: ['today'] } })
  expect(res.status()).toBe(400)
})

test('a11y: «خانه», the staff page with someone open, and «من» have no serious or critical axe violations', async ({ page }) => {
  const { default: AxeBuilder } = await import('@axe-core/playwright')
  const check = async () => {
    const r = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
    const bad = r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
    expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([])
  }
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await signIn(page, ADMIN.id, ADMIN.password)
  await check()
  await page.goto('/counter/keys')
  await page.getByRole('button', { name: /خودت/ }).click()
  await page.getByRole('dialog', { name: /دسترسی‌های/ }).waitFor()
  await check()
  await page.keyboard.press('Escape')
  await page.goto('/counter/me')
  await check()
})

test('«من»: a photo of my own, on the counter and gone again', async ({ page, hasTouch }) => {
  // a tiny PNG; the page squares and shrinks it on the phone before it travels
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAEUlEQVR4nGMwTZ2AFTEMLQkABbtKgSG2BBYAAAAASUVORK5CYII=', 'base64')
  await signIn(page, ADMIN.id, ADMIN.password)
  await page.goto('/counter/me', { waitUntil: 'networkidle' })
  const upload = page.locator('input[type=file]')
  const face = page.getByRole('navigation', { name: 'پشت پیشخوان' }).locator('img')
  const remove = page.getByRole('button', { name: 'برداشتن عکس من' })
  const ask = page.getByRole('dialog', { name: 'عکست برداشته شود؟' })
  const cancel = ask.getByRole('button', { name: 'بستن' })
  const confirm = ask.getByRole('button', { name: 'بله، بردار' })

  // when the photo is not put up, the failure says what the page said meanwhile
  const said: string[] = []
  page.on('console', (m) => m.type() === 'error' && said.push(m.text()))
  page.on('pageerror', (e) => said.push(e.message))
  for (const input of ['pointer', 'keyboard'] as const) {
    await upload.setInputFiles({ name: 'me.png', mimeType: 'image/png', buffer: png })
    await expect(page.getByRole('status'), `the page said: ${JSON.stringify(said)}`).toContainText('عکست گذاشته شد', { timeout: 15_000 })
    await page.reload({ waitUntil: 'networkidle' })
    await expect(face).toHaveCount(1)
    expect(await face.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)

    if (input === 'pointer') {
      const activate = (button: typeof remove) => hasTouch ? button.tap() : button.click()
      await activate(remove)
      await activate(cancel)
      await expect(ask).toBeHidden()
      await expect(face).toBeVisible()
      await activate(remove)
      await activate(confirm)
    } else {
      await remove.press('Enter')
      await expect(cancel).toBeFocused()
      await page.keyboard.press('Enter')
      await expect(ask).toBeHidden()
      await expect(remove).toBeFocused()
      await expect(face).toBeVisible()
      await page.keyboard.press('Enter')
      await expect(cancel).toBeFocused()
      await page.keyboard.press('Tab')
      await expect(confirm).toBeFocused()
      await page.keyboard.press('Enter')
    }

    await expect(ask).toBeHidden()
    await expect(page.getByRole('status')).toContainText('عکس برداشته شد')
    await page.reload({ waitUntil: 'networkidle' })
    await expect(face).toHaveCount(0)
  }
})

test('«من»: the password folds open with its rules, and each of my sections says what it is and opens', async ({ page }) => {
  await signIn(page, ADMIN.id, ADMIN.password)
  await page.goto('/counter/me', { waitUntil: 'networkidle' })
  const change = page.getByRole('button', { name: 'عوض کردن', exact: true })
  await expect(change).toHaveAttribute('aria-expanded', 'false')
  await change.click()
  await expect(page.getByLabel('رمز فعلی')).toBeFocused()
  await page.getByLabel('رمز فعلی').fill('whatever-it-is')
  await page.getByLabel('رمز تازه', { exact: true }).fill('long-enough-1')
  await page.getByLabel('رمز تازه، یک بار دیگر').fill('long-enough-2')
  await page.getByRole('button', { name: 'ثبت رمز تازه' }).click()
  await expect(page.locator('#pw-again-msg')).toContainText('با رمز تازه یکی نیست')
  await expect(page.getByLabel('رمز تازه، یک بار دیگر')).toBeFocused()
  await page.getByRole('button', { name: 'بی‌خیال' }).click()
  await expect(page.getByLabel('رمز فعلی')).toBeHidden()

  await expect(page.locator('a[href="/admin"]')).toHaveCount(0)
  const prices = page.getByRole('region', { name: 'دسترسی‌های من' }).getByRole('link', { name: /^قیمت‌ها/ })
  await expect(prices).toContainText('تغییر قیمت')
  await prices.click()
  await expect(page).toHaveURL(/\/counter\/prices$/)
})

test('«من»: my name is written in place, kept with Enter', async ({ page }) => {
  await signIn(page, ADMIN.id, ADMIN.password)
  await page.goto('/counter/me', { waitUntil: 'networkidle' })
  const h1 = page.getByRole('heading', { level: 1 })
  const before = (await h1.textContent())!.trim()
  await page.getByRole('button', { name: 'ویرایش نام' }).click()
  await expect(page.getByLabel('نام من')).toBeFocused()
  await page.getByLabel('نام من').press('Escape')
  await expect(h1).toHaveText(before)
  await page.getByRole('button', { name: 'ویرایش نام' }).click()
  await page.getByLabel('نام من').fill(before + ' ب')
  await page.getByLabel('نام من').press('Enter')
  await expect(h1).toHaveText(before + ' ب')
  await page.getByRole('button', { name: 'ویرایش نام' }).click()
  await page.getByLabel('نام من').fill(before)
  await page.getByRole('button', { name: 'ثبت نام' }).click()
  await expect(h1).toHaveText(before)
})
