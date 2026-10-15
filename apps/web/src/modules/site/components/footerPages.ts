/**
 * Where a page ends under «زیر نهنگ»: the home page and the pages a guest reads (about,
 * privacy, the journal). Task pages (the menu and its tray, voices, surveys, the games, the
 * visitor card) end with their own work, not the footer; unknown paths (404) neither.
 * Paths as the browser shows them (Persian has no locale prefix).
 */
export const FOOTER_PAGES = ['/', '/about', '/privacy', '/journal'] as const

export const hasFooter = (path: string | null) =>
  !!path && FOOTER_PAGES.some((p) => (p === '/' ? path === '/' : path === p || path.startsWith(`${p}/`)))
