/**
 * Where a page ends under «زیر نهنگ»: the home page and the pages a guest reads (about,
 * privacy, the journal). Task pages (the menu and its tray, voices, surveys, the games, the
 * visitor card) end with their own work, not the footer; unknown paths (404) neither.
 * A static page is prerendered under its locale (/fa/about, the proxy's rewrite), so that prefix is dropped.
 */
import { locales } from '@/i18n/config'

export const FOOTER_PAGES = ['/', '/about', '/privacy', '/journal'] as const

const unlocalized = (path: string) => {
  const first = path.split('/')[1] ?? ''
  return (locales as readonly string[]).includes(first) ? path.slice(first.length + 1) || '/' : path
}

export const hasFooter = (raw: string | null) => {
  if (!raw) return false
  const path = unlocalized(raw)
  return FOOTER_PAGES.some((p) => (p === '/' ? path === '/' : path === p || path.startsWith(`${p}/`)))
}
