'use client'

import Image from 'next/image'
import { useEffect, useMemo, useRef, useState } from 'react'
import { formatPrice, toFaDigits } from '@/lib/persian'
import { Emblem } from '@/ui/Emblem'
import type { Pick } from '../choices'
import type { Emblem as EmblemKey } from '../constants'
import type { MenuItemVM } from '../queries'
import { ItemRow } from './ItemRow'
import shelf from './hourPicks.module.css'
import rowStyles from './itemRow.module.css'
import styles from './flavorMap.module.css'

type Temp = 'all' | 'hot' | 'cold'
type Props = {
  items: MenuItemVM[]
  emblemOf: (item: MenuItemVM) => EmblemKey
  showPrices: boolean
  onOpen: (slug: string) => void
  onAdd: (item: MenuItemVM, from: HTMLElement | null, pick?: Pick) => void
}
type Talk = { step: 0 | 1 | 2; answers: [number | null, number | null]; temp: Temp; page: number }

/** His two questions; each answer is a point on the items' 0–10 scale, and a word for his reply. */
const STRONG = [
  { label: 'بیدارم کن', sub: 'قوی و پرانرژی', at: 9, n: 3, ok: 'قوی، حتماً!' },
  { label: 'یه چیز معمولی', sub: 'نه خیلی قوی، نه سبک', at: 5, n: 2, ok: 'معمولی، باشه.' },
  { label: 'آروم و سبک', sub: 'ملایم و بی‌دردسر', at: 1.5, n: 1, ok: 'سبک، چشم.' },
]
const SWEET = [
  { label: 'تلخ', sub: 'بی‌شکر', at: 0.5, n: 0 },
  { label: 'کمی شیرین', sub: 'یه حبه کافیه', at: 4, n: 1 },
  { label: 'شیرین', sub: 'هرچی شیرین‌تر بهتر', at: 8.5, n: 2 },
]
const TEMPS: [Temp, string][] = [
  ['all', 'همه'],
  ['hot', 'گرم'],
  ['cold', 'خنک'],
]
/** three on the counter at a time */
const SERVE = 3
const ROUNDS = 3
const KEY = 'abi:barista'
const FRESH: Talk = { step: 0, answers: [null, null], temp: 'all', page: 0 }
const ART = '/brand/flavor/bozorgmehr-v8'

/**
 * «از بزرگمهر بپرس» (the flavour map) on the menu: Bozorgmehr, the café's owner and the face of its
 * brand, behind his counter (art drawn from his photos, design/references/17–20, in the café's own
 * line style, asking and serving). His line hangs under the scene in a speech bubble, and the guest's
 * three answers are big keys in it (how strong, how sweet; two dots say which question, a back arrow
 * on the second). Then he sets the three closest drinks on the counter, each with its name tag, and
 * right under his line come the same three as the menu's own cards (price, + key, tray).
 *
 * Only drinks are asked about (items with hot / cold); food never comes up. The path stays calm: a
 * pressed answer shows it was taken before the next line comes, the scene is brought back into view
 * when he serves, and the focus goes to his new line. The answers stay as chips that take you back to
 * that question; hot / cold narrows the three, «سه تای دیگه» brings the next three (of the closest
 * nine), «همه، به ترتیب» lists every drink in order. The talk is kept for the visit (sessionStorage),
 * so going to the list and back, or opening a drink, never loses it. Only CSS motion; the scene loads
 * only with this view (imported when the map opens). On a wide screen the talk stands beside the scene
 * and the cards run under both.
 */
