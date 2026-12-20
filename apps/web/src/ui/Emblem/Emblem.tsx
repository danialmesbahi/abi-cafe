/* eslint-disable @next/next/no-img-element */
import type { Emblem as EmblemKey } from '@/modules/menu/constants'

/**
 * Stamp emblems, drawn as single-weight ink line work in the manner of the café's own
 * counter illustration. Two emblems are the real watercolour stamps from the printed menu.
 */
const paths: Record<Exclude<EmblemKey, 'dhow' | 'whaleshark'>, React.ReactNode> = {
  cup: (
    <>
      <path d="M10 22h24v6a10 10 0 0 1-10 10h-4a10 10 0 0 1-10-10z" />
      <path d="M34 24h3a4 4 0 0 1 0 8h-4" />
      <path d="M7 41h31" />
      <path d="M17 17c-2-2 2-4 0-7M23 17c-2-2 2-4 0-7M29 17c-2-2 2-4 0-7" />
    </>
  ),
  iced: (
    <>
      <path d="M13 12h22l-3 30H16z" />
      <path d="M27 5l-3 16" />
      <rect x="17" y="22" width="6" height="6" rx="1" transform="rotate(-8 20 25)" />
      <rect x="24" y="27" width="6" height="6" rx="1" transform="rotate(10 27 30)" />
      <path d="M15 19h18" />
    </>
  ),
  estekan: (
    <>
      <path d="M16 10h16c0 6-4 8-4 14s4 8 4 14H16c0-6 4-8 4-14s-4-8-4-14z" />
      <path d="M18 26h12" />
      <path d="M9 42h30" />
      <path d="M12 42c0-2 3-3 12-3s12 1 12 3" />
    </>
  ),
  pot: (
    <>
      <path d="M12 22h22v8a11 11 0 0 1-11 11 11 11 0 0 1-11-11z" />
      <path d="M34 25c5-1 7 1 8-5" />
      <path d="M12 26c-4 0-5-3-5-6" />
      <path d="M17 22c0-4 3-6 6-6s6 2 6 6" />
      <circle cx="23" cy="13" r="2" />
    </>
  ),
  bottle: (
    <>
      <path d="M20 6h8v7l4 6v21a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2V19l4-6z" />
      <path d="M16 26h16M16 34h16" />
      <path d="M20 10h8" />
    </>
  ),
  cake: (
    <>
      <path d="M8 34l30-12v14H8z" />
      <path d="M8 34l30-12" />
      <path d="M8 40h30" />
      <path d="M22 28c1-2 3-2 4-1" />
      <path d="M31 17c0-3 3-3 3-6" />
      <circle cx="31" cy="19" r="1.5" />
    </>
  ),
  sandwich: (
    <>
      <path d="M8 36L24 10l16 26z" />
      <path d="M11 31c4 2 8-2 13 0s9-2 13 0" />
      <path d="M8 36v3h32v-3" />
    </>
  ),
  palm: (
    <>
      <path d="M24 42c1-9 1-17-1-24" />
      <path d="M23 18c-4-5-10-5-15-2 5-1 10 1 15 2z" />
      <path d="M23 18c4-5 10-6 16-3-6-1-11 1-16 3z" />
      <path d="M23 18c-1-5-5-9-10-10 4 3 7 6 10 10z" />
      <path d="M23 18c2-5 6-9 12-9-5 2-8 5-12 9z" />
      <path d="M16 42h16" />
    </>
  ),
  pan: (
    <>
      <circle cx="20" cy="26" r="13" />
      <path d="M33 26h10" />
      <path d="M15 25c0-4 3-6 6-5s5 1 5 4-2 6-6 6-5-2-5-5z" />
      <circle cx="20" cy="25" r="2.5" />
    </>
  ),
  plate: (
    <>
      <circle cx="24" cy="26" r="11" />
      <circle cx="24" cy="26" r="6" />
      <path d="M7 12v8a2 2 0 0 0 2 2v18M9 12v7M11 12v8a2 2 0 0 1-2 2" />
      <path d="M41 12c-3 2-4 6-4 10h4v18" />
    </>
  ),
  bowl: (
    <>
      <path d="M7 24h34a17 17 0 0 1-34 0z" />
      <path d="M17 40h14" />
      <path d="M14 24c-1-5 2-9 6-10 0 4-2 8-6 10zM22 24c1-6 5-10 10-10-1 5-5 9-10 10zM31 24c1-3 4-5 7-5-1 3-3 5-7 5z" />
    </>
  ),
}

const artStamps = {
  dhow: { src: '/brand/art/dhow.webp', alt: 'تصویرسازی لنج' },
  whaleshark: { src: '/brand/art/whaleshark.webp', alt: 'تصویرسازی کوسه‌نهنگ' },
} as const

export function Emblem({ name, size = 44, title }: { name: EmblemKey; size?: number; title?: string }) {
  if (name === 'dhow' || name === 'whaleshark') {
    const s = artStamps[name]
    return <img src={s.src} alt={title ?? ''} width={size} height={size} loading="lazy" decoding="async" style={{ width: size, height: size, objectFit: 'cover' }} />
  }
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {paths[name] ?? paths.cup}
    </svg>
  )
}
