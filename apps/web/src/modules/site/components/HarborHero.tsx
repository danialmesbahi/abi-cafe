'use client'

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react'
import { HERO_NIGHT_SCRIPT, isDarkNow } from '@/lib/theme'
import { MenuKey, PhoneKey } from '@/ui/HeroLinks'
import { DAYPARTS, daypartNow, type Daypart } from '../daypart'
import { HERO_ART } from './heroArt'
import styles from './harbor.module.css'


/**
 * «بندر آبی». The café on the Bushehr seafront, drawn in its own illustration style and
 * built from layers: a sky that follows the hour in Bushehr (sun, golden hour, moon and
 * stars), the Gulf with the old town on the horizon and a lenj sailing past, gulls, and the
 * storefront in front. The layers drift apart a little with the pointer and the scroll.
 * Only transforms and opacity move: no clipping, no layout work, nothing that can trap a tap.
 */
export function HarborHero({
  headline,
  place,
  lede,
  note,
  initialPart = 'day',
}: {
  headline: string
  place?: string
  lede?: string | null
  note?: string | null
  /** the hour when the server drew the page, so the sky (and the sun's place in it) does not jump once the page wakes */
  initialPart?: Daypart
}) {
  // in the dark theme the harbour is always at night (and stays out of the clock's way)
  const [part, setPart] = useState<Daypart>(() => (isDarkNow() ? 'night' : initialPart))
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    // `?sky=night` (dawn | day | golden | night) previews another hour; otherwise Bushehr's clock.
    const forced = new URLSearchParams(location.search).get('sky') as Daypart | null
    if (forced && DAYPARTS.includes(forced)) return setPart(forced)
    const set = () => setPart(isDarkNow() ? 'night' : daypartNow())
    set()
    const t = setInterval(set, 5 * 60_000)
    window.addEventListener('abi-mode', set)
    return () => {
      clearInterval(t)
      window.removeEventListener('abi-mode', set)
    }
  }, [])

  // Parallax: pointer on desktop, scroll everywhere. Writes two CSS variables per frame, at most.
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let px = 0
    let py = 0
    let visible = true
    const apply = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const s = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)))
      el.style.setProperty('--px', px.toFixed(3))
      el.style.setProperty('--py', py.toFixed(3))
      el.style.setProperty('--s', s.toFixed(3))
    }
    const kick = () => {
      if (visible && !raf) raf = requestAnimationFrame(apply)
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      px = (e.clientX / innerWidth) * 2 - 1
      py = (e.clientY / innerHeight) * 2 - 1
      kick()
    }
    const io = new IntersectionObserver(([en]) => {
      visible = Boolean(en?.isIntersecting)
      // scrolled away: the clouds, gulls and lenj rest until the harbour is back in view
      el.toggleAttribute('data-away', !visible)
      kick()
    })
    io.observe(el)
    addEventListener('pointermove', onMove, { passive: true })
    addEventListener('scroll', kick, { passive: true })
    return () => {
      io.disconnect()
      removeEventListener('pointermove', onMove)
      removeEventListener('scroll', kick)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section ref={ref} className={styles.hero} data-daypart={part} aria-labelledby="hero-title" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: HERO_NIGHT_SCRIPT }} />
      <div className={styles.sky} aria-hidden="true">
        <span className={styles.stars} />
        <span className={styles.orb} />
        <img src="/brand/hero/cloud-1.webp" alt="" className={`${styles.cloud} ${styles.cloudA}`} width={1000} height={400} loading="lazy" />
        <img src="/brand/hero/cloud-2.webp" alt="" className={`${styles.cloud} ${styles.cloudB}`} width={1000} height={400} loading="lazy" />
        <img src="/brand/hero/gulls.webp" alt="" className={styles.gulls} width={600} height={300} loading="lazy" />
      </div>

      <div className={styles.copy}>
        {/* One title, one line, two keys. Who and where («کافه هنری در بوشهر») is the small chip
            above the headline and part of the same <h1>, so search engines read it once and
            guests aren't told twice; its little sun or moon follows the hour like the sky. */}
        <h1 id="hero-title" className={styles.title}>
          {place && (
            <>
              <span className={styles.place}>
                <span className={styles.hour} aria-hidden="true" />
                {place}
              </span>{' '}
            </>
          )}
          <span className={styles.headline}>{headline}</span>
        </h1>
        {lede && <p className={styles.lede}>{lede}</p>}
        <div className={styles.ctas}>
          <MenuKey href="/menu" className={styles.primary}>
            منوی امروز
          </MenuKey>
          <PhoneKey href="/voices" className={styles.secondary}>
            صدا بگذار، صدا بشنو
          </PhoneKey>
        </div>
      </div>

      {note && (
        <aside className={styles.aboard} aria-label="امروز در آبی">
          <div className={styles.board}>
            <span className={styles.boardKicker}>امروز در آبی</span>
            <p className={styles.boardText}>{note}</p>
          </div>
          <span className={styles.legs} aria-hidden="true" />
        </aside>
      )}
      <div className={styles.scene} aria-hidden="true">
        <div className={styles.sea}>
          <img src="/brand/hero/sea.webp" srcSet="/brand/hero/sea-1200.webp 1200w, /brand/hero/sea.webp 2400w" sizes="(min-width: 760px) and (min-aspect-ratio: 1/1) 100vw, 300vw" alt="" className={styles.seaImg} width={2400} height={900} fetchPriority="high" />
          <span className={styles.dhowTrack}>
            <img src="/brand/hero/dhow.webp" alt="" className={styles.dhow} width={900} height={700} loading="lazy" />
          </span>
          <span className={styles.glint} />
        </div>
        <div className={styles.front}>
          {/* phones: the palm, cut from the very same drawing (same files and sizes, so the
              browser fetches the picture once) */}
          <span className={styles.palm} aria-hidden="true">
            <picture>
              <source type="image/avif" srcSet={HERO_ART.wideAvif} sizes="(min-width: 760px) 100vw, 170vw" />
              <img src="/brand/hero/front-wide.webp" srcSet={HERO_ART.wideWebp} sizes="(min-width: 760px) 100vw, 170vw" alt="" className={styles.palmImg} width={2400} height={1100} />
            </picture>
          </span>
          <div className={styles.art}>
          {/* one drawing everywhere: the wide one (phones see its shop side, ~170vw wide) */}
          <picture>
            <source type="image/avif" srcSet={HERO_ART.wideAvif} sizes="(min-width: 760px) 100vw, 170vw" />
            <img src="/brand/hero/front-wide.webp" srcSet={HERO_ART.wideWebp} sizes="(min-width: 760px) 100vw, 170vw" alt="" className={styles.frontImg} width={2400} height={1100} fetchPriority="high" />
          </picture>
          <span className={styles.sign}>
            <span>کافه آبی</span>
          </span>
          <span className={styles.windowGlow} />
          <span className={`${styles.lamp} ${styles.lampA}`} />
          <span className={`${styles.lamp} ${styles.lampB}`} />
          </div>
        </div>
      </div>
    </section>
  )
}
