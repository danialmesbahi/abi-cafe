/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import type { ReactNode } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { PublicQuestion } from '../queries'
import type { Tally } from '../tally'
import { FirstAsk } from './FirstAsk'
import { HomeJars } from './HomeJars'
import styles from './waysTable.module.css'

export type Way =
  | { key: 'survey'; surveyId: string; slug: string; title: string; count: number; first?: PublicQuestion; tally?: Tally }
  | { key: 'voice'; minutes: number }
  | { key: 'map'; href: string; city: string }
  | { key: 'insta'; handle: string; href: string; profile: string; city: string; name?: string; avatar?: string; posts?: string; followers?: string; following?: string }

/**
 * «به آبی بگو»: the café's counter. On its edge stand the survey's jars (its first question, a
 * bean in the guest's jar: JarShelf) and, at the far end, the red phone for a voice. Below the
 * edge the counter's cobalt tiles carry two cards for telling the café elsewhere: a direct message
 * on Instagram and a review on Google Maps. Everything a guest can do here is one tap.
 * Server-rendered; only the jars run in the browser.
 */
export function WaysTable({ ways, head }: { ways: Way[]; head: ReactNode }) {
  const survey = ways.find((w) => w.key === 'survey')
  const voice = ways.find((w) => w.key === 'voice')
  const cards = [...ways.filter((w) => w.key === 'insta'), ...ways.filter((w) => w.key === 'map')]
  return (
    <div className={styles.ask}>
      {head}
      <div className={styles.counter}>
        {(survey || voice) && (
          <div className={styles.edge} data-voice={voice ? '' : undefined} data-survey={survey ? '' : undefined}>
            <span className={styles.front} aria-hidden="true" />
            {survey?.key === 'survey' && <Survey way={survey} />}
            {voice?.key === 'voice' && <Phone way={voice} />}
          </div>
        )}
        {cards.length > 0 && (
          <div className={styles.tiles} data-n={cards.length}>
            {cards.map((w) => (w.key === 'insta' ? <Insta key="insta" way={w} /> : w.key === 'map' ? <MapCard key="map" way={w} /> : null))}
          </div>
        )}
      </div>
    </div>
  )
}

function Survey({ way }: { way: Extract<Way, { key: 'survey' }> }) {
  const promptId = 'way-survey-q'
  const facts = [`${toFaDigits(way.count)} پرسش کوتاه`, 'بی‌نام', 'فقط ما می‌خوانیم']
  const jars = way.first && (way.first.type === 'mood' || way.first.type === 'single')
  return (
    <section className={styles.survey} aria-labelledby={promptId}>
      <div className={styles.words}>
        <p className={styles.wish}>یک دقیقه وقت داری؟</p>
        <h3 id={promptId} className={styles.h3}>
          {way.first?.prompt ?? way.title}
        </h3>
        <p className={styles.facts}>{facts.join(' • ')}</p>
      </div>
      {way.first && jars ? (
        <HomeJars surveyId={way.surveyId} slug={way.slug} count={way.count} question={way.first} tally={way.tally ?? null} promptId={promptId} />
      ) : way.first ? (
        <FirstAsk surveyId={way.surveyId} slug={way.slug} question={way.first} promptId={promptId} />
      ) : (
        <Link href={`/surveys/${way.slug}`} className="btn btn--clay">
          شروع <span className="arrow arrow--fwd" aria-hidden="true" />
        </Link>
      )}
    </section>
  )
}

