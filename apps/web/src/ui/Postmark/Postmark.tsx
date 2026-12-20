'use client'

import { useEffect, useId, useState } from 'react'

const fmt = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', timeZone: 'Asia/Tehran' })
const yearFmt = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric', timeZone: 'Asia/Tehran' })

/**
 * A circular postmark: «کافه آبی ✦ بوشهر» around today's Jalali date (Tehran time).
 * Rendered on the client so static pages always show the real day.
 */
export function Postmark({ size = 132, label = 'کافه آبی ✦ بوشهر', className }: { size?: number; label?: string; className?: string }) {
  const [date, setDate] = useState<{ day: string; year: string } | null>(null)
  useEffect(() => {
    const now = new Date()
    setDate({ day: fmt.format(now), year: yearFmt.format(now) })
  }, [])

  const id = `pm-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  return (
    <svg className={className} viewBox="0 0 140 140" width={size} height={size} role="img" aria-label={date ? `${label}، ${date.day}` : label}>
      <defs>
        <path id={id} d="M70 70m-52 0a52 52 0 1 1 104 0a52 52 0 1 1-104 0" />
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="70" cy="70" r="64" />
        <circle cx="70" cy="70" r="42" strokeDasharray="2 3" />
      </g>
      <text fontSize="13" fill="currentColor" style={{ fontFamily: 'var(--font-display)' }}>
        <textPath href={`#${id}`} startOffset="50%" textAnchor="middle">
          {label} ✦ {label}
        </textPath>
      </text>
      <text x="70" y="68" textAnchor="middle" fontSize="15" fill="currentColor" style={{ fontFamily: 'var(--font-display)' }}>
        {date?.day ?? ' '}
      </text>
      <text x="70" y="88" textAnchor="middle" fontSize="12" fill="currentColor" style={{ fontFamily: 'var(--font-text)', fontWeight: 700 }}>
        {date?.year ?? ' '}
      </text>
    </svg>
  )
}
