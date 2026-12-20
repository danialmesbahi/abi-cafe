'use client'

import { useEffect, useRef, type InputHTMLAttributes, type Ref } from 'react'

type Control = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { ref?: Ref<HTMLInputElement> }

/**
 * A checkbox, bare: the control a room lays out itself (a person's card, a row of a list).
 * `indeterminate` shows "some of them" on a select-all box.
 */
export function Checkbox({ indeterminate, ref, ...rest }: Control & { indeterminate?: boolean }) {
  const own = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (own.current) own.current.indeterminate = Boolean(indeterminate)
  }, [indeterminate])
  return <input ref={mergeRefs(own, ref)} type="checkbox" {...rest} />
}

/** One choice of a radio group, bare: its room draws the choice around it. */
export function Radio({ ref, ...rest }: Control) {
  return <input ref={ref} type="radio" {...rest} />
}

/** A slider (a volume, a zoom, a strength), bare: its room draws the track. */
export function Slider({ ref, ...rest }: Control) {
  return <input ref={ref} type="range" {...rest} />
}

function mergeRefs<T>(...refs: (Ref<T> | undefined)[]) {
  return (el: T | null) => {
    for (const r of refs) {
      if (typeof r === 'function') r(el)
      else if (r) (r as { current: T | null }).current = el
    }
  }
}
