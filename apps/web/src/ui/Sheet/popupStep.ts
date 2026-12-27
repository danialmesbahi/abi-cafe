/**
 * A popup's own step in the history (the item card, the flavour map, the die), so the phone's Back
 * closes it. The step leaves the page's `#category` behind (goToCategory writes one): stepping back
 * onto a URL with a hash, Next.js scrolls to it, so closing a popup would carry the guest off to that
 * category (often breakfast) instead of leaving them where they were reading.
 */
export function pushPopupStep(state: Record<string, unknown>, url?: URL) {
  if (location.hash) history.replaceState(history.state, '', location.pathname + location.search)
  const to = url ?? new URL(location.href)
  to.hash = ''
  history.pushState({ ...history.state, ...state }, '', to)
}
