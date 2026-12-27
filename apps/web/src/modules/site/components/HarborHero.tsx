'use client'

/* eslint-disable @next/next/no-img-element */
import { useRef } from 'react'
import { MenuKey, PhoneKey } from '@/ui/HeroLinks'
import type { Daypart } from '../daypart'
import { HarborSea, HarborSky, useDaypart, useHarborDrift } from './HarborView'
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
  const part = useDaypart(initialPart)
  const ref = useRef<HTMLElement>(null)

  useHarborDrift(ref)

  return (
    <section ref={ref} className={`${styles.view} ${styles.hero}`} data-daypart={part} aria-labelledby="hero-title">
      <HarborSky />

      <div className={styles.copy}>
        {/* One title, one line, two keys. Who and where («کافه آبی، کافه هنری در بوشهر») is the small chip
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
        <HarborSea high />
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
