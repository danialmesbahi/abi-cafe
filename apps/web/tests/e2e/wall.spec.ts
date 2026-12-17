import { expect, test } from '@playwright/test'

/**
 * «دیوار را روشن کن»: with a mouse, press and hold leans in (the round glass); on a touch screen
 * the finger only moves the light, and the glass is never shown.
 */
test('the wall: a finger moves the light only, a held mouse leans in', async ({ page }) => {
  await page.goto('/')
  // by its own data attribute: a production build minifies CSS module class names
  const wall = page.locator('[data-spotlight-wall]').first()
  await wall.scrollIntoViewIfNeeded()
  const hold = (pointerType: 'touch' | 'mouse') =>
    wall.evaluate(async (el, type) => {
      const r = el.getBoundingClientRect()
      const at = { clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, pointerType: type, bubbles: true, isPrimary: true, button: 0 }
      el.dispatchEvent(new PointerEvent('pointerdown', at))
      await new Promise((ok) => setTimeout(ok, 450))
      const leaning = 'loupe' in (el as HTMLElement).dataset
      el.dispatchEvent(new PointerEvent('pointerup', at))
      return { leaning, moved: (el as HTMLElement).dataset.touched === '1' }
    }, pointerType)

  expect(await hold('touch')).toEqual({ leaning: false, moved: true })
  expect(await hold('mouse')).toEqual({ leaning: true, moved: true })
})
