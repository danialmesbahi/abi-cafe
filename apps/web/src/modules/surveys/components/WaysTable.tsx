/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import type { ReactNode } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { PublicQuestion } from '../queries'
import { FirstAsk } from './FirstAsk'
import styles from './waysTable.module.css'

export type Way =
  | { key: 'survey'; surveyId: string; slug: string; title: string; count: number; first?: PublicQuestion; then: string[] }
  | { key: 'voice'; minutes: number }
  | { key: 'map'; href: string; city: string }
  | { key: 'insta'; handle: string; href: string }

/**
 * «به آبی بگو»: a tile for each real way to tell the café something. Every tile is read the same
 * way, so a guest can tell at a glance which one is theirs: the wish it answers («یک دقیقه وقت
 * داری؟»), what they will do, how long it takes and who will see it, then one key and what happens
 * after it. The first three are told to the café (the survey, a voice, a direct message); the last,
 * a review on Google Maps, is told to everyone, so it closes the section as its own band.
 * Server-rendered; only the survey's first question runs in the browser.
 */
export function WaysTable({ ways, head }: { ways: Way[]; head: ReactNode }) {
  const toUs = ways.filter((w) => w.key !== 'map')
  const map = ways.find((w) => w.key === 'map')
  return (
    <div className={styles.table}>
      {head}
      {toUs.length > 0 && (
        <ul className={styles.tiles} data-n={toUs.length} data-survey={toUs[0].key === 'survey' || undefined}>
          {toUs.map((w) => (
            <li key={w.key} className={styles.tile} data-way={w.key}>
              <Tile way={w} />
            </li>
          ))}
        </ul>
      )}
      {map && map.key === 'map' && <MapBand way={map} />}
    </div>
  )
}

/** Short facts under a tile's title: how long, and who will see it. */
function Facts({ items }: { items: string[] }) {
  return (
    <ul className={styles.facts}>
      {items.map((f) => (
        <li key={f}>{f}</li>
      ))}
    </ul>
  )
}

function Tile({ way }: { way: Exclude<Way, { key: 'map' }> }) {
  switch (way.key) {
    case 'survey': {
      const promptId = 'way-survey-q'
      return (
        <>
          <img className={styles.postcard} src="/brand/feedback/survey-480.webp" srcSet="/brand/feedback/survey-480.webp 480w, /brand/feedback/survey-800.webp 800w" sizes="(min-width: 900px) 240px, 120px" alt="" width={480} height={480} loading="lazy" decoding="async" />
          <div className={styles.body}>
            <p className={styles.wish}>یک دقیقه وقت داری؟</p>
            <Facts items={[`${toFaDigits(way.count)} پرسش کوتاه`, 'بی‌نام', 'فقط ما می‌خوانیم']} />
            {way.first ? (
              <>
                <h3 id={promptId} className={`${styles.h3} ${styles.big}`}>
                  {way.first.prompt}
                </h3>
                <FirstAsk surveyId={way.surveyId} slug={way.slug} question={way.first} promptId={promptId} />
                <p className={styles.next}>
                  یکی را بزن؛ بقیه پرسش‌ها از همین‌جا ادامه دارد. <Link href={`/surveys/${way.slug}`}>از اول شروع کن</Link>
                </p>
                {way.then.length > 0 && (
                  <div className={styles.then}>
                    <p className={styles.thenHead}>بعدش می‌پرسیم</p>
                    <ol start={2}>
                      {way.then.map((q) => (
                        <li key={q}>{q}</li>
                      ))}
                    </ol>
                  </div>
                )}
              </>
            ) : (
              <>
                <h3 className={`${styles.h3} ${styles.big}`}>{way.title}</h3>
                <Link href={`/surveys/${way.slug}`} className={`btn ${styles.key}`}>
                  شروع <span className="arrow arrow--fwd" aria-hidden="true" />
                </Link>
              </>
            )}
          </div>
        </>
      )
    }
    case 'voice':
      return (
        <>
          <Phone />
          <div className={styles.body}>
            <p className={styles.wish}>حرفت در نوشتن جا نمی‌شود؟</p>
            <h3 className={styles.h3}>با صدای خودت بگو</h3>
            <Facts items={[`تا ${toFaDigits(way.minutes)} دقیقه`, 'شنیده شدنش با خودت']} />
            <ol className={styles.steps} aria-label="چطور">
              <li>گوشی را بردار</li>
              <li>حرفت را بزن</li>
              <li>گوش بده و بفرست</li>
            </ol>
            <Link href="/voices/record" className={`btn btn--clay ${styles.key} ${styles.stretch}`}>
              گوشی را بردار
            </Link>
          </div>
        </>
      )
    case 'insta':
      return (
        <div className={styles.body}>
          <p className={styles.wish}>جواب می‌خواهی؟</p>
          <h3 className={styles.h3}>در دایرکت اینستاگرام بپرس</h3>
          {/* a direct message thread as Instagram draws one: who, their line, and a message to send */}
          <div className={styles.dm} aria-hidden="true">
            <div className={styles.dmHead}>
              <span className={styles.ring}>
                <img src="/brand/logo-mark.svg" alt="" width={22} height={24} />
              </span>
              <span className={styles.dmWho}>
                <b className="latin" dir="ltr">
                  {way.handle}
                </b>
                <small>کافه آبی</small>
              </span>
              <InstaGlyph className={styles.dmGlyph} />
            </div>
            <p className={styles.bubble}>سلام! سؤال، پیشنهاد یا هر حرفی داری همین‌جا بنویس.</p>
            <p className={styles.compose}>
              <span>پیام…</span>
              <b>بفرست</b>
            </p>
          </div>
          <a href={way.href} className={`btn ${styles.key} ${styles.stretch}`} rel="noopener" target="_blank">
            <InstaGlyph className={styles.keyGlyph} />
            پیام در دایرکت
          </a>
          <p className={styles.next}>اینستاگرام باز می‌شود و پیامت مستقیم به خود ما می‌رسد.</p>
        </div>
      )
  }
}

