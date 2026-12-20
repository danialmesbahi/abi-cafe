'use client'

/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from 'react'
import { Button } from '@/ui/Button'
import { FieldHint } from '@/ui/Field'
import type { DeskImage } from './menu/data'
import { uploadPictureAction } from './pictures'
import styles from './picture.module.css'

/** Shrink a phone photo before it travels over the café Wi-Fi (keeps transparency: WebP). */
export async function shrink(file: File, max = 1800): Promise<File> {
  if (!/^image\/(png|jpe?g|webp)$/.test(file.type) || file.size < 600_000) return file
  try {
    const bmp = await createImageBitmap(file)
    const k = Math.min(1, max / Math.max(bmp.width, bmp.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(bmp.width * k)
    canvas.height = Math.round(bmp.height * k)
    canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/webp', 0.88))
    if (!blob || blob.size >= file.size) return file
    return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.webp', { type: 'image/webp' })
  } catch {
    return file
  }
}

/**
 * Pick a picture: drop it, choose it, or take it with the phone's camera. It goes up at once
 * and the preview shows it; nothing is attached until the room's own save.
 */
export function PicturePicker({
  image,
  onChange,
  alt,
  hint,
  shape = 'round',
}: {
  image: DeskImage | null
  onChange: (img: DeskImage | null) => void
  alt: string
  hint?: string
  shape?: 'round' | 'square' | 'wide'
}) {
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [over, setOver] = useState(false)

  async function send(file: File | undefined) {
    if (!file) return
    setBusy(true)
    setError('')
    const form = new FormData()
    form.set('file', await shrink(file))
    form.set('alt', alt)
    const r = await uploadPictureAction(form)
    setBusy(false)
    if (!r.ok) return setError(r.error)
    onChange(r.image)
  }

  return (
    <div className={styles.wrap}>
      <div
        className={styles.drop}
        data-shape={shape}
        data-over={over || undefined}
        data-busy={busy || undefined}
        onDragOver={(e) => (e.preventDefault(), setOver(true))}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setOver(false)
          send(e.dataTransfer.files[0])
        }}
      >
        {image ? <img src={image.thumb || image.src} alt="" className={styles.img} /> : <span className={styles.placeholder}>تصویری نیست</span>}
        {busy && <span className={styles.busy}>در حال فرستادن…</span>}
      </div>
      <div className={styles.side}>
        <Button surface="staff" variant="ghost" onClick={() => input.current?.click()} disabled={busy}>
          {image ? 'تصویر دیگر' : 'انتخاب تصویر'}
        </Button>
        {image && (
          <button type="button" className={styles.remove} onClick={() => onChange(null)} disabled={busy}>
            برداشتن تصویر
          </button>
        )}
        {hint && <FieldHint surface="staff" as="p">{hint}</FieldHint>}
        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
      </div>
      <input ref={input} type="file" accept="image/png,image/jpeg,image/webp,image/avif" hidden onChange={(e) => (send(e.target.files?.[0]), (e.target.value = ''))} />
    </div>
  )
}
