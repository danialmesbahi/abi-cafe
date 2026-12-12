'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import c from '../../components/counter.module.css'
import { KeyGlyph } from '../../components/KeyArt'
import { deniedSteps, onePosition, readGeoPermission, type GeoPermission } from './position'
import s from './attendance.module.css'

/**
 * The phone's location for «ورود و خروج». Pages installed before the clock needed it never asked,
 * so a fresh look asks once by itself; if the phone said no, a key asks again and, when the phone
 * keeps refusing, shows where in its settings to allow it.
 *
 * `room`: inside «ورود و خروج». `home`: a small note on the counter's front page that leads there.
 */
export function useGeoPermission() {
  const [state, setState] = useState<GeoPermission | null>(null)
  useEffect(() => {
    let status: PermissionStatus | undefined
    let live = true
    const update = () => status && live && setState(status.state as GeoPermission)
    void readGeoPermission().then((answer) => {
      if (!live) return
      status = answer.status
      setState(answer.state)
      status?.addEventListener('change', update)
    })
    return () => {
      live = false
      status?.removeEventListener('change', update)
    }
  }, [])
  return [state, setState] as const
}

export function LocationPermission({ variant, onGranted }: { variant: 'room' | 'home'; onGranted?: () => void }) {
  const [state, setState] = useGeoPermission()
  const [asking, setAsking] = useState(false)
  const [refused, setRefused] = useState(false)
  const asked = useRef(false)
  const busy = useRef(false)

  const ask = useCallback(async () => {
    if (busy.current) return
    asked.current = true
    busy.current = true
    setAsking(true)
    const answer = await onePosition()
    busy.current = false
    setAsking(false)
    if (answer.ok) {
      setState('granted')
      setRefused(false)
      onGranted?.()
      return
    }
    if (answer.error === 'denied') {
      setState('denied')
      setRefused(true)
    }
  }, [onGranted, setState])

  // A page that has never asked asks as soon as it opens (once per visit).
  useEffect(() => {
    if (state !== 'prompt' || asked.current) return
    const key = 'abi-geo-asked-' + variant
    if (variant === 'home' && sessionStorage.getItem(key)) return
    sessionStorage.setItem(key, '1')
    void ask()
  }, [state, variant, ask])

  if (state === null || state === 'granted') return null
  if (variant === 'room' && state === 'unknown' && !refused) return null

  if (variant === 'home') {
    return (
      <aside className={s.geoNote} aria-label="مکان گوشی">
        <span className={s.geoPin} aria-hidden="true"><KeyGlyph name="attendance" size={20} /></span>
        <p>{state === 'denied' ? 'مکان گوشی برای پیشخوان بسته است؛ ورود و خروج بدون آن ثبت نمی‌شود.' : 'برای ثبت ورود و خروج، پیشخوان باید مکان گوشی را بداند.'}</p>
        {state === 'denied'
          ? <Link className={s.clockLink} href="/counter/attendance">راه باز کردن</Link>
          : <button type="button" className={s.clockLink} disabled={asking} onClick={() => void ask()}>{asking ? 'منتظر جواب گوشی…' : 'اجازه دادن'}</button>}
      </aside>
    )
  }

  const blocked = state === 'denied' || refused
  return (
    <section className={s.geoCard} aria-labelledby="geo-title" data-blocked={blocked || undefined}>
      <span className={s.geoPin} aria-hidden="true"><KeyGlyph name="attendance" size={20} /></span>
      <div className={s.geoText}>
        <h3 id="geo-title">{blocked ? 'مکان گوشی برای پیشخوان بسته است' : 'اجازه مکان لازم است'}</h3>
        <p>{blocked
          ? 'ورود و خروج فقط وقتی ثبت می‌شود که گوشی بگوید در کافه هستی. دوباره اجازه بده.'
          : 'ورود و خروج فقط در کافه ثبت می‌شود. وقتی گوشی پرسید، «اجازه» را بزن.'}</p>
        <button type="button" className={c.cBtn} data-solid data-tone="cream" disabled={asking} onClick={() => void ask()}>
          {asking ? 'منتظر جواب گوشی…' : blocked ? 'درخواست دوباره دسترسی' : 'اجازه دسترسی به مکان'}
        </button>
        {refused && (
          <div className={s.geoSteps} role="status">
            <p>گوشی دوباره نپرسید؛ یک بار از تنظیمات اجازه بده:</p>
            <ol>{deniedSteps().map((step) => <li key={step}>{step}</li>)}</ol>
          </div>
        )}
      </div>
    </section>
  )
}
