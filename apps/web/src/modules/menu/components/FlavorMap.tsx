'use client'

import Image from 'next/image'
import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { toFaDigits } from '@/lib/persian'
import { Emblem } from '@/ui/Emblem'
import type { Pick } from '../choices'
import type { Emblem as EmblemKey } from '../constants'
import type { MenuItemVM } from '../queries'
import { ItemCard } from './ItemCard'
import styles from './flavorMap.module.css'

type Temp = 'any' | 'hot' | 'cold'
type Props = {
  items: MenuItemVM[]
  emblemOf: (item: MenuItemVM) => EmblemKey
  showPrices: boolean
  onOpen: (slug: string) => void
  onAdd: (item: MenuItemVM, from: HTMLElement | null, pick?: Pick) => void
  onClose: () => void
}
type Step = 0 | 1 | 2 | 3
type Talk = { step: Step; answers: [number | null, number | null, number | null] }

/** His three questions, one tap each: hot or cold, how strong, how sweet (a point on the items' 0–10
 *  scale), and a word for his reply to each. */
const TEMP: { label: string; sub: string; t: Temp; ok: string; mark: 'sun' | 'snow' | 'half' }[] = [
  { label: 'خنک', sub: 'آیس، شربت، شیک', t: 'cold', ok: 'خنک، عالیه.', mark: 'snow' },
  { label: 'گرم', sub: 'چای و قهوه داغ', t: 'hot', ok: 'گرم، چشم.', mark: 'sun' },
  { label: 'فرقی نداره', sub: 'هر چی بهتره', t: 'any', ok: 'باشه.', mark: 'half' },
]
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
/** how many he offers, closest first, one at a time in the deck */
const OFFER = 9
const KEY = 'abi:barista'
const FRESH: Talk = { step: 0, answers: [null, null, null] }
const ART = '/brand/flavor/bozorgmehr-v8'

/**
 * «از بزرگمهر بپرس» (the flavour map): the «چی بنوشم؟» key opens it as a page of its own over the
 * menu. Bozorgmehr, the café's owner and the face of its brand, stands behind his counter (art traced
 * from his photos, design/references/17–20, two poses, asking and serving) and asks three questions,
 * each answered with one tap on a big key at the thumb: hot or cold, how strong, how sweet. Then he
 * offers the closest drinks (drinks only, never food), one at a time: the one in view stands on his
 * counter and comes as the menu's own card (price, + key, tray), swiped to the next («۲ از ۹»).
 * The answers stay at the thumb as chips that take you back to that question.
 *
 * It closes with its ×, Esc or the phone's back (it is a step in the history), and the menu is where
 * it was; opening a drink goes over it and comes back to it. The page behind holds still; a drink put
 * on the tray shows it on its own card (the + turns into its count). The talk is kept for the visit
 * (sessionStorage). Only CSS motion; the scene loads only with this view.
 */
