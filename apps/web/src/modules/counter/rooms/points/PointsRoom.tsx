'use client'

import { CARD_CODE_LENGTH, normalizeCardCode, parseToman } from '@abi/contracts/members'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState, useTransition } from 'react'
import { toFaDigits, toLatinDigits } from '@/lib/persian'
import { clubRules } from '@/modules/members/club'
import { CardFront } from '@/modules/members/components/CardFront'
import { PERKS_PER_RANK, PERK_LEN, RANKS, anyMission, cleanRules, memberNoLabel, pointsFor, type CardRules, type Mission, type MissionsByRank, type PerksByRank } from '@/modules/members/ranks'
import { Sheet, faMoney, faNum, useToast } from '../kit'
import kit from '../rooms.module.css'
import { findCardAction, giveRankGiftAction, printDoneAction, renewCardAction, saveRulesAction, stampAction, undoStampAction, type FoundCard } from './actions'
import type { PointsBoard, Stamp } from './data'
import { ManualSheet } from './ManualSheet'
import { Scanner } from './Scanner'
import styles from './points.module.css'

/** «۴۸۲۹ ۱۷۳۶»: four and four, the way it is printed. */
const grouped = (code: string) => `${toFaDigits(code.slice(0, 4))} ${toFaDigits(code.slice(4))}`

