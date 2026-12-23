import { normalizeFa } from './persian'

/**
 * Slugs keep Persian letters (they are valid, readable IRIs and good for search in Iran)
 * but strip everything else that would need escaping or confuse routing.
 */
export function slugify(input: string): string {
  // the half-space becomes a dash: «نوشته‌ای» is «نوشته-ای», not the misspelt «نوشتهای»
  return normalizeFa(input.replace(/\u200c/g, '-'), { keepCase: false })
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80)
}
