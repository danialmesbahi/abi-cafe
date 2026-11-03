/**
 * How the item sheet's order steps (components/ItemSheet.tsx) read and draw a choice. The groups
 * are written by the staff in «قفسه انتخاب‌ها», so their names are free text: the question and the
 * little drawing on each option come from familiar words, and anything unfamiliar falls back to a
 * plain question and no drawing.
 */

/** «کدام لاین قهوه؟», «با کدام شیر؟»: the step's question, from its group's name. */
export function askOf(name: string): string {
  const n = name.trim()
  if (/قهوه|دانه/.test(n)) return `کدام ${n}؟`
  if (/شیر/.test(n)) return 'با کدام شیر؟'
  if (/سیروپ|شربت/.test(n)) return 'سیروپ بزنیم؟'
  if (n === 'نسخه') return 'کدام نسخه؟'
  if (/اندازه|سایز/.test(n)) return 'چه اندازه‌ای؟'
  return `${n} را انتخاب کن`
}

/** What an option shows above its name: the blend's share of arabica, the milk's colour, the
 *  syrup's colour (null: «بدون»). */
export type OptionLook = { kind: 'blend'; arabica: number } | { kind: 'milk'; color: string } | { kind: 'syrup'; color: string | null }

const latin = (s: string) => s.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))

const MILK: [RegExp, string][] = [
  [/بادام/, '#e8cfa4'],
  [/فندق/, '#d2ab7c'],
  [/جو|اوت/, '#eadbb8'],
  [/سویا/, '#efe2c4'],
  [/نارگیل/, '#f6efe2'],
  [/زیرو|کم.?چرب|بدون چربی/, '#fbf8f1'],
]
const SYRUP: [RegExp, string][] = [
  [/کارامل/, '#c98a3a'],
  [/فندق/, '#9a6331'],
  [/وانیل/, '#efd88f'],
  [/نارگیل/, '#f3ede0'],
  [/آیریش/, '#7d5127'],
  [/شکلات/, '#5b3220'],
  [/دارچین/, '#a65a2e'],
  [/عسل/, '#e0a43a'],
]

export function optionLook(group: string, label: string): OptionLook | null {
  if (/قهوه|دانه/.test(group) || /عربیکا|روبوستا/.test(label)) {
    const l = latin(label)
    const pair = l.match(/(\d+)\s*\/\s*(\d+)/)
    if (pair) return { kind: 'blend', arabica: Math.min(100, Number(pair[1])) }
    if (/عربیکا/.test(label)) return { kind: 'blend', arabica: /100/.test(l) || !/روبوستا/.test(label) ? 100 : 50 }
    if (/روبوستا/.test(label)) return { kind: 'blend', arabica: 0 }
    return null
  }
  if (/شیر/.test(group)) return { kind: 'milk', color: MILK.find(([r]) => r.test(label))?.[1] ?? '#f7f0e2' }
  if (/سیروپ|شربت/.test(group)) return { kind: 'syrup', color: /بدون/.test(label) ? null : (SYRUP.find(([r]) => r.test(label))?.[1] ?? '#c98a3a') }
  return null
}

/** A score out of ten, in a word. */
export const strengthWord = (n: number) => (n <= 0 ? 'خیلی ملایم' : n <= 3 ? 'ملایم' : n <= 6 ? 'متوسط' : n <= 8 ? 'قوی' : 'خیلی قوی')
export const sweetnessWord = (n: number) => (n <= 0 ? 'بی‌شیرینی' : n <= 3 ? 'کم‌شیرین' : n <= 6 ? 'متوسط' : n <= 8 ? 'شیرین' : 'خیلی شیرین')
