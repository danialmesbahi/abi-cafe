'use client'

import { track } from '@/modules/analytics/client'

const seen = new Set<string>()

/**
 * A tape a guest has had in front of them (in the list on /voices, or in its recorder): told once
 * per tab, so the counter's voices room can say how many times each tape was seen.
 */
export function seeVoice(id: string) {
  if (seen.has(id)) return
  seen.add(id)
  track('voice_seen', { id })
}
