import AxeBuilder from '@axe-core/playwright'
import { expect, request, test, type Page } from '@playwright/test'
import { adminApi, BASE, KEEPER } from './helpers'

/**
 * The rooms behind the doors: every door opens a designed room (never the raw panel), the
 * raw panel is the keeper's alone, and the daily rooms really change what guests see.
 */
test.describe.configure({ mode: 'serial' })

async function signIn(page: Page, id = KEEPER.id, password = KEEPER.password) {
  await page.goto('/counter/login', { waitUntil: 'networkidle' })
  await page.getByLabel('نام کاربری').fill(id)
  await page.getByLabel('رمز', { exact: true }).fill(password)
  await page.getByRole('button', { name: 'ورود' }).click()
  await expect(page).not.toHaveURL(/\/counter\/login$/, { timeout: 20_000 })
  await page.waitForLoadState('networkidle') // the frame draws itself for whoever came in
}

const ROOMS: [string, string][] = [
  ['/counter/today', 'امروز پشت پیشخوان'],
  ['/counter/prices', 'قیمت‌ها'],
  ['/counter/menu', 'منو'],
  ['/counter/voices', 'صداها'],
  ['/counter/surveys', 'نظرسنجی‌ها'],
  ['/counter/journal', 'مجله'],
  ['/counter/music', 'گرامافون'],
  ['/counter/home', 'صفحه اول'],
  ['/counter/tables', 'میزها و QR'],
  ['/counter/points', 'مهر فاکتور'],
  ['/counter/guests', 'دفتر مهمان‌ها'],
  ['/counter/reports', 'آمار'],
  ['/counter/settings', 'تنظیمات کافه'],
  ['/counter/tasks', 'کارها و یادداشت‌ها'],
  ['/counter/shifts', 'برنامه شیفت‌ها'],
  ['/counter/attendance', 'ورود و خروج'],
]

test('every door opens its own room, none opens the raw panel', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await signIn(page)
  const doors = page.locator('a[class*="doorCard"]')
  await doors.first().waitFor() // the page's outline shows first, its cards a blink later
  const hrefs = await doors.evaluateAll((as) => as.map((a) => a.getAttribute('href') ?? ''))
  expect(hrefs.length).toBeGreaterThan(5)
  for (const h of hrefs) expect(h).toMatch(/^\/counter\//)
  for (const [path, title] of ROOMS) {
    // a room switched off in «موتورخانه» (the journal, say) has no door
    if (path === '/counter/journal' && !hrefs.includes(path)) continue
    await page.goto(path, { waitUntil: 'networkidle' })
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)
  }
  expect(errors).toEqual([])
})