/** The red phone at the far end of the counter: at rest on its cradle, picked up on touch. */
function Phone({ way }: { way: Extract<Way, { key: 'voice' }> }) {
  const img = (state: 'rest' | 'up') => (
    <img
      className={state === 'rest' ? styles.phoneRest : styles.phoneUp}
      src={`/brand/feedback/phone-${state}-480.webp`}
      srcSet={`/brand/feedback/phone-${state}-480.webp 480w, /brand/feedback/phone-${state}-800.webp 800w`}
      sizes="(min-width: 900px) 180px, 132px"
      alt=""
      width={480}
      height={480}
      loading="lazy"
      decoding="async"
    />
  )
  return (
    <section className={styles.voice} aria-labelledby="way-voice-title">
      <div className={styles.words}>
        <p className={styles.wish}>حرفت در نوشتن جا نمی‌شود؟</p>
        <h3 id="way-voice-title" className={styles.h3}>
          با صدای خودت بگو
        </h3>
        <p className={styles.facts}>تا {toFaDigits(way.minutes)} دقیقه • اسم لازم نیست • پخش فقط با اجازه تو</p>
      </div>
      <Link href="/voices/record" className={styles.phone} tabIndex={-1} aria-hidden="true">
        {img('rest')}
        {img('up')}
      </Link>
      <div className={styles.lift}>
        <Link href="/voices/record" className="btn btn--clay">
          <span className={styles.recDot} aria-hidden="true" />
          گوشی را بردار
        </Link>
      </div>
    </section>
  )
}

/** A card on the counter's tiles: the café's real Instagram page, one tap to its direct messages. */
function Insta({ way }: { way: Extract<Way, { key: 'insta' }> }) {
  const stats = [
    way.posts && { n: way.posts, label: 'پست' },
    way.followers && { n: way.followers, label: 'دنبال‌کننده' },
  ].filter((x): x is { n: string; label: string } => Boolean(x))
  return (
    <section className={styles.card} aria-labelledby="way-insta-title">
      <span className={styles.ring}>
        <img src={way.avatar ?? '/brand/logo-mark.svg'} alt="" width={96} height={96} loading="lazy" decoding="async" />
      </span>
      <div className={styles.cardWords}>
        <p className={styles.wish}>جواب می‌خواهی؟</p>
        <h3 id="way-insta-title" className={styles.h4}>
          در دایرکت بپرس
        </h3>
        <p className={styles.who}>
          <b>{way.name ?? 'کافه آبی'}</b>{' '}
          <span className="latin" dir="ltr">
            @{way.handle}
          </span>
        </p>
        {stats.length > 0 && <p className={styles.who}>{stats.map((s) => `${toFaDigits(s.n)} ${s.label}`).join(' • ')}</p>}
      </div>
      <div className={styles.cardKeys}>
        <a href={way.href} className="btn" rel="noopener" target="_blank">
          <svg className={styles.glyph} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 3 9.2 11.6M22 3l-7.5 18-3.3-8.1L3 9.5 22 3Z" />
          </svg>
          پیام
        </a>
        <a href={way.profile} className="btn btn--cream" rel="noopener" target="_blank">
          دنبال کردن
        </a>
      </div>
    </section>
  )
}

/** A card on the counter's tiles: a review on Google Maps, for guests still looking for a café. */
function MapCard({ way }: { way: Extract<Way, { key: 'map' }> }) {
  return (
    <section className={styles.card} aria-labelledby="way-map-title">
      <img className={styles.map} src="/brand/feedback/map-480.webp" srcSet="/brand/feedback/map-480.webp 480w, /brand/feedback/map-800.webp 800w" sizes="88px" alt="" width={480} height={480} loading="lazy" decoding="async" />
      <div className={styles.cardWords}>
        <p className={styles.wish}>دوست داری بقیه هم بدانند؟</p>
        <h3 id="way-map-title" className={styles.h4}>
          در گوگل مپ بنویس
        </h3>
        <p className={styles.who}>چند ستاره و چند خط، به کسی که دنبال کافه‌ای در {way.city} می‌گردد کمک می‌کند.</p>
      </div>
      <div className={styles.cardKeys}>
        <a href={way.href} className="btn btn--cream" rel="noopener" target="_blank">
          <span className={styles.stars} aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <svg key={i} viewBox="0 0 24 24">
                <path d="M12 2.8l2.75 5.86 6.42.74-4.76 4.38 1.28 6.34L12 16.9l-5.69 3.22 1.28-6.34L2.83 9.4l6.42-.74z" />
              </svg>
            ))}
          </span>
          نوشتن نظر
        </a>
      </div>
    </section>
  )
}
