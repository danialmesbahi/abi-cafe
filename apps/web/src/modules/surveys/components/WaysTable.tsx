/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import type { ReactNode } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { PublicQuestion } from '../queries'
import type { MapPlace, WayKey } from '../ways'
import { FirstAsk } from './FirstAsk'
import styles from './waysTable.module.css'

export type Way =
  | { key: 'survey'; surveyId: string; slug: string; title: string; count: number; first?: PublicQuestion }
  | { key: 'voice'; minutes: number }
  | { key: 'map'; places: MapPlace[]; city: string }
  | { key: 'insta'; handle: string; href: string }

/** Each way's object, drawn in the house style (prompt design/generated/v2/prompt-feedback-objects.txt). */
const ART: Record<WayKey, string> = { survey: 'survey', voice: 'voice', map: 'map', insta: 'camera' }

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
          <Link href="/voices/record" className={`btn btn--clay ${styles.key}`}>
            ضبط پیام
          </Link>
        </div>
      )
    case 'map':
      return (
        <div className={styles.body}>
          <p className={styles.meta}>روی نقشه • برای بقیه</p>
          <h3 className={styles.h3}>برای آدم‌های تازه بنویس</h3>
          <p className={styles.text}>کمک می‌کند آدم‌های تازه در {way.city} ما را پیدا کنند.</p>
          <div className={styles.keys}>
            {way.places.map((p) => (
              <a key={p.url} href={p.url} className={`btn btn--cream ${styles.small}`} rel="noopener" target="_blank">
                {p.label}
              </a>
            ))}
          </div>
        </div>
      )
    case 'insta':
      return (
        <div className={styles.body}>
          <p className={styles.meta}>اینستاگرام</p>
          <h3 className={styles.h3}>در دایرکت بگو</h3>
          <p className={styles.text}>یک پیام مستقیم برای صفحه آبی.</p>
          <a href={way.href} className={`btn btn--cream ${styles.key}`} rel="noopener" target="_blank">
            پیام به <span className="latin" dir="ltr">@{way.handle}</span>
          </a>
        </div>
      )
  }
}
