/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import type { ReactNode } from 'react'
import { toFaDigits } from '@/lib/persian'
import { Waveform } from '@/ui/Waveform'
import type { PublicQuestion } from '../queries'
import { FirstAsk } from './FirstAsk'
import styles from './waysTable.module.css'

export type Way =
  | { key: 'survey'; surveyId: string; slug: string; title: string; count: number; first?: PublicQuestion }
  | { key: 'voice'; minutes: number }
  | { key: 'map'; href: string; city: string }
  | { key: 'insta'; handle: string; href: string; profile: string; city: string; name?: string; avatar?: string; posts?: string; followers?: string; following?: string }

/**
 * «به آبی بگو»: a tile for each real way to tell the café something, side by side in one row so
 * the section stays short. Every tile reads the same way, so a guest finds theirs at a glance: the
 * wish it answers («یک دقیقه وقت داری؟»), what they do, how long and who sees it, one key, and
 * what happens after it. The first three are told to the café; a review on Google Maps is told to
 * everyone, so it closes the section as a slim band.
 * Server-rendered; only the survey's first question runs in the browser.
 */
export function WaysTable({ ways, head }: { ways: Way[]; head: ReactNode }) {
  const toUs = ways.filter((w) => w.key !== 'map')
  const map = ways.find((w) => w.key === 'map')
  return (
    <div className={styles.table}>
      {head}
      {toUs.length > 0 && (
        <ul className={styles.tiles} data-n={toUs.length}>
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

const art = (name: string, cls: string, sizes = '(min-width: 900px) 112px, 88px') => (
  <img className={cls} src={`/brand/feedback/${name}-480.webp`} srcSet={`/brand/feedback/${name}-480.webp 480w, /brand/feedback/${name}-800.webp 800w`} sizes={sizes} alt="" width={480} height={480} loading="lazy" decoding="async" />
)

function Tile({ way }: { way: Exclude<Way, { key: 'map' }> }) {
  switch (way.key) {
    case 'survey': {
      const promptId = 'way-survey-q'
      return (
        <>
          {art('survey', styles.art)}
          <p className={styles.wish}>یک دقیقه وقت داری؟</p>
          {way.first ? (
            <h3 id={promptId} className={styles.h3}>
              {way.first.prompt}
            </h3>
          ) : (
            <h3 className={styles.h3}>{way.title}</h3>
          )}
          <Facts items={[`${toFaDigits(way.count)} پرسش کوتاه`, 'بی‌نام', 'فقط ما می‌خوانیم']} />
          {way.first ? (
            <>
              <FirstAsk surveyId={way.surveyId} slug={way.slug} question={way.first} promptId={promptId} />
              <p className={styles.next}>
                یکی را بزن؛ بقیه پرسش‌ها از همین‌جا ادامه دارد. <Link href={`/surveys/${way.slug}`}>از اول</Link>
              </p>
            </>
          ) : (
            <Link href={`/surveys/${way.slug}`} className={`btn ${styles.key}`}>
              شروع <span className="arrow arrow--fwd" aria-hidden="true" />
            </Link>
          )}
        </>
      )
    }
    case 'voice':
      return (
        <>
          <Phone />
          <p className={styles.wish}>حرفت در نوشتن جا نمی‌شود؟</p>
          <h3 className={styles.h3}>با صدای خودت بگو</h3>
          {/* the recorder the key opens, drawn at rest: a little cassette of the voices page, the site's own
              waveform, the time it allows; touched, the reels turn and the line fills with red */}
          <div className={styles.recorder} aria-hidden="true">
            <MiniTape />
            <span className={styles.wave}>
              <Waveform peaks={PEAKS} height={28} className={styles.waveRest} />
              <Waveform peaks={PEAKS} height={28} color="var(--red)" rest="var(--red)" className={styles.waveInk} />
            </span>
            <span className={styles.recTime}>
              {toFaDigits('0:00')} / {toFaDigits(`${way.minutes}:00`)}
            </span>
          </div>
          {/* three small promises, each in its own little frame */}
          <ul className={styles.notes}>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="8.5" />
                <path d="M12 7.5V12l3 2" />
              </svg>
              تا {toFaDigits(way.minutes)} دقیقه
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="8.5" r="3.5" />
                <path d="M5.5 19.5c1-3.4 3.6-5 6.5-5s5.5 1.6 6.5 5M4 4l16 16" />
              </svg>
              اسم لازم نیست
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="5.5" y="10.5" width="13" height="9.5" rx="2" />
                <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
              </svg>
              پخش با اجازه تو
            </li>
          </ul>
          {/* the path, in order (wide screens, where the tile has the room) */}
          <ol className={styles.steps} aria-label="چطور">
            <li>گوشی را بردار</li>
            <li>حرفت را بزن</li>
            <li>گوش بده و بفرست</li>
          </ol>
          <Link href="/voices/record" className={`btn btn--clay ${styles.key} ${styles.stretch}`}>
            <span className={styles.keyDot} aria-hidden="true" />
            گوشی را بردار
          </Link>
        </>
      )
    case 'insta': {
      const stats = [
        way.posts && { n: way.posts, label: 'پست' },
        way.followers && { n: way.followers, label: 'دنبال‌کننده' },
        way.following && { n: way.following, label: 'دنبال‌شده' },
      ].filter((x): x is { n: string; label: string } => Boolean(x))
      return (
        <>
          <p className={styles.wish}>جواب می‌خواهی؟</p>
          <h3 className={styles.h3}>در دایرکت بپرس</h3>
          {/* the café's real page, laid out as Instagram's own profile: its top bar, picture beside its counts,
              name and what it is, then its two keys */}
          <div className={styles.profile}>
            <p className={styles.igBar}>
              <InstaGlyph className={styles.igBarGlyph} />
              <b className="latin" dir="ltr">
                {way.handle}
              </b>
            </p>
            <div className={styles.profileTop}>
              <span className={styles.ring}>
                <img src={way.avatar ?? '/brand/logo-mark.svg'} alt="" width={96} height={96} decoding="async" />
              </span>
              {stats.length > 0 && (
                <dl className={styles.stats}>
                  {stats.map((s) => (
                    <div key={s.label}>
                      <dt>{s.label}</dt>
                      <dd>{toFaDigits(s.n)}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
            <p className={styles.who}>
              <b>{way.name ?? 'کافه آبی'}</b>
              <small>کافه گالری در {way.city}</small>
            </p>
            <div className={styles.profileKeys}>
              <a href={way.href} className={`btn ${styles.igKey}`} rel="noopener" target="_blank">
                <svg className={styles.keyGlyph} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 3 9.2 11.6M22 3l-7.5 18-3.3-8.1L3 9.5 22 3Z" />
                </svg>
                پیام
              </a>
              <a href={way.profile} className={`btn btn--cream ${styles.igKey}`} rel="noopener" target="_blank">
                دنبال کردن
              </a>
            </div>
          </div>
          <p className={styles.next}>پیامت مستقیم به دایرکت آبی می‌رسد و جوابت را همان‌جا می‌گیری.</p>
        </>
      )
    }
  }
}

/** A cassette the size of a word, from the voices page's tapes: its two reels turn when the tile is touched. */
function MiniTape() {
  return (
    <svg className={styles.miniTape} viewBox="0 0 48 30" aria-hidden="true">
      <rect x="1" y="1" width="46" height="28" rx="4" className={styles.mtShell} />
      <path d="M6 6h36M6 9.5h24" className={styles.mtLines} />
      <rect x="10" y="13" width="28" height="11" rx="5.5" className={styles.mtWindow} />
      {[17, 31].map((cx) => (
        <g key={cx} className={styles.mtReel} style={{ transformOrigin: `${cx}px 18.5px` }}>
          <circle cx={cx} cy="18.5" r="3.6" className={styles.mtHub} />
          <path d={`M${cx} 15.6v1.4M${cx} 20v1.4M${cx - 2.9} 18.5h1.4M${cx + 1.5} 18.5h1.4`} className={styles.mtTeeth} />
        </g>
      ))}
      <path d="M15 29l3-4h12l3 4" className={styles.mtFoot} />
    </svg>
  )
}

/** A calm spoken line for the recorder's waveform (a drawing, not a recording). */
const PEAKS = [0.08, 0.22, 0.4, 0.3, 0.55, 0.72, 0.5, 0.35, 0.62, 0.85, 0.6, 0.42, 0.3, 0.5, 0.68, 0.45, 0.25, 0.38, 0.58, 0.4, 0.22, 0.12, 0.3, 0.18, 0.08]

/** Telling everyone: a review on Google Maps, as the slim band that closes the section. */
function MapBand({ way }: { way: Extract<Way, { key: 'map' }> }) {
  return (
    <section className={styles.band} aria-labelledby="way-map-title">
      {art('map', styles.map, '(min-width: 900px) 120px, 80px')}
      <div className={styles.bandWords}>
        <p className={styles.wish}>دوست داری بقیه هم بدانند؟</p>
        <h3 id="way-map-title" className={styles.h3}>
          در گوگل مپ برای آبی بنویس
        </h3>
        <p className={styles.bandText}>چند ستاره و چند خط، به کسی که دنبال کافه‌ای در {way.city} می‌گردد کمک می‌کند ما را پیدا کند.</p>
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
      </div>
    </section>
  )
}

/** The red phone: at rest on its cradle, and picked up, ready to talk (on touch, hover or focus). */
function Phone() {
  const img = (state: 'rest' | 'up') => (
    <img
      className={state === 'rest' ? styles.phoneRest : styles.phoneUp}
      src={`/brand/feedback/phone-${state}-480.webp`}
      srcSet={`/brand/feedback/phone-${state}-480.webp 480w, /brand/feedback/phone-${state}-800.webp 800w`}
      sizes="(min-width: 900px) 150px, 112px"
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
