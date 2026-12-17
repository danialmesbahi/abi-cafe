import { expect, test, type APIRequestContext } from '@playwright/test'
import { adminApi } from './helpers'

const card = (slug: string) => `article[data-slug="${slug}"] button[aria-haspopup="dialog"]`

test.describe('QR → menu', () => {
  test('QR short link renders the menu immediately and cleans the URL', async ({ page }) => {
    const res = await page.goto('/m/t9')
    expect(res?.status()).toBe(200) // rendered directly: no redirect hop
    await expect(page.getByRole('heading', { level: 1, name: 'منوی آبی' })).toBeVisible()
    await expect(page).toHaveURL(/\/menu$/)
    // The very first category and its items are already in the HTML.
    await expect(page.getByRole('heading', { level: 2 }).first()).toBeVisible()
    await expect(page.getByRole('navigation', { name: 'دسته‌های منو' })).toBeVisible()
  })

  test('coaster rail jumps to a section and marks it current', async ({ page }) => {
    await page.goto('/menu')
    const rail = page.getByRole('navigation', { name: 'دسته‌های منو' })
    // with the kitchen's meals on, the café's categories open under «کافه»
    const cafe = page.getByRole('group', { name: 'وعده‌ها' }).getByRole('button', { name: /کافه/ })
    if (await cafe.count()) await cafe.click()
    const tea = rail.getByRole('link', { name: /^چای\s/ })
    await tea.click()
    await expect(tea).toHaveAttribute('aria-current', 'true')
    await expect(page.locator('#cat-tea')).toBeInViewport({ ratio: 0.1 })
  })

  test('item card: open, deep link, back closes, focus returns', async ({ page }) => {
    await page.goto('/menu')
    const open = page.locator(card('latte'))
    await open.click()
    const dialog = page.getByRole('dialog', { name: 'لته کلاسیک' })
    await expect(dialog).toBeVisible()
    await expect(page).toHaveURL(/\?item=latte/)
    await page.goBack()
    await expect(dialog).toBeHidden()
    await expect(open).toBeFocused()

    await page.goto('/menu?item=karak')
    await expect(page.getByRole('dialog', { name: 'چای کرک' })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toBeHidden()
  })

  test('closing a popup leaves the page where it was, even after a jump to a category (#tea)', async ({ page }) => {
    await page.goto('/menu#tea')
    const open = page.locator(card('latte'))
    await open.scrollIntoViewIfNeeded()
    const y = await page.evaluate(() => scrollY)
    for (const close of ['Escape', 'back'] as const) {
      await open.click()
      await expect(page.getByRole('dialog', { name: 'لته کلاسیک' })).toBeVisible()
      if (close === 'back') await page.goBack()
      else await page.keyboard.press('Escape')
      await expect(page.getByRole('dialog')).toBeHidden()
      // stepping back onto «#tea» once carried the page off to the tea
      await page.waitForTimeout(800)
      expect(Math.abs((await page.evaluate(() => scrollY)) - y)).toBeLessThan(4)
    }
  })

  test('Persian-aware search finds items across spelling variants and handles no results', async ({ page }) => {
    await page.goto('/menu')
    await expect(page.getByText(/بخیر/).first()).toBeVisible() // the greeting is set once the page is interactive
    // beside the meals on a phone the search is a key that opens the field in the meals' place
    const key = page.getByRole('button', { name: 'باز کردن جستجو' })
    if (await key.isVisible()) await key.click()
    const box = page.getByRole('searchbox', { name: 'جستجو در منو' })
    const results = page.getByRole('region', { name: 'نتیجه جستجو' })
    await box.fill('لته') // matches لته, آیس لته
    await expect(results.locator(card('latte'))).toBeVisible()
    await expect(results.locator(card('iced-latte'))).toBeVisible()
    await box.fill('چاي') // Arabic yeh must still match «چای»
    await expect(results.locator(card('black-tea'))).toBeVisible()
    await box.fill('همبرگر')
    await expect(page.getByText('در منو نیست')).toBeVisible()
  })

  test('the table follows the hour: navy at night, and the hour’s own greeting', async ({ page }) => {
    await page.goto('/menu?hour=night')
    await expect(page.getByText('شب بخیر')).toBeVisible()
    await expect(page.locator('header[data-part="night"]')).toBeVisible()
    await page.goto('/menu?hour=evening')
    await expect(page.getByText('عصر بخیر')).toBeVisible()
  })

  test('a seasonal drink sits in its own quiet line and opens', async ({ page }) => {
    await page.goto('/menu')
    const line = page.getByRole('region', { name: 'فقط این فصل' })
    test.skip((await line.count()) === 0, 'no seasonal item today')
    await line.getByRole('button').first().click()
    await expect(page.getByRole('dialog')).toBeVisible()
  })

  test('the die shows its pick on a card, and the card opens the item', async ({ page }) => {
    await page.goto('/menu')
    await expect(page.getByText(/بخیر/).first()).toBeVisible() // interactive before the die is thrown
    await page.getByRole('button', { name: 'انتخاب با تاس' }).first().click()
    const card = page.getByRole('dialog', { name: /^تاس:/ })
    await expect(card).toBeVisible()
    await card.getByRole('button', { name: 'ببینمش' }).click()
    await expect(page).toHaveURL(/\?item=/)
  })

  test('the die throws again with something new, and the phone’s back closes only its card', async ({ page }) => {
    await page.goto('/menu')
    await expect(page.getByText(/بخیر/).first()).toBeVisible()
    await page.getByRole('button', { name: 'انتخاب با تاس' }).first().click()
    const card = page.getByRole('dialog', { name: /^تاس:/ })
    const again = card.getByRole('button', { name: 'یه تاس دیگه' }).last()
    await expect(again).toBeEnabled() // the dice have stopped
    const first = await card.getAttribute('aria-label')
    await again.click()
    await expect(again).toBeEnabled()
    expect(await card.getAttribute('aria-label')).not.toBe(first)
    await page.goBack()
    await expect(card).toBeHidden()
    await expect(page).toHaveURL(/\/menu$/)
  })
})

test.describe('this hour', () => {
  test('the hour’s drinks are the menu’s own cards: + puts one on the tray, the card opens it', async ({ page }) => {
    await page.goto('/menu?hour=noon')
    const shelf = page.locator('section[aria-labelledby="picks-title"]')
    await expect(shelf.getByRole('heading', { level: 2, name: 'پیشنهاد این ساعت' })).toBeVisible()
    await expect(shelf).toContainText('تا ساعت ۴ عصر')
    const picks = shelf.locator('article[data-pick]')
    await expect(picks.first()).toBeVisible()

    // a drink with versions asks first, in a small card risen from its + key
    const plain = picks.filter({ has: page.getByRole('button', { name: /^افزودن .* به سینی$/ }) })
    const card = (await plain.count()) ? plain.first() : picks.first()
    const slug = (await card.getAttribute('data-pick'))!
    await card.locator('[data-key]').click()
    const pop = page.getByRole('dialog', { name: /^انتخاب‌های / })
    if (await pop.isVisible()) await pop.getByRole('button', { name: /روی سینی/ }).click()
    await expect(page.getByRole('status')).toContainText('روی سینی رفت')
    // a shelf card keeps its + (no − count +, too narrow beside the price), the count worn on it
    await expect(shelf.locator(`article[data-pick="${slug}"]`).getByRole('group')).toHaveCount(0)
    await expect(shelf.locator(`article[data-pick="${slug}"] [data-key]`)).toContainText('۱')

    await shelf.locator(`article[data-pick="${slug}"] button[aria-haspopup="dialog"]`).click()
    await expect(page).toHaveURL(new RegExp(`item=${slug}`))
    await expect(page.getByRole('dialog').first()).toBeVisible()
  })
})

test.describe('the tray', () => {
  test('add from a card and from an item card, change quantity, show the barista, survives reload', async ({ page }) => {
    await page.goto('/menu')
    // on a phone the tray is a key on the dock, there but asleep while empty; on a desktop a bar that hides
    const tray = page.locator('#abi-tray button')
    await expect(tray).toBeDisabled()
    // the VAT is told up top, on the slip under the menu card, where every guest sees it first
    const taxSlip = page.locator('header [data-tax-note]')
    if (await taxSlip.count()) await expect(taxSlip).toBeInViewport()

    // the category's own cards (the hour's shelf may hold the same drinks: those are data-pick)
    const cards = page.locator('article[data-slug]')
    await cards.getByRole('button', { name: 'افزودن هات چاکلت به سینی' }).click()
    await expect(page.getByRole('status')).toContainText('هات چاکلت روی سینی رفت')
    await expect(tray).toBeVisible()
    await expect(tray).toBeEnabled()

    // A drink with choices asks first, in a small card risen from its + key.
    await cards.getByRole('button', { name: 'انتخاب‌های اسپرسو' }).click()
    const pop = page.getByRole('dialog', { name: 'انتخاب‌های اسپرسو' })
    await expect(pop).toBeVisible()
    await expect(pop.getByRole('button', { name: '۱۰۰ عربیکا' })).toHaveAttribute('aria-pressed', 'true')
    await pop.getByRole('button', { name: '۳۰/۷۰ روبوستا، دبل' }).click()
    await expect(pop.getByRole('button', { name: '۳۰/۷۰ روبوستا، دبل' })).toHaveAttribute('aria-pressed', 'true')
    await pop.getByRole('button', { name: /روی سینی/ }).click()
    await expect(pop).toBeHidden()
    await expect(page.getByRole('status')).toContainText('اسپرسو (۳۰/۷۰ روبوستا، دبل) روی سینی رفت')

    await page.reload()
    await tray.click()
    const dlg = page.getByRole('dialog', { name: 'سینی' })
    await expect(dlg.getByText('هات چاکلت')).toBeVisible()
    await expect(dlg.getByText('۳۰/۷۰ روبوستا، دبل')).toBeVisible()
    await dlg.getByRole('group', { name: 'تعداد هات چاکلت' }).getByRole('button', { name: 'یکی بیشتر' }).click()
    await expect(dlg.getByRole('group', { name: 'تعداد هات چاکلت' })).toContainText('۲')
    // the bill: what was picked, the counter's VAT on it, what to pay (demo prices only)
    const bill = dlg.locator('dl')
    if (await bill.count()) {
      await expect(bill).toContainText('جمع سفارش')
      await expect(bill).toContainText(/مالیات بر ارزش افزوده [۰-۹]+٪/)
      await expect(bill).toContainText('جمع کل')
    }

    await dlg.getByRole('button', { name: 'نشان دادن به باریستا' }).click()
    await expect(dlg.getByText('سلام! لطفاً این‌ها را برای ما آماده کنید:')).toBeVisible()
    await dlg.getByRole('button', { name: 'بازگشت به سینی' }).click()
    await dlg.getByRole('button', { name: 'خالی کردن سینی' }).click()
    await expect(dlg).toBeHidden()
    await expect(tray).toBeDisabled()
  })

  test('«۱۰۰ عربیکا» costs the item’s own price, beside its name and in the tray’s total', async ({ page }) => {
    await page.goto('/menu')
    const cards = page.locator('article[data-slug]')
    // the espresso's arabica has no price of its own: it is the item's own («مثل پایه» in «قیمت‌ها»)
    await cards.getByRole('button', { name: 'انتخاب‌های اسپرسو' }).click()
    const pop = page.getByRole('dialog', { name: 'انتخاب‌های اسپرسو' })
    await expect(pop.getByRole('button', { name: '۱۰۰ عربیکا' })).toHaveAttribute('aria-pressed', 'true')
    const price = (await pop.locator('[class*="total"]').textContent())?.replace('تومان', '').trim()
    test.skip(!price, 'prices are hidden on this site')
    await pop.getByRole('button', { name: /روی سینی/ }).click()
    await expect(page.getByRole('status')).toContainText('اسپرسو (۱۰۰ عربیکا) روی سینی رفت')

    // after a reload the tray checks itself against the menu again: the price must survive that
    await page.reload()
    await page.locator('#abi-tray button').click()
    const dlg = page.getByRole('dialog', { name: 'سینی' })
    const line = dlg.locator('li', { hasText: '۱۰۰ عربیکا' })
    await expect(line).toContainText(price!)
    await expect(dlg).toContainText(price!)
    await dlg.getByRole('button', { name: 'خالی کردن سینی' }).click()
  })
})

test.describe('the item sheet', () => {
  // Which drinks offer the «سیروپ» shelf is the manager's choice (the seed gives none), so the
  // test puts it on the iced latte itself and takes it off again afterwards.
  let api: APIRequestContext
  let restore: (() => Promise<unknown>) | null = null
  test.beforeAll(async () => {
    api = await adminApi()
    const syrup = (await (await api.get(`/api/menu-choices?where[name][equals]=${encodeURIComponent('سیروپ')}&depth=0&limit=1`)).json()).docs[0]
    const item = (await (await api.get('/api/menu-items?where[slug][equals]=iced-latte&depth=0&limit=1')).json()).docs[0]
    expect(syrup && item, 'the seeded syrup shelf and iced latte').toBeTruthy()
    const had: number[] = item.choices ?? []
    if (!had.includes(syrup.id)) {
      expect((await api.patch(`/api/menu-items/${item.id}`, { data: { choices: [...had, syrup.id] } })).ok()).toBeTruthy()
      restore = () => api.patch(`/api/menu-items/${item.id}`, { data: { choices: had } })
    }
  })
  test.afterAll(async () => {
    await restore?.()
    await api.dispose()
  })

  test('lists every choice, picks nothing for the guest, and adds nothing until all are picked', async ({ page }) => {
    const sheet = page.getByRole('dialog', { name: 'آیس لته' })
    const choices = sheet.getByRole('region', { name: 'انتخاب‌هایت' })
    // the menu page is refreshed in the background after the change: read it until it shows the shelf
    await expect(async () => {
      await page.goto('/menu?item=iced-latte')
      await expect(sheet).toBeVisible()
      await expect(choices.getByRole('radiogroup')).toHaveCount(2, { timeout: 1000 })
    }).toPass({ timeout: 20_000 })
    // nothing is chosen for the guest
    await expect(choices.getByRole('radio', { checked: true })).toHaveCount(0)

    // the key at the thumb always says what it does; beside it, how many are left; pressing it says what is missing and adds nothing
    await expect(sheet.getByRole('status')).toContainText('۲ انتخاب مانده')
    await sheet.getByRole('button', { name: /به سینی اضافه کن/ }).click()
    await expect(sheet.getByRole('status')).toContainText('اول نسخه را انتخاب کن')
    await expect(page.locator('#abi-tray button')).toBeDisabled()

    // picking moves nothing: every group stays in view as it was
    await choices.getByRole('radio', { name: /۳۰\/۷۰ روبوستا/ }).click()
    await choices.getByRole('radio', { name: /بدون سیروپ/ }).click()
    await expect(choices.getByRole('radio', { checked: true })).toHaveCount(2)
    await expect(sheet.getByText('۳۰/۷۰ روبوستا • بدون سیروپ')).toBeVisible()

    await sheet.getByRole('button', { name: /به سینی اضافه کن/ }).click()
    await expect(sheet).toBeHidden()
    await expect(page.getByRole('status').filter({ hasText: 'روی سینی رفت' })).toContainText('آیس لته')
  })
})
test.describe('flavour map (ask the barista)', () => {
  test('a page of its own: a drink, its three answers, three drinks at a time, back to a question, open a drink, the phone\'s back closes it', async ({ page }) => {
    await page.goto('/menu')
    await page.evaluate(() => sessionStorage.removeItem('abi:barista'))
    // a phone keeps the key on the dock at the thumb, a desktop in its side menu: the one in view
    await page.getByRole('button', { name: /چی سفارش بدم|چی بنوشم/ }).filter({ visible: true }).first().click()
    const map = page.getByRole('dialog', { name: 'از نهنگ آبی بپرس' })
    await expect(map).toBeVisible()
    // first what you'd like: a drink or one of the kitchen's meals
    await expect(map.getByRole('img', { name: 'سؤال ۱ از ۴' })).toBeVisible()
    await expect(map.getByRole('button', { name: /^صبحانه/ })).toBeVisible()
    await map.getByRole('button', { name: /^نوشیدنی/ }).click()

    await map.getByRole('button', { name: /^گرم/ }).click()
    await expect(map.getByRole('img', { name: 'سؤال ۳ از ۴' })).toBeVisible()
    // back a question, the answer kept, then on
    await map.getByRole('button', { name: 'سؤال قبل' }).click()
    await expect(map.getByRole('img', { name: 'سؤال ۲ از ۴' })).toBeVisible()
    await map.getByRole('button', { name: /^گرم/ }).click()
    await map.getByRole('button', { name: /بیدارم کن/ }).click()
    await expect(map.getByRole('img', { name: 'سؤال ۴ از ۴' })).toBeVisible()
    await expect(map.getByText(/قوی، حتماً/)).toBeVisible()
    await map.getByRole('button', { name: /^تلخ/ }).click()

    const deck = map.getByRole('list', { name: 'پیشنهادهای نهنگ آبی' })
    await expect(deck.locator('article').first()).toHaveAttribute('data-slug', /^(espresso|americano)$/)
    await expect(deck.getByRole('listitem')).toHaveCount(3)
    // only drinks: a cake has a sweetness too, but it is not a drink
    await expect(deck).not.toContainText(/کیک|کوکی/)
    // the three stand on his counter, and their drawings really load
    const onCounter = map.getByRole('list', { name: 'روی پیشخوان' }).getByRole('button', { name: /^دیدن «(اسپرسو|آمریکانو)»$/ }).first()
    await expect(onCounter).toBeVisible()
    await expect.poll(async () => onCounter.locator('img').evaluate((i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth > 0)).toBe(true)
    await map.getByRole('button', { name: /سه تای دیگه/ }).click()
    await expect(map.getByText('اینم سه تای دیگه.')).toBeVisible()
    await expect(map.getByRole('button', { name: /سه تای دیگه|از سه تای اول/ })).toContainText('۲ از ۳')

    // an answer stays as a chip that takes you back to its question, the others kept
    await map.getByRole('button', { name: 'عوض کردن «گرم»' }).click()
    await expect(map.getByRole('img', { name: 'سؤال ۲ از ۴' })).toBeVisible()
    await map.getByRole('button', { name: /^خنک/ }).click()
    await expect(deck.locator('article').first()).toHaveAttribute('data-slug', 'iced-americano')

    // a drink opens over it, and back comes back to it; the phone's back then closes it, the menu kept
    await map.getByRole('button', { name: 'دیدن «آیس آمریکانو»' }).click()
    await expect(page.getByRole('dialog', { name: 'آیس آمریکانو' })).toBeVisible()
    // the drink is a step of its own in history only once it is in the address (WebKit can paint first)
    await expect(page).toHaveURL(/[?&]item=iced-americano/)
    await page.goBack()
    await expect(map).toBeVisible()
    await page.goBack()
    await expect(map).toBeHidden()
    await expect(page).toHaveURL(/\/menu/)
  })

  test('a meal: meat or not and how hungry, then the meal\'s own items', async ({ page }) => {
    await page.goto('/menu')
    await page.evaluate(() => sessionStorage.removeItem('abi:barista'))
    await page.getByRole('button', { name: /چی سفارش بدم/ }).filter({ visible: true }).first().click()
    const map = page.getByRole('dialog', { name: 'از نهنگ آبی بپرس' })
    await map.getByRole('button', { name: /^شام/ }).click()
    await expect(map.getByRole('img', { name: 'سؤال ۲ از ۳' })).toBeVisible()
    await expect(map.getByText(/شام، عالیه/)).toBeVisible()
    await map.getByRole('button', { name: /^با گوشت/ }).click()
    await map.getByRole('button', { name: /حسابی سیرم کن/ }).click()

    const deck = map.getByRole('list', { name: 'پیشنهادهای نهنگ آبی' })
    // the dinner's fullest plate with meat first, and never a drink or a breakfast
    await expect(deck.locator('article').first()).toHaveAttribute('data-slug', 'chicken-steak')
    await expect(deck).not.toContainText(/املت|لته|دیپ|سیب‌زمینی سرخ‌کرده/)
    // a changed «what» starts its own questions afresh
    await map.getByRole('button', { name: 'عوض کردن «شام»' }).click()
    await map.getByRole('button', { name: /^صبحانه/ }).click()
    await expect(map.getByRole('img', { name: 'سؤال ۲ از ۳' })).toBeVisible()
    await map.getByRole('button', { name: /^گیاهی/ }).click()
    await map.getByRole('button', { name: /یه چیز سبک/ }).click()
    // the lightest breakfasts (one with its drawing goes before one still waiting for it)
    await expect(deck.locator('article').first()).toHaveAttribute('data-slug', /^(fried-eggs|lentil-soup|bean-stew)$/)
    await expect(deck).not.toContainText(/ژامبون|سوسیس/)
  })
})

test.describe('the keys at the thumb', () => {
  // the back-to-top key, the dock (the barista, the tray, the die) and the mini player's corner
  // share one line: on every phone from 320px to 430px, with a full tray, none touches another
  for (const width of [320, 375, 390, 430]) {
    test(`never overlap at ${width}px`, async ({ page, isMobile }) => {
      test.skip(!isMobile, 'the dock is a phone’s')
      await page.setViewportSize({ width, height: 844 })
      await page.goto('/menu')
      await page.locator('article[data-slug]').getByRole('button', { name: 'افزودن هات چاکلت به سینی' }).click()
      await expect(page.locator('#abi-tray button')).toBeEnabled()
      await page.evaluate(() => scrollTo(0, innerHeight * 2.5))
      const top = page.getByRole('button', { name: 'برگشت به بالای صفحه' })
      await expect(top).toBeVisible()
      await expect(top).toHaveCSS('transform', 'none') // risen all the way (it grows in as it shows)
      const keys = page.locator('[role="toolbar"][aria-label="ابزار منو"] > button, #abi-tray > button')
      const rows = await keys.evaluateAll((els) => els.map((el) => el.getBoundingClientRect()).map((r) => [r.left, r.right, r.width, r.height]))
      const t = (await top.boundingBox())!
      // right to left: the back-to-top key on the right, the mini player's corner its mirror on the left
      const miniRight = width - t.x
      for (const [left, right, w, h] of rows) {
        expect(left).toBeGreaterThan(miniRight)
        expect(right).toBeLessThan(t.x)
        if (Math.abs(w - h) < 1) expect(w).toBeCloseTo(t.width, 0) // round keys keep the corner keys' size
      }
    })
  }
})
