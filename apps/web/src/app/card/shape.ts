/**
 * Persian for the share-card renderer (Satori), which neither measures joined Arabic letters
 * correctly nor lays right-to-left text out reliably. So the card does both itself:
 *  1. each letter becomes its joined shape as a presentation-form character (what is measured is
 *     then what is drawn, and words get even gaps);
 *  2. a word is written in the order it is seen, left to right, and the words are placed right to
 *     left by the card's layout (row-reverse);
 *  3. anything left in the Arabic block (digits, «،», «؟») moves to private-use twins, so the
 *     renderer never re-orders it. The card's font (public/brand/share/lalezar.ttf) maps the
 *     isolated forms and those twins to the same glyphs.
 */

// letter: [isolated, final] (joins only the letter before it) or [isolated, final, initial, medial]
const FORMS: Record<string, number[]> = {
  'ء': [0xfe80], 'آ': [0xfe81, 0xfe82], 'أ': [0xfe83, 0xfe84], 'ؤ': [0xfe85, 0xfe86], 'إ': [0xfe87, 0xfe88],
  'ا': [0xfe8d, 0xfe8e], 'ة': [0xfe93, 0xfe94], 'د': [0xfea9, 0xfeaa], 'ذ': [0xfeab, 0xfeac], 'ر': [0xfead, 0xfeae],
  'ز': [0xfeaf, 0xfeb0], 'ژ': [0xfb8a, 0xfb8b], 'و': [0xfeed, 0xfeee], 'ى': [0xfeef, 0xfef0],
  'ئ': [0xfe89, 0xfe8a, 0xfe8b, 0xfe8c], 'ب': [0xfe8f, 0xfe90, 0xfe91, 0xfe92], 'پ': [0xfb56, 0xfb57, 0xfb58, 0xfb59],
  'ت': [0xfe95, 0xfe96, 0xfe97, 0xfe98], 'ث': [0xfe99, 0xfe9a, 0xfe9b, 0xfe9c], 'ج': [0xfe9d, 0xfe9e, 0xfe9f, 0xfea0],
  'چ': [0xfb7a, 0xfb7b, 0xfb7c, 0xfb7d], 'ح': [0xfea1, 0xfea2, 0xfea3, 0xfea4], 'خ': [0xfea5, 0xfea6, 0xfea7, 0xfea8],
  'س': [0xfeb1, 0xfeb2, 0xfeb3, 0xfeb4], 'ش': [0xfeb5, 0xfeb6, 0xfeb7, 0xfeb8], 'ص': [0xfeb9, 0xfeba, 0xfebb, 0xfebc],
  'ض': [0xfebd, 0xfebe, 0xfebf, 0xfec0], 'ط': [0xfec1, 0xfec2, 0xfec3, 0xfec4], 'ظ': [0xfec5, 0xfec6, 0xfec7, 0xfec8],
  'ع': [0xfec9, 0xfeca, 0xfecb, 0xfecc], 'غ': [0xfecd, 0xfece, 0xfecf, 0xfed0], 'ف': [0xfed1, 0xfed2, 0xfed3, 0xfed4],
  'ق': [0xfed5, 0xfed6, 0xfed7, 0xfed8], 'ک': [0xfb8e, 0xfb8f, 0xfb90, 0xfb91], 'ك': [0xfed9, 0xfeda, 0xfedb, 0xfedc],
  'گ': [0xfb92, 0xfb93, 0xfb94, 0xfb95], 'ل': [0xfedd, 0xfede, 0xfedf, 0xfee0], 'م': [0xfee1, 0xfee2, 0xfee3, 0xfee4],
  'ن': [0xfee5, 0xfee6, 0xfee7, 0xfee8], 'ه': [0xfee9, 0xfeea, 0xfeeb, 0xfeec], 'ی': [0xfbfc, 0xfbfd, 0xfbfe, 0xfbff],
  'ي': [0xfef1, 0xfef2, 0xfef3, 0xfef4],
}
// lam + alef: [isolated, final]
const LAM_ALEF: Record<string, [number, number]> = { 'ا': [0xfefb, 0xfefc], 'آ': [0xfef5, 0xfef6], 'أ': [0xfef7, 0xfef8], 'إ': [0xfef9, 0xfefa] }
// vowel marks and the zero-width non-joiner: they only steer the joining, which is done here
const SILENT = /[ً-ٰٟ‌]/

const dual = (c: string | undefined) => Boolean(c && FORMS[c]?.length === 4)
const joins = (c: string | undefined) => Boolean(c && FORMS[c] && FORMS[c]!.length > 1)

/** Letters in their joined shapes, still in reading order. */
export function shapeFa(text: string): string {
  const chars = [...text]
  const near = (i: number, step: 1 | -1) => {
    for (let j = i + step; j >= 0 && j < chars.length; j += step) {
      if (chars[j] === '‌') return undefined // the non-joiner breaks the join on purpose
      if (!SILENT.test(chars[j]!)) return { c: chars[j]!, at: j }
    }
    return undefined
  }
  let out = ''
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i]!
    if (SILENT.test(c)) continue
    const forms = FORMS[c]
    if (!forms) {
      out += c
      continue
    }
    const before = dual(near(i, -1)?.c)
    const next = near(i, 1)
    if (c === 'ل' && next && LAM_ALEF[next.c]) {
      out += String.fromCodePoint(LAM_ALEF[next.c]![before ? 1 : 0])
      i = next.at
      continue
    }
    const after = forms.length === 4 && joins(next?.c)
    out += String.fromCodePoint(before && after ? forms[3]! : after ? forms[2]! : before ? forms[1]! : forms[0]!)
  }
  return out
}

const MIRROR: Record<string, string> = { '(': ')', ')': '(', '[': ']', ']': '[', '«': '»', '»': '«', '<': '>', '>': '<' }
const twin = (s: string) => s.replace(/[؀-ۿ]/g, (ch) => String.fromCodePoint(0xe000 + ch.codePointAt(0)! - 0x600))

/** One word as it is seen, left to right: numbers and Latin keep their own order, brackets mirror. */
export function visualWord(word: string): string {
  const runs = shapeFa(word).match(/[0-9۰-۹A-Za-z]+(?:[.,٫٬/][0-9۰-۹]+)*|./gsu) ?? []
  return twin(
    runs
      .reverse()
      .map((r) => (r.length === 1 ? (MIRROR[r] ?? r) : r))
      .join(''),
  )
}
