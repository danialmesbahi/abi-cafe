/**
 * Local demo for «دفتر مهمان‌ها»: made-up guests with a year of made-up visits, so the book, a
 * guest's file and the café's pulse can be seen with something in them. Demo only: it refuses to
 * run without SEED_DEMO=true or in production; nobody can sign in to these cards (their phone key
 * is a mark, not a number's), and `--clear` takes them all down again.
 *
 *   SEED_DEMO=true npx tsx scripts/demo-guests.ts [how many, 60]    (from apps/web)
 *   SEED_DEMO=true npx tsx scripts/demo-guests.ts --clear
 */
import 'dotenv/config'
import { sql } from '@payloadcms/db-postgres'
import { getPayload } from 'payload'
import { CHARACTERS } from '@abi/contracts/members'
import { tehranDate } from '../src/lib/tehran'
import { issueCardCode } from '../src/modules/members/cardCode'
import { DEFAULT_RULES, addDays, pointsFor } from '../src/modules/members/ranks'
import config from '../src/payload.config'

if (process.env.SEED_DEMO !== 'true' || process.env.NODE_ENV === 'production') {
  console.error('Demo only: run it with SEED_DEMO=true, never in production.')
  process.exit(1)
}

const MARK = 'demo-guest|'
const FIRST = ['مریم', 'رضا', 'سارا', 'امید', 'نگار', 'علی', 'لیلا', 'پویا', 'هستی', 'حمید', 'نازنین', 'کاوه', 'فاطمه', 'محمد', 'زهرا', 'حسین', 'الهام', 'سینا', 'نرگس', 'بهرام', 'شیرین', 'آرش', 'مهسا', 'کیان', 'یلدا', 'دریا', 'ماهان', 'رها', 'سامان', 'پرستو']
const LAST = ['', '', '', ' ر.', ' م.', ' ک.', ' ش.', ' ب.', ' ح.']
const TAGS = ['اهل قهوه دمی', 'گیاه‌خوار', 'با بچه می‌آید', 'میز کنار پنجره', 'دانشجو', 'اهل بازی', 'بدون لاکتوز']
const LINES = ['قهوه‌اش را بی‌شکر می‌خورد', 'به گردو حساس است', 'دوست دارد کنار گرامافون بنشیند']
const NOTES = ['گفت دنبال یک جای آرام برای کارگاه کتاب‌خوانی است.', 'تولدش را این‌جا گرفت؛ کیک خرما خیلی به دلش نشست.', 'از شلوغی جمعه‌ها گله داشت.']

/** the same made-up café every time */
let s = 20261222
const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647)
const pick = <T>(a: readonly T[]) => a[Math.floor(rnd() * a.length)]!

type Drizzle = { execute: (q: ReturnType<typeof sql>) => Promise<{ rows: Record<string, unknown>[] }> }

async function main() {
  const payload = await getPayload({ config: await config })
  const db = (payload.db as unknown as { drizzle: Drizzle }).drizzle
  const mine = sql`(select id from members where phone_key like ${`${MARK}%`})`
  await db.execute(sql`delete from member_points where member_id in ${mine}`)
  await db.execute(sql`delete from member_notes where member_id in ${mine}`)
  await db.execute(sql`delete from members where phone_key like ${`${MARK}%`}`)
  if (process.argv.includes('--clear')) return console.log('Demo guests are gone.')

  const many = Math.min(5000, Number(process.argv[2]) || 60)
  const today = tehranDate()
  const { rows } = await db.execute(sql`select coalesce(max(member_no), 0)::int as top from members`)
  const { rows: staff } = await db.execute(sql`select id from users order by id limit 1`)
  const by = staff[0]?.id ?? null
  let no = Number(rows[0]!.top)
  let bill = 1000
  for (let i = 0; i < many; i++) {
    // a few come every couple of days, most now and then, some stopped, some never bought
    const kind = rnd()
    const gap = kind < 0.16 ? 3 + rnd() * 5 : kind < 0.5 ? 8 + rnd() * 14 : 20 + rnd() * 40
    const joined = Math.floor(rnd() ** 1.6 * 330) + 1
    const quiet = rnd() < 0.28 ? Math.floor(rnd() * Math.min(joined, 170)) : 0
    const { codeKey, codeSecret } = issueCardCode()
    const last4 = String(1000 + Math.floor(rnd() * 9000))
    const tags = rnd() < 0.35 ? [...new Set([pick(TAGS), ...(rnd() < 0.3 ? [pick(TAGS)] : [])])] : []
    const { rows: made } = await db.execute(sql`
      insert into members (phone_key, phone_sealed, phone_masked, name, avatar, status, member_no, code_key, code_secret, marketing_opt_in, staff_note, tags, last_seen_at, created_at, updated_at)
      values (${MARK + i}, 'demo', ${`0900 ••• ${last4}`}, ${pick(FIRST) + pick(LAST)}, ${pick(CHARACTERS).slug}, ${rnd() < 0.02 ? 'blocked' : 'active'}, ${++no}, ${codeKey}, ${codeSecret}, ${rnd() < 0.4}, ${rnd() < 0.12 ? pick(LINES) : null}, ${JSON.stringify(tags)}::jsonb, now(), ${`${addDays(today, -joined)}T14:00:00Z`}, now())
      returning id`)
    const id = Number(made[0]!.id)
    if (rnd() < 0.1) continue
    const favourite = Math.floor(rnd() * 7)
    const lines: ReturnType<typeof sql>[] = []
    for (let ago = joined; ago >= quiet; ago -= Math.max(1, Math.round(gap * (0.5 + rnd())))) {
      let day = addDays(today, -ago)
      // most of them have a day of the week they like
      if (rnd() < 0.5 && gap > 5) day = addDays(day, (favourite - new Date(`${day}T00:00:00Z`).getUTCDay() + 7) % 7)
      if (day > today) continue
      const amount = Math.round((90 + rnd() ** 2 * 900) * 1000)
      const at = `${day}T${String(13 + Math.floor(rnd() * 6)).padStart(2, '0')}:${String(Math.floor(rnd() * 60)).padStart(2, '0')}:00Z`
      bill++
      lines.push(sql`(${id}, ${pointsFor(amount, DEFAULT_RULES)}, ${amount}, 'order', ${by}, ${day}, ${rnd() < 0.7 ? String(bill) : null}, ${at > new Date().toISOString() ? new Date().toISOString() : at}, now())`)
    }
    if (lines.length) await db.execute(sql`insert into member_points (member_id, points, order_amount, reason, staff_id, day, bill_no, created_at, updated_at) values ${sql.join(lines, sql`, `)}`)
    if (rnd() < 0.15) await db.execute(sql`insert into member_notes (member_id, text, staff_id, created_at, updated_at) values (${id}, ${pick(NOTES)}, ${by}, ${`${addDays(today, -Math.floor(rnd() * joined))}T17:20:00Z`}, now())`)
  }
  console.log(`${many} demo guests are in the book.`)
}

main()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