test('the menu room keeps a shelf of choices, and a drink ticks the shelves it takes', async ({ page }) => {
  await signIn(page)
  await page.goto('/counter/menu', { waitUntil: 'networkidle' })
  // a phone keeps the room's sections behind one key; the shelf is a section of its own
  await page.getByRole('button', { name: /^آیتم‌ها/ }).first().click()
  await page.getByRole('dialog', { name: 'بخش‌های منو' }).getByRole('button', { name: /^قفسه انتخاب‌ها/ }).click()
  const shelf = page.getByRole('region', { name: 'قفسه انتخاب‌ها' })
  await expect(shelf.getByRole('button', { name: '+ قفسه تازه' })).toBeVisible()
  if (process.env.E2E_SHOTS) await page.screenshot({ path: `${process.env.E2E_SHOTS}/shelves.png` })
  await shelf.getByRole('button', { name: '+ قفسه تازه' }).click()
  await expect(shelf.getByLabel('نام قفسه')).toBeFocused()
  await shelf.getByRole('button', { name: 'همه قفسه‌ها' }).click()
  await page.getByRole('button', { name: /^قفسه انتخاب‌ها/ }).first().click()
  await page.getByRole('dialog', { name: 'بخش‌های منو' }).getByRole('button', { name: /^آیتم‌ها/ }).click()

  // «دفتر منو»: the search hears Finglish too, and Enter opens the first item found
  const find = page.getByPlaceholder(/^جستجو:/)
  await find.fill('latte')
  await expect(page.locator('button[class*="rowMain"]', { hasText: 'لته کلاسیک' }).first()).toBeVisible()
  await find.fill('لته کلاسیک')
  await page.locator('button[class*="rowMain"]', { hasText: 'لته کلاسیک' }).first().click()
  const editor = page.getByRole('region', { name: 'لته کلاسیک' }).or(page.getByRole('dialog', { name: 'لته کلاسیک' }))
  await editor.locator('summary', { hasText: 'نسخه‌ها و انتخاب‌ها' }).click()
  await expect(editor.getByRole('group', { name: 'انتخاب‌ها از قفسه' })).toBeVisible()
  // the price of an item already on the menu is changed in «قیمت‌ها», not here
  await expect(editor.getByRole('link', { name: 'عوض کردن در «قیمت‌ها»' })).toBeVisible()
  if (process.env.E2E_SHOTS) await page.screenshot({ path: `${process.env.E2E_SHOTS}/item-shelves.png` })


  // the price room keeps what each choice adds or takes off, on its own rows
  await page.goto('/counter/prices', { waitUntil: 'networkidle' })
  const back = page.getByRole('region', { name: 'فرق قیمت انتخاب‌ها' })
  await back.scrollIntoViewIfNeeded()
  await expect(back.getByLabel(/^سیروپ، .*فرق قیمت/).first()).toBeVisible()
  if (process.env.E2E_SHOTS) await page.screenshot({ path: `${process.env.E2E_SHOTS}/shelf-prices.png` })
})

