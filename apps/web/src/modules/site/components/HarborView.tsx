'use client'

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState, type RefObject } from 'react'
import { DAYPARTS, daypartNow, type Daypart } from '../daypart'
import styles from './harbor.module.css'

/** The class of whatever shows the harbour: the hour's colours, the parallax's zero (harbor.module.css). */
export const harborView = styles.view

/** Bushehr's hour, kept up to date. `initial`: the hour when the server drew the page, so nothing jumps as it wakes. */
export function useDaypart(initial: Daypart = 'day'): Daypart {
  const [part, setPart] = useState<Daypart>(initial)
  useEffect(() => {
    // `?sky=night` (dawn | day | golden | night) previews another hour; otherwise Bushehr's clock.
    const forced = new URLSearchParams(location.search).get('sky') as Daypart | null
    if (forced && DAYPARTS.includes(forced)) return setPart(forced)
    setPart(daypartNow())
    const t = setInterval(() => setPart(daypartNow()), 5 * 60_000)
    return () => clearInterval(t)
  }, [])
  return part
}

/** The layers drift apart a little with the pointer (mouse only) and the scroll: --px, --py and --s on `ref`,
 *  at most once a frame. Scrolled away, the view carries `data-away` and everything in it rests. */
export function useHarborDrift(ref: RefObject<HTMLElement | null>) {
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
  }, [ref])
}

/** The sky over the harbour: the sun, the golden hour or the moon and stars, two clouds, the gulls. */
export function HarborSky() {
  return (
    <div className={styles.sky} aria-hidden="true">
      <span className={styles.stars} />
      <span className={styles.orb} />
      <img src="/brand/hero/cloud-1.webp" alt="" className={`${styles.cloud} ${styles.cloudA}`} width={1000} height={400} loading="lazy" />
      <img src="/brand/hero/cloud-2.webp" alt="" className={`${styles.cloud} ${styles.cloudB}`} width={1000} height={400} loading="lazy" />
      <img src="/brand/hero/gulls.webp" alt="" className={styles.gulls} width={600} height={300} loading="lazy" />
    </div>
  )
}

/** The Gulf with the old town on the horizon and a lenj sailing past. `high`: it is the page's largest paint. */
export function HarborSea({ high }: { high?: boolean }) {
  return (
    <div className={styles.sea}>
      <img src="/brand/hero/sea.webp" srcSet="/brand/hero/sea-1200.webp 1200w, /brand/hero/sea.webp 2400w" sizes="(min-width: 760px) and (min-aspect-ratio: 1/1) 100vw, 300vw" alt="" className={styles.seaImg} width={2400} height={900} fetchPriority={high ? 'high' : undefined} />
      <span className={styles.dhowTrack}>
        <img src="/brand/hero/dhow.webp" alt="" className={styles.dhow} width={900} height={700} loading="lazy" />
      </span>
      <span className={styles.glint} />
    </div>
  )
}