export function FlavorMap(props: Props) {
  const { items, emblemOf } = props
  // the visit's talk comes back (this view only ever renders in the browser, after a tap)
  const [talk, setTalk] = useState<Talk>(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) ?? 'null') as Talk | null
      if (saved && [0, 1, 2].includes(saved.step)) return { ...FRESH, ...saved }
    } catch {}
    return FRESH
  })
  const [chosen, setChosen] = useState<number | null>(null)
  const [all, setAll] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const line = useRef<HTMLParagraphElement>(null)
  const moved = useRef(false)

  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, JSON.stringify(talk))
    } catch {}
  }, [talk])

  // after a step: his new line takes the focus, and the scene comes back into view if it scrolled off
  useEffect(() => {
    if (!moved.current) return
    moved.current = false
    line.current?.focus({ preventScroll: true })
    const s = stage.current
    if (!s) return
    const top = s.getBoundingClientRect().top
    const bar = parseFloat(getComputedStyle(s).scrollMarginTop) || 0
    if (top < bar - 4) s.scrollIntoView({ block: 'start', behavior: still() ? 'auto' : 'smooth' })
  }, [talk.step])

  const { step, answers, temp, page } = talk
  const served = step === 2
  const strong = answers[0] === null ? null : STRONG[answers[0]]!
  const sweet = answers[1] === null ? null : SWEET[answers[1]]!
  const ranked = useMemo(() => {
    const st = strong?.at ?? 5
    const sw = sweet?.at ?? 4
    return (
      items
        // drinks only (they are hot or cold); a cake has a sweetness too, but it is not «چی بنوشم؟»
        .filter((i) => i.temp !== null && i.strength !== null && i.sweetness !== null && i.status !== 'soldOut' && (temp === 'all' || i.temp === temp))
        // a drink with its drawing goes on the counter before one still waiting for it
        .map((i) => ({ i, d: Math.hypot(i.strength! - st, i.sweetness! - sw) + (i.image ? 0 : 0.6) }))
        .sort((a, b) => a.d - b.d)
        .map((r) => r.i)
    )
  }, [items, temp, strong, sweet])
  // the closest nine, three at a time; farther ones are in «همه، به ترتیب»
  const rounds = Math.max(1, Math.min(ROUNDS, Math.ceil(ranked.length / SERVE)))
  const round = page % rounds
  const counter = ranked.slice(round * SERVE, round * SERVE + SERVE)
  const list = all ? ranked : counter

  const go = (next: Partial<Talk>) => {
    moved.current = next.step !== undefined && next.step !== step
    setTalk((t) => ({ ...t, ...next }))
  }
  // a pressed answer stays pressed for a beat, so the guest sees it was taken, then he answers
  const answer = (k: number) => {
    if (chosen !== null) return
    const nextAnswers: Talk['answers'] = [...answers]
    nextAnswers[step as 0 | 1] = k
    const next = { answers: nextAnswers, page: 0, step: (step === 0 && nextAnswers[1] === null ? 1 : 2) as Talk['step'] }
    setAll(false)
    if (still()) return go(next)
    setChosen(k)
    setTimeout(() => {
      setChosen(null)
      go(next)
    }, 260)
  }
  const restart = () => {
    setAll(false)
    go({ ...FRESH })
  }

  const ask = step === 0 ? STRONG : SWEET
  const say =
    step === 0
      ? 'سلام! من بزرگمهرم. امروز چی لازم داری؟'
      : step === 1
        ? `${strong?.ok ?? ''} با شیرینی چطوری؟`
        : counter.length
          ? round === 0
            ? 'بفرما، اینا رو برات گذاشتم!'
            : 'اینم سه تای دیگه.'
          : `${temp === 'cold' ? 'خنکِ' : 'گرمِ'} این سلیقه رو الان نداریم.`

  return (
    <section className={styles.map} aria-labelledby="map-title">
      <div className="wrap">
        <header className={shelf.strip}>
          <span className={`${shelf.disc} ${styles.face}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${ART}-face.webp`} alt="" width={72} height={72} decoding="async" />
          </span>
          <h2 id="map-title" className={`display ${shelf.title}`}>
            از بزرگمهر بپرس
          </h2>
          <p className={shelf.when}>
            <span>دو سؤال، سه نوشیدنی</span>
          </p>
        </header>

        <div ref={stage} className={styles.stage}>
          <div className={styles.scene} data-served={served || undefined}>
            <Image className={styles.pose} src={`${ART}-ask.webp`} alt="" width={1536} height={1024} sizes="(min-width: 1000px) 560px, 92vw" priority />
            <Image className={`${styles.pose} ${styles.serve}`} src={`${ART}-serve.webp`} alt="" width={1536} height={1024} sizes="(min-width: 1000px) 560px, 92vw" />
            {served && counter.length > 0 && (
              <ul key={`${round}-${temp}-${answers.join()}`} className={styles.counter} aria-label="روی پیشخوان">
                {counter.map((i, k) => (
                  <li key={i.slug} className={styles.served} style={{ ['--k' as string]: k }}>
                    <button type="button" className={styles.servedKey} onClick={() => props.onOpen(i.slug)}>
                      {i.image ? (
                        <Image className={styles.servedArt} src={i.image.src} alt="" width={200} height={200} sizes="120px" />
                      ) : (
                        <span className={styles.blank}>
                          <Emblem name={emblemOf(i)} size={24} />
                        </span>
                      )}
                      <span className={styles.tag}>
                        <b>{i.title}</b>
                        {props.showPrices && <small>{formatPrice(i.price)}</small>}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className={styles.bubble}>
            <div key={step} className={styles.say}>
              <div className={styles.head}>
                {step === 1 && (
                  <button type="button" className={styles.back} onClick={() => go({ step: 0 })} aria-label="برگرد به سؤال قبل">
                    <Arrow />
                  </button>
                )}
                <b className={styles.name}>بزرگمهر</b>
                {!served && (
                  <span className={styles.dots} role="img" aria-label={`سؤال ${toFaDigits(step + 1)} از ۲`}>
                    <i data-on="" />
                    <i data-on={step === 1 ? '' : undefined} />
                  </span>
                )}
              </div>
              <p ref={line} className={`display ${styles.line}`} tabIndex={-1} aria-live="polite">
                {say}
              </p>
              {!served ? (
                <div className={styles.answers} role="group" aria-label={say}>
                  {ask.map((a, k) => (
                    <button
                      key={a.label}
                      type="button"
                      className={`btn btn--ghost ${styles.answer}`}
                      aria-pressed={chosen === k || answers[step as 0 | 1] === k}
                      onClick={() => answer(k)}
                    >
                      <Marks n={a.n} kind={step === 0 ? 'bean' : 'cube'} />
                      <span className={styles.answerText}>
                        <b>{a.label}</b>
                        <small>{a.sub}</small>
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className={styles.said}>
                  {[strong, sweet].map(
                    (a, k) =>
                      a && (
                        <button key={k} type="button" className={`toggle ${styles.chip}`} onClick={() => go({ step: k as 0 | 1 })} aria-label={`عوض کردن «${a.label}»`}>
                          {a.label}
                          <Pen />
                        </button>
                      ),
                  )}
                  <button type="button" className={styles.link} onClick={restart}>
                    از اول
                  </button>
                </div>
              )}
            </div>
          </div>

          {served && (
            <div className={styles.results}>
              <div className={styles.temps} role="group" aria-label="گرم یا خنک">
                {TEMPS.map(([t, label]) => (
                  <button key={t} type="button" className={`toggle ${styles.temp}`} aria-pressed={temp === t} onClick={() => go({ temp: t, page: 0 })}>
                    {t !== 'all' && <i className={styles.dot} data-t={t} aria-hidden="true" />}
                    {label}
                  </button>
                ))}
              </div>
              {list.length > 0 && (
                <div className={rowStyles.sheet}>
                  <ul key={`${round}-${temp}-${all}-${answers.join()}`} className={`${rowStyles.list} ${styles.deal}`}>
                    {list.map((it) => (
                      <ItemRow key={it.slug} item={it} emblem={emblemOf(it)} showPrices={props.showPrices} onOpen={props.onOpen} onAdd={props.onAdd} />
                    ))}
                  </ul>
                </div>
              )}
              {ranked.length > SERVE && (
                <div className={styles.keys}>
                  {rounds > 1 && !all && (
                    <button type="button" className="btn" onClick={() => go({ page: page + 1 })}>
                      {round === rounds - 1 ? 'از سه تای اول' : 'سه تای دیگه'}
                      <small className={styles.round}>
                        {toFaDigits(round + 1)} از {toFaDigits(rounds)}
                      </small>
                    </button>
                  )}
                  <button type="button" className="btn btn--ghost" aria-expanded={all} onClick={() => setAll((a) => !a)}>
                    {all ? 'فقط همین سه تا' : `همه، به ترتیب (${toFaDigits(ranked.length)})`}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Beans (how strong) or sugar cubes (how sweet) on an answer key; no sugar is a cube struck through. */
function Marks({ n, kind }: { n: number; kind: 'bean' | 'cube' }) {
  return (
    <span className={styles.marks} aria-hidden="true">
      {kind === 'cube' && n === 0 ? (
        <svg viewBox="0 0 14 14" width="15" height="15">
          <rect x="2" y="2" width="10" height="10" rx="2" fill="#fff" stroke="currentColor" strokeWidth="1.5" />
          <path d="M1.5 12.5l11-11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      ) : (
        Array.from({ length: n }, (_, k) =>
          kind === 'bean' ? (
            <svg key={k} viewBox="0 0 10 13" width="10" height="13">
              <ellipse cx="5" cy="6.5" rx="4.2" ry="5.8" fill="currentColor" />
              <path d="M5 1.6c-1.6 2.4-1.6 7.4 0 9.8" stroke="var(--mark-cut, var(--cream-soft))" strokeWidth="1.2" fill="none" />
            </svg>
          ) : (
            <svg key={k} viewBox="0 0 10 10" width="11" height="11">
              <rect x="0.8" y="0.8" width="8.4" height="8.4" rx="1.8" fill="#fff" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          ),
        )
      )}
    </span>
  )
}

function Pen() {
  return (
    <svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13.5 3.5l3 3L7 16H4v-3z" />
    </svg>
  )
}

/** back, in reading order: points to where the line started (right in Persian) */
function Arrow() {
  return (
    <svg className={styles.arrow} width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 4l6 6-6 6" />
    </svg>
  )
}
