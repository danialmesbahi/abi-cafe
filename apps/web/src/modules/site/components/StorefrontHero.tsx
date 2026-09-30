'use client'

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import styles from './hero.module.css'

/** Window of the illustrated facade (public/brand/storefront.webp), measured in %. */
const WIN = { left: 12.161, top: 31.635, width: 75.677, height: 41.25 }

type Daypart = 'dawn' | 'day' | 'golden' | 'night'
function daypartNow(): Daypart {
  const h = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hour12: false, timeZone: 'Asia/Tehran' }).format(new Date()))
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
 * «درِ آبی»: the café's storefront (drawn in the style of its own illustration) with the
 * real interior photographed behind the window. The sky follows the hour in Bushehr.
 * Scrolling walks you through the window: the facade grows around it until the room
 * fills the screen. Pure 2D transforms on one layer + one clip-path: smooth on phones.
 */
export function StorefrontHero({
  headline,
  lede,
  photo,
}: {
  headline: string
  lede?: string | null
  photo: { src: string; alt: string; blur?: string | null }
}) {
  const [part, setPart] = useState<Daypart>('day')
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const facadeRef = useRef<HTMLDivElement>(null)
  const winRef = useRef<HTMLDivElement>(null)
  const roomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setPart(daypartNow())
    const t = setInterval(() => setPart(daypartNow()), 5 * 60_000)
    return () => clearInterval(t)
  }, [])

  // The (non-sticky) header sits over the hero: let it switch to cream at night.
  useEffect(() => {
    const root = document.documentElement
    if (part === 'night') root.dataset.heroNight = '1'
    else delete root.dataset.heroNight
    return () => {
      delete root.dataset.heroNight
    }
  }, [part])

  useEffect(() => {
    const section = sectionRef.current
    const stage = stageRef.current
    const facade = facadeRef.current
    const win = winRef.current
    const room = roomRef.current
    if (!section || !stage || !facade || !win || !room) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

    let raf = 0
    let visible = true
    const apply = () => {
      raf = 0
      const sRect = section.getBoundingClientRect()
      const stRect = stage.getBoundingClientRect()
      const travel = Math.max(1, sRect.height - stRect.height)
      const raw = reduce ? 0 : Math.min(1, Math.max(0, -sRect.top / travel))
      const e = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2 // easeInOutQuad

      // Base (untransformed) facade + window geometry.
      facade.style.transform = 'none'
      const f = facade.getBoundingClientRect()
      const wx = f.left + (f.width * (WIN.left + WIN.width / 2)) / 100
      const wy = f.top + (f.height * (WIN.top + WIN.height / 2)) / 100
      const ww = (f.width * WIN.width) / 100
      const wh = (f.height * WIN.height) / 100
      const target = Math.max(stRect.width / ww, stRect.height / wh) * 1.04
      const s = 1 + (target - 1) * e
      const dx = (stRect.left + stRect.width / 2 - wx) * e
      const dy = (stRect.top + stRect.height / 2 - wy) * e
      facade.style.transformOrigin = `${WIN.left + WIN.width / 2}% ${WIN.top + WIN.height / 2}%`
      // At rest leave the facade untransformed: no compositing layer until the walk-in starts.
      facade.style.transform = e > 0.001 ? `translate(${dx}px, ${dy}px) scale(${s})` : ''

      // The room is only visible through the (growing) window.
      const w = win.getBoundingClientRect()
      const top = Math.max(0, w.top - stRect.top)
      const left = Math.max(0, w.left - stRect.left)
      const right = Math.max(0, stRect.right - w.right)
      const bottom = Math.max(0, stRect.bottom - w.bottom)
      room.style.clipPath = `inset(${top}px ${right}px ${bottom}px ${left}px round ${Math.max(0, 6 * (1 - e))}px)`
      room.style.setProperty('--zoom', String(1.18 - 0.18 * e))
      stage.style.setProperty('--p', e.toFixed(3))
    }
    const onScroll = () => {
      if (!visible || raf) return
      raf = requestAnimationFrame(apply)
    }
    const io = new IntersectionObserver(([en]) => {
      visible = Boolean(en?.isIntersecting)
      if (visible) onScroll()
    })
    io.observe(section)
    apply()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => {
      io.disconnect()
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section ref={sectionRef} className={styles.hero} data-daypart={part} aria-labelledby="hero-title">
      <div ref={stageRef} className={styles.stage}>
        <div className={styles.sky} aria-hidden="true">
          <span className={styles.orb} />
          <span className={styles.stars} />
        </div>

        {/* the room, seen through the window */}
        <div ref={roomRef} className={styles.room}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            placeholder={photo.blur ? 'blur' : 'empty'}
            blurDataURL={photo.blur ?? undefined}
            className={styles.roomImg}
          />
          <p className={styles.inside}>
            <span>خوش آمدی.</span> بفرما داخل.
          </p>
        </div>

        <div ref={facadeRef} className={styles.facade}>
          <img
            src="/brand/storefront.webp"
            srcSet="/brand/storefront-820.webp 820w, /brand/storefront.webp 1400w"
            sizes="(min-width: 700px) min(92vw, 73svh), 124vw"
            alt=""
            width={1400}
            height={962}
            className={styles.facadeImg}
            fetchPriority="high"
          />
          <div ref={winRef} className={styles.winMarker} aria-hidden="true" />
          <p className={styles.sign} aria-hidden="true">
            کافه آبی
          </p>
          <span className={`${styles.lamp} ${styles.lampA}`} aria-hidden="true" />
          <span className={`${styles.lamp} ${styles.lampB}`} aria-hidden="true" />
        </div>

        <div className={styles.copy}>
          <p className={styles.greeting} suppressHydrationWarning>
            {GREETING[part]}
          </p>
          <h1 id="hero-title" className={`display ${styles.headline}`}>
            {headline}
          </h1>
          {lede && <p className={styles.lede}>{lede}</p>}
          <div className={styles.ctas}>
            <Link href="/menu" className="btn btn--big">
              منوی امروز <span className="arrow arrow--fwd" aria-hidden="true" />
            </Link>
            <a href="#music" className={`btn btn--ghost ${styles.ghost}`}>
              یک صفحه بگذار
            </a>
          </div>
        </div>

        <span className={styles.scrollCue} aria-hidden="true">
          برو داخل
        </span>
      </div>
    </section>
  )
}
