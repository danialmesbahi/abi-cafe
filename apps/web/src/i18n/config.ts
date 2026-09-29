/**
 * Locale registry. Persian is the default and is served without a URL prefix
 * (/menu). Adding a language = add it here + a dictionary + Payload locale; routes
 * then become available as /en/menu with no layout changes (everything uses
 * logical CSS properties and `dir` from this table).
 */
export const locales = ['fa'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'fa'

export const localeMeta: Record<Locale, { dir: 'rtl' | 'ltr'; bcp47: string; ogLocale: string; label: string }> = {
  fa: { dir: 'rtl', bcp47: 'fa-IR', ogLocale: 'fa_IR', label: 'فارسی' },
}

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v)

/** Build an internal href for a locale (default locale has no prefix). */
export const href = (locale: Locale, path: string) =>
  locale === defaultLocale ? path : `/${locale}${path === '/' ? '' : path}`
