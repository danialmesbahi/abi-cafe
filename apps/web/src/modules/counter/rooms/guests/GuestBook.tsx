import Link from 'next/link'
import { faMoney, faNum, toFaDigits } from '@/lib/persian'
import { relDay } from '@/modules/members/components/memberDates'
import { MARKS, PAGE_SIZE, SORTS, STATES, STATE_BY_KEY, writeQuery, type BookQuery, type Found, type GuestRow } from '@/modules/members/crm'
import { RANKS, memberNoLabel } from '@/modules/members/ranks'
import { Button } from '@/ui/Button'
import { Card } from '@/ui/Card'
import { ChipLink, ChipRow } from '@/ui/Chip'
import { Empty } from '@/ui/Empty'
import { Face } from '@/ui/Face'
import { Icon } from '@/ui/Icon'
import { Pager } from '@/ui/Pager'
import { Rhythm } from '@/ui/Rhythm'
import { BookFilters } from './BookFilters'
import { StateMark, TagWords } from './marks'
import styles from './guests.module.css'

const ROOM = '/counter/guests'

/**
 * «دفتر مهمان‌ها»: every guest with a card, one line each. The filters live in the address, so a
 * view («کم‌پیداها، بیشترین خرید») can be kept, sent to a colleague and come back to. The states
 * are the café's own words for how a guest stands with it, and «ضرب آمدن» shows it: a bar a week.
 */
export function GuestBook({ found, query, rows, faces, tags, today, empty }: { found: Found; query: BookQuery; rows: GuestRow[]; faces: Record<number, string>; tags: { tag: string; count: number }[]; today: string; empty: boolean }) {
  const here = writeQuery(query, { page: query.page })
  const narrowed = Boolean(query.q || query.state || query.tag || query.mark || query.league !== null)
  if (empty)
    return (
      <Empty surface="staff" title="هنوز مهمانی کارت نساخته">
        هر مهمانی که در سایت کارت آبی بسازد، همین‌جا یک خط می‌گیرد.
      </Empty>
    )
  return (
    <section className={styles.book} aria-label="فهرست مهمان‌ها">
      <BookFilters query={query} tags={tags} leagues={RANKS.map((r) => ({ k: r.slug, label: r.name }))} sorts={SORTS.map((s) => ({ k: s.key, label: s.label }))} marks={MARKS.map((m) => ({ k: m.key, label: m.label }))} />

      <ChipRow label="وضع مهمان" className={styles.states}>
        <ChipLink surface="staff" on={!query.state} href={ROOM + writeQuery(query, { state: null })} scroll={false}>
          همه <span className={styles.n}>{faNum(found.counts.all)}</span>
        </ChipLink>
        {STATES.filter((s) => found.counts[s.key] > 0 || query.state === s.key).map((s) => (
          <ChipLink key={s.key} surface="staff" on={query.state === s.key} href={ROOM + writeQuery(query, { state: s.key })} scroll={false}>
            <StateMark state={s.key} bare /> <span className={styles.n}>{faNum(found.counts[s.key])}</span>
          </ChipLink>
        ))}
      </ChipRow>
      {query.state && <p className={styles.stateHint}>{STATE_BY_KEY[query.state].hint}</p>}

      {rows.length ? (
        <Card className={styles.sheet}>
          <table className={styles.table}>
            <caption className="sr-only">
              {faNum(found.rows.length)} مهمان، مرتب بر اساس {SORTS.find((s) => s.key === query.sort)!.label}
            </caption>
            <thead>
              <tr>
                <th scope="col">مهمان</th>
                <th scope="col">وضع</th>
                <th scope="col">لیگ</th>
                <th scope="col">ضرب آمدن در ۱۲ هفته</th>
                <th scope="col">آخرین بار</th>
                <th scope="col" className={styles.num}>
                  بارها
                </th>
                <th scope="col" className={styles.num}>
                  خرید (تومان)
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} data-state={r.state}>
                  <th scope="row" className={styles.who}>
                    <Face name={r.name} photo={faces[r.id]} size={44} className={styles.face} />
                    <div className={styles.whoText}>
                      <Link href={`${ROOM}/${r.id}${here ? `?from=${encodeURIComponent(here)}` : ''}`} prefetch={false} className={styles.name}>
                        {r.name}
                      </Link>
                      <span className={styles.sub}>
                        {r.no != null && <>عضو {toFaDigits(memberNoLabel(r.no))}</>}
                        {r.last4 && <> • <span dir="ltr">••• {toFaDigits(r.last4)}</span></>}
                      </span>
                      {(r.gift || r.line || r.tags.length > 0) && (
                        <div className={styles.marks}>
                          {r.gift && (
                            <span className={styles.gift}>
                              <Icon name="star" size={12} filled /> هدیه منتظر
                            </span>
                          )}
                          <TagWords tags={r.tags} most={2} />
                          {r.line && <span className={styles.line}>{r.line}</span>}
                        </div>
                      )}
                    </div>
                  </th>
                  <td className={styles.state}>
                    <StateMark state={r.state} />
                  </td>
                  <td className={styles.league}>
                    {RANKS[r.tier]!.name}
                    <small>{faNum(r.held)} صدف</small>
                  </td>
                  <td className={styles.beat}>
                    <Rhythm weeks={r.weeks} />
                  </td>
                  <td className={styles.last}>{r.last ? relDay(r.last, today) : 'هنوز نیامده'}</td>
                  <td className={`${styles.num} ${styles.visits}`}>
                    {faNum(r.visits)}
                    <span className={styles.unit}> بار</span>
                  </td>
                  <td className={`${styles.num} ${styles.spend}`}>
                    {r.spend ? faMoney(r.spend) : '—'}
                    {r.spend > 0 && <span className={styles.unit}> تومان</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      ) : (
        <Empty
          surface="staff"
          title="مهمانی با این نشانی پیدا نشد"
          actions={
            narrowed && (
              <Button surface="staff" tile variant="quiet" href={ROOM + writeQuery(query, { q: '', state: null, tag: null, mark: null, league: null })}>
                همه مهمان‌ها
              </Button>
            )
          }
        >
          با اسم، برچسب، شماره عضویت، چهار رقم آخر موبایل یا کد هشت‌رقمی کارت می‌شود پیدا کرد.
        </Empty>
      )}
      <Pager label="صفحه‌های فهرست" page={query.page} size={PAGE_SIZE} total={found.rows.length} href={(page) => ROOM + writeQuery(query, { page })} />
      {rows.length > 0 && (
        <Button surface="staff" variant="ghost" className={styles.export} href={`${ROOM}/export${writeQuery(query)}`} prefetch={false} external download>
          <Icon name="download" size={18} /> گرفتن همین فهرست (CSV)
        </Button>
      )}
    </section>
  )
}
