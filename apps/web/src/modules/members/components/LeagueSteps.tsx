import { RANKS } from '../ranks'
import h from './home.module.css'

/** The five leagues as five rising bars: the guest's own (`at`) lit, those behind it (`past`) filled. */
export function LeagueSteps({ at, past = 0 }: { at: number; past?: number }) {
  return (
    <span className={h.leaguesThumbs} aria-hidden="true">
      {RANKS.map((r, i) => (
        <i key={r.slug} data-at={i === at || undefined} data-past={i < past || undefined} />
      ))}
    </span>
  )
}
