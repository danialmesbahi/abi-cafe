'use client'

import { useInstall } from '@/ui/useInstall'
import styles from './homeInstall.module.css'

const SHARE = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M6 11H5v10h14V11h-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const ADD = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="4" y="4" width="16" height="16" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M12 8.5v7M8.5 12h7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
)
const MENU = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="5.5" r="1.8" fill="currentColor" />
    <circle cx="12" cy="12" r="1.8" fill="currentColor" />
    <circle cx="12" cy="18.5" r="1.8" fill="currentColor" />
  </svg>
)

/**
 * «آبی روی گوشی»: the homepage's last section, just above the footer. A drawn home screen where
 * Abi's icon lands in the empty slot, then what this visitor's own phone needs: the browser's
 * install key (Android, Chrome, Edge), the share-sheet steps (iPhone, iPad) or the browser menu
 * (anything else). Opened as the installed app, the section is not there at all (CSS hides it
 * at once by display-mode; the hook confirms it for iOS).
 */
export function HomeInstall() {
  const { state, safari, install } = useInstall()
  if (state === 'app') return null

  return (
    <section data-home-install className={styles.section} aria-labelledby="install-title">
      <div className={`wrap ${styles.grid}`} data-reveal>
        <div className={styles.screen} aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) =>
            i === 5 ? (
              <i key={i} className={styles.slot}>
                <img src="/brand/app/abi-maskable-192.png" alt="" width={192} height={192} loading="lazy" className={styles.icon} />
                <span className={styles.name}>آبی اسپیس کافه</span>
              </i>
            ) : (
              <i key={i} />
            ),
          )}
        </div>

        <div className={styles.text}>
          <p className="kicker">آبی روی گوشی</p>
          <h2 id="install-title" className={`display ${styles.title}`}>
            آبی را روی صفحه گوشی‌ات بگذار
          </h2>
          <p className={styles.lede}>منو، گرامافون و صداها با یک لمس باز می‌شوند، مثل هر اپ دیگری؛ بی‌آدرس و بی‌جست‌وجو.</p>

          <div className={styles.act} aria-live="polite">
            {state === 'prompt' && (
              <button type="button" className="btn btn--big" onClick={install}>
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                نصب آبی اسپیس کافه
              </button>
            )}

            {state === 'ios' && (
              <ol className={styles.steps}>
                <li>
                  <span className={styles.num}>۱</span>
                  <span className={styles.say}>
                    {safari ? 'در سافاری دکمه اشتراک را بزن' : 'دکمه اشتراک مرورگر را بزن'}
                    <small>اگر پیدا نیست، اول دکمه «…» را بزن.</small>
                  </span>
                  <span className={styles.glyph}>{SHARE}</span>
                </li>
                <li>
                  <span className={styles.num}>۲</span>
                  <span className={styles.say}>
                    <span className="latin">Add to Home Screen</span> را انتخاب کن
                  </span>
                  <span className={styles.glyph}>{ADD}</span>
                </li>
                <li>
                  <span className={styles.num}>۳</span>
                  <span className={styles.say}>
                    بالای صفحه <span className="latin">Add</span> را بزن
                  </span>
                </li>
              </ol>
            )}

            {state === 'android' && (
              <ol className={styles.steps}>
                <li>
                  <span className={styles.num}>۱</span>
                  <span className={styles.say}>منوی مرورگر را باز کن</span>
                  <span className={styles.glyph}>{MENU}</span>
                </li>
                <li>
                  <span className={styles.num}>۲</span>
                  <span className={styles.say}>
                    «نصب برنامه» یا <span className="latin">Add to Home screen</span> را بزن
                  </span>
                </li>
              </ol>
            )}

            {state === 'other' && <p className={styles.note}>همین صفحه را روی گوشی‌ات باز کن؛ با کروم یا سافاری گوشی، آبی در دو لمس نصب می‌شود.</p>}

            {state === 'done' && <p className={styles.done}>آبی روی صفحه گوشی‌ات نشست. از همان‌جا بازش کن.</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
