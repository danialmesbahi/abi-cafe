import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { expect, test, type Page, type TestInfo } from '@playwright/test'
import { adminApi, KEEPER } from './helpers'

/**
 * «گرامافون» behind the counter: a sound file dropped in brings its own name, artist and cover;
 * the record opens in its own page, is renamed and saved, steps along the crate, goes off and on
 * the site at once, and is taken away again. Runs on a phone (iphone) and a desk (desktop).
 */
test.describe.configure({ mode: 'serial' })

async function signIn(page: Page) {
  await page.goto('/counter/login', { waitUntil: 'networkidle' })
  await page.getByLabel('نام کاربری').fill(KEEPER.id)
  await page.getByLabel('رمز', { exact: true }).fill(KEEPER.password)
  await page.getByRole('button', { name: 'ورود' }).click()
  await expect(page).not.toHaveURL(/\/counter\/login$/, { timeout: 20_000 })
  await page.waitForLoadState('networkidle')
}

/** A short silent mp3 that says, in an ID3v2.3 tag, who it is and what its cover looks like. */
function taggedMp3(title: string, artist: string): Buffer {
  const text = (id: string, s: string) => {
    const body = Buffer.concat([Buffer.from([1, 0xff, 0xfe]), Buffer.from(s, 'utf16le')])
    const head = Buffer.alloc(10)
    head.write(id, 0, 'latin1')
    head.writeUInt32BE(body.length, 4)
    return Buffer.concat([head, body])
  }
  const png = readFileSync(fileURLToPath(new URL('../../../../design/generated/favicon-180.png', import.meta.url)))
  const apicBody = Buffer.concat([Buffer.from([0]), Buffer.from('image/png\0', 'latin1'), Buffer.from([3, 0]), png])
  const apic = Buffer.alloc(10)
  apic.write('APIC', 0, 'latin1')
  apic.writeUInt32BE(apicBody.length, 4)
  const frames = Buffer.concat([text('TIT2', title), text('TPE1', artist), apic, apicBody])
  const tag = Buffer.alloc(10)
  tag.write('ID3', 0, 'latin1')
  tag[3] = 3
  const n = frames.length
  tag[6] = (n >> 21) & 127
  tag[7] = (n >> 14) & 127
  tag[8] = (n >> 7) & 127
  tag[9] = n & 127
  // MPEG-1 layer III, 128 kb/s, 44.1 kHz: 417-byte frames of silence, about two seconds
  const frame = Buffer.alloc(417)
  frame.writeUInt32BE(0xfffb9064, 0)
  return Buffer.concat([tag, frames, ...Array.from({ length: 76 }, () => frame)])
}

/** where a run's pictures go: SHOTS=<dir> keeps them outside test-results */
const shot = (info: TestInfo, name: string) => (process.env.SHOTS ? `${process.env.SHOTS}/${info.project.name}-${name}.png` : info.outputPath(`${name}.png`))

const stamp = Date.now().toString(36).slice(-4)
const TITLE = `آزمون گرامافون ${stamp}`

