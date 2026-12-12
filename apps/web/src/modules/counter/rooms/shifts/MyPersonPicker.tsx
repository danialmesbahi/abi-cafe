'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import s from './mySchedule.module.css'

/** A planner looks at one colleague's own schedule (everyone else only ever sees their own). */
export function MyPersonPicker({ people, current, hrefFor }: {
  people: { id: number; name: string }[]
  current: number
  hrefFor: Record<number, string>
}) {
  const router = useRouter()
  const [busy, start] = useTransition()
  return (
    <label className={s.picker} data-busy={busy || undefined}>
      <span>برنامه</span>
      <select value={current} onChange={(event) => {
        const href = hrefFor[Number(event.target.value)]
        if (href) start(() => router.push(href, { scroll: false }))
      }}>
        {people.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
      </select>
    </label>
  )
}