for (const [device, size] of [
  ['phone', { width: 390, height: 844 }],
  ['desktop', { width: 1360, height: 900 }],
] as const) {
  test(`the menu room: a new item is its name, Enter, its price, Enter, and can be taken back (${device})`, async ({ page }) => {
    await page.setViewportSize(size)
    await signIn(page)
    await page.goto('/counter/menu', { waitUntil: 'networkidle' })
    await page.getByRole('button', { name: 'آیتم تازه' }).first().click()
    const name = page.getByLabel('نام', { exact: true })
    const price = page.getByLabel('قیمت', { exact: true })
    // without a name it says so on the card, and puts you there
    await page.getByRole('button', { name: 'به منو اضافه کن' }).click()
    await expect(page.getByText('نامش را بنویس تا روی منو برود.')).toBeVisible()
    await expect(name).toBeFocused()
    const title = `آزمایش ${device} ${Date.now() % 100000}`
    await name.fill(title)
    await expect((await new AxeBuilder({ page: page as never }).include('[class*="panel"]').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations.map((v) => `${v.id}: ${v.nodes[0]?.target}`)).toEqual([])
    await name.press('Enter')
    await expect(price).toBeFocused()
    // typed in thousands, like «قیمت‌ها»; read back in full before it is added
    await page.keyboard.type('85')
    await expect(page.getByText('۸۵٬۰۰۰ تومان').first()).toBeVisible()
    await price.press('Enter')
    // the moment after: the card as guests see it, and the ways on
    await expect(page.getByRole('heading', { name: `«${title}» روی منو نشست` })).toBeVisible()
    await expect(page.getByRole('button', { name: /^یکی دیگر/ })).toBeVisible()
    if (process.env.E2E_SHOTS) await page.screenshot({ path: `${process.env.E2E_SHOTS}/item-added-${device}.png` })
    // taken back, it is on its card again as it was written, and off the menu
    await page.getByRole('button', { name: 'برگردون، اشتباه شد' }).click()
    await expect(name).toHaveValue(title)
    await expect(price).toHaveValue('۸۵')
    await page.getByRole('button', { name: 'بستن و برگشت به فهرست' }).click()
    await page.getByRole('button', { name: 'رها کن' }).click()
    await page.getByPlaceholder(/^جستجو:/).fill(title)
    await expect(page.locator('button[class*="rowMain"]', { hasText: title })).toHaveCount(0)
  })
}

test('the menu room: a side menu like the guest menu, sections beside it, an item on its own with «بعدی»', async ({ page }) => {
  await page.setViewportSize({ width: 1360, height: 900 })
  await signIn(page)
  await page.goto('/counter/menu', { waitUntil: 'networkidle' })
  // the side: the field, the meals, the sections
  const meals = page.getByRole('radiogroup', { name: 'وعده‌ها' })
  await expect(meals).toBeVisible()
  // each meal's name and hours stay inside their own key, however narrow the side is
  const spilt = await meals.getByRole('radio').evaluateAll((keys) =>
    keys.filter((k) => {
      const box = k.getBoundingClientRect()
      const words = document.createRange()
      words.selectNodeContents(k)
      return [...words.getClientRects()].some((r) => r.left < box.left || r.right > box.right)
    }).map((k) => k.textContent),
  )
  expect(spilt).toEqual([])
  const sections = page.getByRole('navigation', { name: 'بخش‌های منو' })
  await expect(sections).toBeVisible()
  const list = page.getByRole('region', { name: 'آیتم‌ها' })
  const names = list.locator('button[class*="rowMain"] b')
  const [first, second] = [(await names.nth(0).textContent())!, (await names.nth(1).textContent())!]
  await names.nth(0).click()
  // the item page takes the whole room, side menu and all, so nothing else asks for attention
  await expect(page.getByRole('region', { name: first })).toBeVisible()
  await expect(list).toBeHidden()
  await expect(page.getByPlaceholder(/^جستجو:/)).toBeHidden()
  // its card is there to write on; the finer parts are folded, and stay open from one item to the next
  await expect(page.getByLabel('نام', { exact: true })).toHaveValue(first)
  const taste = page.locator('details', { hasText: 'طعم و فنجان' })
  await expect(taste).not.toHaveAttribute('open')
  await taste.locator('summary').click()
  await expect(page.getByRole('slider', { name: 'قدرت' })).toBeVisible()
  await page.getByRole('button', { name: 'آیتم بعدی' }).click()
  await expect(page.getByRole('region', { name: second })).toBeVisible()
  await expect(page.getByRole('slider', { name: 'قدرت' })).toBeVisible()
  if (process.env.E2E_SHOTS) await page.screenshot({ path: `${process.env.E2E_SHOTS}/menu-wide-open.png` })
  await page.keyboard.press('Escape')
  await expect(list).toBeVisible()
  // a filter opens the counter's own list, and picks with one press
  await page.getByRole('button', { name: /^کمبود/ }).click()
  await page.getByRole('listbox', { name: 'کمبود' }).getByRole('option', { name: /بی‌عکس/ }).click()
  await expect(page.getByRole('button', { name: /^کمبود: بی‌عکس/ })).toBeVisible()
  await page.getByRole('button', { name: 'پاک کردن' }).click()
  // the other sections open beside the side menu
  for (const [key, title] of [
    [/^دسته‌ها و وعده‌ها/, 'دسته‌ها و وعده‌ها'],
    [/^نقشه طعم/, 'نقشه طعم'],
    [/^فصلی‌ها/, 'فصلی‌ها'],
    [/^نشان‌ها و پیشنهادها/, 'نشان‌ها و پیشنهادها'],
    [/^تابلوی منو/, 'تابلوی منو'],
  ] as const) {
    await sections.getByRole('button', { name: key }).click()
    await expect(page.getByRole('heading', { name: title, level: 2 })).toBeVisible()
  }

  // the flavour map: an item without a place is dragged onto the map, then dragged back off it
  await page.setViewportSize({ width: 1360, height: 1400 }) // the map and its list both in sight
  await sections.getByRole('button', { name: /^نقشه طعم/ }).click()
  const off = page.locator('[class*="offList"] button')
  const before = await off.count()
  if (before > 0) {
    const plot = page.getByRole('group', { name: /^نقشه طعم:/ })
    // by its grip, which a finger uses too
    const from = (await off.first().locator('[data-grip]').boundingBox())!
    const to = (await plot.boundingBox())!
    await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2)
    await page.mouse.down()
    await page.mouse.move(to.x + to.width * 0.5, to.y + to.height * 0.5, { steps: 12 })
    await page.mouse.up()
    await expect(off).toHaveCount(before - 1)
    const pin = page.locator('[class*="pin"][aria-pressed="true"]')
    const at = (await pin.boundingBox())!
    const tray = (await page.locator('[class*="offMap"]').boundingBox())!
    await page.mouse.move(at.x + at.width / 2, at.y + at.height / 2)
    await page.mouse.down()
    await page.mouse.move(tray.x + tray.width / 2, tray.y + 40, { steps: 12 })
    await page.mouse.up()
    await expect(off).toHaveCount(before)
  }
})

