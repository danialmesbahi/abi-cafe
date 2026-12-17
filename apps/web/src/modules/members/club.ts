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
  return { enter: `ورود با ${n(rung.enter!)} صدف`, keep: rung.keep === rung.enter ? 'ماندن با همین خط' : `ماندن با ${n(rung.keep!)} صدف` }
}

export interface ClubRule {
  key: 'earn' | 'up' | 'keep' | 'down' | 'nahang'
  title: string
  line: string
}

/** The five rules of the club, each in one sentence with the manager's numbers in it. */
export function clubRules(rules: ClubRules, missions: boolean): ClubRule[] {
  const n = formatNumber
  const w = `${n(rules.windowDays)} روز اخیر`
  const same = rules.keepPercent >= 100
  return [
    { key: 'earn', title: 'صدف گرفتن', line: `هر ${n(rules.tomansPerPoint)} تومان خرید یک صدف است. سر صندوق کدت را نشان بده؛ تا ${n(rules.dailyStamps)} مهر در روز.` },
    { key: 'up', title: 'بالا رفتن', line: `لیگ با صدف‌های ${w} سنجیده می‌شود. همان روزی که به خط لیگ بعد برسی، بالا می‌روی${missions ? '، اگر کارهای آن لیگ را هم انجام داده باشی' : ''}.` },
    {
      key: 'keep',
      title: 'ماندن',
      line: same
        ? `تا وقتی صدف‌های ${w} از خط لیگت کمتر نشده، یا در ${n(rules.absenceDays)} روز گذشته آمده‌ای، لیگت می‌ماند.`
        : `برای ماندن کافی است صدف‌های ${w} به ${n(rules.keepPercent)} درصد خط ورود لیگت برسد، یا در ${n(rules.absenceDays)} روز گذشته آمده باشی.`,
    },
    { key: 'down', title: 'افتادن', line: `اول هر ماه، کارتی که ${n(rules.absenceDays)} روز نیامده و صدفش زیر خط ماندن است، یک لیگ پایین می‌رود؛ هیچ‌وقت بیشتر از یک لیگ در ماه. موج هیچ‌وقت نمی‌افتد.` },
    { key: 'nahang', title: 'میز نهنگ', line: `اول هر ماه، ${n(rules.nahangSeats)} کارت پرصدف ماه تمام‌شده که از خط عمق (${n(rules.omghAt)} صدف) گذشته‌اند، سر میز نهنگ می‌نشینند. میز هر ماه از نو چیده می‌شود.` },
  ]
}

/** The points one bill of `amount` tomans earns, and how many such bills open each lined league. */
export function billPlan(amount: number, rules: ClubRules): { points: number; visits: { tier: number; times: number }[] } {
  const points = Math.max(0, Math.floor(amount / rules.tomansPerPoint))
  const visits = [1, 2, 3].map((tier) => ({ tier, times: points > 0 ? Math.ceil(lineOf(rules, tier) / points) : 0 }))
  return { points, visits }
}
