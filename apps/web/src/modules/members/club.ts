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

/** One rung's two lines, as the table says them. */
export function rungLines(rung: ClubRung, rules: ClubRules): { enter: string; keep: string } {
  const n = formatNumber
  if (rung.tier === 0) return { enter: 'شروع هر کارت', keep: 'هیچ‌وقت نمی‌افتد' }
  if (rung.tier === NAHANG) return { enter: `${n(rules.nahangSeats)} صندلی برای پرصدف‌ترین‌ها`, keep: 'اول هر ماه از نو چیده می‌شود' }
  const seen = `یا یک مهر در ${n(rules.absenceDays)} روز`
  return { enter: `ورود با ${n(rung.enter!)} صدف`, keep: rung.keep === rung.enter ? `ماندن: همین خط، ${seen}` : `ماندن: ${n(rung.keep!)} صدف، ${seen}` }
}

export interface ClubRule {
  key: 'earn' | 'up' | 'keep' | 'down' | 'nahang'
  title: string
  line: string
}

/** The five rules of the club, each in one short sentence with the manager's numbers in it. */
export function clubRules(rules: ClubRules, missions: boolean): ClubRule[] {
  const n = formatNumber
  const w = `${n(rules.windowDays)} روز اخیر`
  const same = rules.keepPercent >= 100
  const line = same ? 'خط لیگت' : `${n(rules.keepPercent)} درصد خط ورود لیگت`
  return [
    { key: 'earn', title: 'صدف', line: `هر ${n(rules.tomansPerPoint)} تومان خرید، یک صدف. کدت را سر صندوق نشان بده؛ روزی تا ${n(rules.dailyStamps)} مهر.` },
    { key: 'up', title: 'بالا رفتن', line: `لیگت با صدف‌های ${w} حساب می‌شود؛ هر صدف ${n(rules.windowDays)} روز بعد از مهرش از این حساب بیرون می‌رود. به خط لیگ بعد که برسی${missions ? ' و کارهایش را کرده باشی' : ''}، همان روز بالا می‌روی.` },
    { key: 'keep', title: 'ماندن', line: `لیگ وسط ماه پایین نمی‌آید. اول هر ماه یکی از این دو کافی است تا بمانی: صدف‌های ${w} به ${line} برسد، یا در ${n(rules.absenceDays)} روز پیش از آن یک مهر خورده باشی.` },
    { key: 'down', title: 'پایین آمدن', line: `اگر اول ماه هیچ‌کدام نباشد (صدف زیر ${line} و ${n(rules.absenceDays)} روز بی‌مهر)، فقط یک لیگ پایین می‌آیی و با صدف‌های تازه دوباره بالا می‌روی. موج هیچ‌وقت نمی‌افتد.` },
    { key: 'nahang', title: 'نهنگ', line: `نهنگ خط ندارد: اول هر ماه، ${n(rules.nahangSeats)} کارتی که تا آخر ماه قبل پرصدف‌ترین بوده‌اند (دست‌کم ${n(rules.omghAt)} صدف) سر میز نهنگ می‌نشینند.` },
  ]
}
