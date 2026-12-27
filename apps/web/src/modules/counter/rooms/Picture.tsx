'use client'

/* eslint-disable @next/next/no-img-element */
import { useRef, useState, type ReactNode } from 'react'
import { Button } from '@/ui/Button'
import { CloseKey } from '@/ui/CloseKey'
import { FieldHint } from '@/ui/Field'
import { Icon } from '@/ui/Icon'
import { Press } from '@/ui/Press'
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
 * and the preview shows it; nothing is attached until the room's own save. `well` is the picture's
 * place on a card you write on: the place itself is pressed, and holds `empty` until it has one.
 */
export function PicturePicker({
  image,
  onChange,
  alt,
  hint,
  shape = 'round',
  empty,
}: {
  image: DeskImage | null
  onChange: (img: DeskImage | null) => void
  alt: string
  hint?: string
  shape?: 'round' | 'square' | 'wide' | 'well'
  /** what a `well` shows before it has a picture */
  empty?: ReactNode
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

  const target = {
    'data-over': over || undefined,
    'data-busy': busy || undefined,
    onDragOver: (e: React.DragEvent) => (e.preventDefault(), setOver(true)),
    onDragLeave: () => setOver(false),
    onDrop: (e: React.DragEvent) => {
      e.preventDefault()
      setOver(false)
      send(e.dataTransfer.files[0])
    },
  }
  const file = <input ref={input} type="file" accept="image/png,image/jpeg,image/webp,image/avif" hidden onChange={(e) => (send(e.target.files?.[0]), (e.target.value = ''))} />
  const failed = error && (
    <p className={styles.error} role="alert">
      {error}
    </p>
  )

  if (shape === 'well')
    return (
      <div className={styles.wellWrap}>
        <div className={styles.well} {...target}>
          <Press className={styles.wellPress} onClick={() => input.current?.click()} disabled={busy} title={hint}>
            {image ? <img src={image.src} alt="" width={image.width} height={image.height} className={styles.wellImg} /> : empty}
            <span className={styles.wellKey}>
              <Icon name="camera" size={16} stroke={2.2} />
              {busy ? 'در حال فرستادن…' : image ? 'عوض کردن تصویر' : 'گذاشتن تصویر'}
            </span>
          </Press>
          {image && !busy && <CloseKey variant="soft" label="برداشتن تصویر" className={styles.wellClear} onClick={() => onChange(null)} />}
        </div>
        {failed}
        {file}
      </div>
    )

  return (
    <div className={styles.wrap}>
      <div className={styles.drop} data-shape={shape} {...target}>
        {image ? <img src={image.thumb || image.src} alt="" className={styles.img} /> : <span className={styles.placeholder}>تصویری نیست</span>}
        {busy && <span className={styles.busy}>در حال فرستادن…</span>}
      </div>
      <div className={styles.side}>
        <Button surface="staff" variant="ghost" onClick={() => input.current?.click()} disabled={busy}>
          {image ? 'تصویر دیگر' : 'انتخاب تصویر'}
        </Button>
        {image && (
          <Button surface="staff" variant="textDanger" onClick={() => onChange(null)} disabled={busy}>
            برداشتن تصویر
          </Button>
        )}
        {hint && <FieldHint surface="staff" as="p">{hint}</FieldHint>}
        {failed}
      </div>
      {file}
    </div>
  )
}
