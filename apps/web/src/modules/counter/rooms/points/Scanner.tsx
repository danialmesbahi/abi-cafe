'use client'

import { normalizeCardCode } from '@abi/contracts/members'
import { useEffect, useRef, useState } from 'react'
import { Sheet } from '@/ui/Sheet'
import styles from './points.module.css'

/** The till's camera reading the QR on a card's back. The reader loads only when it is opened. */
export function Scanner({ onCode, onClose }: { onCode: (code: string) => void; onClose: () => void }) {
  const video = useRef<HTMLVideoElement>(null)
  const [fail, setFail] = useState<string | null>(null)
  const done = useRef(onCode)
  done.current = onCode

  useEffect(() => {
    let stream: MediaStream | null = null
    let stop = false
    let timer = 0
    async function run() {
      try {
        const [{ default: jsQR }, media] = await Promise.all([import('jsqr'), navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false })])
        stream = media
        if (stop) return media.getTracks().forEach((t) => t.stop())
        const v = video.current!
        v.srcObject = media
        await v.play()
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d', { willReadFrequently: true })!
        const tick = () => {
          if (stop) return
          if (v.videoWidth) {
            const scale = Math.min(1, 640 / v.videoWidth)
            canvas.width = v.videoWidth * scale
            canvas.height = v.videoHeight * scale
            ctx.drawImage(v, 0, 0, canvas.width, canvas.height)
            const seen = jsQR(ctx.getImageData(0, 0, canvas.width, canvas.height).data, canvas.width, canvas.height, { inversionAttempts: 'dontInvert' })
            const code = seen && normalizeCardCode(seen.data)
            if (code) return done.current(code)
          }
          timer = window.setTimeout(tick, 180)
        }
        tick()
      } catch {
        setFail('دوربین باز نشد. کد را با دست بزن.')
      }
    }
    void run()
    return () => {
      stop = true
      clearTimeout(timer)
      stream?.getTracks().forEach((t) => t.stop())
    }
  }, [])

  return (
    <Sheet open onClose={onClose} title="اسکن کارت" tone="night">
      {fail ? (
        <p className={styles.error} role="alert">
          {fail}
        </p>
      ) : (
        <div className={styles.viewfinder} data-tide-on="">
          <video ref={video} muted playsInline aria-label="تصویر دوربین" />
        </div>
      )}
    </Sheet>
  )
}