/** Telling everyone: a review on Google Maps, as the band that closes the section. */
function MapBand({ way }: { way: Extract<Way, { key: 'map' }> }) {
  return (
    <section className={styles.band} aria-labelledby="way-map-title">
      <img className={styles.map} src="/brand/feedback/map-480.webp" srcSet="/brand/feedback/map-480.webp 480w, /brand/feedback/map-800.webp 800w" sizes="(min-width: 900px) 220px, 140px" alt="" width={480} height={480} loading="lazy" decoding="async" />
      <div className={styles.bandBody}>
        <p className={styles.wish}>دوست داری بقیه هم بدانند؟</p>
        <h3 id="way-map-title" className={styles.h3}>
          در گوگل مپ برای آبی بنویس
        </h3>
        <p className={styles.text}>چند ستاره و چند خط از تجربه‌ات، به کسی که دنبال یک کافه در {way.city} می‌گردد کمک می‌کند ما را پیدا کند.</p>
      </div>
      <div className={styles.bandAct}>
        <span className={styles.stars} aria-hidden="true">
          {Array.from({ length: 5 }, (_, i) => (
            <svg key={i} viewBox="0 0 24 24">
              <path d="M12 2.8l2.75 5.86 6.42.74-4.76 4.38 1.28 6.34L12 16.9l-5.69 3.22 1.28-6.34L2.83 9.4l6.42-.74z" />
            </svg>
          ))}
        </span>
        <a href={way.href} className={`btn btn--cream ${styles.key} ${styles.stretch}`} rel="noopener" target="_blank">
          نوشتن نظر در گوگل مپ
        </a>
        <p className={styles.next}>گوگل مپ باز می‌شود؛ ستاره بده و بنویس.</p>
      </div>
    </section>
  )
}

/** The red phone: at rest on its cradle, and picked up, ready to talk (shown on touch, hover or focus). */
function Phone() {
  const img = (state: 'rest' | 'up') => (
    <img
      className={state === 'rest' ? styles.phoneRest : styles.phoneUp}
      src={`/brand/feedback/phone-${state}-480.webp`}
      srcSet={`/brand/feedback/phone-${state}-480.webp 480w, /brand/feedback/phone-${state}-800.webp 800w`}
      sizes="(min-width: 900px) 200px, 132px"
      alt=""
      width={480}
      height={480}
      loading="lazy"
      decoding="async"
    />
  )
  return (
    <span className={styles.phone} aria-hidden="true">
      {img('rest')}
      {img('up')}
    </span>
  )
}

/** Instagram's own glyph, so the tile says where the message goes. */
function InstaGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5.2" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.3" cy="6.7" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  )
}
