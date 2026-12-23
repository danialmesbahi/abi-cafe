'use client'

import { useState } from 'react'
import s from './face.module.css'

/**
 * A person's face, in one round: their photo, or the first letter of their name on their colour
 * (`ink`) while there is none or it fails to load. The staff rail, the key board, a task's people,
 * the profile sheet: every face is this one. Its ring and size are the place's (`className`, `size`).
 */
export function Face({ name, photo, ink, size, className }: { name: string; photo?: string | null; ink?: string; size: number; className?: string }) {
  const [failed, setFailed] = useState<string | null>(null)
  const cls = className ? `${s.face} ${className}` : s.face
  const box = { width: size, height: size }
  return photo && photo !== failed ? (
    <img
      className={cls}
      src={photo}
      ref={(img) => {
        if (img?.complete && !img.naturalWidth) setFailed(photo)
      }}
      onError={() => setFailed(photo)}
      alt=""
      width={size}
      height={size}
      style={box}
    />
  ) : (
    <span className={cls} style={{ ...box, background: ink, fontSize: size * 0.42 }} aria-hidden="true">
      {name.trim().charAt(0)}
    </span>
  )
}
