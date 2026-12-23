'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/ui/Button'
import { Card } from '@/ui/Card'
import { KeyGlyph } from '../../components/KeyArt'
import { deniedSteps, grantedBefore, onePosition, readGeoPermission, type GeoPermission } from './position'
import s from './attendance.module.css'

/** The browser's answer about location, followed live while the page is open. */
function useGeoPermission() {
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

/**
 * The phone's location for «ورود و خروج», and only there. Nothing asks by itself: the phone's
 * question appears when the person presses «ثبت ورود/خروج» or the key on this card. A phone that
 * has already said yes sees no card at all; one that said no gets a key to ask again and, when it
 * keeps refusing, where in its settings to allow it.
 */
export function LocationPermission() {
  const [state, setState] = useGeoPermission()
  const [asking, setAsking] = useState(false)
  const [refused, setRefused] = useState(false)

  async function ask() {
    if (asking) return
    setAsking(true)
    const answer = await onePosition()
    setAsking(false)
    if (answer.ok) {
      setState('granted')
      setRefused(false)
    } else if (answer.error === 'denied') {
      setState('denied')
      setRefused(true)
    }
  }

  if (state === null || state === 'granted') return null
  if (state !== 'denied' && !refused && (state === 'unknown' || grantedBefore())) return null

  const blocked = state === 'denied' || refused
  return (
    <Card as="section" className={s.geoCard} aria-labelledby="geo-title" data-blocked={blocked || undefined}>
      <span className={s.geoPin} aria-hidden="true"><KeyGlyph name="attendance" size={20} /></span>
      <div className={s.geoText}>
        <h3 id="geo-title">{blocked ? 'مکان گوشی برای پیشخوان بسته است' : 'اجازه مکان لازم است'}</h3>
        <p>{blocked
          ? 'ورود و خروج فقط وقتی ثبت می‌شود که گوشی بگوید در کافه هستی. دوباره اجازه بده.'
          : 'ورود و خروج فقط در کافه ثبت می‌شود. وقتی گوشی پرسید، «اجازه» را بزن.'}</p>
        <Button surface="staff" tile variant="cream" disabled={asking} onClick={() => void ask()}>
          {asking ? 'منتظر جواب گوشی…' : blocked ? 'درخواست دوباره دسترسی' : 'اجازه دسترسی به مکان'}
        </Button>
        {refused && (
          <div className={s.geoSteps} role="status">
            <p>گوشی دوباره نپرسید؛ یک بار از تنظیمات اجازه بده:</p>
            <ol>{deniedSteps().map((step) => <li key={step}>{step}</li>)}</ol>
          </div>
        )}
      </div>
    </Card>
  )
}
