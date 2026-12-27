import { formatNumber } from '@/lib/persian'
import { NAHANG, RANKS, keepLineOf, lineOf, type CardRules, type PerksByRank } from './ranks'

/**
 * «باشگاه کارت آبی» in plain words: every league with the line that opens it and the line that
 * keeps it, and the rules of going up, staying and dropping, all read from «قواعد کارت آبی». Pure
 * and client-safe, so the guest's page, the sign-in page and the manager's rules sheet say the
 * same thing from the same numbers.
 */
export interface ClubRung {
  tier: number
  name: string
  art: string
  /** the points in the window that open it; null for موج (every card starts there) and نهنگ (seats) */
  enter: number | null
  /** the points in the window that keep it; null where no line keeps it */
  keep: number | null
  gift: string
  perks: string[]
}

export type ClubRules = Pick<CardRules, 'tomansPerPoint' | 'dailyStamps' | 'windowDays' | 'maddAt' | 'toofanAt' | 'omghAt' | 'nahangSeats' | 'absenceDays' | 'keepPercent'>

export function clubOf(rules: ClubRules, perks: PerksByRank): ClubRung[] {
  return RANKS.map((r, tier) => {
    const lined = tier > 0 && tier < NAHANG
    return { tier, name: r.name, art: r.art, enter: lined ? lineOf(rules, tier) : null, keep: lined ? keepLineOf(rules, tier) : null, gift: perks[tier]?.gift ?? '', perks: perks[tier]?.perks ?? [] }
  })
}

/** One rung's two facts, as the table shows them under «ورود» and «ماندن». */
export function rungLines(rung: ClubRung, rules: ClubRules): { enter: string; keep: string } {
  const n = formatNumber
  if (rung.tier === 0) return { enter: 'شروع هر کارت', keep: 'همیشه؛ موج نمی‌افتد' }
  if (rung.tier === NAHANG) return { enter: `${n(rules.nahangSeats)} کارت پرصدف ماه`, keep: 'اول هر ماه از نو' }
  return { enter: `${n(rung.enter!)} صدف`, keep: rung.keep === rung.enter ? 'همین خط' : `${n(rung.keep!)} صدف` }
}

export interface ClubRule {
  key: 'earn' | 'up' | 'keep' | 'down' | 'nahang'
  title: string
  line: string
}

/** The five rules of the club, each a guest's own question answered in plain spoken Persian (Danial, 2026-12-22), with the manager's numbers in it. */
export function clubRules(rules: ClubRules, missions: boolean): ClubRule[] {
  const n = formatNumber
  const same = rules.keepPercent >= 100
  const line = same ? 'خط لیگت' : `${n(rules.keepPercent)} درصد خط ورود لیگت`
  return [
    { key: 'earn', title: 'صدف چطور جمع می‌شه؟', line: `با هر ${n(rules.tomansPerPoint)} تومان خرید یه صدف می‌گیری. فقط کافیه سر صندوق کدت رو نشون بدی؛ روزی تا ${n(rules.dailyStamps)} بار.` },
    { key: 'up', title: 'چطور برم لیگ بالاتر؟', line: `فقط صدف‌های ${n(rules.windowDays)} روز آخرت حساب می‌شه و صدف‌های قدیمی‌تر کم‌کم از حساب بیرون می‌رن. همین که به خط لیگ بعدی برسی${missions ? ' و کارهای اون لیگ رو هم انجام داده باشی' : ''}، همون روز می‌ری بالا.` },
    { key: 'keep', title: 'لیگم می‌مونه؟', line: `وسط ماه هیچ‌وقت لیگت پایین نمیاد. اول هر ماه یه نگاه می‌کنیم: اگه صدف‌های ${n(rules.windowDays)} روز آخرت به ${line} برسه، یا توی ${n(rules.absenceDays)} روز قبلش حتی یه بار اومده باشی و مهر خورده باشی، سر جات می‌مونی.` },
    { key: 'down', title: 'کی میفتم پایین؟', line: `فقط وقتی که هم صدفت زیر ${line} باشه و هم ${n(rules.absenceDays)} روز اصلاً نیومده باشی. اون موقع هم فقط یه لیگ میای پایین و با چندتا خرید دوباره برمی‌گردی. موج هیچ‌وقت نمیفته.` },
    { key: 'nahang', title: 'نهنگ چیه؟', line: `نهنگ خط نداره: اول هر ماه، ${n(rules.nahangSeats)} نفری که ماه قبل از همه پرصدف‌تر بودن (دست‌کم ${n(rules.omghAt)} صدف) سر میز نهنگ می‌شینن.` },
  ]
}
