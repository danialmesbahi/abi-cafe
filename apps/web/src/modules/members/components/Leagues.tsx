'use client'

import Image from 'next/image'
import { useId, useState } from 'react'
import { toFaDigits, toLatinDigits } from '@/lib/persian'
import { billPlan, clubOf, clubRules, rungLines, type ClubRules } from '../club'
import { RANKS, type PerksByRank } from '../ranks'
import { fa } from './memberDates'
import s from './profile.module.css'

/** Sample bills for the reckoner: amounts only, never prices of anything on the menu. */
const BILLS = [100_000, 250_000, 500_000, 1_000_000]

/**
 * «لیگ‌های کارت آبی», laid out like a harbour's tide table: one row per league with the line that
 * opens it and the line that keeps it, what it gives (the manager's own words), then the rules of
 * going up, staying and dropping, and a small reckoner of one bill. `at`: the guest's own league,
 * marked «اینجایی»; absent on the sign-in page.
 */
export function Leagues({ rules, perks, missions, at }: { rules: ClubRules; perks: PerksByRank; missions: boolean; at?: number }) {
  const rungs = clubOf(rules, perks)
  return (
    <div className={s.club}>
      <ol className={s.tideTable}>
        {rungs.map((r) => {
          const l = rungLines(r, rules)
          const now = at === r.tier
          return (
            <li key={r.tier} data-now={now || undefined} data-past={at != null && r.tier < at ? '' : undefined} aria-current={now ? 'step' : undefined}>
              <span className={s.tideArt} data-tide-on="">
                <Image src={r.art} alt="" width={1200} height={800} sizes="96px" />
              </span>
              <div className={s.tideBody}>
                <b>
                  لیگ {r.name}
                  {now && <span className={s.nowTag}>اینجایی</span>}
                </b>
                <span className={s.tideLines}>
                  <span>{l.enter}</span>
                  <span>{l.keep}</span>
                </span>
                {(r.gift || r.perks.length > 0) && (
                  <ul className={s.tidePerks}>
                    {r.gift && <li>{r.tier === 0 ? `هدیه خوش‌آمد: ${r.gift}` : `هدیه رسیدن: ${r.gift}`}</li>}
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
      <p className={s.meta}>صدف‌ها همیشه صدف‌های {fa(rules.windowDays)} روز اخیرند؛ صدف‌های قدیمی‌تر در تاریخچه می‌مانند ولی در لیگ حساب نمی‌شوند.</p>
      <dl className={s.clubRules}>
        {clubRules(rules, missions).map((r) => (
          <div key={r.key}>
            <dt>{r.title}</dt>
            <dd>{r.line}</dd>
          </div>
        ))}
      </dl>
      <Reckoner rules={rules} />
    </div>
  )
}

/** One bill, in صدف, and how many such bills open each league. */
function Reckoner({ rules }: { rules: ClubRules }) {
  const id = useId()
  const [raw, setRaw] = useState(String(BILLS[2]))
  const amount = Number(toLatinDigits(raw).replace(/[^\d]/g, '')) || 0
  const plan = billPlan(amount, rules)
  return (
    <section className={s.reckoner} aria-labelledby={`${id}-h`}>
      <h3 id={`${id}-h`} className={s.perkHead}>
        با یک خرید چند صدف می‌گیری؟
      </h3>
      <div className="field">
        <label htmlFor={`${id}-amount`}>مبلغ یک خرید (تومان)</label>
        <div className="searchfield">
          <input id={`${id}-amount`} inputMode="numeric" dir="ltr" maxLength={14} value={amount ? fa(amount) : ''} onChange={(e) => setRaw(e.target.value)} aria-describedby={`${id}-out`} />
        </div>
      </div>
      <div className={s.billKeys} role="group" aria-label="مبلغ‌های نمونه">
        {BILLS.map((b) => (
          <button key={b} type="button" className={s.drink} aria-pressed={amount === b} onClick={() => setRaw(String(b))}>
            {fa(b)}
          </button>
        ))}
      </div>
      <p id={`${id}-out`} className={s.reckonSum} aria-live="polite">
        {plan.points > 0 ? (
          <>
            <b>{fa(plan.points)}</b> صدف
          </>
        ) : (
          `کمتر از ${fa(rules.tomansPerPoint)} تومان صدفی ندارد.`
        )}
      </p>
      {plan.points > 0 && (
        <ul className={s.reckonVisits}>
          {plan.visits.map((v) => (
            <li key={v.tier}>
              تا لیگ {RANKS[v.tier]!.name}: حدود {toFaDigits(v.times)} خرید این‌قدری در {fa(rules.windowDays)} روز
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
