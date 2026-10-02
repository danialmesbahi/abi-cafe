'use client'

import { useEffect, useState } from 'react'

/** A hidden `js=1` once the page has woken up, so the server knows whether to animate or redirect. */
export function JsFlag() {
  const [on, setOn] = useState(false)
  useEffect(() => setOn(true), [])
  return on ? <input type="hidden" name="js" value="1" /> : null
}
