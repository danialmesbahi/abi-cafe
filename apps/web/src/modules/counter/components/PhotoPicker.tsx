'use client'

/* eslint-disable @next/next/no-img-element */
import { useRouter } from 'next/navigation'
import { useRef, useState, useTransition } from 'react'
import { removePhotoAction, setPhotoAction } from '../actions'
import { PhotoZoom } from '../people/PhotoZoom'
import { Sheet, useToast } from '../rooms/kit'
import styles from './counter.module.css'

/**
 * The photo, cut to a centred square and made smaller on this phone before it travels: 1080px,
 * enough to open large and zoom into (a smaller photo is never blown up).
 */
async function square(file: File, max = 1080): Promise<File> {
  const bmp = await createImageBitmap(file)
  const side = Math.min(bmp.width, bmp.height)
  const size = Math.min(max, side)
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  canvas.getContext('2d')!.drawImage(bmp, (bmp.width - side) / 2, (bmp.height - side) / 2, side, side, 0, 0, size, size)
  bmp.close()
  const blob = (b: string, q: number) => new Promise<Blob | null>((ok) => canvas.toBlob(ok, b, q))
  // WebP where the browser can write it, JPEG elsewhere (older Safari writes PNG for WebP)
  let out = await blob('image/webp', 0.86)
  if (!out || out.type !== 'image/webp') out = await blob('image/jpeg', 0.88)
  if (!out) throw new Error('canvas')
  return new File([out], out.type === 'image/webp' ? 'face.webp' : 'face.jpg', { type: out.type })
}

/**
 * «من»: your face on the counter, with its two small keys on the circle itself: the camera puts
 * up (or changes) the photo, the × takes it off after one question. Tapping the photo opens it
 * large (to look closer, as every colleague's photo does); with no photo yet, tapping the circle
 * is the camera. No other buttons.
 */
export function PhotoPicker({ name, ink, photo, large }: { name: string; ink: string; photo: string | null; large?: string | null }) {
  const router = useRouter()
  const input = useRef<HTMLInputElement>(null)
  const [url, setUrl] = useState(photo)
  // the whole photo for the zoom: the server's, or the one just picked on this phone
  const [big, setBig] = useState(large ?? photo)
  const [zoom, setZoom] = useState(false)
  const [busy, start] = useTransition()
  const [asking, setAsking] = useState(false)
  const { say, fail, view } = useToast()

  const pick = (file: File | undefined) => {
    if (!file) return
    const local = URL.createObjectURL(file)
    const before = url
    const beforeBig = big
    setUrl(local)
    setBig(local)
    start(async () => {
      try {
        const form = new FormData()
        form.set('photo', await square(file))
        const res = await setPhotoAction(form)
        if (!res.ok) {
          setUrl(before)
          setBig(beforeBig)
          fail(res.error)
          return
        }
        say('عکست گذاشته شد.')
        router.refresh()
      } catch {
        setUrl(before)
        setBig(beforeBig)
        fail('این عکس باز نشد؛ یک عکس دیگر امتحان کن.')
      } finally {
        if (input.current) input.current.value = ''
      }
    })
  }

  const remove = () =>
    start(async () => {
      setAsking(false)
      const res = await removePhotoAction()
      if (!res.ok) return fail(res.error)
      setUrl(null)
      setBig(null)
      say('عکس برداشته شد.')
      router.refresh()
    })

  return (
    <div className={styles.face} data-busy={busy || undefined}>
      {url ? (
        <>
          <button type="button" className={styles.faceRing} data-zoom="" onClick={() => setZoom(true)} aria-haspopup="dialog" aria-label="دیدن عکس من در اندازه بزرگ">
            <img src={url} alt="" className={styles.facePhoto} />
          </button>
          <button type="button" className={styles.faceCam} onClick={() => input.current?.click()} aria-label="عوض کردن عکس من" disabled={busy}>
            {CAMERA}
          </button>
        </>
      ) : (
        <button type="button" className={styles.faceRing} onClick={() => input.current?.click()} aria-label="گذاشتن عکس من" disabled={busy}>
          <span className={styles.faceInitial} style={{ background: ink }} aria-hidden="true">
            {name.trim().charAt(0)}
          </span>
          <span className={styles.faceCam} aria-hidden="true">
            {CAMERA}
          </span>
        </button>
      )}
      {url && (
        <button type="button" className={styles.faceOff} onClick={() => setAsking(true)} aria-label="برداشتن عکس من" disabled={busy}>
          <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
            <path d="M7 7l10 10M17 7 7 17" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
        </button>
      )}
      <input ref={input} type="file" accept="image/*" hidden onChange={(e) => pick(e.target.files?.[0])} />
      <Sheet open={asking} onClose={() => setAsking(false)} title="عکست برداشته شود؟" tone="night">
        <p className={styles.faceAsk}>جای عکس، حرف اول نامت روی پیشخوان می‌آید. هر وقت خواستی، با دوربین روی دایره دوباره عکس بگذار.</p>
        {/* one key: the sheet's own × (or Esc) keeps the photo */}
        <button type="button" className={`${styles.cBtn} ${styles.faceAskGo}`} data-tone="red" data-solid="" tabIndex={0} onClick={remove}>
          بله، بردار
        </button>
      </Sheet>
      <PhotoZoom open={zoom} onClose={() => setZoom(false)} src={big ?? url} placeholder={url} name={name} />
      {view}
    </div>
  )
}

const CAMERA = (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3v10H4z" />
    <circle cx="12" cy="13.2" r="3.4" />
  </svg>
)
