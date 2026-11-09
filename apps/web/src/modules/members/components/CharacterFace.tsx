'use client'

/* eslint-disable @next/next/no-img-element */
import { characterSrc } from '@abi/contracts/members'
import { useEffect, useRef, useState } from 'react'

/**
 * One of the café's characters. Each is drawn three times over: `rest` is a still picture; `idle`
 * breathes and blinks; `full` also has its own move every few seconds. It only moves while it is
 * on screen, and never with reduced motion.
 */
export function CharacterFace({ slug, motion, size, className }: { slug: string; motion: 'idle' | 'full'; size: number; className?: string }) {
  const ref = useRef<HTMLImageElement>(null)
  const [live, setLive] = useState(false)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => setLive(e!.isIntersecting))
    io.observe(ref.current!)
    return () => io.disconnect()
  }, [])
  return <img ref={ref} src={characterSrc(slug, live ? motion : 'rest')} alt="" width={size} height={size} className={className} data-char="" />
}
