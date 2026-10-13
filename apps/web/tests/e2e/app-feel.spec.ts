import { expect, test } from '@playwright/test'
import { isOn } from './helpers'

/**
 * Abi behaves like an app: a long press or a drag picks nothing up (no text selection, no
 * dragging pictures or links out, no long-press menu on touch), while form fields still type,
 * select and paste, and a journal article's words can be selected and copied.
 */
test('nothing is picked up by a long press or a drag; form fields still select', async ({ page }) => {
  await page.goto('/menu', { waitUntil: 'networkidle' })
  const check = () =>
    page.evaluate(() => {
      const html = getComputedStyle(document.documentElement).userSelect
      const img = document.querySelector('main img')!
      const drag = new DragEvent('dragstart', { bubbles: true, cancelable: true })
      img.dispatchEvent(drag)
      document.dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'touch', bubbles: true }))
      const menu = new MouseEvent('contextmenu', { bubbles: true, cancelable: true })
      img.dispatchEvent(menu)
      const field = document.querySelector('input')
      return { html, dragBlocked: drag.defaultPrevented, menuBlocked: menu.defaultPrevented, field: field ? getComputedStyle(field).userSelect : 'text' }
    })
  // the app's listeners are on once the page has hydrated
  await expect.poll(check).toEqual({ html: 'none', dragBlocked: true, menuBlocked: true, field: 'text' })
})

test("a journal article's words can be selected and copied; its pictures still can't", async ({ page }) => {
  test.skip(!(await isOn('/journal')), 'the journal is switched off in «موتورخانه»')
  await page.goto('/journal/espresso-ratios', { waitUntil: 'networkidle' })
  const body = page.locator('#article [data-selectable]').last()
  await expect(body).toHaveCSS('user-select', 'text')
  const check = () =>
    page.evaluate(() => {
      const words = document.querySelector('#article [data-selectable] p')!
      document.dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'touch', bubbles: true }))
      const onWords = new MouseEvent('contextmenu', { bubbles: true, cancelable: true })
      words.dispatchEvent(onWords)
      const img = document.querySelector('#article img')
      const onPicture = new MouseEvent('contextmenu', { bubbles: true, cancelable: true })
      img?.dispatchEvent(onPicture)
      return { words: onWords.defaultPrevented, picture: img ? onPicture.defaultPrevented : true }
    })
  await expect.poll(check).toEqual({ words: false, picture: true })
})
