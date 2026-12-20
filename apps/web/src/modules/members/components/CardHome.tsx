'use client'

import type { MemberCard } from '../card'
import { RANKS, type PathStep } from '../ranks'
import { Track } from './ProfileParts'
import { fa, onDay, relDay } from './memberDates'
import h from './home.module.css'
import { Icon } from '@/ui/Icon'
import { Button } from '@/ui/Button'
import { Notice } from '@/ui/Notice'

/** What the manager left as the placeholder reward says nothing to a guest: it isn't shown. */
const PLACEHOLDER_REWARD = 'جایزه'
const REASON: Record<string, string> = {
  order: 'خرید',
  correction: 'اصلاح صندوق',
  gift: 'هدیه آبی',
}

const Tick = ({ ok }: { ok: boolean }) => (
  <span className={h.tick} data-ok={ok || undefined} aria-hidden="true">
    <Icon name={ok ? 'check' : 'close'} size={14} stroke={ok ? 3.6 : 3.3} />
  </span>
)

/**
 * «صدف و لیگت چطور پایین می‌آیند»: the two ways the card's numbers go down, said with this card's own
 * facts. The big number is a window, so old صدف leave it; a league can only drop on the 1st, one
 * step, and only when both checks of that day fail. The rules don't change here, only the telling.
 */
