'use client'

import Image from 'next/image'
import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { toFaDigits } from '@/lib/persian'
import type { Pick } from '../choices'
import type { Emblem as EmblemKey, Meal } from '../constants'
import { hourFa, type MealNow } from '../mood'
import type { MenuItemVM } from '../queries'
import { ItemRow } from './ItemRow'
import { MealGlyph } from './MealGlyph'
import rowStyles from './itemRow.module.css'
import styles from './flavorMap.module.css'

type Temp = 'any' | 'hot' | 'cold'
type Course = 'drink' | Exclude<Meal, 'always'>
type Props = {
  items: MenuItemVM[]
  /** the kitchen's meals (breakfast, dinner), each with its hours; none: he asks only about drinks */
  meals: MealNow[]
  emblemOf: (item: MenuItemVM) => EmblemKey
  /** «شام از ساعت ۱۹» for an item of a meal out of its hours (its + is closed, as on the menu) */
  closedOf: (item: MenuItemVM) => string | undefined
  showPrices: boolean
  onOpen: (slug: string) => void
  onAdd: (item: MenuItemVM, from: HTMLElement | null, pick?: Pick) => void
  onClose: () => void
}
type Mark = 'sun' | 'snow' | 'half' | 'bean' | 'cube' | 'meat' | 'leaf' | 'bowl' | Meal
type Answer = { label: string; sub: string; mark: Mark; n?: number; ok?: string; t?: Temp; at?: number; veg?: boolean | null; c?: Course }
type Question = { id: 'course' | 'temp' | 'strong' | 'sweet' | 'meat' | 'fill'; answers: Answer[] }
/** answers by the place of their question on his path (at most four: what, then three about a drink) */
type Talk = { step: number; answers: (number | null)[] }

/** His questions, one tap each, and a word for his reply to each. A drink: hot or cold, how strong,
 *  how sweet (a point on the items' 0–10 scale). A meal: meat or not, and how hungry (light is the
 *  lower prices of that meal, hearty the higher: a tray or a plate, not a fried egg or fries). */
const TEMP: Question = {
  id: 'temp',
  answers: [
    { label: 'خنک', sub: 'آیس، شربت، شیک', t: 'cold', ok: 'خنک، عالیه.', mark: 'snow' },
    { label: 'گرم', sub: 'چای و قهوه داغ', t: 'hot', ok: 'گرم، چشم.', mark: 'sun' },
    { label: 'فرقی نداره', sub: 'هر چی بهتره', t: 'any', ok: 'باشه.', mark: 'half' },
  ],
}
const STRONG: Question = {
  id: 'strong',
  answers: [
    { label: 'بیدارم کن', sub: 'قوی و پرانرژی', at: 9, n: 3, ok: 'قوی، حتماً!', mark: 'bean' },
    { label: 'یه چیز معمولی', sub: 'نه خیلی قوی، نه سبک', at: 5, n: 2, ok: 'معمولی، باشه.', mark: 'bean' },
    { label: 'آروم و سبک', sub: 'ملایم و بی‌دردسر', at: 1.5, n: 1, ok: 'سبک، چشم.', mark: 'bean' },
  ],
}
const SWEET: Question = {
  id: 'sweet',
  answers: [
    { label: 'تلخ', sub: 'بی‌شکر', at: 0.5, n: 0, mark: 'cube' },
    { label: 'کمی شیرین', sub: 'یه حبه کافیه', at: 4, n: 1, mark: 'cube' },
    { label: 'شیرین', sub: 'هرچی شیرین‌تر بهتر', at: 8.5, n: 2, mark: 'cube' },
  ],
}
const MEAT: Question = {
  id: 'meat',
  answers: [
    { label: 'با گوشت', sub: 'مرغ، ژامبون یا گوشت', veg: false, ok: 'با گوشت، باشه.', mark: 'meat' },
    { label: 'گیاهی', sub: 'بی‌گوشت', veg: true, ok: 'گیاهی، چشم.', mark: 'leaf' },
    { label: 'فرقی نداره', sub: 'هر چی بهتره', veg: null, ok: 'باشه.', mark: 'half' },
  ],
}
const FILL: Question = {
  id: 'fill',
  answers: [
    { label: 'یه چیز سبک', sub: 'کم‌حجم و سرپایی', at: 0, n: 1, mark: 'bowl' },
    { label: 'معمولی', sub: 'نه کم، نه زیاد', at: 0.5, n: 2, mark: 'bowl' },
    { label: 'حسابی سیرم کن', sub: 'یه وعده کامل', at: 1, n: 3, mark: 'bowl' },
  ],
}
const SAY: Record<Question['id'], string> = {
  course: 'سلام! من بزرگمهرم. چی میل داری؟',
  temp: 'خنک می‌خوای یا گرم؟',
  strong: 'چقدر قوی باشه؟',
  sweet: 'با شیرینی چطوری؟',
  meat: 'با گوشت باشه یا گیاهی؟',
  fill: 'چقدر گرسنه‌ای؟',
}
/** how many he offers, closest first, three at a time */
const OFFER = 9
const SERVE = 3
const KEY = 'abi:barista'
const FRESH: Talk = { step: 0, answers: [null, null, null, null] }
const ART = '/brand/flavor/bozorgmehr-v8'