test('a barista: only the chalkboard; the panel and other rooms send them back', async ({ page }) => {
  const admin = await adminApi()
  const username = `r${Date.now().toString(36)}`
  const password = `pw-${Math.random().toString(36).slice(2)}-x`
  const created = await admin.post('/api/users', { data: { name: 'باریستای آزمایشی اتاق‌ها', username, password, keys: ['today'], active: true, mustChangePassword: false } })
  expect(created.ok()).toBeTruthy()
  const id = (await created.json()).doc.id as number
  try {
    await signIn(page, username, password)
    await page.goto('/counter/today')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('امروز پشت پیشخوان')
    for (const path of ['/counter/prices', '/counter/menu', '/counter/settings', '/counter/keys']) {
      await page.goto(path)
      await expect(page).toHaveURL(/\/counter$/)
    }
    await page.goto('/admin')
    await expect(page).toHaveURL(/\/counter$/)
    // and the API agrees: no users list beyond themselves, no audit log
    const ctx = await request.newContext({ baseURL: BASE, extraHTTPHeaders: { Origin: BASE } })
    const { token } = await (await ctx.post('/api/users/login', { data: { username, password } })).json()
    const asBarista = await request.newContext({ baseURL: BASE, extraHTTPHeaders: { Origin: BASE, Authorization: `JWT ${token}` } })
    const users = (await (await asBarista.get('/api/users?depth=0&limit=50')).json()).docs as { id: number }[]
    expect(users.map((u) => u.id)).toEqual([id])
    expect((await asBarista.get('/api/audit-log?limit=1')).status()).toBe(403)
  } finally {
    await admin.delete(`/api/users/${id}`)
  }
})

test('tasks: a note for one person reaches their home page, and the manager sees it read', async ({ page }) => {
  const admin = await adminApi()
  const username = `t${Date.now().toString(36)}`
  const password = `pw-${Math.random().toString(36).slice(2)}-x`
  const name = 'باریستای آزمایشی کارها'
  const created = await admin.post('/api/users', { data: { name, username, password, keys: ['today'], active: true, mustChangePassword: false } })
  expect(created.ok()).toBeTruthy()
  const id = (await created.json()).doc.id as number
  const line = `یادداشت آزمایشی ${Date.now().toString(36)}`
  try {
    await signIn(page)
    await page.goto('/counter/tasks', { waitUntil: 'networkidle' })
    await page.getByRole('button', { name: 'کار یا یادداشت تازه', exact: true }).click()
    await page.getByRole('radio', { name: /یادداشت/ }).click()
    await page.getByPlaceholder(/مثلاً از امروز/).fill(line)
    await page.getByRole('form', { name: 'نوشتن کار یا یادداشت' }).getByRole('button', { name, exact: true }).click()
    await page.getByRole('button', { name: `بفرست برای ${name}` }).click()
    await expect(page.getByRole('status')).toContainText('روی صفحه‌شان نشست')
    await page.reload({ waitUntil: 'networkidle' })
    const pending = page.getByRole('listitem').filter({ hasText: line }).first()
    await pending.getByText(/وضعیت گیرندگان/).click()
    await expect(pending).toContainText('هنوز ندیده')

    await page.context().clearCookies()
    await signIn(page, username, password)
    const box = page.getByRole('region', { name: 'برای تو' })
    await expect(box).toContainText(line)
    await box.getByRole('button', { name: `خواندم «${line}»`, exact: true }).click()
    await expect(page.getByRole('status')).toContainText('خوانده شد')

    await page.context().clearCookies()
    await signIn(page)
    await page.goto('/counter/tasks', { waitUntil: 'networkidle' })
    const card = page.getByRole('listitem').filter({ hasText: line }).first()
    await card.getByText(/وضعیت گیرندگان/).click()
    await expect(card).toContainText(`${name}خواند`)
    await card.locator('summary[aria-label^="گزینه‌های"]').click()
    await card.getByRole('button', { name: /^برداشتن/ }).click()
    await expect(page.getByRole('status')).toContainText('برداشته شد')
  } finally {
    await admin.delete(`/api/users/${id}`)
  }
})

