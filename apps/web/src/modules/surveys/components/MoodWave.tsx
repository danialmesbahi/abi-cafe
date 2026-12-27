import type { Mood } from '@abi/contracts/constants'
import s from './moodWave.module.css'

/**
 * A feeling as the sea it would make, one line of water each: calm is nearly flat, joy hops,
 * a guest who misses something rolls low and long, inspired stands up in peaks, tender is two
 * waves side by side, playful loops the loop. The line draws itself again when it is chosen.
 */
const PATHS: Record<Mood, string[]> = {
  calm: ['M4 19Q18 14 32 19T60 19T88 19T116 19'],
  joy: ['M4 28Q15.2 2 26.4 28Q37.6 2 48.8 28Q60 2 71.2 28Q82.4 2 93.6 28Q104.8 2 116 28'],
  nostalgic: ['M4 12C30 4 44 30 72 29C90 28.4 98 22 116 21'],
  inspired: ['M4 27L18 27L32 6L46 32L60 4L74 32L88 6L102 27L116 27'],
  tender: ['M4 13Q18 1 32 13T60 13T88 13T116 13', 'M4 25Q18 13 32 25T60 25T88 25T116 25'],
  playful: ['M4 28C24 28 40 22 40 13C40 3 24 3 24 13C24 22 40 28 60 28C80 28 96 22 96 13C96 3 80 3 80 13C80 22 96 28 116 28'],
}

export function MoodWave({ mood }: { mood: string }) {
  const lines = PATHS[mood as Mood] ?? PATHS.calm
  return (
    <svg className={s.wave} viewBox="0 0 120 36" width={120} height={36} aria-hidden="true">
      {lines.map((d) => (
        <path key={d} d={d} pathLength={100} />
      ))}
    </svg>
  )
}