/**
 * «از بزرگمهر بپرس» (the flavour map): the «چی سفارش بدم؟» key opens it as a page of its own over
 * the menu. Bozorgmehr, the café's owner and the face of its brand, stands behind his counter (art
 * traced from his photos, design/references/17–20, two poses, asking and serving) and asks his
 * questions, each answered with one tap on a big key at the thumb. First what you'd like: a drink,
 * or one of the kitchen's meals (breakfast, dinner; only when the menu has them). A drink: hot or
 * cold, how strong, how sweet. A meal: meat or not, how hungry. Then he sets the three closest on his
 * counter, and under his line come what you said (chips that take you back to that question) and the
 * same three as the menu's own rows (price, + key, tray; a meal out of its hours says when it opens,
 * as on the menu); «سه تای دیگه» brings the next three of the closest nine.
 *
 * It closes with its ×, Esc or the phone's back (it is a step in the history), and the menu is where
 * it was; opening an item goes over it and comes back to it. The page behind holds still; an item put
 * on the tray shows it on its own row (the + turns into its count). The talk is kept for the visit
 * (sessionStorage). Only CSS motion; the scene loads only with this view.
 */
export function FlavorMap(props: Props) {
  const { items, meals, emblemOf, onClose } = props
  // what you'd like: a drink, or a meal of the kitchen (with its hours)
  const COURSE = useMemo<Question>(
    () => ({
      id: 'course',
      answers: [
        { label: 'نوشیدنی', sub: 'قهوه، چای، شربت', c: 'drink', ok: 'نوشیدنی، چشم.', mark: 'always' },
        ...meals.map((m): Answer => ({ label: m.label, sub: `از ساعت ${hourFa(m.from)} تا ${hourFa(m.to)}`, c: m.meal, ok: `${m.label}، عالیه.`, mark: m.meal })),
      ],
    }),
    [meals],
  )
  const hasCourse = meals.length > 0
  const pathOf = (answers: Talk['answers']): Question[] => {
    if (!hasCourse) return [TEMP, STRONG, SWEET]
    const c = answers[0] === null ? 'drink' : COURSE.answers[answers[0]!]?.c
    return [COURSE, ...(c === 'drink' ? [TEMP, STRONG, SWEET] : [MEAT, FILL])]
  }
  const [talk, setTalk] = useState<Talk>(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) ?? 'null') as Talk | null
      const fits = saved && saved.answers?.length === 4 && saved.step >= 0 && saved.step <= pathOf(saved.answers).length
      if (fits && (saved.answers[0] === null || saved.answers[0] < (hasCourse ? COURSE.answers.length : TEMP.answers.length))) return saved
    } catch {}
    return FRESH
  })
  const [chosen, setChosen] = useState<number | null>(null)
  const [at, setAt] = useState(0)
  const panel = useRef<HTMLDivElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const line = useRef<HTMLParagraphElement>(null)
  const moved = useRef(false)

  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, JSON.stringify(talk))
    } catch {}
  }, [talk])

  // a step in the history (the phone's back closes it), the page behind held still, the focus inside
  // and given back to the key when it closes
  useEffect(() => {
    const from = document.activeElement as HTMLElement | null
    if (!history.state?.abiMap) history.pushState({ ...history.state, abiMap: true }, '')
    const onPop = () => {
      if (!history.state?.abiMap) onClose()
    }
    addEventListener('popstate', onPop)
    const root = document.documentElement
    const was = root.style.overflow
    root.style.overflow = 'hidden'
    title.current?.focus({ preventScroll: true })
    return () => {
      removeEventListener('popstate', onPop)
      root.style.overflow = was
      from?.focus?.({ preventScroll: true })
    }
  }, [onClose])
  const close = () => (history.state?.abiMap ? history.back() : onClose())

  // after a step: his new line takes the focus, and the sheet goes back to its top
  useEffect(() => {
    if (!moved.current) return
    moved.current = false
    line.current?.focus({ preventScroll: true })
    panel.current?.scrollTo({ top: 0, behavior: still() ? 'auto' : 'smooth' })
  }, [talk.step])

  const { step, answers } = talk
  const path = pathOf(answers)
  const served = step === path.length
  const got = (id: Question['id']) => {
    const n = path.findIndex((q) => q.id === id)
    return n === -1 || answers[n] === null ? null : (path[n]!.answers[answers[n]!] ?? null)
  }
  const course: Course = got('course')?.c ?? 'drink'
  const meal = course === 'drink' ? null : (meals.find((m) => m.meal === course) ?? null)
  const temp = got('temp')
  const strong = got('strong')
  const sweet = got('sweet')
  const meat = got('meat')
  const fill = got('fill')
  const offer = useMemo(() => {
    if (meal) {
      // the meal's own items; how filling is where its price stands among that meal's (a missing price is in the middle)
      const pool = meal.categories.flatMap((c) => c.items).filter((i) => i.status !== 'soldOut')
      const prices = pool.map((i) => i.price).filter((p): p is number => p !== null).sort((a, b) => a - b)
      const rank = (i: MenuItemVM) => (i.price === null || prices.length < 2 ? 0.5 : prices.indexOf(i.price) / (prices.length - 1))
      const want = fill?.at ?? 0.5
      return pool
        .filter((i) => meat?.veg == null || !hasMeat(i) === meat.veg)
        .map((i) => ({ i, d: Math.abs(rank(i) - want) + (i.image ? 0 : 0.15) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, OFFER)
        .map((r) => r.i)
    }
    const t = temp?.t ?? 'any'
    const st = strong?.at ?? 5
    const sw = sweet?.at ?? 4
    return (
      items
        // drinks only (they are hot or cold); a cake has a sweetness too, but it is not a drink
        .filter((i) => i.temp !== null && i.strength !== null && i.sweetness !== null && i.status !== 'soldOut' && (t === 'any' || i.temp === t))
        // a drink with its drawing goes before one still waiting for it
        .map((i) => ({ i, d: Math.hypot(i.strength! - st, i.sweetness! - sw) + (i.image ? 0 : 0.6) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, OFFER)
        .map((r) => r.i)
    )
  }, [items, meal, meat, fill, temp, strong, sweet])
  // three at a time; «سه تای دیگه» brings the next three of the closest nine
  const rounds = Math.max(1, Math.ceil(offer.length / SERVE))
  const round = at % rounds
  const three = offer.slice(round * SERVE, round * SERVE + SERVE)
  useEffect(() => setAt(0), [offer])

  const go = (next: Partial<Talk>) => {
    moved.current = next.step !== undefined && next.step !== step
    setTalk((t) => ({ ...t, ...next }))
  }
  // a pressed answer stays pressed for a beat, so the guest sees it was taken, then he answers;
  // after a changed answer he goes on to the first question still open, else serves again (a
  // changed «what» starts its own questions afresh)
  const answer = (k: number) => {
    if (chosen !== null || served) return
    const nextAnswers = [...answers]
    if (path[step]!.id === 'course' && answers[step] !== k) nextAnswers.fill(null)
    nextAnswers[step] = k
    const length = pathOf(nextAnswers).length
    const open = nextAnswers.findIndex((a, n) => a === null && n > step && n < length)
    const next = { answers: nextAnswers, step: open === -1 ? length : open }
    if (still()) return go(next)
    setChosen(k)
    setTimeout(() => {
      setChosen(null)
      go(next)
    }, 240)
  }

  const ask = served ? null : path[step]!
  // his reply to the last answer, then his next question
  const before = step > 0 ? (path[step - 1]!.answers[answers[step - 1]!]?.ok ?? '') : ''
  const say = ask
    ? ask.id === 'course'
      ? SAY.course
      : step === 0
        ? `سلام! من بزرگمهرم. ${SAY[ask.id]}`
        : `${before} ${SAY[ask.id]}`.trim()
    : offer.length
      ? round === 0
        ? meal && !meal.open
          ? `${meal.label} ${meal.tomorrow ? 'فردا ' : ''}از ساعت ${hourFa(meal.from)} سرو می‌شه. اینا رو برای اون موقع پیدا کردم.`
          : 'بفرما! این سه تا رو برات پیدا کردم.'
        : 'اینم سه تای دیگه.'
      : 'با این سلیقه چیزی نداریم. یه جواب رو عوض کن.'

  // on the page's body, so it stands over the site's bar (the menu lives in the page's own layer)
  return createPortal(
    <div className={styles.sheet} role="dialog" aria-modal="true" aria-labelledby="map-title" onKeyDown={(e) => e.key === 'Escape' && close()}>
      <div className={styles.backdrop} onClick={close} aria-hidden="true" />
      <div ref={panel} className={styles.panel} data-served={served || undefined}>
        <header className={styles.top}>
          <h2 id="map-title" ref={title} tabIndex={-1} className={`display ${styles.title}`}>
            از بزرگمهر بپرس
          </h2>
          {!served && (
            <span className={styles.dots} role="img" aria-label={`سؤال ${toFaDigits(step + 1)} از ${toFaDigits(path.length)}`}>
              {path.map((q, n) => (
                <i key={q.id} data-on={n <= step ? '' : undefined} />
              ))}
            </span>
          )}
          <button type="button" className={`btn btn--ghost btn--round ${styles.close}`} onClick={close} aria-label="بستن و برگشت به منو">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l10 10M15 5L5 15" />
            </svg>
          </button>
        </header>

        <div className={styles.scene} data-served={served || undefined}>
          <Image className={styles.pose} src={`${ART}-ask.webp`} alt="" width={1536} height={1024} sizes="(min-width: 600px) 560px, 100vw" priority data-tide-on />
          <Image className={`${styles.pose} ${styles.serve}`} src={`${ART}-serve.webp`} alt="" width={1536} height={1024} sizes="(min-width: 600px) 560px, 100vw" />
          {/* only those with their drawing stand on the counter (one still waiting for it is in the rows) */}
          {served && three.some((it) => it.image) && (
            <ul key={`${round}-${answers.join()}`} className={styles.counter} aria-label="روی پیشخوان">
              {three.map(
                (it, k) =>
                  it.image && (
                    <li key={it.slug} style={{ ['--k' as string]: k }}>
                      <button type="button" className={styles.onCounter} onClick={() => props.onOpen(it.slug)} aria-label={`دیدن «${it.title}»`}>
                        <Image className={styles.onCounterArt} src={it.image.src} alt="" width={200} height={200} sizes="96px" />
                      </button>
                    </li>
                  ),
              )}
            </ul>
          )}
        </div>

        <div className={styles.bubble}>
          <p key={`${step}-${offer.length > 0}`} ref={line} className={`display ${styles.line}`} tabIndex={-1} aria-live="polite">
            {say}
          </p>
        </div>

        {served && (
          <div className={styles.results}>
            {/* what you said, a tap takes you back to that question */}
            <div className={styles.said}>
              {path.map((q, k) => {
                const a = answers[k] === null ? null : q.answers[answers[k]!]
                return (
                  a && (
                    <button key={k} type="button" className={`toggle ${styles.chip}`} onClick={() => go({ step: k })} aria-label={`عوض کردن «${a.label}»`}>
                      {a.label}
                      <Pen />
                    </button>
                  )
                )
              })}
              <button type="button" className={styles.link} onClick={() => go({ ...FRESH })}>
                از اول
              </button>
            </div>
            {three.length > 0 && (
              <div className={rowStyles.sheet}>
                <ul key={`${round}-${answers.join()}`} className={`${rowStyles.list} ${styles.deal}`} aria-label="پیشنهادهای بزرگمهر">
                  {/* all three in the house dress («آبی کافه»), so his three read as one set, not three categories */}
                  {three.map((it) => (
                    <ItemRow key={it.slug} item={{ ...it, skin: undefined }} emblem={emblemOf(it)} showPrices={props.showPrices} onOpen={props.onOpen} onAdd={props.onAdd} closed={props.closedOf(it)} />
                  ))}
                </ul>
              </div>
            )}
            {rounds > 1 && (
              <button
                type="button"
                className={`btn ${styles.more}`}
                onClick={() => {
                  // the next three, and back up to see them set on his counter
                  setAt(at + 1)
                  panel.current?.scrollTo({ top: 0, behavior: still() ? 'auto' : 'smooth' })
                }}
              >
                {round === rounds - 1 ? 'از سه تای اول' : 'سه تای دیگه'}
                <small>
                  {toFaDigits(round + 1)} از {toFaDigits(rounds)}
                </small>
              </button>
            )}
          </div>
        )}

        {/* at the thumb: his question's three answers */}
        {ask && (
          <div className={styles.foot}>
            <div className={styles.answers} role="group" aria-label={say}>
              {ask.answers.map((a, k) => (
                <button key={a.label} type="button" className={`btn btn--ghost ${styles.answer}`} aria-pressed={chosen === k || answers[step] === k} onClick={() => answer(k)}>
                  <Marks a={a} />
                  <span className={styles.answerText}>
                    <b>{a.label}</b>
                    <small>{a.sub}</small>
                  </span>
                </button>
              ))}
            </div>
            {step > 0 && (
              <button type="button" className={styles.link} onClick={() => go({ step: step - 1 })}>
                سؤال قبل
              </button>
            )}
          </div>
        )}
      </div>
    </div>,
    document.body,
  )
}

/** Meat in it, read from its name, its line and its ingredients (an egg is not meat); a «بی‌گوشت» or
 *  vegan tag from the manager settles it, since not every item carries the tag. */
const MEAT_WORDS = new Set(['مرغ', 'ژامبون', 'بیکن', 'سوسیس', 'کالباس', 'گوشت', 'استیک', 'ماهی', 'میگو', 'تن', 'بوقلمون', 'پپرونی', 'همبرگر'])
function hasMeat(i: MenuItemVM): boolean {
  if (i.tags.includes('vegetarian') || i.tags.includes('vegan')) return false
  const words = [i.title, i.description ?? '', ...i.ingredients].join(' ').replace(/تخم[\s\u200c]?مرغ|بی[\s\u200c]?گوشت/g, '')
  return words.split(/[\s\u200c،,.()]+/).some((w) => MEAT_WORDS.has(w))
}

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** On an answer key: a sun or a snowflake (hot / cold), beans (how strong), sugar cubes (how sweet;
 *  no sugar is a cube struck through), the meal's own sign (what), a drumstick or a leaf (meat or
 *  not), bowls (how hungry). */
function Marks({ a }: { a: Answer }) {
  const { mark, n = 0 } = a
  if (mark === 'always' || mark === 'breakfast' || mark === 'lunch' || mark === 'dinner')
    return (
      <span className={styles.marks} data-mark={mark} aria-hidden="true">
        <MealGlyph meal={mark} size={28} />
      </span>
    )
  if (mark === 'sun' || mark === 'snow' || mark === 'half' || mark === 'meat' || mark === 'leaf')
    return (
      <span className={styles.marks} data-mark={mark} aria-hidden="true">
        <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {mark === 'sun' ? (
            <>
              <circle cx="10" cy="10" r="3.6" fill="currentColor" />
              <path d="M10 2v2.2M10 15.8V18M2 10h2.2M15.8 10H18M4.3 4.3l1.6 1.6M14.1 14.1l1.6 1.6M4.3 15.7l1.6-1.6M14.1 5.9l1.6-1.6" />
            </>
          ) : mark === 'snow' ? (
            <path d="M10 2v16M3.1 6l13.8 8M3.1 14l13.8-8M8 3.5l2 2 2-2M8 16.5l2-2 2 2" />
          ) : mark === 'meat' ? (
            <>
              <ellipse cx="12.3" cy="7.7" rx="5" ry="4" transform="rotate(-45 12.3 7.7)" fill="currentColor" />
              <path d="M9 11l-4 4" />
              <circle cx="4.2" cy="14.3" r="1.4" />
              <circle cx="5.7" cy="15.8" r="1.4" />
            </>
          ) : mark === 'leaf' ? (
            <>
              <path d="M4 16C4 8 9 3.5 17 3.5 17 11.5 12 16 4 16z" fill="currentColor" />
              <path d="M3 17l8-8" stroke="var(--mark-cut, var(--cream-soft))" />
            </>
          ) : (
            <>
              <circle cx="10" cy="10" r="7" />
              <path d="M10 3a7 7 0 0 1 0 14z" fill="currentColor" />
            </>
          )}
        </svg>
      </span>
    )
  return (
    <span className={styles.marks} aria-hidden="true">
      {mark === 'cube' && n === 0 ? (
        <svg viewBox="0 0 14 14" width="15" height="15">
          <rect x="2" y="2" width="10" height="10" rx="2" fill="#fff" stroke="currentColor" strokeWidth="1.5" />
          <path d="M1.5 12.5l11-11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      ) : (
        Array.from({ length: n }, (_, j) =>
          mark === 'bean' ? (
            <svg key={j} viewBox="0 0 10 13" width="10" height="13">
              <ellipse cx="5" cy="6.5" rx="4.2" ry="5.8" fill="currentColor" />
              <path d="M5 1.6c-1.6 2.4-1.6 7.4 0 9.8" stroke="var(--mark-cut, var(--cream-soft))" strokeWidth="1.2" fill="none" />
            </svg>
          ) : mark === 'bowl' ? (
            <svg key={j} viewBox="0 0 12 10" width="12" height="10">
              <path d="M1 4h10a5 5 0 0 1-10 0z" fill="currentColor" />
              <path d="M4.5 2.4c-.6-.7.6-1.1 0-1.8M7.5 2.4c-.6-.7.6-1.1 0-1.8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" fill="none" />
            </svg>
          ) : (
            <svg key={j} viewBox="0 0 10 10" width="11" height="11">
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