test("today: «تموم شد» reaches the guests' menu at once, and the tray brings it back", async ({ page }) => {
  await signIn(page)
  await page.goto('/counter/today', { waitUntil: 'networkidle' })
  const find = page.getByPlaceholder(/چی تموم شد/)
  await find.fill('لته کلاسیک')
  const row = page.getByRole('button', { name: /^لته کلاسیک:/ })
  await expect(row).toHaveAttribute('aria-pressed', 'false')
  await row.click()
  await expect(page.getByRole('status')).toContainText('امروز تموم شد')
  await expect(row).toHaveAttribute('aria-pressed', 'true')

  await page.goto('/menu', { waitUntil: 'networkidle' })
  await expect(page.locator('[data-slug="latte"]').first()).toHaveAttribute('data-soldout', 'true')

  await page.goto('/counter/today', { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'برگرداندن «لته کلاسیک»' }).click()
  await expect(page.getByRole('status')).toContainText('دوباره هست')
  await page.reload({ waitUntil: 'networkidle' })
  await find.fill('لته کلاسیک')
  await expect(page.getByRole('button', { name: /^لته کلاسیک:/ })).toHaveAttribute('aria-pressed', 'false')
})

test('the shop window: the gramophone moves to the bottom of the homepage, and back', async ({ page }) => {
  const order = async () => {
    await page.goto('/', { waitUntil: 'networkidle' })
    return page.locator('main [data-slot]').evaluateAll((els) => els.map((e) => e.getAttribute('data-slot')))
  }
  await signIn(page)
  // on a phone the page's map is folded to a strip of pills; it opens to move the sections
  const openMap = async () => {
    const key = page.getByRole('region', { name: 'نقشه صفحه' }).getByRole('button', { name: 'ترتیب بخش‌ها' })
    if (await key.isVisible()) await key.click()
  }
  await page.goto('/counter/home', { waitUntil: 'networkidle' })
  await openMap()
  const reset = page.getByRole('button', { name: 'برگرداندن به ترتیب اصلی' })
  if (await reset.isVisible()) await reset.click()
  // from second place (right under the harbour) to the seventh and last
  const down = page.getByRole('button', { name: '«گرامافون» یکی پایین‌تر' })
  for (let n = 0; n < 5; n++) await down.click()
  await expect(down).toBeDisabled()
  await expect(page.getByRole('status')).toContainText('«گرامافون» حالا بخش')
  await page.getByRole('button', { name: 'بچین', exact: true }).click()
  await expect(page.getByRole('status')).toContainText('ویترین چیده شد')
  await expect.poll(async () => (await order()).at(-1), { timeout: 20_000 }).toBe('music')

  await page.goto('/counter/home', { waitUntil: 'networkidle' })
  await openMap()
  await page.getByRole('button', { name: 'برگرداندن به ترتیب اصلی' }).click()
  await page.getByRole('button', { name: 'بچین', exact: true }).click()
  await expect(page.getByRole('status')).toContainText('ویترین چیده شد')
  await expect.poll(async () => (await order()).indexOf('music'), { timeout: 20_000 }).toBe(1)
})