export function FlavorMap(props: Props) {
  const { items, emblemOf, onClose } = props
  const [talk, setTalk] = useState<Talk>(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) ?? 'null') as Talk | null
      if (saved && [0, 1, 2, 3].includes(saved.step) && saved.answers?.length === 3) return saved
    } catch {}
    return FRESH
  })
  const [chosen, setChosen] = useState<number | null>(null)
  const [at, setAt] = useState(0)
  const panel = useRef<HTMLDivElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const line = useRef<HTMLParagraphElement>(null)
  const deck = useRef<HTMLUListElement>(null)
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
  const served = step === 3
  const temp = answers[0] === null ? null : TEMP[answers[0]]!
  const strong = answers[1] === null ? null : STRONG[answers[1]]!
  const sweet = answers[2] === null ? null : SWEET[answers[2]]!
  const offer = useMemo(() => {
    const t = temp?.t ?? 'any'
    const st = strong?.at ?? 5
    const sw = sweet?.at ?? 4
    return (
      items
        // drinks only (they are hot or cold); a cake has a sweetness too, but it is not «چی بنوشم؟»
        .filter((i) => i.temp !== null && i.strength !== null && i.sweetness !== null && i.status !== 'soldOut' && (t === 'any' || i.temp === t))
        // a drink with its drawing goes before one still waiting for it
        .map((i) => ({ i, d: Math.hypot(i.strength! - st, i.sweetness! - sw) + (i.image ? 0 : 0.6) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, OFFER)
        .map((r) => r.i)
    )
  }, [items, temp, strong, sweet])
  const shown = offer[Math.min(at, offer.length - 1)]

  // the deck tells which drink is in view (the one on his counter): the card nearest its middle
  useEffect(() => {
    setAt(0)
    deck.current?.scrollTo({ left: 0 })
  }, [served, offer])
  const pitch = (d: HTMLElement) => (d.firstElementChild as HTMLElement).offsetWidth + parseFloat(getComputedStyle(d).columnGap || '0')
  const onDeck = () => {
    const d = deck.current
    if (!d?.firstElementChild) return
    setAt(Math.max(0, Math.min(offer.length - 1, Math.round(Math.abs(d.scrollLeft) / pitch(d)))))
  }
  // the keys under the deck turn it a card at a time (in Persian the next one is to the left)
  const turn = (k: number) => {
    const d = deck.current
    if (!d?.firstElementChild || k < 0 || k >= offer.length) return
    const rtl = getComputedStyle(d).direction === 'rtl'
    setAt(k)
    d.scrollTo({ left: (rtl ? -1 : 1) * k * pitch(d), behavior: still() ? 'auto' : 'smooth' })
  }

  const go = (next: Partial<Talk>) => {
    moved.current = next.step !== undefined && next.step !== step
    setTalk((t) => ({ ...t, ...next }))
  }
  // a pressed answer stays pressed for a beat, so the guest sees it was taken, then he answers;
  // after a changed answer he goes on to the first question still open, else serves again
  const answer = (k: number) => {
    if (chosen !== null || served) return
    const nextAnswers = [...answers] as Talk['answers']
    nextAnswers[step] = k
    const open = nextAnswers.findIndex((a, n) => a === null && n > step)
    const next = { answers: nextAnswers, step: (open === -1 ? 3 : open) as Step }
    if (still()) return go(next)
    setChosen(k)
    setTimeout(() => {
      setChosen(null)
      go(next)
    }, 240)
  }

  const ask = step === 0 ? TEMP : step === 1 ? STRONG : SWEET
  const say =
    step === 0
      ? 'سلام! من بزرگمهرم. خنک می‌خوای یا گرم؟'
      : step === 1
        ? `${temp?.ok ?? ''} چقدر قوی باشه؟`
        : step === 2
          ? `${strong?.ok ?? ''} با شیرینی چطوری؟`
          : offer.length
            ? 'بفرما! اینا رو برات پیدا کردم.'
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
            <span className={styles.dots} role="img" aria-label={`سؤال ${toFaDigits(step + 1)} از ۳`}>
              {[0, 1, 2].map((n) => (
                <i key={n} data-on={n <= step ? '' : undefined} />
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
          <Image className={styles.pose} src={`${ART}-ask.webp`} alt="" width={1536} height={1024} sizes="(min-width: 600px) 560px, 100vw" priority />
          <Image className={`${styles.pose} ${styles.serve}`} src={`${ART}-serve.webp`} alt="" width={1536} height={1024} sizes="(min-width: 600px) 560px, 100vw" />
          {served && shown && (
            <button key={shown.slug} type="button" className={styles.onCounter} onClick={() => props.onOpen(shown.slug)} aria-label={`دیدن «${shown.title}»`}>
              {shown.image ? (
                <Image className={styles.onCounterArt} src={shown.image.src} alt="" width={240} height={240} sizes="160px" />
              ) : (
                <span className={styles.blank}>
                  <Emblem name={emblemOf(shown)} size={28} />
                </span>
              )}
            </button>
          )}
        </div>

        <div className={styles.bubble}>
          <p key={`${step}-${offer.length > 0}`} ref={line} className={`display ${styles.line}`} tabIndex={-1} aria-live="polite">
            {say}
          </p>
        </div>

        {served && offer.length > 0 && (
          <div className={styles.offer}>
            <ul ref={deck} key={answers.join()} className={styles.deck} aria-label="پیشنهادهای بزرگمهر" onScroll={onDeck}>
              {offer.map((it) => (
                <ItemCard key={it.slug} item={it} emblem={emblemOf(it)} showPrices={props.showPrices} onOpen={props.onOpen} onAdd={props.onAdd} />
              ))}
            </ul>
            {offer.length > 1 && (
              <div className={styles.turns}>
                <button type="button" className={`btn btn--ghost btn--round ${styles.turn}`} onClick={() => turn(at - 1)} disabled={at === 0} aria-label="قبلی">
                  <Chevron back />
                </button>
                <span className={styles.count} aria-live="polite">
                  {toFaDigits(at + 1)} از {toFaDigits(offer.length)}
                </span>
                <button type="button" className={`btn btn--ghost btn--round ${styles.turn}`} onClick={() => turn(at + 1)} disabled={at >= offer.length - 1} aria-label="بعدی">
                  <Chevron />
                </button>
              </div>
            )}
          </div>
        )}

        {/* at the thumb: his question's three answers, or (served) what you said, to change it */}
        <div className={styles.foot}>
          {!served ? (
            <>
              <div className={styles.answers} role="group" aria-label={say}>
                {ask.map((a, k) => (
                  <button key={a.label} type="button" className={`btn btn--ghost ${styles.answer}`} aria-pressed={chosen === k || answers[step] === k} onClick={() => answer(k)}>
                    <Marks step={step} k={k} />
                    <span className={styles.answerText}>
                      <b>{a.label}</b>
                      <small>{a.sub}</small>
                    </span>
                  </button>
                ))}
              </div>
              {step > 0 && (
                <button type="button" className={styles.link} onClick={() => go({ step: (step - 1) as Step })}>
                  سؤال قبل
                </button>
              )}
            </>
          ) : (
            <div className={styles.said}>
              {[temp, strong, sweet].map(
                (a, k) =>
                  a && (
                    <button key={k} type="button" className={`toggle ${styles.chip}`} onClick={() => go({ step: k as Step })} aria-label={`عوض کردن «${a.label}»`}>
                      {a.label}
                      <Pen />
                    </button>
                  ),
              )}
              <button type="button" className={styles.link} onClick={() => go({ ...FRESH })}>
                از اول
              </button>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** On an answer key: a sun or a snowflake (hot / cold), beans (how strong) or sugar cubes (how sweet;
 *  no sugar is a cube struck through). */
function Marks({ step, k }: { step: Step; k: number }) {
  if (step === 0) {
    const mark = TEMP[k]!.mark
    return (
      <span className={styles.marks} data-mark={mark} aria-hidden="true">
        <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          {mark === 'sun' ? (
            <>
              <circle cx="10" cy="10" r="3.6" fill="currentColor" />
              <path d="M10 2v2.2M10 15.8V18M2 10h2.2M15.8 10H18M4.3 4.3l1.6 1.6M14.1 14.1l1.6 1.6M4.3 15.7l1.6-1.6M14.1 5.9l1.6-1.6" />
            </>
          ) : mark === 'snow' ? (
            <path d="M10 2v16M3.1 6l13.8 8M3.1 14l13.8-8M8 3.5l2 2 2-2M8 16.5l2-2 2 2" />
          ) : (
            <>
              <circle cx="10" cy="10" r="7" />
              <path d="M10 3a7 7 0 0 1 0 14z" fill="currentColor" />
            </>
          )}
        </svg>
      </span>
    )
  }
  const n = (step === 1 ? STRONG : SWEET)[k]!.n
  return (
    <span className={styles.marks} aria-hidden="true">
      {step === 2 && n === 0 ? (
        <svg viewBox="0 0 14 14" width="15" height="15">
          <rect x="2" y="2" width="10" height="10" rx="2" fill="#fff" stroke="currentColor" strokeWidth="1.5" />
          <path d="M1.5 12.5l11-11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      ) : (
        Array.from({ length: n }, (_, j) =>
          step === 1 ? (
            <svg key={j} viewBox="0 0 10 13" width="10" height="13">
              <ellipse cx="5" cy="6.5" rx="4.2" ry="5.8" fill="currentColor" />
              <path d="M5 1.6c-1.6 2.4-1.6 7.4 0 9.8" stroke="var(--mark-cut, var(--cream-soft))" strokeWidth="1.2" fill="none" />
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

/** next / previous in reading order: in Persian the next one is to the left */
function Chevron({ back }: { back?: boolean }) {
  return (
    <svg className={styles.chevron} data-back={back || undefined} width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4l-6 6 6 6" />
    </svg>
  )
}
