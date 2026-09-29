/**
 * A voice drawn as a mirrored ink line (not bars): each voice becomes a horizon-like
 * stroke whose shape is its own loudness. `progress` fills it with ink as it plays.
 */
export function Waveform({
  peaks,
  progress = 0,
  color = 'var(--ink)',
  rest = 'color-mix(in oklab, var(--ink) 22%, transparent)',
  height = 64,
  className,
}: {
  peaks: number[]
  progress?: number
  color?: string
  rest?: string
  height?: number
  className?: string
}) {
  const n = Math.max(peaks.length, 2)
  const W = 400
  const H = 100
  const mid = H / 2
  const step = W / (n - 1)
  const pts = peaks.map((p, i) => [i * step, Math.max(1.5, Math.min(1, p) * (mid - 4))] as const)
  // Smooth closed shape: top edge left→right, bottom edge right→left.
  const top = pts.map(([x, a]) => `${x.toFixed(1)},${(mid - a).toFixed(1)}`)
  const bottom = [...pts].reverse().map(([x, a]) => `${x.toFixed(1)},${(mid + a).toFixed(1)}`)
  const d = `M${top.join(' L')} L${bottom.join(' L')} Z`
  const clip = Math.max(0, Math.min(1, progress)) * W
  const clipId = `wf-${peaks.length}-${Math.round(peaks.reduce((a, b) => a + b, 0) * 1000)}`

  return (
    <svg className={className} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" height={height} width="100%" aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <rect x={0} y={0} width={clip} height={H} />
        </clipPath>
      </defs>
      <path d={d} fill={rest} />
      <line x1="0" x2={W} y1={mid} y2={mid} stroke={rest} strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <path d={d} fill={color} clipPath={`url(#${clipId})`} />
    </svg>
  )
}
