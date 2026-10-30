import type { Meal } from '../constants'

/** A meal's sign: the sun on the horizon (breakfast), a bowl (lunch), the moon over a plate (dinner). */
export function MealGlyph({ meal, size = 32 }: { meal: Meal; size?: number }) {
  const p = { width: size, height: size, viewBox: '0 0 40 40', fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round' as const, 'aria-hidden': true }
  if (meal === 'breakfast')
    return (
      <svg {...p}>
        <path d="M6 27h28M12 27a8 8 0 0 1 16 0M20 10v4M9 15l3 3M31 15l-3 3" />
      </svg>
    )
  if (meal === 'lunch')
    return (
      <svg {...p}>
        <path d="M7 20h26a13 9 0 0 1-26 0zM13 33h14M17 14c-1.5-2 1.5-3 0-5M23 14c-1.5-2 1.5-3 0-5" />
      </svg>
    )
  if (meal === 'always')
    return (
      <svg {...p}>
        <path d="M9 17h18v6a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8zM27 19h2a3 3 0 0 1 0 6h-2M15 12c-1.5-2 1.5-3 0-5M21 12c-1.5-2 1.5-3 0-5" />
      </svg>
    )
  return (
    <svg {...p}>
      <path d="M27 21a8 8 0 0 1-10-10 8 8 0 1 0 10 10zM7 33h26M12 33c0-4 3-6 8-6s8 2 8 6" />
    </svg>
  )
}