test('prices: a price is written on its row, the price book writes it down', async ({ page }) => {
  await signIn(page)
  await page.goto('/counter/prices', { waitUntil: 'networkidle' })
  const field = () => page.getByLabel(/^قیمت اسپرسو، پایه/)
  const before = await field().inputValue()
  const k = Number(before.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace('٫', '.'))
  // in thousands: «۵» more is five thousand tomans more; Enter writes it and moves on
  await field().fill(String(k + 5))
  await field().press('Enter')
  await expect(field()).not.toBeFocused()
  await expect(page.getByRole('status')).toContainText('←')
  await page.reload({ waitUntil: 'networkidle' })
  expect(await field().inputValue()).not.toBe(before)
  await page.getByRole('button', { name: /^دفتر قیمت‌ها/ }).click()
  await expect(page.getByRole('dialog', { name: 'دفتر قیمت‌ها' })).toContainText('اسپرسو')
  await page.keyboard.press('Escape')
  // back as it was
  await field().fill(String(k))
  await field().press('Enter')
  await expect(page.getByRole('status')).toContainText('←')
  await page.reload({ waitUntil: 'networkidle' })
  expect(await field().inputValue()).toBe(before)

  // a link from the menu room opens the prices on that item, ready to type
  const admin = await adminApi()
  const found = (await (await admin.get(`/api/menu-items?where[title][equals]=${encodeURIComponent('اسپرسو')}&depth=0&limit=1`)).json()) as { docs: { id: number }[] }
  await page.goto(`/counter/prices?item=${found.docs[0]!.id}`, { waitUntil: 'networkidle' })
  await expect(field()).toBeFocused()
  await field().blur()

  // a whole category moves by a percentage, previewed on its own rows before anything is written
  await page.getByRole('button', { name: /^تغییر گروهی بار گرم/ }).first().click()
  const bulk = page.getByRole('region', { name: 'تغییر گروهی' })
  await expect(bulk.getByRole('button', { name: /^ثبت .* قیمت تازه$/ })).toBeEnabled()
  await expect(page.getByLabel(/^قیمت اسپرسو، پایه/)).toHaveCount(0)
  if (process.env.E2E_SHOTS) await page.screenshot({ path: `${process.env.E2E_SHOTS}/prices-bulk.png` })
  // which way: «ارزان‌تر» turns the same size downwards
  await bulk.getByRole('radio', { name: 'ارزان‌تر' }).click()
  await expect(bulk.locator('output')).toHaveText('−۱۰٪')
  // the way out is a labelled key, and nothing was written
  await bulk.getByRole('button', { name: 'انصراف' }).click()
  await expect(bulk).toHaveCount(0)
  await expect(field()).toBeVisible()
  // the whole menu from the finder, then one category from the panel's own scope; Esc leaves it
  await page.getByRole('button', { name: 'تغییر گروهی همه منو' }).click()
  await bulk.getByRole('combobox').selectOption({ label: 'نوشیدنی‌های گرم' })
  await expect(page.locator('section[data-sec]')).toHaveCount(1)
  await page.keyboard.press('Escape')
  await expect(bulk).toHaveCount(0)
  await expect(field()).toBeVisible()

  if (process.env.E2E_SHOTS) {
    for (const [name, size] of [
      ['se', { width: 375, height: 667 }],
      ['promax', { width: 430, height: 932 }],
      ['desktop', { width: 1440, height: 900 }],
    ] as const) {
      await page.setViewportSize(size)
      await page.goto('/counter/prices', { waitUntil: 'networkidle' })
      await page.screenshot({ path: `${process.env.E2E_SHOTS}/prices-${name}.png` })
    }
  }
})

test('a11y: the rooms have no serious or critical axe violations', async ({ page }) => {
  const { default: AxeBuilder } = await import('@axe-core/playwright')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await signIn(page)
  const found: string[] = []
  for (const path of ['/counter', ...ROOMS.map(([p]) => p)]) {
    await page.goto(path, { waitUntil: 'networkidle' })
    const r = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
    const bad = r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
    found.push(...bad.map((v) => `${path} ${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`))
  }
  expect(found).toEqual([])
})