test('a dropped file brings its own words and cover; the record is edited, moved and taken away', async ({ page }, info) => {
  const errors: string[] = []
  // WebKit reports the router's own page fetches (`?_rsc=`) that a reload cuts short as
  // «… due to access control checks»; they are not the room's errors
  const cutShort = (m: string) => /\?_rsc=\S* due to access control checks\.$/.test(m)
  page.on('pageerror', (e) => cutShort(e.message) || errors.push(e.message))
  await signIn(page)
  await page.goto('/counter/music', { waitUntil: 'networkidle' })
  const list = page.getByRole('list', { name: 'صفحه‌های گرامافون' })
  const before = await list.locator('[data-row]').count()

  // the file goes in through the room's own key (shown at the thumb on a phone, in the side on a desk);
  // its name, artist and cover come from its tag
  await expect(page.getByRole('button', { name: 'افزودن آهنگ' }).filter({ visible: true })).toHaveCount(1)
  await page.locator('input[type=file][multiple]').setInputFiles({ name: 'track_07_final.mp3', mimeType: 'audio/mpeg', buffer: taggedMp3(TITLE, 'گروه آزمون') })
  const row = list.locator('[data-row]').filter({ hasText: TITLE })
  await expect(row).toBeVisible({ timeout: 30_000 })
  await expect(row).toContainText('گروه آزمون')
  await expect(row.locator('img')).toBeVisible()
  await expect(list.locator('[data-row]')).toHaveCount(before + 1)
  await page.screenshot({ path: shot(info, 'list'), animations: 'disabled' })
  if (process.env.SHOTS && info.project.name === 'iphone') {
    // the smallest and the largest phone, for a look
    const was = page.viewportSize()!
    for (const [w, h] of [[375, 667], [430, 932]] as const) {
      await page.setViewportSize({ width: w, height: h })
      await page.screenshot({ path: shot(info, `list-${w}`), animations: 'disabled' })
    }
    await page.setViewportSize(was)
  }

  // off the site and back, at once
  const lever = row.getByRole('switch')
  await lever.click()
  await expect(lever).toHaveAttribute('aria-checked', 'false')
  await expect(row).toContainText('خاموش')
  await lever.click()
  await expect(lever).toHaveAttribute('aria-checked', 'true')

  // the grip moves it one place up from the keyboard
  if (before > 0) {
    await row.getByRole('button', { name: /^جابه‌جا کردن/ }).press('ArrowUp')
    await expect(row.getByRole('button', { name: /^جابه‌جا کردن/ })).toHaveAccessibleName(new RegExp(`جای ${(before).toLocaleString('fa-IR')} از`))
  }

  // and by hand: the grip is dragged one row up
  if (before > 1) {
    const grip = row.getByRole('button', { name: /^جابه‌جا کردن/ })
    await grip.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
    const box = (await grip.boundingBox())!
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
    await page.mouse.down()
    // to just above the middle of the row before it
    const above = (await list.locator('[data-row]').nth(before - 2).boundingBox())!
    const goal = above.y + above.height / 2 - 6
    for (let k = 1; k <= 8; k++) await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2 + ((goal - box.y - box.height / 2) * k) / 8)
    await page.mouse.up()
    await expect(grip).toHaveAccessibleName(new RegExp(`جای ${(before - 1).toLocaleString('fa-IR')} از`))
  }

  // its page: rename, save, and the list says the new name
  await row.getByRole('button', { name: new RegExp(`^${TITLE}`) }).click()
  const page2 = page.getByRole('article', { name: new RegExp(`^صفحه «${TITLE}`) })
  await expect(page2).toBeVisible()
  await expect(page2.locator('img').first()).toBeVisible() // the cover read from the file
  await page.screenshot({ path: shot(info, 'page'), animations: 'disabled' })
  const renamed = `${TITLE} تازه`
  await page2.getByLabel('نام آهنگ').fill(renamed)
  await page2.getByRole('button', { name: 'ذخیره', exact: true }).click()
  await expect(page2.getByText('همه‌چیز ذخیره شده است.')).toBeVisible()

  // taken away for good
  await page2.getByRole('button', { name: 'پاک کردن این صفحه' }).click()
  await page2.getByRole('button', { name: 'بله، پاک شود' }).click()
  await expect(page2).toBeHidden()
  await expect(list.locator('[data-row]').filter({ hasText: renamed })).toHaveCount(0)
  await page.reload({ waitUntil: 'networkidle' })
  await expect(list.locator('[data-row]').filter({ hasText: TITLE })).toHaveCount(0)
  expect(errors).toEqual([])
})

test.afterAll(async () => {
  // the cover the test sent up stays in the library otherwise
  try {
    const api = await adminApi()
    const res = await api.get(`/api/media?where[alt][like]=${encodeURIComponent(`جلد ${TITLE}`)}&limit=5&depth=0`)
    for (const m of (await res.json()).docs ?? []) await api.delete(`/api/media/${m.id}`)
    const t = await api.get(`/api/tracks?where[title][like]=${encodeURIComponent(TITLE)}&limit=5&depth=0`)
    for (const d of (await t.json()).docs ?? []) await api.delete(`/api/tracks/${d.id}`)
  } catch {
    /* nothing to tidy */
  }
})
