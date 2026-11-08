'use client'

/* eslint-disable @next/next/no-img-element */
import Image from 'next/image'
import { useState } from 'react'
import browse from '@/modules/voices/components/browse.module.css'
import { CardFront } from '../components/CardFront'
import { Activity, CardKeys, Face, Favourites, Flip, History, Identity, Ladder, LabSheet, MemberCard, MonthNow, MyCafe, Perks, PointsNow, Progress, RankChip, Recap, Section, Settings, Total, Warn, fa, rankName } from './Parts'
import { ACTIVITY, GUEST, LADDER, PERKS, VISITS, type Option } from './sample'
import s from './lab.module.css'

/* ------------------------------------------------- A: one page */

function OptionA({ qr }: { qr: string }) {
  return (
    <div className={`wrap ${s.a}`}>
      <aside className={s.aSide}>
        <MemberCard qr={qr} hero />
        <div className={s.card}>
          <Identity />
        </div>
      </aside>
      <div className={s.aMain}>
        <Section title="امتیاز و رتبه">
          <PointsNow />
        </Section>
        <Section title="پله‌های کارت">
          <Ladder />
        </Section>
        <Section title="کیف مزیت‌ها" side={<RankChip />}>
          <Perks />
        </Section>
        <Section title="کافه من">
          <MyCafe />
        </Section>
        <Section title="فعالیت من">
          <Activity />
        </Section>
        <Section title="تاریخچه امتیاز">
          <History />
        </Section>
        <Section title="تنظیمات">
          <Settings />
        </Section>
      </div>
    </div>
  )
}

/* -------------------------------------------------- B: tabs */

const TABS = ['کارت', 'امتیاز', 'فعالیت', 'تنظیمات'] as const

function OptionB({ qr, tab }: { qr: string; tab: number }) {
  const [on, setOn] = useState(tab)
  return (
    <div className={`wrap ${s.b}`}>
      <div className={s.card}>
        <Identity compact />
      </div>
      <div className={`${browse.sort} ${s.tabs}`} role="group" aria-label="بخش‌های پروفایل">
        {TABS.map((t, i) => (
          <button key={t} type="button" aria-pressed={on === i} onClick={() => setOn(i)}>
            {t}
          </button>
        ))}
      </div>
      {on === 0 && (
        <div className={s.bGrid}>
          <MemberCard qr={qr} hero />
          <Section title="کیف مزیت‌ها" side={<RankChip />}>
            <Perks />
          </Section>
        </div>
      )}
      {on === 1 && (
        <div className={s.bGrid}>
          <div className={s.stack}>
            <Section title="امتیاز">
              <PointsNow />
            </Section>
            <Section title="پله‌های کارت">
              <Ladder />
            </Section>
          </div>
          <Section title="تاریخچه">
            <History />
          </Section>
        </div>
      )}
      {on === 2 && (
        <div className={s.bGrid}>
          <Section title="کافه من">
            <MyCafe />
          </Section>
          <Section title="فعالیت من">
            <Activity />
          </Section>
        </div>
      )}
      {on === 3 && (
        <div className={s.bNarrow}>
          <Section title="تنظیمات">
            <Settings />
          </Section>
        </div>
      )}
    </div>
  )
}

/* -------------------------------------------------- C: the wallet */

type Pass = { id: string; kind: 'member' | 'perk' | 'slot'; title: string; line: string; tone: 'paper' | 'cream' | 'sky' | 'slot' }
const PASSES: Pass[] = [
  { id: 'club', kind: 'slot', title: 'جای یک باشگاه', line: 'باشگاه‌های آبی به‌زودی این‌جا می‌نشینند.', tone: 'slot' },
  { id: 'perk3', kind: 'perk', title: PERKS[2]!.title, line: PERKS[2]!.line, tone: 'sky' },
  { id: 'perk2', kind: 'perk', title: PERKS[1]!.title, line: PERKS[1]!.line, tone: 'cream' },
  { id: 'perk1', kind: 'perk', title: PERKS[0]!.title, line: PERKS[0]!.line, tone: 'paper' },
  { id: 'member', kind: 'member', title: 'کارت آبی', line: '', tone: 'paper' },
]

