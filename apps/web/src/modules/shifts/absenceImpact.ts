import type { Span } from './contract'
import { overlaps } from './time'

// Partition the request around the actual shift parts. Breaks and touching
// endpoints retain their half-open semantics.
export function absenceImpact(request: Span, segments: readonly Span[]) {
  const intersecting: Span[] = []
  const remaining: Span[] = []
  const parts = segments.filter(part => overlaps(part, request)).sort((a, b) => a.start.localeCompare(b.start))
  let cursor = request.start
  for (const part of parts) {
    const start = part.start > request.start ? part.start : request.start
    const end = part.end < request.end ? part.end : request.end
    const last = intersecting.at(-1)
    if (last && start <= last.end) {
      if (end > last.end) last.end = end
    } else {
      if (cursor < start) remaining.push({ start: cursor, end: start })
      intersecting.push({ start, end })
    }
    if (end > cursor) cursor = end
  }
  if (cursor < request.end) remaining.push({ start: cursor, end: request.end })
  return { intersecting, remaining }
}