export function Down({ card }: { card: MemberCard }) {
  const { down, standing: st } = card
  const w = fa(card.windowDays)
  const rank = RANKS[st.tier]!.name
  const c = down.check
  return (
    <section id="down" className={h.block} aria-labelledby="down-title" data-falls={c?.falls || undefined}>
      <h2 id="down-title" className={h.head} tabIndex={-1}>
        صدف و لیگت چطور پایین می‌آیند
      </h2>
      <div className={h.down}>
        <div className={h.downPart}>
          <h3 className={h.downHead}>صدف‌ها</h3>
          <p>
            عدد بزرگ بالا فقط صدف‌های {w} روز اخیر است. هر مهر {w} روز در آن می‌ماند و بعد خودش بیرون می‌رود؛ در دفتر کارت همیشه می‌ماند.
          </p>
          {down.fade && (
            <p className={h.downFact}>
              {onDay(down.fade.on)}، {fa(down.fade.points)} صدف از این عدد بیرون می‌رود.
              {st.total > st.held && ` تا حالا روی هم ${fa(st.total)} صدف گرفته‌ای.`}
            </p>
          )}
        </div>
        <div className={h.downPart}>
          <h3 className={h.downHead}>لیگ</h3>
          {st.seat != null ? (
            <p>میز نهنگ هر ماه از نو چیده می‌شود: اول ماه بعد دوباره {fa(card.seats)} کارت پرصدف‌تر سر آن می‌نشینند.</p>
          ) : !c ? (
            <p>موج اولین لیگ است و هیچ‌وقت پایین نمی‌آید.</p>
          ) : (
            <>
              <p>
                لیگ وسط ماه پایین نمی‌آید. فقط {onDay(c.on)} نگاه می‌کنیم و یکی از این دو کافی است تا در {rank} بمانی:
              </p>
              <ul className={h.checks}>
                <li data-ok={c.atClose >= c.line || undefined}>
                  <Tick ok={c.atClose >= c.line} />
                  <span className={h.taskText}>
                    <b>صدف‌های {w} روزت به خط {rank} برسد</b>
                    <small>
                      آخر ماه {fa(c.atClose)} صدف داری، خط {fa(c.line)} است
                    </small>
                  </span>
                </li>
                <li data-ok={c.seen || undefined}>
                  <Tick ok={c.seen} />
                  <span className={h.taskText}>
                    <b>در {fa(card.rules.absenceDays)} روز پیش از آن یک مهر بخوری</b>
                    <small>{c.last ? `آخرین مهرت ${relDay(c.last, card.today)}` : 'هنوز مهری نخورده‌ای'}</small>
                  </span>
                </li>
              </ul>
              <p className={h.downVerdict}>
                {c.falls
                  ? `اگر ${c.comeFrom === card.today ? '' : `از ${onDay(c.comeFrom)} `}تا ${onDay(c.comeBy)} یک مهر نخوری، ${onDay(c.on)} به ${RANKS[st.tier - 1]!.name} برمی‌گردی؛ فقط یک لیگ، و با صدف‌های تازه دوباره بالا می‌آیی.`
                  : `${rank} ${onDay(c.on)} سر جایش می‌ماند. اگر روزی هر دو نباشد، فقط یک لیگ پایین می‌آیی.`}
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

/** A gift waiting at the till: a paper note taped to the page. */
function Gifts({ card }: { card: MemberCard }) {
  if (!card.perks.waiting.length) return null
  return (
    <ul className={h.notes} aria-label="هدیه‌های منتظر تو">
      {card.perks.waiting.map((g) => (
        <li key={g.tier} className={h.note}>
          <small>{g.tier === 0 ? 'هدیه خوش‌آمد آماده است' : `هدیه رسیدن به ${g.rank} آماده است`}</small>
          <b>{g.gift}</b>
          <small className={h.noteHow}>سر صندوق کدت را نشان بده تا بدهیم.</small>
        </li>
      ))}
    </ul>
  )
}

const UNIT: Partial<Record<PathStep['kind'], string>> = {
  weeks: 'هفته',
  games: 'بازی',
}

/** The missions of the next league, when the manager asked for any: each with its own key. */
function Missions({ card, onSettings }: { card: MemberCard; onSettings: () => void }) {
  const { path } = card
  const tasks = path.steps.filter((x) => x.kind !== 'points' && !x.soon)
  if (path.to == null || !tasks.length) return null
  const to = RANKS[path.to]!.name
  return (
    <section className={h.block} aria-label={`کارهای لیگ ${to}`}>
      <h2 className={h.head}>کارهای لیگ {to}</h2>
      <p className={h.sub}>برای {to} صدف کافی نیست؛ این کارها را هم باید انجام بدهی.</p>
      <ul className={h.list}>
        {tasks.map((t) => (
          <li key={t.kind} className={h.task} data-done={t.done || undefined}>
            <span className={h.tick} aria-hidden="true">
              {t.done && (
                <Icon name="check" size={14} stroke={3.6} />
              )}
            </span>
            <span className={h.taskText}>
              <b>{t.label}</b>
              {t.done ? (
                <small>انجام شد</small>
              ) : (
                t.target > 1 && (
                  <small>
                    {fa(t.value)} از {fa(t.target)} {UNIT[t.kind] ?? ''}
                  </small>
                )
              )}
              {t.reward && t.reward !== PLACEHOLDER_REWARD && <small className={h.reward}>{t.reward}</small>}
              {!t.done && t.target > 1 && <Track value={t.value / t.target} />}
            </span>
            {!t.done && t.kind === 'voice' && (
              <Button href="/voices/record" variant="ghost" size="small">
                بگذار
              </Button>
            )}
            {!t.done && t.kind === 'games' && (
              <Button href="/games" variant="ghost" size="small">
                برو
              </Button>
            )}
            {!t.done && t.kind === 'profile' && (
              <Button variant="ghost" size="small" onClick={onSettings}>
                انتخاب
              </Button>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}

/** What this league gives while the card holds it, in the manager's own words. */
function Perks({ card, rank }: { card: MemberCard; rank: string }) {
  if (!card.perks.now.length) return null
  return (
    <section className={h.block} aria-label={`مزیت‌های لیگ ${rank}`}>
      <h2 className={h.head}>مزیت‌های لیگ {rank}</h2>
      <ul className={h.list}>
        {card.perks.now.map((p) => (
          <li key={p} className={h.perk}>
            {p}
          </li>
        ))}
      </ul>
    </section>
  )
}

/** A first card: how it works, in three lines. */
function HowTo({ card }: { card: MemberCard }) {
  return (
    <section className={h.block} aria-label="کارت آبی چطور کار می‌کند">
      <h2 className={h.head}>کارت آبی چطور کار می‌کند</h2>
      <ol className={h.how}>
        <li>هر بار خرید، کدت را به صندوق نشان بده.</li>
        <li>هر {fa(card.rules.tomansPerPoint)} تومان خرید، یک صدف روی کارتت می‌نشیند.</li>
        <li>با صدف‌ها از موج تا نهنگ بالا برو؛ هر لیگ مزیت و هدیه خودش را دارد.</li>
      </ol>
    </section>
  )
}

function LastStamp({ card }: { card: MemberCard }) {
  const l = card.ledger.lines[0]
  if (!l) return null
  return (
    <section className={h.block} aria-label="آخرین مهر">
      <h2 className={h.head}>آخرین مهر</h2>
      <div className={h.stamp}>
        <span className={h.taskText}>
          <b>{REASON[l.reason] ?? ''}</b>
          {l.note && <small>«{l.note}»</small>}
          <small>
            {relDay(l.day, card.today)}
            {l.amount ? ` • ${fa(l.amount)} تومان` : ''}
          </small>
        </span>
        <b className={h.stampPoints}>
          <span dir="ltr">
            {l.points > 0 ? '+' : ''}
            {fa(l.points)}
          </span>{' '}
          صدف
        </b>
      </div>
    </section>
  )
}

/**
 * Everything under the card, in the order a guest needs it: a drop to be told about, gifts waiting
 * at the till, how the card goes down (first when the league is about to drop), the next league's
 * missions, this league's perks, the last stamp, and one list of the way to the rest (the site's own settings last, apart from the card's).
 */
export function CardHome({ card, onDropRead, onLeagues, onBook, onSettings, onSite, onSignOut, leaving }: { card: MemberCard; onDropRead: (() => void) | null; onLeagues: () => void; onBook: () => void; onSettings: () => void; onSite: () => void; onSignOut: () => void; leaving: boolean }) {
  const rank = RANKS[card.standing.tier]!.name
  const fresh = !card.ledger.lines.length
  const falls = Boolean(card.down.check?.falls)
  return (
    <div className={h.body}>
      {onDropRead && (
        <Notice as="div" className={h.drop}>
          <p>این مدت کمتر دیدیمت و کارتت {rank} شد. هر وقت برگردی، از همین‌جا ادامه می‌دهیم.</p>
          <Button variant="ghost" onClick={onDropRead}>
            باشه
          </Button>
        </Notice>
      )}
      <Gifts card={card} />
      {falls && <Down card={card} />}
      {fresh && <HowTo card={card} />}
      <Missions card={card} onSettings={onSettings} />
      <Perks card={card} rank={rank} />
      <LastStamp card={card} />
      {!falls && !fresh && <Down card={card} />}
      <nav aria-label="بیشتر از کارت" className={h.nav}>
        <button type="button" onClick={onLeagues}>
          <span className={h.leaguesThumbs} aria-hidden="true">
            {RANKS.map((r, i) => (
              <i key={r.slug} data-at={i === card.standing.tier || undefined} data-past={i < card.standing.tier || undefined} />
            ))}
          </span>
          <span>پنج لیگ آبی</span>
          <small>خط هر لیگ، مزیت‌ها و قاعده‌ها</small>
          <span aria-hidden="true">‹</span>
        </button>
        <button type="button" onClick={onBook}>
          <Icon name="bullets" size={18} stroke={1.9} />
          <span>دفتر کارت</span>
          <small>مهرها، صداها و بازی‌ها</small>
          <span aria-hidden="true">‹</span>
        </button>
        <button type="button" onClick={onSettings}>
          <Icon name="person" size={18} stroke={1.9} />
          <span>تنظیمات کارت</span>
          <small>اسم و چهره، کد کارت، حساب</small>
          <span aria-hidden="true">‹</span>
        </button>
        <button type="button" onClick={onSite}>
          <Icon name="sun" size={18} stroke={1.9} />
          <span>تنظیمات سایت</span>
          <small>ظاهر روز و شب، روی همین گوشی</small>
          <span aria-hidden="true">‹</span>
        </button>
      </nav>
      <button type="button" className={h.signOut} disabled={leaving} onClick={onSignOut}>
        <Icon name="logout" size={18} stroke={1.9} />
        {leaving ? 'در حال خروج…' : 'خروج از حساب'}
      </button>
      {!card.perks.any && <p className={h.fine}>مزیت‌ها و هدیه‌های هر لیگ را کافه به‌زودی می‌نویسد.</p>}
    </div>
  )
}
