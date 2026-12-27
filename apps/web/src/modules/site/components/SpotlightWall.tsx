'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import styles from './spotlight.module.css'

/**
 * «دیوار را روشن کن». The portrait wall in the dark; a warm spotlight follows your finger or
 * cursor like a gallery lamp. Idle, the light drifts across the paintings by itself.
 * With a mouse, press and hold inside the light and you lean in: a round glass opens under the
 * lamp and the brushwork comes up close; it follows you while you hold, and lets go when you do.
 * On a touch screen the finger only moves the light (no glass).
 * The picture itself can't be dragged out, selected or saved by a long press.
 * One CSS gradient and one clipped layer, updated once per frame: no canvas, no layout work.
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
      // while leaning in, the glass keeps up with the hand
      const k = 'loupe' in el.dataset ? 0.35 : 0.12
      x += (tx - x) * k
      y += (ty - y) * k
      el.style.setProperty('--x', `${(x * 100).toFixed(2)}%`)
      el.style.setProperty('--y', `${(y * 100).toFixed(2)}%`)
      if (!reduce) raf = requestAnimationFrame(frame)
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }
    let hold = 0
    const close = () => {
      clearTimeout(hold)
      delete el.dataset.loupe
    }
    const at = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      tx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))
      ty = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))
      lastInput = performance.now()
      el.dataset.touched = '1'
      kick()
    }
    const move = (e: PointerEvent) => at(e)
    // press and hold with a mouse: lean in. A finger only moves the light.
    const down = (e: PointerEvent) => {
      at(e)
      if (e.button > 0 || e.pointerType !== 'mouse') return
      clearTimeout(hold)
      hold = window.setTimeout(() => (el.dataset.loupe = ''), 120)
    }
    const noMenu = (e: Event) => e.preventDefault()
    const io = new IntersectionObserver(([en]) => {
      visible = Boolean(en?.isIntersecting)
      if (visible) {
        t0 = performance.now()
        kick()
      }
    })
    io.observe(el)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointerup', close)
    el.addEventListener('pointercancel', close)
    el.addEventListener('pointerleave', close)
    el.addEventListener('contextmenu', noMenu)
    el.addEventListener('dragstart', noMenu)
    return () => {
      io.disconnect()
      close()
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointerup', close)
      el.removeEventListener('pointercancel', close)
      el.removeEventListener('pointerleave', close)
      el.removeEventListener('contextmenu', noMenu)
      el.removeEventListener('dragstart', noMenu)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={ref} className={styles.wall} data-spotlight-wall="">
      <Image src={src} alt={alt} fill sizes="(min-width: 960px) 60vw, 100vw" className={styles.img} placeholder={blur ? 'blur' : 'empty'} blurDataURL={blur ?? undefined} draggable={false} />
      <div className={styles.dark} aria-hidden="true" />
      {/* leaning in: the same picture (same file), magnified inside a round glass under the lamp */}
      <div className={styles.loupe} aria-hidden="true">
        <Image src={src} alt="" fill sizes="(min-width: 960px) 60vw, 100vw" className={styles.img} draggable={false} />
      </div>
      <span className={styles.glass} aria-hidden="true" />
      <p className={styles.hint} aria-hidden="true">
        <span className={styles.hintMouse}>روی دیوار بکش؛ نگه دار تا نزدیک‌تر ببینی</span>
        <span className={styles.hintTouch}>انگشتت را روی دیوار بکش</span>
      </p>
    </div>
  )
}
