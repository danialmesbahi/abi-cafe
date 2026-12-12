'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { Dropdown } from '../menu/Dropdown'
import s from './mySchedule.module.css'

/**
 * A planner looks at one colleague's own schedule (everyone else only ever sees their own).
 * The counter's own pull-down, the same key as «کارکرد ماه»: a card on a wide screen, a sheet on a phone.
 */
export function MyPersonPicker({ people, current, hrefFor }: {
  people: { id: number; name: string }[]
  current: number
  hrefFor: Record<number, string>
}) {
  const router = useRouter()
  const [busy, start] = useTransition()
  return (
    <div className={s.picker} data-busy={busy || undefined} aria-busy={busy || undefined}>
      <Dropdown label="برنامه همکار" look="key" prefix="برنامه" small value={String(current)}
        options={people.map((p) => ({ k: String(p.id), label: p.name }))}
        onChange={(value) => {
          const href = hrefFor[Number(value)]
          if (href) start(() => router.push(href, { scroll: false }))
        }} />
    </div>
  )
}
