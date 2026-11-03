/**
 * Holds the page still under a sheet: a touch or a wheel on the sheet (or on the dimmed page
 * around it) never moves the page beneath. iOS Safari and an installed app ignore `overflow:
 * hidden` on the page for touches, so the body is pinned where it stood and put back on release.
 * Nested locks count; the last release restores the page's place.
 */
let held = 0
let y = 0

export function lockScroll() {
  if (held++ > 0) return
  y = window.scrollY
  const b = document.body.style
  document.documentElement.style.overflow = 'hidden'
  b.position = 'fixed'
  b.top = `-${y}px`
  b.insetInline = '0'
  b.width = '100%'
}

export function unlockScroll() {
  if (held === 0 || --held > 0) return
  const b = document.body.style
  document.documentElement.style.overflow = ''
  b.position = b.top = b.insetInline = b.width = ''
  window.scrollTo({ top: y, behavior: 'instant' })
}
