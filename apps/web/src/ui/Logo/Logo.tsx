/* eslint-disable @next/next/no-img-element */

/** The calligraphic «آبی» mark (traced vector of the café logo; cached immutably). */
export function Logo({ variant = 'full', height = 48, className, lazy, decorative }: { variant?: 'full' | 'mark' | 'paper'; height?: number; className?: string; lazy?: boolean; decorative?: boolean }) {
  const src = variant === 'full' ? '/brand/logo-full.svg' : variant === 'paper' ? '/brand/logo-mark-paper.svg' : '/brand/logo-mark.svg'
  // viewBox ratio ≈ 473:510
  const width = Math.round((height * 473) / 510)
  return <img src={src} alt={decorative ? '' : 'کافه آبی'} width={width} height={height} className={className} decoding="async" loading={lazy ? 'lazy' : undefined} />
}
