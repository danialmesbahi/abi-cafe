/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import type { ReactNode } from 'react'
import { toFaDigits } from '@/lib/persian'
import { Cassette } from '@/modules/voices/components/Cassette'
import type { PublicQuestion } from '../queries'
import { FirstAsk } from './FirstAsk'
import styles from './waysTable.module.css'

export type Way =
  | { key: 'survey'; surveyId: string; slug: string; title: string; count: number; first?: PublicQuestion }
  | { key: 'voice'; minutes: number }
  | { key: 'map'; href: string; city: string }
  | { key: 'insta'; handle: string; href: string; name?: string; avatar?: string; posts?: string; followers?: string }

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
          <p className={styles.text}>
            گوشی را بردار و همان‌طور که پشت میز حرف می‌زنی، برای ما بگو؛ تا {toFaDigits(way.minutes)} دقیقه. بعد خودت گوش می‌دهی و اگر خواستی، در «صداهای آبی» هم پخش
            می‌شود.
          </p>
          {/* the blank tape the recorder will fill, as on the voices page; its reels turn when the tile is touched */}
          <div className={styles.tape} aria-hidden="true">
            <Cassette shell="var(--cream)" blank />
          </div>
          <Link href="/voices/record" className={`btn btn--clay ${styles.key} ${styles.stretch}`}>
            <span className={styles.keyDot} aria-hidden="true" />
            گوشی را بردار
          </Link>
        </>
      )
    case 'insta':
      return (
        <>
          <InstaGlyph className={styles.glyph} />
          <p className={styles.wish}>جواب می‌خواهی؟</p>
          <h3 className={styles.h3}>در دایرکت بپرس</h3>
          {/* a new direct message as Instagram opens one: the café's real profile, then the message bar */}
          <div className={styles.dm}>
            <div className={styles.dmIntro}>
              <span className={styles.ring}>
                <img src={way.avatar ?? '/brand/logo-mark.svg'} alt="" width={96} height={96} decoding="async" />
              </span>
              <b className={styles.dmName}>{way.name ?? 'کافه آبی'}</b>
              <span className={styles.dmMeta}>
                <span className="latin" dir="ltr">
                  {way.handle}
                </span>{' '}
                • اینستاگرام
              </span>
              {(way.followers || way.posts) && (
                <span className={styles.dmMeta}>
                  {[way.followers && `${toFaDigits(way.followers)} دنبال‌کننده`, way.posts && `${toFaDigits(way.posts)} پست`].filter(Boolean).join(' • ')}
                </span>
              )}
            </div>
            <a href={way.href} className={`${styles.compose} ${styles.stretch}`} rel="noopener" target="_blank" data-key>
              <span className={styles.composeText}>پیام برای {way.name ?? 'آبی'}…</span>
              <span className={styles.send} aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round">
                  <path d="M22 3 9.2 11.6M22 3l-7.5 18-3.3-8.1L3 9.5 22 3Z" />
                </svg>
              </span>
            </a>
          </div>
          <p className={styles.next}>سؤال، پیشنهاد یا هر حرفی؛ جوابش را خود ما در اینستاگرام می‌دهیم.</p>
        </>
      )
  }
}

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
