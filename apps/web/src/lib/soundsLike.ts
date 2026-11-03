import { searchKey } from './persian'

/**
 * Forgiving search for the counter: «لته»، «لاته»، "latte"، "laate" and "late" all find the same
 * drink. Persian and Latin are both turned into one consonant skeleton (vowels, ی/و/ا and
 * doubled letters dropped; «ch»، «sh»، «kh»، «gh/q» kept as one sound), so a name typed in
 * Persian, English or Finglish meets the name on the menu. Client-safe, no dependencies.
 */

const FA: Record<string, string> = {
  ب: 'b', پ: 'p', ت: 't', ث: 's', ج: 'j', چ: 'Ç', ح: 'h', خ: 'X', د: 'd', ذ: 'z', ر: 'r', ز: 'z', ژ: 'Ž', س: 's', ش: 'Ş', ص: 's', ض: 'z', ط: 't', ظ: 'z',
  غ: 'G', ف: 'f', ق: 'G', ک: 'k', ك: 'k', گ: 'g', ل: 'l', م: 'm', ن: 'n', ه: 'h', ة: 'h',
}
const FA_VOWEL = /[اآأإٱءئؤعیيىوۀ]/

function faWord(w: string): string {
  let out = ''
  for (let i = 0; i < w.length; i++) {
    const c = w[i]!
    if (FA_VOWEL.test(c)) continue
    // a final «ه» is the vowel of «لته»، «قهوه»
    if (c === 'ه' && i === w.length - 1 && i > 0) continue
    out += FA[c] ?? (/[a-z0-9]/.test(c) ? latinWord(c) : '')
  }
  return out
}

function latinWord(w: string): string {
  const s = w
    .replace(/cch/g, 'k')
    .replace(/cc(?=[ie])/g, 'Ç')
    .replace(/ch/g, 'Ç')
    .replace(/sh/g, 'Ş')
    .replace(/kh/g, 'X')
    .replace(/gh|q/g, 'G')
    .replace(/zh/g, 'Ž')
    .replace(/ph/g, 'f')
    .replace(/th/g, 't')
    .replace(/ck/g, 'k')
    .replace(/c(?=[ie])/g, 's')
    .replace(/c/g, 'k')
    .replace(/x/g, 'ks')
    .replace(/[aeiouyvw']/g, '')
  return s
}

/** The skeleton of each word of a name («آیس‌لته» → ["s", "lt"]). */
export function skeletons(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[‌‍\-_/(),.،]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => (/[؀-ۿ]/.test(w) ? faWord(w) : latinWord(w)))
    .map((s) => s.replace(/(.)\1+/g, '$1'))
    .filter(Boolean)
}

export interface Haystack {
  /** the plain words (Persian and Latin), folded */
  plain: string
  /** the sound of each word, in order */
  sounds: string[]
}

export const haystack = (...names: (string | null | undefined)[]): Haystack => {
  const text = names.filter(Boolean).join(' ')
  return { plain: searchKey(text.replace(/[‌]/g, ' ')) + ' ' + searchKey(text), sounds: skeletons(text) }
}

/**
 * 2: the words themselves match; 1: it sounds the same; 0: no. Each word of the query must be
 * found (in order does not matter), so «شیر بادام» and "badam" both find «شیر بادام».
 */
export function matchScore(h: Haystack, query: string): 0 | 1 | 2 {
  const q = searchKey(query)
  if (!q) return 0
  if (q.split(' ').every((w) => h.plain.includes(w))) return 2
  const want = skeletons(query)
  if (!want.length) return 0
  const all = h.sounds.join('')
  // one sound alone («chai» → چ) must be the whole word, or every «ch…» would answer
  const ok = want.every((w) => h.sounds.some((s) => (w.length === 1 ? s === w : s.startsWith(w))) || (w.length >= 3 && all.includes(w)))
  return ok ? 1 : 0
}
