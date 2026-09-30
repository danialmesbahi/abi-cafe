'use client'

import { useEffect, useRef } from 'react'
import styles from './article.module.css'

/** A thin progress line at the top of the screen while reading an article. */
export function ReadingProgress({ targetId }: { targetId: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const target = document.getElementById(targetId)
    const bar = ref.current
    if (!target || !bar) return
    let raf = 0
    const update = () => {
      raf = 0
      const r = target.getBoundingClientRect()
      const total = r.height - innerHeight
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1
      bar.style.transform = `scaleX(${p})`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => {
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [targetId])
  return <div ref={ref} className={styles.progress} aria-hidden="true" />
}
