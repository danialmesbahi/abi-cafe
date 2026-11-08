'use client'

import { useRef, useState } from 'react'
import { AVATARS, NAME_MAX, avatarSrc, type AvatarSlug } from '@abi/contracts/games'
import { MEMBER_PHOTO, type MemberView } from '@abi/contracts/members'
import { Face, ProfileSheet } from './ProfileParts'
import s from './profile.module.css'

/** Crop the photo square and shrink it in the browser: quicker to send, and its EXIF/GPS is gone. */
async function squarePhoto(file: File): Promise<Blob> {
  let source: CanvasImageSource & { width: number; height: number }
  try {
    source = await createImageBitmap(file, { imageOrientation: 'from-image' })
  } catch {
    const img = new Image()
    img.src = URL.createObjectURL(file)
    await img.decode()
    source = img
  }
  const side = Math.min(source.width, source.height)
  const out = Math.min(MEMBER_PHOTO.side, side)
  const canvas = document.createElement('canvas')
  canvas.width = out
  canvas.height = out
  const ctx = canvas.getContext('2d')!
  // a see-through picture sits on the card's paper, not on black
  ctx.fillStyle = '#f8f1df'
  ctx.fillRect(0, 0, out, out)
  ctx.drawImage(source, (source.width - side) / 2, (source.height - side) / 2, side, side, 0, 0, out, out)
  return new Promise<Blob>((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error('encode'))), 'image/jpeg', 0.86))
}

/** The name and the face on a card: the last step of signing up, and the top of «تنظیمات». */
export function ProfileForm({ member, first, onDone }: { member: MemberView; first: boolean; onDone: (m: MemberView) => void }) {
  const [name, setName] = useState(member.name)
  const [avatar, setAvatar] = useState<AvatarSlug>((AVATARS.find((a) => a.slug === member.avatar)?.slug ?? AVATARS[0]!.slug) as AvatarSlug)
  const [photo, setPhoto] = useState<{ blob: Blob; url: string } | null>(null)
  const [keepPhoto, setKeepPhoto] = useState(Boolean(member.photo))
  const [picking, setPicking] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)
  const [busy, setBusy] = useState(false)
  const file = useRef<HTMLInputElement>(null)
  const hasPhoto = Boolean(photo || (keepPhoto && member.photo))
  const face = photo?.url ?? (keepPhoto ? member.photo : null) ?? avatarSrc(avatar)

  async function pick(f: File | undefined) {
    if (!f) return
    try {
      const blob = await squarePhoto(f)
      setPhoto({ blob, url: URL.createObjectURL(blob) })
      setError(null)
      setSaved(false)
      setPicking(false)
    } catch {
      setError('این عکس باز نشد. یک عکس دیگر امتحان کن.')
    }
  }

  async function save(e: React.FormEvent) {
    e.preventDefault()
    const n = name.trim()
    if (n.length < 2) return setError('یک اسم دو حرفی یا بیشتر.')
    setBusy(true)
    setError(null)
    setSaved(false)
    const form = new FormData()
    form.set('meta', JSON.stringify({ name: n, avatar, removePhoto: !photo && !keepPhoto }))
    if (photo) form.set('photo', photo.blob, 'face.jpg')
    try {
      const res = await fetch('/api/public/members/me', { method: 'POST', body: form })
      const body = (await res.json().catch(() => ({}))) as { member?: MemberView; error?: string; issues?: string[] }
      if (res.ok && body.member) {
        setSaved(true)
        return onDone(body.member)
      }
      if (body.issues?.some((i) => i === 'link' || i === 'digits')) setError('اسم بدون لینک و شماره.')
      else if (body.error === 'photo_too_large' || body.error === 'photo_type') setError('این عکس را نتوانستیم بگذاریم. یک عکس دیگر امتحان کن.')
      else setError('این اسم را نتوانستیم بگذاریم. یک اسم کوتاه‌تر امتحان کن.')
    } catch {
      setError('به اینترنت وصل نشدیم. دوباره امتحان کن.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className={s.form} onSubmit={save} noValidate>
      <div className={s.identity}>
        <Face src={face} photo={hasPhoto} size={64} />
        <button className="btn btn--ghost" type="button" onClick={() => setPicking(true)}>
          عوض کردن چهره
        </button>
      </div>
      <div className="field">
        <label htmlFor="card-name">اسم روی کارت</label>
        <input
          id="card-name"
          className="input"
          maxLength={NAME_MAX}
          autoComplete="nickname"
          value={name}
          onChange={(e) => {
            setName(e.target.value)
            setSaved(false)
          }}
          aria-describedby="card-name-error"
        />
      </div>
      <div id="card-name-error" role="alert">
        {error && <p className="notice notice--error">{error}</p>}
      </div>
      <div className={s.keys}>
        <button className="btn" type="submit" disabled={busy}>
          {busy ? 'در حال ذخیره…' : first ? 'کارتم را بساز' : 'ذخیره'}
        </button>
      </div>
      <p className={s.status} role="status">
        {saved ? 'ذخیره شد.' : ''}
      </p>

      <ProfileSheet open={picking} title="چهره‌ات" onClose={() => setPicking(false)}>
        <div className={s.keys}>
          <button className="btn btn--ghost" type="button" onClick={() => file.current?.click()}>
            {hasPhoto ? 'عکس دیگر' : 'عکس خودم'}
          </button>
          {hasPhoto && (
            <button
              className="btn btn--ghost"
              type="button"
              onClick={() => {
                setPhoto(null)
                setKeepPhoto(false)
                setSaved(false)
              }}
            >
              بدون عکس
            </button>
          )}
          <input ref={file} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => void pick(e.target.files?.[0])} />
        </div>
        <p className={s.fine}>یا یکی از نوشیدنی‌های آبی:</p>
        <div className={s.drinks} role="group" aria-label="نوشیدنی‌ها">
          {AVATARS.map((a) => (
            <button
              key={a.slug}
              type="button"
              className={s.drink}
              aria-pressed={!hasPhoto && avatar === a.slug}
              onClick={() => {
                setAvatar(a.slug)
                setPhoto(null)
                setKeepPhoto(false)
                setSaved(false)
                setPicking(false)
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={avatarSrc(a.slug)} alt="" width={52} height={52} loading="lazy" />
              <span>{a.label}</span>
            </button>
          ))}
        </div>
      </ProfileSheet>
    </form>
  )
}