test('settings: the café card changes as you type, the hours are bars, and nothing is written until saved', async ({ page }) => {
  await signIn(page)
  await page.goto('/counter/settings', { waitUntil: 'networkidle' })
  const card = page.getByRole('region', { name: /./ }).filter({ has: page.locator('#card-name') })
  const save = page.getByRole('region', { name: 'ذخیره تغییرها' })
  const name = page.getByLabel('نام', { exact: true })
  const was = await name.inputValue()
  await name.fill('کافه آزمایشی')
  await expect(card.locator('#card-name')).toHaveText('کافه آزمایشی')
  await expect(save).toContainText('۱ تغییر')
  // a closing hour moved with the keyboard shows on the card's week at once
  const sat = page.getByRole('slider', { name: /^شنبه، بسته می‌شود/ })
  if (await sat.count()) {
    const before = await sat.getAttribute('aria-valuenow')
    await sat.press('ArrowDown')
    await expect(sat).toHaveAttribute('aria-valuenow', String(Number(before) - 15))
    await expect(save).toContainText('۲ تغییر')
  }
  // «برگردان» brings back what the site has; nothing was saved
  await save.getByRole('button', { name: 'برگردان' }).click()
  await expect(name).toHaveValue(was)
  await expect(save.getByRole('button', { name: 'روی سایت بنویس' })).toBeDisabled()
})

test('stats: a range and eight sections beside it; each section opens in place and is axe-clean', async ({ page }) => {
  const { default: AxeBuilder } = await import('@axe-core/playwright')
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await signIn(page)
  await page.goto('/counter/reports?days=30', { waitUntil: 'networkidle' })
  await expect(page.getByRole('navigation', { name: 'بازه' }).getByRole('link', { name: '۳۰ روز' })).toHaveAttribute('aria-current', 'page')
  const sections = page.getByRole('navigation', { name: 'بخش‌های آمار' }).getByRole('button')
  await expect(sections).toHaveCount(8)
  const found: string[] = []
  for (const name of ['منو', 'مهمان‌ها و QR', 'صداها', 'نظرسنجی', 'سلامت سایت']) {
    const key = sections.filter({ hasText: name }).first()
    await key.click()
    await expect(key).toHaveAttribute('aria-current', 'true')
    const r = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
    found.push(...r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => `${name} ${v.id}`))
  }
  // the section rides in the address, so a reload or a new range keeps it
  await expect(page).toHaveURL(/view=health/)
  await page.getByRole('link', { name: 'امروز', exact: true }).click()
  await expect(page).toHaveURL(/days=today.*view=health|view=health.*days=today/)
  await expect(sections.filter({ hasText: 'سلامت سایت' }).first()).toHaveAttribute('aria-current', 'true')
  expect(found).toEqual([])
  expect(errors).toEqual([])
})

test('the «بخش‌ها» key at the thumb spreads every section and opens one', async ({ page }) => {
  await signIn(page)
  await page.goto('/counter/today', { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: /بخش‌ها/ }).click()
  const sheet = page.getByRole('dialog', { name: 'بخش‌ها' })
  await expect(sheet).toBeVisible()
  await expect(sheet.getByRole('link', { name: 'امروز' })).toHaveAttribute('aria-current', 'page')
  await sheet.getByRole('link', { name: 'گرامافون' }).click()
  await expect(page).toHaveURL(/\/counter\/music$/)
  await expect(sheet).toBeHidden()
})

test.describe('on a laptop', () => {
  test.use({ viewport: { width: 1360, height: 900 } })
  test('the side panel lists every room and folds to its marks (remembered)', async ({ page }) => {
    await signIn(page)
    const rail = page.getByRole('navigation', { name: 'پشت پیشخوان' })
    await expect(rail.getByRole('link', { name: 'خانه' })).toHaveAttribute('aria-current', 'page')
    await expect(rail.getByRole('link', { name: 'کارکنان' })).toBeAttached()
    const fold = page.getByRole('button', { name: 'جمع کردن منو' })
    await fold.click()
    await expect(fold).toHaveAttribute('aria-pressed', 'true')
    await page.reload({ waitUntil: 'networkidle' })
    await expect(page.locator('[data-shell][data-slim]')).toHaveCount(1)
    await rail.getByRole('link', { name: 'امروز' }).click()
    await expect(page).toHaveURL(/\/counter\/today$/)
    await page.getByRole('button', { name: 'جمع کردن منو' }).click()
    await expect(page.locator('[data-shell][data-slim]')).toHaveCount(0)
  })
})

