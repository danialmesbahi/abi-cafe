/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import type { ReactNode } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { PublicQuestion } from '../queries'
import type { WayKey } from '../ways'
import { FirstAsk } from './FirstAsk'
import styles from './waysTable.module.css'

export type Way =
  | { key: 'survey'; surveyId: string; slug: string; title: string; count: number; first?: PublicQuestion }
  | { key: 'voice'; minutes: number }
  | { key: 'map'; href: string; city: string }
  | { key: 'insta'; handle: string; href: string }

/** Each way's object, drawn in the house style (prompts design/generated/v2/prompt-feedback-*.txt);
 * the voice's phone is laid in two pieces and Instagram wears its own glyph instead. */
const ART: Partial<Record<WayKey, string>> = { survey: 'survey', map: 'map' }

/**
 * «نظرت را بگو»: one table, a tile for each real way to tell the café something, each with its
 * own object from the café: the survey's airmail postcard (its first question answered in
 * place), the red phone's handset, a folded map of the coast, and the twin-lens camera from the
 * turquoise shelf for Instagram. Server-rendered; only the first question's keys run in the browser.
 */
export function WaysTable({ ways, head }: { ways: Way[]; head: ReactNode }) {
  const hasSurvey = ways[0]?.key === 'survey'
  return (
    <div className={styles.table}>
      {head}
      <ul className={styles.tiles} data-n={ways.length} data-survey={hasSurvey || undefined}>
        {ways.map((w) => (
          <li key={w.key} className={styles.tile} data-way={w.key}>
            {ART[w.key] ? (
              <img
                className={styles.art}
                src={`/brand/feedback/${ART[w.key]}-480.webp`}
                srcSet={`/brand/feedback/${ART[w.key]}-480.webp 480w, /brand/feedback/${ART[w.key]}-800.webp 800w`}
                sizes={w.key === 'survey' ? '(min-width: 900px) 260px, 140px' : '(min-width: 900px) 180px, 112px'}
                alt=""
                width={480}
                height={480}
                loading="lazy"
                decoding="async"
              />
            ) : w.key === 'voice' ? (
              <Phone />
            ) : (
              <InstaGlyph />
            )}
            <Tile way={w} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function Tile({ way }: { way: Way }) {
  switch (way.key) {
    case 'survey': {
      const promptId = 'way-survey-q'
      return (
        <div className={styles.body}>
          <p className={styles.meta}>
            {way.title} • {toFaDigits(way.count)} پرسش • بی‌نام
          </p>
          {way.first ? (
            <>
              <h3 id={promptId} className={`${styles.h3} ${styles.big}`}>
                {way.first.prompt}
              </h3>
              <FirstAsk surveyId={way.surveyId} slug={way.slug} question={way.first} promptId={promptId} />
              <p className={styles.fine}>
                یکی را بزن؛ بقیه پرسش‌ها در صفحه خودش. <Link href={`/surveys/${way.slug}`}>از اول شروع کن</Link>
              </p>
            </>
          ) : (
            <>
              <h3 className={`${styles.h3} ${styles.big}`}>چند پرسش کوتاه، کمتر از یک دقیقه</h3>
              <Link href={`/surveys/${way.slug}`} className="btn">
                شروع <span className="arrow arrow--fwd" aria-hidden="true" />
              </Link>
            </>
          )}
        </div>
      )
    }
    case 'voice':
      return (
        <div className={styles.body}>
          <p className={styles.meta}>
            <span className={styles.redDot} aria-hidden="true" />
            پیام صوتی • تا {toFaDigits(way.minutes)} دقیقه
          </p>
          <h3 className={styles.h3}>با صدای خودت بگو</h3>
          <p className={styles.text}>برای کافه می‌ماند؛ اگر بخواهی در «صداهای آبی» هم شنیده می‌شود.</p>
          <Link href="/voices/record" className={`btn btn--clay ${styles.key} ${styles.stretch}`}>
            گوشی را بردار
          </Link>
        </div>
      )
    case 'map':
      return (
        <div className={styles.body}>
          <p className={styles.meta}>گوگل مپ • برای بقیه</p>
          <h3 className={styles.h3}>روی نقشه برایمان بنویس</h3>
          <p className={styles.text}>نظرت در گوگل مپ کمک می‌کند آدم‌های تازه در {way.city} ما را پیدا کنند.</p>
          <a href={way.href} className={`btn btn--cream ${styles.key} ${styles.stretch}`} rel="noopener" target="_blank">
            نوشتن نظر در گوگل مپ
          </a>
        </div>
      )
    case 'insta':
      return (
        <div className={styles.body}>
          <p className={styles.meta}>
            اینستاگرام • <span className="latin" dir="ltr">@{way.handle}</span>
          </p>
          <h3 className={styles.h3}>در دایرکت بگو</h3>
          {/* a direct message as Instagram draws it: a message bar with its send arrow (the whole bar opens the DM) */}
          <a href={way.href} className={`${styles.dm} ${styles.stretch}`} rel="noopener" target="_blank" aria-label={`فرستادن پیام در دایرکت اینستاگرام به @${way.handle}`} data-key>
            <img className={styles.dmAvatar} src="/brand/logo-mark.svg" alt="" width={22} height={24} />
            <span className={styles.dmText}>یک پیام برای آبی…</span>
            <span className={styles.dmSend} aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                <path d="M22 3 9.2 11.6M22 3l-7.5 18-3.3-8.1L3 9.5 22 3Z" />
              </svg>
            </span>
          </a>
        </div>
      )
  }
}

/** The red phone in two pieces, so its handset can lift off the cradle when the tile is touched. */
function Phone() {
  return (
    <span className={styles.phone} aria-hidden="true">
      <img className={styles.phoneBody} src="/brand/feedback/phone-body-480.webp" alt="" width={480} height={480} loading="lazy" decoding="async" />
      <img className={styles.handset} src="/brand/feedback/phone-handset-480.webp" alt="" width={480} height={480} loading="lazy" decoding="async" />
      <span className={styles.waves} />
    </span>
  )
}

/** Instagram's own glyph on its own gradient, so the tile says where the message goes. */
function InstaGlyph() {
  return (
    <span className={styles.glyph} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1.1" fill="#fff" stroke="none" />
      </svg>
    </span>
  )
}
