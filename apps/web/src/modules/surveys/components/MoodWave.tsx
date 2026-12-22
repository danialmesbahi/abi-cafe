import type { Mood } from '@abi/contracts/constants'
import s from './moodWave.module.css'

/**
 * A feeling as the sea it would make, one line of water each: calm is nearly flat, joy hops,
 * a guest who misses something rolls low and long, inspired stands up in peaks, tender is two
 * waves side by side, playful loops the loop. The line draws itself again when it is chosen.
 */
const PATHS: Record<Mood, string[]> = {
  calm: ['M4 21Q20 17 36 21T68 21T100 21T116 20'],
  joy: ['M4 28Q14 4 26 28Q38 4 50 28Q62 4 74 28Q86 4 98 28Q107 9 116 22'],
  nostalgic: ['M4 14Q24 8 40 20T76 28Q96 30 116 24'],
  inspired: ['M4 30L18 26L32 6L44 32L58 4L72 32L86 8L98 28L116 22'],
  tender: ['M4 17Q18 5 32 17T60 17T88 17T116 17', 'M4 29Q18 17 32 29T60 29T88 29T116 29'],
  playful: ['M4 28C22 28 34 24 34 14C34 6 22 6 22 14C22 26 52 30 68 24C82 18 82 6 74 6C64 6 66 28 92 28C104 28 110 24 116 18'],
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