test('a category picks its cards’ dress in the menu room, and the guests’ menu wears it', async ({ page }) => {
  await signIn(page)
  await page.goto('/counter/menu', { waitUntil: 'networkidle' })
  const edit = page.getByRole('button', { name: /^ویرایش دسته «/ }).first()
  const name = (await edit.getAttribute('aria-label'))!.match(/«(.+)»/)![1]
  const dress = async (label: RegExp | string) => {
    await page.getByRole('button', { name: `ویرایش دسته «${name}»` }).click()
    const picker = page.getByRole('radiogroup', { name: 'پوسته کارت‌ها روی منو' })
    const was = (await picker.getByRole('radio', { checked: true }).innerText()).trim()
    await picker.getByRole('radio', { name: label }).click()
    await expect(picker.getByRole('radio', { name: label })).toHaveAttribute('aria-checked', 'true')
    if (process.env.E2E_SHOTS) (await picker.scrollIntoViewIfNeeded(), await page.screenshot({ path: `${process.env.E2E_SHOTS}/skins.png` }))
    await page.getByRole('button', { name: 'ذخیره', exact: true }).click()
    await expect(page.getByText(`دسته «${name}» ذخیره شد.`)).toBeVisible()
    return was
  }
  const was = await dress('گلی')
  try {
    await page.goto('/menu', { waitUntil: 'networkidle' })
    const section = page.locator('section', { has: page.getByRole('heading', { name, exact: true }) }).first()
    if (await section.count()) await expect(section.locator('article[data-skin="rose"]').first()).toBeAttached()
    else await expect(page.locator('article[data-skin="rose"]').first()).toBeAttached()
  } finally {
    await page.goto('/counter/menu', { waitUntil: 'networkidle' })
    await dress(was)
  }
})

test('tables: a new table gets a QR card, switches off and on, and is blocked only once its name is typed', async ({ page }) => {
  await signIn(page)
  await page.goto('/counter/tables', { waitUntil: 'networkidle' })
  const name = `میز آزمون ${Date.now().toString().slice(-5)}`
  await page.getByLabel('نام یا شماره میز تازه').fill(name)
  await page.getByRole('button', { name: 'ساختن میز' }).click()
  // the new table opens in hand (over the list on a phone), its card with its QR
  await expect(page.getByRole('heading', { level: 2, name })).toBeVisible()
  await expect(page.getByRole('figure', { name: `کارت ${name}` }).locator('svg path').first()).toBeAttached()

  const lever = page.getByRole('switch')
  await expect(lever).toHaveAttribute('aria-checked', 'true')
  await lever.click()
  await expect(lever).toHaveAttribute('aria-checked', 'false')
  await expect(page.getByText(`QR «${name}» خاموش شد`)).toBeVisible()
  await lever.click()
  await expect(lever).toHaveAttribute('aria-checked', 'true')

  await page.getByRole('button', { name: 'مسدود کردن…' }).click()
  const block = page.getByRole('button', { name: 'برای همیشه مسدود کن' })
  const typed = page.getByLabel(/برای تأیید، نام میز را بنویس/)
  await expect(block).toBeDisabled()
  await typed.fill('میز دیگر')
  await expect(block).toBeDisabled()
  await typed.fill(name)
  await block.click()
  await expect(page.getByText(`QR «${name}» برای همیشه مسدود شد.`)).toBeVisible()
  await expect(page.getByRole('switch')).toHaveCount(0) // a blocked card has no lever and no print

  await page.reload({ waitUntil: 'networkidle' })
  await page.getByRole('button', { name: /^مسدود/ }).click()
  await expect(page.getByRole('button', { name: new RegExp(name) })).toBeVisible()
})
