'use client'

import Image from 'next/image'
import { useId } from 'react'
import { clubOf, clubRules, rungLines, type ClubRules } from '../club'
import type { PerksByRank } from '../ranks'
import { fa } from './memberDates'
import h from './home.module.css'

/**
 * «پنج لیگ آبی»: the rules first, each in one short sentence with the manager's numbers, then the
 * five leagues from موج to نهنگ, each with the line that opens it, the line that keeps it and what
 * it gives (the manager's own words; nothing where nothing is written). `at`: the guest's own
 * league, marked «اینجایی»; `held`: their صدف, so a league ahead says how many are left.
 */
export function Leagues({ rules, perks, missions, at, held }: { rules: ClubRules; perks: PerksByRank; missions: boolean; at?: number; held?: number }) {
  const rungs = clubOf(rules, perks)
  const id = useId()
  return (
    <div className={h.club}>
      <p className={h.gist}>
        هر {fa(rules.tomansPerPoint)} تومان خرید یک صدف است و لیگت با صدف‌های {fa(rules.windowDays)} روز اخیر حساب می‌شود. لیگ فقط اول ماه پایین می‌آید، آن هم وقتی صدفت زیر خط لیگ باشد و {fa(rules.absenceDays)} روز مهر نخورده باشی.
      </p>
      <ol className={h.tide} aria-label="لیگ‌ها">
        {rungs.map((r) => {
          const l = rungLines(r, rules)
          const now = at === r.tier
          const ahead = at != null && r.tier > at
          const left = ahead && held != null && r.enter != null ? Math.max(0, r.enter - held) : null
          return (
            <li key={r.tier} data-now={now || undefined} data-ahead={ahead || undefined} aria-current={now ? 'step' : undefined}>
              <span className={h.tideArt} data-tide-on="">
                <Image src={r.art} alt="" width={1200} height={800} sizes="88px" />
              </span>
              <div className={h.tideBody}>
                <b className={h.tideName}>
                  لیگ {r.name}
                  {now && <span className={h.here}>اینجایی</span>}
                  {left != null && <span className={h.left}>{left > 0 ? `${fa(left)} صدف مانده` : 'صدفش رسیده'}</span>}
                </b>
                <small>
                  {l.enter} • {l.keep}
                </small>
                {(r.gift || r.perks.length > 0) && (
                  <ul className={h.tidePerks}>
                    {r.gift && <li data-gift="">{r.tier === 0 ? `هدیه خوش‌آمد: ${r.gift}` : `هدیه رسیدن: ${r.gift}`}</li>}
                    {r.perks.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          )
        })}
      </ol>
      <section className={h.rulesBox} aria-labelledby={id}>
        <h3 id={id} className={h.head}>
          قاعده‌ها
        </h3>
        <dl className={h.rules}>
          {clubRules(rules, missions).map((r) => (
            <div key={r.key}>
              <dt>{r.title}</dt>
              <dd>{r.line}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  )
}
