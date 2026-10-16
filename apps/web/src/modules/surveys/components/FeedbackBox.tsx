'use client'

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { PublicQuestion } from '../queries'
import type { MapPlace, WayKey } from '../ways'
import { FirstAsk } from './FirstAsk'
import styles from './feedbackBox.module.css'

export type Way =
  | { key: 'survey'; surveyId: string; slug: string; title: string; count: number; first?: PublicQuestion }
  | { key: 'voice'; minutes: number }
  | { key: 'map'; places: MapPlace[]; city: string }
  | { key: 'insta'; handle: string; href: string }

const TAB: Record<WayKey, string> = { survey: 'یک دقیقه', voice: 'با صدا', map: 'روی نقشه', insta: 'دایرکت' }

/**
 * «صندوق نظر»: the café's suggestion box, drawn, with one paper slip standing out of its slot for
 * each way to tell the café something. A slip is a tab: pulling it opens its way beside the box.
 */
export function FeedbackBox({ ways, titleId, head }: { ways: Way[]; titleId: string; head: ReactNode }) {
  const [on, setOn] = useState<WayKey>(ways[0].key)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const way = ways.find((w) => w.key === on) ?? ways[0]

  // arrows walk the slips (reading order, so right to left), Home/End jump
  const onKey = (e: KeyboardEvent, i: number) => {
    const n = ways.length
    const next = { ArrowLeft: i + 1, ArrowRight: i - 1, Home: 0, End: n - 1 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    const k = (next + n) % n
    setOn(ways[k].key)
    tabs.current[k]?.focus()
  }

  return (
    <div className={styles.box}>
      {head}
      <div className={styles.stage}>
        <div className={styles.slips} role="tablist" aria-label="راه‌های گفتن" aria-describedby={titleId} data-n={ways.length}>
          {ways.map((w, i) => (
            <button
              key={w.key}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`way-${w.key}`}
              aria-selected={w.key === on}
              aria-controls="way-panel"
              tabIndex={w.key === on ? 0 : -1}
              className={styles.slip}
              data-way={w.key}
              style={{ '--i': i } as React.CSSProperties}
              onClick={() => setOn(w.key)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <span className={styles.slipMark} aria-hidden="true" />
              <span className={styles.slipLabel}>{TAB[w.key]}</span>
            </button>
          ))}
        </div>
        {/* the same drawing twice, cut at the slot: the lid's far edge behind the slips, the rest in front */}
        {(['back', 'front'] as const).map((layer) => (
          <img
            key={layer}
            className={styles.art}
            data-layer={layer}
            src="/brand/feedback/box-800.webp"
            srcSet="/brand/feedback/box-800.webp 800w, /brand/feedback/box-1200.webp 1200w"
            sizes="(min-width: 900px) 496px, 92vw"
            alt=""
            width={800}
            height={787}
            loading="lazy"
            decoding="async"
          />
        ))}
        <p className={styles.plate} aria-hidden="true">
          <span>صندوق انتقادات</span>
          <span>و پیشنهادات آبی</span>
        </p>
      </div>

      <div id="way-panel" role="tabpanel" aria-labelledby={`way-${way.key}`} className={styles.panel} data-way={way.key} key={way.key}>
        <Panel way={way} />
      </div>
    </div>
  )
}

function Panel({ way }: { way: Way }) {
  switch (way.key) {
    case 'survey': {
      const promptId = 'way-survey-q'
      return (
        <>
          <p className={styles.meta}>
            {way.title} • {toFaDigits(way.count)} پرسش • بی‌نام
          </p>
          {way.first ? (
            <>
              <h3 id={promptId} className={styles.h3}>
                {way.first.prompt}
              </h3>
              <FirstAsk surveyId={way.surveyId} slug={way.slug} question={way.first} promptId={promptId} />
              <p className={styles.fine}>
                یکی را بزن؛ بقیه پرسش‌ها در صفحه خودش. <Link href={`/surveys/${way.slug}`}>از اول شروع کن</Link>
              </p>
            </>
          ) : (
            <>
              <h3 className={styles.h3}>چند پرسش کوتاه، کمتر از یک دقیقه</h3>
              <Link href={`/surveys/${way.slug}`} className="btn">
                شروع <span className="arrow arrow--fwd" aria-hidden="true" />
              </Link>
            </>
          )}
        </>
      )
    }
    case 'voice':
      return (
        <>
          <p className={styles.meta}>پیام صوتی • تا {toFaDigits(way.minutes)} دقیقه</p>
          <h3 className={styles.h3}>با صدای خودت بگو</h3>
          <p className={styles.text}>یک خاطره، یک حس یا یک پیشنهاد. خودت انتخاب می‌کنی فقط برای کافه بماند یا در «صداهای آبی» هم شنیده شود.</p>
          <Link href="/voices/record" className={`btn btn--clay ${styles.key}`}>
            ضبط پیام
          </Link>
        </>
      )
    case 'map':
      return (
        <>
          <p className={styles.meta}>روی نقشه • برای بقیه</p>
          <h3 className={styles.h3}>برای آدم‌های تازه بنویس</h3>
          <p className={styles.text}>چند خط از تجربه‌ات روی نقشه، به کسی که دنبال یک کافه در {way.city} می‌گردد کمک می‌کند ما را پیدا کند.</p>
          <div className={styles.keys}>
            {way.places.map((p) => (
              <a key={p.url} href={p.url} className="btn btn--cream" rel="noopener" target="_blank">
                {p.label}
              </a>
            ))}
          </div>
        </>
      )
    case 'insta':
      return (
        <>
          <p className={styles.meta}>اینستاگرام</p>
          <h3 className={styles.h3}>در دایرکت بگو</h3>
          <p className={styles.text}>اگر راحت‌تری، برای صفحه آبی در اینستاگرام پیام بفرست.</p>
          <a href={way.href} className={`btn btn--cream ${styles.key}`} rel="noopener" target="_blank">
            پیام به <span className="latin" dir="ltr">@{way.handle}</span>
          </a>
        </>
      )
  }
}
