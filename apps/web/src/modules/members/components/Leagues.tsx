'use client'

import Image from 'next/image'
import { useId } from 'react'
import { clubOf, clubRules, rungLines, type ClubRules } from '../club'
import type { PerksByRank } from '../ranks'
import { fa } from './memberDates'
import h from './home.module.css'
import { Icon } from '@/ui/Icon'
import { Card } from '@/ui/Card'

/**
 * «پنج لیگ آبی»: three numbers first (what a صدف costs, the window, the stamp that keeps a league), then
 * the five leagues from موج to نهنگ, each with the line that opens it, the line that keeps it and what
 * it gives (the manager's own words; nothing where nothing is written). `at`: the guest's own
 * league, marked «اینجایی»; `held`: their صدف, so a league ahead says how many are left. The rules close it.
 */
export function Leagues({ rules, perks, missions, at, held }: { rules: ClubRules; perks: PerksByRank; missions: boolean; at?: number; held?: number }) {
  const rungs = clubOf(rules, perks)
  const id = useId()
  return (
    <div className={h.club}>
      <ul className={h.facts} aria-label="کارت آبی در سه خط">
        <li>
          <b className="num">{fa(rules.tomansPerPoint)}</b>
          <span>تومان خرید، یه صدف می‌گیری</span>
        </li>
        <li>
          <b className="num">{fa(rules.windowDays)} روز</b>
          <span>فقط صدف‌های این چند روز آخر حساب می‌شه</span>
        </li>
        <li>
          <b className="num">{fa(rules.absenceDays)} روز</b>
          <span>توی این مدت یه بار بیای، لیگت نمیفته</span>
        </li>
      </ul>
      <ol className={h.tide} aria-label="لیگ‌ها">
        {rungs.map((r) => {
          const l = rungLines(r, rules)
          const now = at === r.tier
          const ahead = at != null && r.tier > at
          const left = ahead && held != null && r.enter != null ? Math.max(0, r.enter - held) : null
          return (
            <Card as="li" tone="paper" key={r.tier} data-now={now || undefined} data-ahead={ahead || undefined} aria-current={now ? 'step' : undefined}>
              <span className={h.tideArt} data-tide-on="">
                <Image src={r.art} alt="" width={1800} height={1200} sizes="176px" />
                {ahead && (
                  <span className={h.lock}>
                    <Icon name="lock" size={14} stroke={1.9} />
                  </span>
                )}
              </span>
              <div className={h.tideBody}>
                <div className={h.tideTop}>
                  <b className={`display ${h.tideName}`}>لیگ {r.name}</b>
                  {now && <span className={h.here}>اینجایی</span>}
                  {left != null && <span className={h.left}>{left > 0 ? `${fa(left)} صدف مانده` : 'صدفش رسیده'}</span>}
                </div>
                <dl className={h.tideFacts}>
                  <div>
                    <dt>ورود</dt> <dd>{l.enter}</dd>
                  </div>
                  <div>
                    <dt>ماندن</dt> <dd>{l.keep}</dd>
                  </div>
                </dl>
                {(r.gift || r.perks.length > 0) && (
                  <ul className={h.tidePerks}>
                    {r.gift && <li data-gift="">{r.tier === 0 ? `هدیه خوش‌آمد: ${r.gift}` : `هدیه رسیدن: ${r.gift}`}</li>}
                    {r.perks.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
              </div>
            </Card>
          )
        })}
      </ol>
      <section className={h.rulesBox} aria-labelledby={id}>
        <header className={h.rulesHead}>
          <h3 id={id} className="display">
            قاعده‌ها
          </h3>
          <p>خیلی ساده، با عددهای خود کافه.</p>
        </header>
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
