'use client'

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Logo } from '@/ui/Logo'
import { HERO_ART } from './heroArt'
import styles from './harbor.module.css'

type Daypart = 'dawn' | 'day' | 'golden' | 'night'
function daypartNow(): Daypart {
  const h = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Asia/Tehran' }).format(new Date()))
  if (h >= 5 && h < 8) return 'dawn'
  if (h >= 8 && h < 16) return 'day'
  if (h >= 16 && h < 19) return 'golden'
  return 'night'
}
const GREETING: Record<Daypart, string> = {
  dawn: 'صبح بوشهر هنوز خنک است',
  day: 'بوشهر، زیر آفتاب',
  golden: 'غروب روی خلیج فارس',
  night: 'چراغ‌های آبی روشن است',
}

/**
 * «بندر آبی». The café on the Bushehr seafront, drawn in its own illustration style and
 * built from layers: a sky that follows the hour in Bushehr (sun, golden hour, moon and
 * stars), the Gulf with the old town on the horizon and a lenj sailing past, gulls, and the
 * storefront in front. The layers drift apart a little with the pointer and the scroll.
 * Only transforms and opacity move: no clipping, no layout work, nothing that can trap a tap.
 */
export function HarborHero({ headline, lede, note }: { headline: string; lede?: string | null; note?: string | null }) {
  const [part, setPart] = useState<Daypart>('day')
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    // `?sky=night` (dawn | day | golden | night) previews another hour; otherwise Bushehr's clock.
    const forced = new URLSearchParams(location.search).get('sky') as Daypart | null
    if (forced && forced in GREETING) return setPart(forced)
    setPart(daypartNow())
    const t = setInterval(() => setPart(daypartNow()), 5 * 60_000)
    return () => clearInterval(t)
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
    <section ref={ref} className={styles.hero} data-daypart={part} aria-labelledby="hero-title">
      <div className={styles.sky} aria-hidden="true">
        <span className={styles.stars} />
        <span className={styles.orb} />
        <img src="/brand/hero/cloud-1.webp" alt="" className={`${styles.cloud} ${styles.cloudA}`} width={1000} height={400} />
        <img src="/brand/hero/cloud-2.webp" alt="" className={`${styles.cloud} ${styles.cloudB}`} width={1000} height={400} />
        <img src="/brand/hero/gulls.webp" alt="" className={styles.gulls} width={600} height={300} />
      </div>

      <div className={styles.copy}>
        <p className={styles.greeting} suppressHydrationWarning>
          {GREETING[part]}
        </p>
        <h1 id="hero-title" className={styles.headline}>
          {headline}
        </h1>
        {lede && <p className={styles.lede}>{lede}</p>}
        <div className={styles.ctas}>
          <Link href="/menu" className={`btn btn--big ${styles.primary}`}>
            منوی امروز <span className="arrow arrow--fwd" aria-hidden="true" />
          </Link>
          <a href="#music" className={`btn ${styles.secondary}`}>
            یک صفحه بگذار
          </a>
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
          <img src="/brand/hero/sea.webp" srcSet="/brand/hero/sea-1200.webp 1200w, /brand/hero/sea.webp 2400w" sizes="(min-width: 760px) 100vw, 300vw" alt="" className={styles.seaImg} width={2400} height={900} />
          <span className={styles.dhowTrack}>
            <img src="/brand/hero/dhow.webp" alt="" className={styles.dhow} width={900} height={700} />
          </span>
          <span className={styles.glint} />
        </div>
        <div className={styles.front}>
          <div className={styles.art}>
          <picture>
            <source media="(min-width: 760px)" type="image/avif" srcSet={HERO_ART.wideAvif} sizes="100vw" />
            <source media="(min-width: 760px)" type="image/webp" srcSet={HERO_ART.wideWebp} sizes="100vw" />
            <source type="image/avif" srcSet={HERO_ART.tallAvif} sizes="100vw" />
            <img src="/brand/hero/front-tall.webp" srcSet={HERO_ART.tallWebp} sizes="100vw" alt="" className={styles.frontImg} width={1200} height={1500} fetchPriority="high" />
          </picture>
          <span className={styles.sign}>
            <Logo variant="mark" height={40} decorative />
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
