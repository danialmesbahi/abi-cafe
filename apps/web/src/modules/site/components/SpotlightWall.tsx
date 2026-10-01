'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import styles from './spotlight.module.css'

/**
 * «دیوار را روشن کن». The portrait wall in the dark; a warm spotlight follows your finger or
 * cursor like a gallery lamp. Idle, the light drifts across the paintings by itself.
 * One CSS gradient, updated once per frame: no canvas, no layout work.
 */
export function SpotlightWall({ src, alt, blur }: { src: string; alt: string; blur?: string | null }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let x = 0.35
    let y = 0.35
    let tx = x
    let ty = y
    let lastInput = 0
    let raf = 0
    let visible = false
    let t0 = performance.now()

    const frame = (now: number) => {
      raf = 0
      if (!visible) return
      if (!reduce && now - lastInput > 2500) {
        const t = (now - t0) / 1000
        tx = 0.5 + 0.34 * Math.sin(t * 0.45)
        ty = 0.45 + 0.28 * Math.sin(t * 0.73 + 1)
      }
      x += (tx - x) * 0.12
      y += (ty - y) * 0.12
      el.style.setProperty('--x', `${(x * 100).toFixed(2)}%`)
      el.style.setProperty('--y', `${(y * 100).toFixed(2)}%`)
      if (!reduce) raf = requestAnimationFrame(frame)
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      tx = (e.clientX - r.left) / r.width
      ty = (e.clientY - r.top) / r.height
      lastInput = performance.now()
      el.dataset.touched = '1'
      kick()
    }
    const io = new IntersectionObserver(([en]) => {
      visible = Boolean(en?.isIntersecting)
      if (visible) {
        t0 = performance.now()
        kick()
      }
    })
    io.observe(el)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerdown', move)
    return () => {
      io.disconnect()
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerdown', move)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={ref} className={styles.wall}>
      <Image src={src} alt={alt} fill sizes="(min-width: 960px) 60vw, 100vw" className={styles.img} placeholder={blur ? 'blur' : 'empty'} blurDataURL={blur ?? undefined} />
      <div className={styles.dark} aria-hidden="true" />
      <p className={styles.hint} aria-hidden="true">
        انگشتت را روی دیوار بکش
      </p>
    </div>
  )
}