const clock = new Intl.DateTimeFormat('fa-IR', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Tehran' })

/**
 * «امتیاز»: the till's stamp and its receipt spike, laid out like «امروز». The desk reads a
 * card's code (typed, or by the camera), shows whose card it is, takes the bill and stamps it;
 * every stamp goes on the brass spike beside it, newest on top, and one is undone by a new line
 * in the ledger, never by erasing. On a phone the desk comes first, the spike under it.
 */
export function PointsRoom({ board }: { board: PointsBoard }) {
  const router = useRouter()
  const toast = useToast()
  const [, start] = useTransition()
  const [stamps, setStamps] = useState(board.stamps)
  const [code, setCode] = useState('')
  const [card, setCard] = useState<FoundCard | null>(null)
  const [amount, setAmount] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [struck, setStruck] = useState(false)
  const [scanning, setScanning] = useState(false)
  const [canScan, setCanScan] = useState(false)
  const [ruling, setRuling] = useState(false)
  const [gifting, setGifting] = useState(false)
  const [renewing, setRenewing] = useState(false)
  const codeRef = useRef<HTMLInputElement>(null)
  const amountRef = useRef<HTMLInputElement>(null)
  const looking = useRef('')

  useEffect(() => setStamps(board.stamps), [board.stamps])
  useEffect(() => setCanScan(Boolean(navigator.mediaDevices?.getUserMedia)), [])

  const value = parseToman(amount)
  const earned = card && value ? pointsFor(value, { tomansPerPoint: card.rate }) : 0
  const full = card ? card.today >= card.cap : false

  async function look(raw: string) {
    const c = normalizeCardCode(raw)
    if (!c || looking.current === c) return
    looking.current = c
    setBusy(true)
    setError(null)
    const r = await findCardAction(c)
    looking.current = ''
    setBusy(false)
    if (!r.ok) {
      setError(r.error)
      setCode('')
      codeRef.current?.focus()
      return
    }
    setCard(r.card)
    setAmount('')
    requestAnimationFrame(() => amountRef.current?.focus())
  }

  function reset() {
    setCard(null)
    setCode('')
    setAmount('')
    setError(null)
    setStruck(false)
    setRenewing(false)
    requestAnimationFrame(() => codeRef.current?.focus())
  }

  async function renew() {
    if (!card || busy) return
    setBusy(true)
    const r = await renewCardAction(card.grant)
    setBusy(false)
    if (!r.ok) return setError(r.error)
    toast.say(`کد کارت ${card.name} عوض شد. کد قبلی و کارت چاپی‌اش دیگر کار نمی‌کند.`)
    reset()
    start(() => router.refresh())
  }

  async function stamp(e: React.FormEvent) {
    e.preventDefault()
    if (!card || busy || !earned || full) return
    setBusy(true)
    setError(null)
    const r = await stampAction(card.grant, amount)
    setBusy(false)
    if (!r.ok) return setError(r.error)
    const line: Stamp = { id: r.id, name: card.name, no: card.no, amount: value ?? 0, points: r.points, at: new Date().toISOString(), undone: false }
    setStamps((s) => [line, ...s])
    setStruck(true)
    window.setTimeout(reset, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 300 : 900)
    toast.say(`${faNum(r.points)} صدف برای ${card.name}${r.rose ? `؛ کارتش شد «${r.rose}»` : ''}`, () => void undo(r.id))
    start(() => router.refresh())
  }

  async function giveGift(tier: number) {
    if (!card || busy) return
    const gift = card.gifts.find((g) => g.tier === tier)
    setBusy(true)
    const r = await giveRankGiftAction(card.grant, tier)
    setBusy(false)
    if (!r.ok) return setError(r.error)
    setCard({ ...card, gifts: card.gifts.filter((g) => g.tier !== tier) })
    toast.say(`هدیه ${gift?.rank ?? ''} به ${card.name} داده شد.`)
  }

  async function undo(id: number) {
    setStamps((s) => s.map((x) => (x.id === id ? { ...x, undone: true } : x)))
    const r = await undoStampAction(id)
    if (!r.ok) {
      setStamps((s) => s.map((x) => (x.id === id ? { ...x, undone: false } : x)))
      return toast.fail(r.error)
    }
    toast.say('مهر برگشت خورد.')
    start(() => router.refresh())
  }

  const live = stamps.filter((s) => !s.undone)
  const given = live.reduce((n, s) => n + s.points, 0)

  return (
    <div className={styles.room}>
      <section className={styles.desk} aria-label="مهر کارت">
        {!card ? (
          <form
            className={styles.read}
            onSubmit={(e) => {
              e.preventDefault()
              void look(code)
            }}
            noValidate
          >
            <label className={styles.readLabel} htmlFor="points-code">
              کد کارت مهمان
            </label>
            <div className={styles.slotRow}>
              <input
                id="points-code"
                ref={codeRef}
                className={styles.slot}
                inputMode="numeric"
                autoComplete="off"
                dir="ltr"
                autoFocus
                maxLength={CARD_CODE_LENGTH + 2}
                placeholder="۰۰۰۰ ۰۰۰۰"
                value={toFaDigits(code)}
                disabled={busy}
                onChange={(e) => {
                  setCode(e.target.value)
                  setError(null)
                  if (normalizeCardCode(e.target.value)) void look(e.target.value)
                }}
                aria-describedby="points-error"
              />
              {canScan && (
                <button type="button" className={styles.scanKey} onClick={() => setScanning(true)} aria-label="اسکن با دوربین">
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4M7 12h10" />
                  </svg>
                </button>
              )}
            </div>
            <p id="points-error" className={styles.error} role="alert">
              {error}
            </p>
            <p className={styles.hint}>کد هشت‌رقمی زیر کارت مهمان در گوشی‌اش است، یا پشت کارت چاپی.</p>
          </form>
        ) : (
          <form className={styles.bill} onSubmit={stamp} noValidate>
            <div className={styles.who}>
              <div className={styles.cardHold}>
                <CardFront tier={card.tier} name={card.name} no={card.no} seat={card.seat} seats={card.seats} sizes="(max-width: 480px) 60vw, 240px" />
                {struck && (
                  <span className={styles.imprint} aria-hidden="true">
                    مهر خورد
                  </span>
                )}
              </div>
              <div className={styles.whoText}>
                <div className={styles.person}>
                  <span className={styles.face}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={card.face} alt={`چهره ${card.name}`} width={84} height={84} />
                  </span>
                  <div>
                    <h2 className={styles.name}>{card.name}</h2>
                    <p className={styles.rank}>
                      {RANKS[card.tier]?.name}
                      {card.no != null && <> • عضو {toFaDigits(memberNoLabel(card.no))}</>}
                    </p>
                  </div>
                </div>
                <p className={styles.meta}>قبل از مهر، اسم و چهره را با خود مهمان بسنج.</p>
                <p className={styles.meta}>{faNum(card.held)} صدف در بازه</p>
                {card.blocked && (
                  <div className={styles.blocked}>
                    <b>برای رسیدن به {card.blocked.rank} هنوز مانده:</b>
                    <ul>
                      {card.blocked.missions.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {card.gifts.length > 0 && (
                  <div className={styles.gifts} role="group" aria-label="هدیه‌های منتظر">
                    {card.gifts.map((g) => (
                      <div key={g.tier} className={styles.giftTag}>
                        <span>
                          <small>{g.tier === 0 ? 'هدیه خوش‌آمد' : `هدیه رسیدن به ${g.rank}`}</small>
                          <b>{g.gift}</b>
                        </span>
                        <button type="button" className={styles.giftKey} disabled={busy} onClick={() => void giveGift(g.tier)}>
                          دادمش
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                {card.perks.length > 0 && (
                  <div className={styles.blocked}>
                    <b>مزیت‌های {RANKS[card.tier]?.name}:</b>
                    <ul>
                      {card.perks.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className={styles.pips} role="img" aria-label={`امروز ${faNum(card.today)} از ${faNum(card.cap)} مهر`}>
                  {Array.from({ length: card.cap }, (_, i) => (
                    <i key={i} data-on={i < card.today || undefined} />
                  ))}
                  <span>امروز</span>
                </div>
              </div>
            </div>

            <label className={styles.readLabel} htmlFor="points-amount">
              مبلغ سفارش (تومان)
            </label>
            <input
              id="points-amount"
              ref={amountRef}
              className={styles.amount}
              inputMode="numeric"
              autoComplete="off"
              dir="ltr"
              value={amount}
              disabled={full}
              onChange={(e) => {
                const n = parseToman(e.target.value)
                setAmount(n === null ? '' : faMoney(n))
                setError(null)
              }}
              aria-describedby="points-earned points-error"
            />
            <p id="points-earned" className={styles.earned} aria-live="polite">
              {full ? `سهم امروز این کارت پر است (${faNum(card.cap)} مهر).` : value ? (earned ? `${faNum(earned)} صدف` : `کمتر از ${faMoney(card.rate)} تومان صدف ندارد`) : `هر ${faMoney(card.rate)} تومان یک صدف`}
            </p>
            <p id="points-error" className={styles.error} role="alert">
              {error}
            </p>
            <div className={styles.keys}>
              <button className={styles.stampKey} type="submit" disabled={busy || !earned || full}>
                {busy ? 'در حال مهر زدن…' : 'مهرش کن'}
              </button>
              <button className={styles.otherKey} type="button" onClick={reset} disabled={busy}>
                کارت دیگر
              </button>
            </div>
            {renewing ? (
              <div className={styles.renew} role="group" aria-label="کد تازه">
                <p>کد فعلی همین حالا از کار می‌افتد و اگر کارت چاپی دارد باید دوباره چاپ شود.</p>
                <div className={styles.keys}>
                  <button className={styles.otherKey} type="button" disabled={busy} onClick={() => void renew()}>
                    بله، کد تازه بساز
                  </button>
                  <button className={styles.otherKey} type="button" onClick={() => setRenewing(false)}>
                    نه
                  </button>
                </div>
              </div>
            ) : (
              <button type="button" className={styles.rulesKey} onClick={() => setRenewing(true)}>
                کارت گم شده؟ کد تازه بساز
              </button>
            )}
          </form>
        )}
        {board.canRule && (
          <div className={styles.ruleKeys}>
            <button type="button" className={styles.rulesKey} onClick={() => setGifting(true)}>
              هدیه و اصلاح دستی
            </button>
            <button type="button" className={styles.rulesKey} onClick={() => setRuling(true)}>
              قواعد کارت آبی
            </button>
          </div>
        )}
      </section>

      <aside className={styles.side} aria-labelledby="spike-h">
        <header className={styles.sideHead}>
          <h2 id="spike-h">سیخ فیش امروز</h2>
          <p>
            {faNum(live.length)} مهر • {faNum(given)} صدف
          </p>
        </header>
        {stamps.length ? (
          <ol className={styles.spike}>
            {stamps.map((s) => (
              <li key={s.id} className={styles.slip} data-undone={s.undone || undefined}>
                <div className={styles.slipWho}>
                  <b>{s.name}</b>
                  <span>
                    {s.no != null && <>عضو {toFaDigits(memberNoLabel(s.no))} • </>}
                    {clock.format(new Date(s.at))}
                  </span>
                </div>
                <div className={styles.slipSum}>
                  <b>{s.undone ? 'برگشت خورد' : `+${faNum(s.points)}`}</b>
                  <span>{faMoney(s.amount)} تومان</span>
                </div>
                {!s.undone && (
                  <button type="button" className={styles.slipUndo} onClick={() => void undo(s.id)} aria-label={`برگرداندن مهر ${s.name}`}>
                    برگردون
                  </button>
                )}
              </li>
            ))}
          </ol>
        ) : (
          <p className={kit.empty}>امروز هنوز کارتی مهر نخورده.</p>
        )}
        {board.prints.length > 0 && (
          <section className={styles.prints} aria-labelledby="prints-h">
            <h2 id="prints-h">درخواست کارت چاپی</h2>
            <ul>
              {board.prints.map((p) => (
                <li key={p.id}>
                  <span>
                    <b>{p.name}</b>
                    {p.no != null && <small>عضو {toFaDigits(memberNoLabel(p.no))}</small>}
                    {p.pass && (
                      <b className={styles.printCode} dir="ltr">
                        {grouped(p.pass.code)}
                      </b>
                    )}
                  </span>
                  {p.pass && <i className={styles.printQr} aria-hidden="true" dangerouslySetInnerHTML={{ __html: p.pass.qr }} />}
                  <button
                    type="button"
                    className={styles.slipUndo}
                    onClick={async () => {
                      const r = await printDoneAction(p.id)
                      if (!r.ok) return toast.fail(r.error)
                      toast.say('از فهرست برداشته شد.')
                      start(() => router.refresh())
                    }}
                    aria-label={`چاپ کارت ${p.name} انجام شد`}
                  >
                    چاپ شد
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </aside>

      {scanning && (
        <Scanner
          onClose={() => setScanning(false)}
          onCode={(c) => {
            setScanning(false)
            setCode(c)
            void look(c)
          }}
        />
      )}
      {board.canRule && <RulesSheet open={ruling} rules={board.rules} missions={board.missions} perks={board.perks} onClose={() => setRuling(false)} onSaved={() => (toast.say('قواعد ذخیره شد.'), start(() => router.refresh()))} />}
      {board.canRule && <ManualSheet open={gifting} onClose={() => setGifting(false)} initial={card} onCard={(c) => setCard((now) => (now && now.grant === c.grant ? c : now))} lines={board.manual} onDone={() => start(() => router.refresh())} say={toast.say} fail={toast.fail} />}
      {toast.view}
    </div>
  )
}

const RULE_ROWS: { k: keyof CardRules; label: string; hint: string }[] = [
  { k: 'tomansPerPoint', label: 'هر چند تومان یک صدف', hint: 'باقی‌مانده مبلغ حساب نمی‌شود.' },
  { k: 'dailyStamps', label: 'سقف مهر هر کارت در روز', hint: 'برگشت‌خورده‌ها جزو سقف نیستند.' },
  { k: 'windowDays', label: 'بازه شمردن صدف (روز)', hint: 'لیگ با صدف همین چند روز آخر سنجیده می‌شود.' },
  { k: 'maddAt', label: 'خط لیگ مد', hint: 'صدف لازم در بازه برای ورود' },
  { k: 'toofanAt', label: 'خط لیگ توفان', hint: 'صدف لازم در بازه برای ورود' },
  { k: 'omghAt', label: 'خط لیگ عمق', hint: 'صدف لازم در بازه برای ورود' },
  { k: 'nahangSeats', label: 'صندلی‌های نهنگ', hint: 'اول هر ماه، از روی ماه تمام‌شده، از میان کارت‌های بالای خط عمق' },
  { k: 'absenceDays', label: 'غیبت پیش از افت لیگ (روز)', hint: 'اول هر ماه، کارتی که این‌قدر نیامده و زیر خط ماندن است، یک لیگ پایین می‌رود.' },
  { k: 'keepPercent', label: 'خط ماندن (درصد خط ورود)', hint: 'برای ماندن در هر لیگ، صدف بازه باید دست‌کم این درصد از خط ورودش باشد. ۱۰۰ یعنی همان خط.' },
]

const LINE_KEYS = new Set<keyof CardRules>(['maddAt', 'toofanAt', 'omghAt'])
const digitsOf = (v: string | undefined) => Number(toLatinDigits(v ?? '').replace(/[^\d]/g, ''))
/** What a league line costs a guest in toman, read live from the form: «؛ یعنی ۲ میلیون تومان خرید». */
function worth(line: string | undefined, rate: string | undefined) {
  const t = digitsOf(line) * digitsOf(rate)
  if (!t) return null
  const words = t >= 1_000_000 ? `${faNum(Math.round(t / 100_000) / 10)} میلیون` : `${faNum(Math.round(t / 1_000))} هزار`
  return `؛ یعنی ${words} تومان خرید`
}

function RulesSheet({ open, rules, missions, perks, onClose, onSaved }: { open: boolean; rules: CardRules; missions: MissionsByRank; perks: PerksByRank; onClose: () => void; onSaved: () => void }) {
  const [tasks, setTasks] = useState(missions)
  const [gives, setGives] = useState<PerksByRank>(() => Object.fromEntries(RANKS.map((_, t) => [t, { gift: perks[t]?.gift ?? '', perks: Array.from({ length: PERKS_PER_RANK }, (_, i) => perks[t]?.perks[i] ?? '') }])))
  const [perkRank, setPerkRank] = useState(0)
  const setGive = (change: Partial<PerksByRank[number]>) => setGives((all) => ({ ...all, [perkRank]: { ...all[perkRank]!, ...change } }))
  const [forRank, setForRank] = useState(1)
  const setTask = (kind: Mission['kind'], change: Partial<Mission>) => setTasks((all) => ({ ...all, [forRank]: all[forRank]!.map((m) => (m.kind === kind ? { ...m, ...change } : m)) }))
  const [form, setForm] = useState<Record<string, string>>(() => Object.fromEntries(RULE_ROWS.map((r) => [r.k, String(rules[r.k])])))
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  async function save(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError(null)
    const r = await saveRulesAction(form, tasks, gives)
    setBusy(false)
    if (!r.ok) return setError(r.error)
    onClose()
    onSaved()
  }
  return (
    <Sheet open={open} onClose={onClose} title="قواعد کارت آبی" tone="night">
      <form className={`${kit.night} ${styles.rules}`} onSubmit={save} noValidate>
        <p className={kit.hint}>این عددها پیشنهادی‌اند تا مدیر عددهای واقعی را بنویسد.</p>
        {RULE_ROWS.map((r) => (
          <div className={kit.field} key={r.k}>
            <label className={kit.label} htmlFor={`rule-${r.k}`}>
              {r.label}
            </label>
            <input id={`rule-${r.k}`} className={kit.input} inputMode="numeric" dir="ltr" value={toFaDigits(form[r.k] ?? '')} onChange={(e) => setForm((f) => ({ ...f, [r.k]: e.target.value }))} aria-describedby={`rule-${r.k}-hint`} />
            <span id={`rule-${r.k}-hint`} className={kit.hint}>
              {r.hint}
              {LINE_KEYS.has(r.k) && worth(form[r.k], form.tomansPerPoint)}
            </span>
          </div>
        ))}
        <section className={styles.rulesPreview} aria-label="مهمان این را می‌خواند">
          <h3 className={styles.rulesHead}>مهمان این را می‌خواند</h3>
          <p className={kit.hint}>همین جمله‌ها با همین عددها در برگه «پنج لیگ آبی» کارت مهمان و صفحه ورود کارت می‌آیند.</p>
          <dl>
            {clubRules(cleanRules(Object.fromEntries(RULE_ROWS.map((r) => [r.k, Number(toLatinDigits(form[r.k] ?? '').replace(/[^\d]/g, ''))]))), anyMission(tasks)).map((r) => (
              <div key={r.key}>
                <dt>{r.title}</dt>
                <dd>{r.line}</dd>
              </div>
            ))}
          </dl>
        </section>
        <h3 className={styles.rulesHead}>کارهای لازم برای هر لیگ</h3>
        <p className={kit.hint}>مهمان وقتی بالا می‌رود که هم صدف‌هایش برسد و هم کارهای روشنِ آن لیگ تمام شده باشد. عددها پیشنهادی‌اند. نظرسنجی هیچ‌وقت جزوشان نیست، چون بی‌نام است.</p>
        <div className={styles.rankKeys} role="group" aria-label="لیگ">
          {[1, 2, 3, 4].map((t) => (
            <button key={t} type="button" className={styles.otherKey} aria-pressed={forRank === t} onClick={() => setForRank(t)}>
              {RANKS[t]!.name}
            </button>
          ))}
        </div>
        {tasks[forRank]!.map((m) => (
          <fieldset key={m.kind} className={styles.mission}>
            <legend className="sr-only">{m.label}</legend>
            <label className={styles.missionOn}>
              <input type="checkbox" checked={m.on} onChange={(e) => setTask(m.kind, { on: e.target.checked })} />
              <span>{m.kind === 'invite' ? 'نشان داده شود (هنوز شمرده نمی‌شود و جلوی کسی را نمی‌گیرد)' : 'برای این لیگ لازم است'}</span>
            </label>
            <div className={kit.field}>
              <label className={kit.label} htmlFor={`m-${m.kind}`}>
                نوشته
              </label>
              <input id={`m-${m.kind}`} className={kit.input} maxLength={60} value={m.label} onChange={(e) => setTask(m.kind, { label: e.target.value })} />
            </div>
            <div className={styles.missionRow}>
              <div className={kit.field}>
                <label className={kit.label} htmlFor={`t-${m.kind}`}>
                  چند بار
                </label>
                <input id={`t-${m.kind}`} className={kit.input} inputMode="numeric" dir="ltr" value={toFaDigits(m.target)} onChange={(e) => setTask(m.kind, { target: parseToman(e.target.value) ?? 0 })} />
              </div>
              <div className={kit.field}>
                <label className={kit.label} htmlFor={`g-${m.kind}`}>
                  جایزه
                </label>
                <input id={`g-${m.kind}`} className={kit.input} maxLength={40} value={m.reward} onChange={(e) => setTask(m.kind, { reward: e.target.value })} />
              </div>
            </div>
          </fieldset>
        ))}
        <h3 className={styles.rulesHead}>مزیت‌ها و هدیه هر لیگ</h3>
        <p className={kit.hint}>هدیه رسیدن یک بار سر صندوق داده می‌شود، اولین باری که کارت به آن لیگ برسد؛ هدیه موج یعنی خوش‌آمد هر کارت تازه. مزیت‌ها تا وقتی کارت در آن لیگ است می‌مانند. صندوق هر دو را کنار اسم مهمان می‌بیند و مهمان در کارتش. خالی بماند، چیزی نشان داده نمی‌شود.</p>
        <div className={styles.rankKeys} role="group" aria-label="لیگ مزیت‌ها">
          {RANKS.map((r, t) => (
            <button key={r.slug} type="button" className={styles.otherKey} aria-pressed={perkRank === t} onClick={() => setPerkRank(t)}>
              {r.name}
            </button>
          ))}
        </div>
        <fieldset className={styles.mission}>
          <legend className="sr-only">مزیت‌های {RANKS[perkRank]!.name}</legend>
          <div className={kit.field}>
            <label className={kit.label} htmlFor="perk-gift">
              {perkRank === 0 ? 'هدیه خوش‌آمد' : `هدیه رسیدن به ${RANKS[perkRank]!.name}`}
            </label>
            <input id="perk-gift" className={kit.input} maxLength={PERK_LEN} value={gives[perkRank]!.gift} onChange={(e) => setGive({ gift: e.target.value })} />
          </div>
          {gives[perkRank]!.perks.map((p, i) => (
            <div className={kit.field} key={i}>
              <label className={kit.label} htmlFor={`perk-${i}`}>
                مزیت {toFaDigits(i + 1)}
              </label>
              <input id={`perk-${i}`} className={kit.input} maxLength={PERK_LEN} value={p} onChange={(e) => setGive({ perks: gives[perkRank]!.perks.map((x, j) => (j === i ? e.target.value : x)) })} />
            </div>
          ))}
        </fieldset>
        <p className={styles.error} role="alert">
          {error}
        </p>
        <button className={kit.btnCream} type="submit" disabled={busy}>
          {busy ? 'در حال ذخیره…' : 'ذخیره'}
        </button>
      </form>
    </Sheet>
  )
}
