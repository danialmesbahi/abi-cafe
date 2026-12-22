import { expect, test, type Page } from '@playwright/test'
import { KEEPER } from './helpers'

/**
 * A guest is never asked where they are, on any page, signed in to the counter or not; and the
 * staff space itself asks nothing until a key is pressed in «ورود و خروج».
 */
const GUEST_PAGES = ['/', '/menu', '/m/1', '/voices', '/voices/record', '/surveys', '/journal', '/about', '/privacy', '/games', '/me', '/no-such-page']

async function watchLocation(page: Page) {
  const asks: string[] = []
  await page.exposeFunction('locationAsked', (where: string) => void asks.push(where))
  await page.addInitScript(() => {
    const tell = () => void (window as unknown as { locationAsked: (w: string) => void }).locationAsked(location.pathname)
    Geolocation.prototype.getCurrentPosition = tell
    Geolocation.prototype.watchPosition = () => (tell(), 0)
    // a phone that has never answered: the state in which a page would be tempted to ask
    const query = Permissions.prototype.query
    Permissions.prototype.query = function (what) {
      return what.name === 'geolocation' ? Promise.resolve(Object.assign(new EventTarget(), { state: 'prompt' }) as PermissionStatus) : query.call(this, what)
    }
  })
  return asks
}

async function walk(page: Page, paths: string[]) {
  for (const path of paths) {
    const res = await page.goto(path)
    if (!path.startsWith('/counter')) expect(res!.headers()['permissions-policy'], path).toContain('geolocation=()')
    await page.waitForLoadState('load')
    await page.mouse.wheel(0, 1600)
    await page.waitForTimeout(700)
  }
}

test('no guest page asks for the location', async ({ page }) => {
  const asks = await watchLocation(page)
  await walk(page, GUEST_PAGES)
  expect(asks).toEqual([])
})

test('a signed-in colleague is not asked by the guest pages or by opening the counter', async ({ page }) => {
  test.skip(!KEEPER.id || !KEEPER.password, 'needs the test keeper')
  const asks = await watchLocation(page)
  await page.goto('/counter/login')
  await page.getByLabel('نام کاربری').fill(KEEPER.id)
  await page.getByLabel('رمز', { exact: true }).fill(KEEPER.password)
  await page.getByRole('button', { name: 'ورود', exact: true }).click()
  await expect(page).toHaveURL(/\/counter\/?$/)
  await walk(page, ['/counter', '/counter/attendance', '/counter/shifts', ...GUEST_PAGES, '/counter'])
  expect(asks).toEqual([])
})