function OptionC({ qr, picked = 'member' }: { qr: string; picked?: string }) {
  const [on, setOn] = useState(picked)
  const [flipped, setFlipped] = useState(false)
  const [sheet, setSheet] = useState<null | 'cafe' | 'activity' | 'history' | 'settings'>(null)
  const others = PASSES.filter((p) => p.id !== on)
  const current = PASSES.find((p) => p.id === on)!
  const slotOf = (p: Pass) => (p.id === on ? others.length : others.indexOf(p))
  const MORE = [
    ['cafe', 'کافه من', `${fa(VISITS.month)} بار این ماه`],
    ['activity', 'فعالیت من', `${fa(ACTIVITY.voices.length)} صدا، ${fa(ACTIVITY.games.length)} بازی`],
    ['history', 'تاریخچه امتیاز', `${fa(GUEST.total)} امتیاز`],
    ['settings', 'تنظیمات', GUEST.phone],
  ] as const
  const TITLE = { cafe: 'کافه من', activity: 'فعالیت من', history: 'تاریخچه امتیاز', settings: 'تنظیمات' }
  return (
    <div className={`wrap ${s.c}`}>
      <div className={s.cHead}>
        <Identity compact />
      </div>
      <div className={s.cWallet}>
        <div className={s.wallet} style={{ '--peek': others.length } as React.CSSProperties}>
          {PASSES.map((p) => {
            const here = p.id === on
            return (
              <div key={p.id} className={s.pass} data-tone={p.tone} data-here={here || undefined} style={{ '--slot': slotOf(p), zIndex: slotOf(p) + 1 } as React.CSSProperties}>
                {p.kind === 'member' ? (
                  here ? (
                    <Flip qr={qr} hero flipped={flipped} onFlip={() => setFlipped((f) => !f)} />
                  ) : (
                    <CardFront tier={GUEST.tier} name={GUEST.name} no={GUEST.no} seat={null} seats={GUEST.seats} sizes="(max-width: 560px) calc(100vw - 40px), 440px" />
                  )
                ) : (
                  <div className={s.passBody}>
                    <div className={s.passTop}>
                      <b>{p.title}</b>
                      <span className="eyebrow-chip">{p.kind === 'slot' ? 'به‌زودی' : 'نمونه'}</span>
                    </div>
                    <p className={s.meta}>{p.line}</p>
                  </div>
                )}
                {!here && <button type="button" className={s.passKey} onClick={() => (setOn(p.id), setFlipped(false))} aria-label={`بازکردن ${p.title}`} />}
              </div>
            )
          })}
        </div>
        {current.kind === 'member' && <CardKeys flipped={flipped} onFlip={() => setFlipped((f) => !f)} />}
      </div>
      <div className={s.cMain}>
        {current.kind === 'member' ? (
          <>
            <Section title="امتیاز و رتبه">
              <PointsNow />
            </Section>
            <Section title="پله‌های کارت">
              <Ladder />
            </Section>
          </>
        ) : (
          <Section title={current.title}>
            <p className={s.meta}>{current.line}</p>
          </Section>
        )}
        <div className={s.card}>
          <ul className={s.rows}>
            {MORE.map(([id, title, line]) => (
              <li key={id}>
                <button type="button" className={s.moreRow} onClick={() => setSheet(id)}>
                  <span className={s.rowText}>
                    <b>{title}</b>
                    <small>{line}</small>
                  </span>
                  <span className="arrow" aria-hidden="true">
                    ←
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <LabSheet open={sheet !== null} title={sheet ? TITLE[sheet] : ''} onClose={() => setSheet(null)}>
        {sheet === 'cafe' && <MyCafe />}
        {sheet === 'activity' && <Activity />}
        {sheet === 'history' && <History />}
        {sheet === 'settings' && <Settings />}
      </LabSheet>
    </div>
  )
}

/* -------------------------------------------------- D: the bento */

type TileId = 'card' | 'points' | 'rank' | 'visits' | 'voices' | 'games' | 'surveys' | 'perks' | 'drinks' | 'recap' | 'settings'
const SHEET_TITLE: Record<TileId, string> = {
  card: 'کارت آبی',
  points: 'امتیاز و تاریخچه',
  rank: 'پله‌های کارت',
  visits: 'کافه من',
  voices: 'صداهای من',
  games: 'بازی‌ها',
  surveys: 'نظرسنجی‌ها',
  perks: 'کیف مزیت‌ها',
  drinks: 'نوشیدنی‌های من',
  recap: 'آبی‌رپد',
  settings: 'تنظیمات',
}

function TileRows({ items }: { items: { title: string; meta: string }[] }) {
  return (
    <ul className={s.rows}>
      {items.map((i) => (
        <li key={i.title + i.meta} className={s.simple}>
          <span className={s.rowText}>
            <b>{i.title}</b>
            <small>{i.meta}</small>
          </span>
        </li>
      ))}
    </ul>
  )
}

function OptionD({ qr, opened = null }: { qr: string; opened?: TileId | null }) {
  const [open, setOpen] = useState<TileId | null>(opened)
  const Tile = ({ id, tone, area, label, children }: { id: TileId; tone?: string; area: string; label: string; children: React.ReactNode }) => (
    <button type="button" className={`lift-card ${s.tile}`} data-tone={tone} style={{ gridArea: area }} onClick={() => setOpen(id)} aria-label={label}>
      {children}
    </button>
  )
  return (
    <div className={`wrap ${s.d}`}>
      <div className={s.dHead}>
        <Identity compact />
      </div>
      <div className={s.bento}>
        <button type="button" className={s.tileCard} style={{ gridArea: 'card' }} onClick={() => setOpen('card')} aria-label="کارت آبی و کد صندوق">
          <CardFront tier={GUEST.tier} name={GUEST.name} no={GUEST.no} seat={null} seats={GUEST.seats} hero sizes="(max-width: 700px) calc(100vw - 40px), 520px" />
        </button>
        <Tile id="points" tone="navy" area="points" label="امتیاز و تاریخچه">
          <span className={s.tileLabel}>امتیاز</span>
          <b className={`display ${s.tileBig}`}>{fa(GUEST.total)}</b>
          <small className={s.meta}>
            {GUEST.month.name}: {fa(GUEST.month.points)} امتیاز
          </small>
          <Progress />
        </Tile>
        <Tile id="rank" area="rank" label="پله‌های کارت">
          <span className={s.tileLabel}>رتبه</span>
          <span className={s.tileThumb} data-tide-on="">
            <Image src={LADDER[GUEST.tier]!.art} alt="" width={1200} height={800} sizes="120px" />
          </span>
          <b className={s.tileMid}>{rankName}</b>
          <small className={s.meta}>پله {fa(GUEST.tier + 1)} از ۵</small>
        </Tile>
        <Tile id="visits" tone="sky" area="visits" label="کافه من">
          <span className={s.tileLabel}>این ماه</span>
          <b className={`display ${s.tileNum}`}>{fa(VISITS.month)}</b>
          <small className={s.meta}>بار آمدی، {fa(VISITS.streak)} هفته پشت‌سرهم</small>
        </Tile>
        <Tile id="voices" area="voices" label="صداهای من">
          <span className={s.tileLabel}>صداها</span>
          <b className={`display ${s.tileNum}`}>{fa(ACTIVITY.voices.length)}</b>
        </Tile>
        <Tile id="games" tone="cream" area="games" label="بازی‌ها">
          <span className={s.tileLabel}>بازی‌ها</span>
          <b className={`display ${s.tileNum}`}>{fa(ACTIVITY.games.length)}</b>
        </Tile>
        <Tile id="perks" area="perks" label="کیف مزیت‌ها">
          <span className={s.tileLabel}>کیف مزیت‌ها</span>
          <b className={s.tileMid}>{fa(PERKS.length)} جای خالی</b>
          <small className={s.meta}>مزیت‌های رتبه {rankName} به‌زودی</small>
        </Tile>
        <Tile id="surveys" area="surveys" label="نظرسنجی‌ها">
          <span className={s.tileLabel}>نظرسنجی</span>
          <b className={`display ${s.tileNum}`}>{fa(ACTIVITY.surveys.length)}</b>
        </Tile>
        <Tile id="drinks" tone="cream" area="drinks" label="نوشیدنی‌های من">
          <span className={s.tileLabel}>نوشیدنی‌های من</span>
          <span className={s.tileDrinks}>
            {['cappuccino', 'saffron-tea', 'karak'].map((d) => (
              <span key={d} data-tide-on="ink">
                <img src={`/brand/items/${d}.webp`} alt="" width={56} height={56} loading="lazy" />
              </span>
            ))}
          </span>
        </Tile>
        <Tile id="recap" tone="navy" area="recap" label="آبی‌رپد">
          <span className={s.tileLabel}>آخر سال می‌رسد</span>
          <b className={`display ${s.tileMid}`}>آبی‌رپد ۱۴۰۵</b>
        </Tile>
        <Tile id="settings" area="settings" label="تنظیمات">
          <span className={s.tileRow}>
            <Face size={40} />
            <span className={s.rowText}>
              <b>تنظیمات</b>
              <small>{GUEST.phone}</small>
            </span>
          </span>
        </Tile>
      </div>
      <LabSheet open={open !== null} title={open ? SHEET_TITLE[open] : ''} onClose={() => setOpen(null)}>
        {open === 'card' && <MemberCard qr={qr} />}
        {open === 'points' && (
          <div className={s.stack}>
            <Total />
            <Progress />
            <MonthNow />
            <Warn />
            <History />
          </div>
        )}
        {open === 'rank' && <Ladder />}
        {open === 'visits' && <MyCafe />}
        {open === 'voices' && <TileRows items={ACTIVITY.voices} />}
        {open === 'games' && <TileRows items={ACTIVITY.games} />}
        {open === 'surveys' && <TileRows items={ACTIVITY.surveys} />}
        {open === 'perks' && <Perks />}
        {open === 'drinks' && <Favourites />}
        {open === 'recap' && <Recap />}
        {open === 'settings' && <Settings />}
      </LabSheet>
    </div>
  )
}

export function ProfileLab({ option, qr, tab, pick, open }: { option: Option; qr: string; tab: number; pick?: string; open?: string }) {
  if (option === 'a') return <OptionA qr={qr} />
  if (option === 'b') return <OptionB qr={qr} tab={tab} />
  if (option === 'c') return <OptionC qr={qr} picked={pick} />
  return <OptionD qr={qr} opened={(open as TileId) ?? null} />
}
