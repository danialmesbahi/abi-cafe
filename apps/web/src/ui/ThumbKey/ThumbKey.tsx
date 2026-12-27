import type { ReactNode } from 'react'
import { Button } from '@/ui/Button'
import s from './thumbKey.module.css'

/**
 * The key at the thumb: a room's one «add» on a phone, a cream tile held at the bottom corner
 * (gone on a wide screen, where the room's own key is in view). `label` is its spoken name.
 */
export function ThumbKey({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <Button surface="staff" tile variant="cream" className={s.thumb} aria-label={label} onClick={onClick}>
      {children}
    </Button>
  )
}
